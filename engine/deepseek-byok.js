(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  const STORAGE_KEY = 'openPianoStudio.byok.v1';

  const DEFAULT_CONFIG = {
    baseUrl: 'https://api.deepseek.com/v1',
    apiKey: '',
    model: 'deepseek-chat',
  };

  function getConfig() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    } catch (e) {}
    return { ...DEFAULT_CONFIG };
  }

  function saveConfig(cfg) {
    const merged = {
      baseUrl: (cfg.baseUrl || DEFAULT_CONFIG.baseUrl).replace(/\/+$/, ''),
      apiKey: (cfg.apiKey || '').trim(),
      model: (cfg.model || DEFAULT_CONFIG.model).trim(),
    };
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch (e) {}
    return merged;
  }

  function isConfigured() {
    return !!getConfig().apiKey;
  }

  /**
   * Encodes a bar's lane (lh or rh) into an 8-slot Step Grid array:
   *   "-" = sustain/hold previous note, "." = rest, "F#4+D5" = simultaneous chord/dyad.
   * Zero beat arithmetic for the LLM, ~30-35 tokens/bar for the entire 90-bar song!
   */
  function laneToStepGrid(items) {
    const { getItemNotes } = PianoStudio.theory;
    const grid = Array(8).fill('.');
    const sorted = [...(items || [])].sort((a, b) => a.beat - b.beat);
    sorted.forEach((it, idx) => {
      const b = Math.max(0, Math.min(7, Math.round(it.beat || 0)));
      const notes = getItemNotes(it);
      if (!notes.length) return;
      grid[b] = notes.join('+');
      const nextBeat = idx + 1 < sorted.length ? Math.min(8, sorted[idx + 1].beat) : 8;
      const end = Math.min(nextBeat, b + Math.max(1, it.dur || 1));
      for (let s = b + 1; s < end; s++) {
        if (grid[s] === '.') grid[s] = '-';
      }
    });
    return grid;
  }

  /**
   * Decodes an 8-slot Step Grid array back into validated NoteEvent[] safely.
   */
  function stepGridToLane(grid) {
    if (!Array.isArray(grid)) return [];
    const { parseNote, midiToNote } = PianoStudio.theory;
    const validPitchRe = /^[A-G][b#♭♯]?\d$/;
    const cleanNote = (raw) => {
      const s = String(raw || '').replace(/♭/g, 'b').replace(/♯/g, '#').trim();
      if (!validPitchRe.test(s)) return null;
      const m = Math.max(33, Math.min(88, parseNote(s).midi));
      return midiToNote(m, s.includes('#'));
    };

    const events = [];
    let current = null;
    for (let slot = 0; slot < Math.min(8, grid.length); slot++) {
      const tok = String(grid[slot] || '.').trim();
      if (tok === '.' || tok === '' || tok === 'r') {
        current = null;
      } else if (tok === '-') {
        if (current) current.dur = Math.min(8 - current.beat, current.dur + 1);
      } else {
        const notes = tok.split('+').map(cleanNote).filter(Boolean);
        if (notes.length > 0) {
          current = notes.length === 1
            ? { note: notes[0], beat: slot, dur: 1 }
            : { notes, beat: slot, dur: 1 };
          events.push(current);
        } else {
          current = null;
        }
      }
    }
    return events;
  }

  /**
   * Full-Score Compact IR: sends EVERY bar of the song (B01..B96) in ~2.5K-3.5K tokens
   * so DeepSeek sees the complete melody, rests, chords, keys, and sections without guessing!
   */
  function buildFullScoreContext(song, turns) {
    const scoreLines = song.bars.map((b, i) => {
      const num = String(i + 1).padStart(2, '0');
      const keyTag = b.key || (song.keySignature && song.keySignature.tonic) || '';
      const rom = b.roman || '';
      const lh = laneToStepGrid(b.lh).join(',');
      const rh = laneToStepGrid(b.rh).join(',');
      return `B${num} [${b.section}|key:${keyTag}|${b.chord}|${rom}|${b.dynamic || 'mf'}] LH:[${lh}] RH:[${rh}]`;
    }).join('\n');

    return {
      meta: {
        title: song.title,
        bpm: song.bpm,
        theme: song.theme || 'studio-dark',
        totalBars: song.bars.length,
        keySignature: song.keySignature,
        chordTones: song.chordTones,
        availableVersions: (turns || []).map(t => ({ id: t.id, label: t.timestamp, tags: t.tags })),
      },
      fullScoreCompactGrid: scoreLines,
    };
  }

  const SYSTEM_PROMPT = `You are a master concert pianist and Mandopop arranger inside Open Piano Studio.
You receive the COMPLETE song in compact 8-slot Step Grid notation plus keySignature, chordTones, and availableVersions.
Respond ONLY with a valid JSON object using Mid-Level MusicIR v0.1 (declarative 5-dialect IR):
{
  "reply": "Short clear explanation of the musical arrangement (in the user's language)",
  "tags": ["tag1", "tag2"],
  "baseVersionId": "v6", // OPTIONAL: only if user asks to fork a specific version
  "ir": {
    "form": { "bpm": 84, "theme": "taipei-nocturne" }, // optional bpm or bpmScale
    "harmony": {
      "notation": "roman",
      "clashPolicy": "soften-chord", // auto-resolves strong-beat minor-2nd melody clashes!
      "bySection": {
        "intro":   ["Iadd9", "V/7", "vi7", "IVmaj7"],
        "verse*":  ["I | V/7", "vi7 | iii/5", "IVmaj7 | I/3", "ii7 | V"], // "|" = sub-bar 2-beat chord change!
        "chorus*": ["IVmaj7", "V", "iii7", "vi7", "ii7", "V", "Iadd9", "I"],
        "*":       ["I", "V/7", "vi7", "iii/5", "IVmaj7", "I/3", "ii7", "V"]
      },
      "barOverrides": { "50": "IVmaj7 | V7sus4" }
    },
    "melody": {
      // Option A: preserve v1 melody (optionally snap to pentatonic)
      "source": "preserve-v1",
      "scaleSnap": "major-pentatonic", // OPTIONAL: "major-pentatonic" | "minor-pentatonic"
      // Option B (for 1:1 New Song): compose ORIGINAL singable 2-bar motifs using relative scale degrees:
      //   tokens: 1..7, ^1..^7 (high oct), _1.._7 (low oct), . (rest), - (sustain). Exactly 8 space-separated tokens per bar.
      // "source": "compose-from-motifs",
      // "register": { "min": "G4", "max": "E6", "center": "C5" },
      // "motifs": { "M_intro": ["<8 tokens bar1>", "<8 tokens bar2>"], "M_verse": ["<8 tokens bar1>", "<8 tokens bar2>"], "M_chorus": ["<8 tokens bar1>", "<8 tokens bar2>"] },
      // "plan": [ { "section": "intro", "seq": ["M_intro", "M_intro@cadence(half)"] }, { "section": "verse*", "seq": ["M_verse", "M_verse@vary(tail)", "M_verse@sequence(+1)", "M_verse@cadence(half)"] }, { "section": "chorus*", "seq": ["M_chorus", "M_chorus@sequence(-1)", "M_chorus@octaveUp", "M_chorus@cadence(authentic)"] }, { "section": "outro", "seq": ["M_intro@cadence(authentic)"] } ]
    },
    "texture": {
      "bySection": {
        "intro":   { "lh": { "role": "bass-arp", "pattern": "ballad-158" }, "rh": { "role": "melody", "density": "clean" } },
        "verse*":  { "lh": { "role": "bass-arp", "pattern": "ripple-8th" }, "rh": { "role": "melody", "density": "clean" } },
        "chorus*": { "lh": { "role": "bass-arp", "pattern": "rock-power" }, "rh": { "role": "melody+harmony", "density": "triad" } },
        "outro":   { "lh": { "role": "bass-arp", "pattern": "ballad-158" }, "rh": { "role": "melody", "density": "clean" } }
      }
      // LH patterns: "ballad-158" | "ripple-8th" | "chorus-octave" | "rock-power" | "rock-chug" | "guzheng-open" | "simple-arp3"
      // RH roles: "melody" (density: "clean") | "melody+harmony" (density: "dyad"|"triad"|"octave"|"pentatonic-open") | "comping" (pattern: "half-pad"|"quarter-drive"|"chorus-comp"|"live-syncopated")
    },
    "overrides": [ { "bar": 64, "action": "rolled-end", "ritFactor": 1.3 } ]
  }
}
CRITICAL RULES:
1. ALWAYS use "ir" (MusicIR v0.1). Omit dialects you don't need to change!
2. When keeping the original song's chords (e.g. Lyrical Rock, Fast Rock, Accompaniment), OMIT "ir.harmony" completely so the compiler preserves v1's exact sub-bar chords ("C | G", "F | G", etc.)!
3. When reharmonizing (Canon, 4536251, Chinese-wind), use Roman numerals + "clashPolicy": "soften-chord".
4. For 1:1 New Song, ALWAYS invent fresh, song-specific motifs in melody.motifs (with musical rests "." and sustains "-", NEVER robotic arpeggios!) and cover ALL sections in plan.
5. For accompaniment/comping versions, set rh.role = "comping" on Verse/Chorus and keep Intro/Interlude/Outro as rh.role = "melody".`;

  function extractJsonSafely(rawText) {
    let s = String(rawText || '').trim();
    const fence = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(s);
    if (fence) s = fence[1].trim();
    return JSON.parse(s);
  }

  async function callChatApi(cfg, messages) {
    const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.4,
        response_format: { type: 'json_object' },
        messages,
      }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`API ${res.status}: ${errText.slice(0, 180)}`);
    }
    const data = await res.json();
    const content = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!content) throw new Error('Empty response from LLM');
    return content;
  }

  const STRUCTURE_SYSTEM_PROMPT = `You are a master music theorist and song structure analyst.
You receive a song's complete 8-slot Step Grid (all bars B01..BNN) with preliminary section guesses.
Analyze the ACTUAL melodic repetition, register peaks (e.g. high chorus hooks), rests/cadences, and key/accidental shifts (modulations) to segment the song accurately.
Respond ONLY with a valid JSON object:
{
  "summary": "Brief musical structure analysis in 1 sentence (in Chinese)",
  "sections": [
    { "name": "Intro", "startBar": 1, "endBar": 4, "key": "C", "dynamic": "mp" },
    { "name": "Verse 1", "startBar": 5, "endBar": 18, "key": "C", "dynamic": "mp" },
    { "name": "Chorus 1", "startBar": 19, "endBar": 31, "key": "C", "dynamic": "f" }
  ]
}
RULES:
1. Sections MUST be contiguous and cover EVERY bar from 1 to totalBars with NO gaps and NO overlaps.
2. Detect repeated melodic hooks accurately (e.g. if bars 41-47 repeat the Chorus 1 melody, label them "Chorus 2", NOT "Verse 2"!).
3. Detect mid-song key modulations (e.g. D -> E) by setting "key" on modulated sections.
4. Valid dynamics: "pp", "p", "mp", "mf", "f", "ff".`;

  /**
   * Step 0: AI Musical Form & Modulation Analysis Pass.
   * Replaces naive percentage-based section slicing with real melody/register/key-aware segmentation.
   */
  async function analyzeSongStructureWithDeepSeek(baseSong) {
    const cfg = getConfig();
    if (!cfg.apiKey) return null;
    const t0 = Date.now();
    const ctx = buildFullScoreContext(baseSong, []);
    const messages = [
      { role: 'system', content: STRUCTURE_SYSTEM_PROMPT },
      {
        role: 'user',
        content: `SONG_META:\n${JSON.stringify(ctx.meta)}\n\nFULL_SCORE_8SLOT_GRID:\n${ctx.fullScoreCompactGrid}\n\nAnalyze the true musical sections, chorus repeats, and any key modulations across all ${baseSong.bars.length} bars.`,
      },
    ];
    const raw = await callChatApi(cfg, messages);
    const parsed = extractJsonSafely(raw);
    if (!parsed || !Array.isArray(parsed.sections) || parsed.sections.length === 0) return null;

    const total = baseSong.bars.length;
    const validDynamics = new Set(['pp', 'p', 'mp', 'mf', 'f', 'ff']);
    for (const sec of parsed.sections) {
      const s = Math.max(1, Math.min(total, Math.round(sec.startBar || 1)));
      const e = Math.max(s, Math.min(total, Math.round(sec.endBar || s)));
      const name = String(sec.name || 'Section').trim();
      const dyn = validDynamics.has(sec.dynamic) ? sec.dynamic : null;
      const key = sec.key ? String(sec.key).trim() : null;
      for (let i = s - 1; i < e; i++) {
        baseSong.bars[i].section = name;
        if (dyn) baseSong.bars[i].dynamic = dyn;
        if (key) baseSong.bars[i].key = key;
        baseSong.bars[i].cue = `${name} · Bar ${i + 1} (${baseSong.bars[i].chord})`;
      }
    }
    if (baseSong.history && baseSong.history[0] && baseSong.history[0].snapshot) {
      baseSong.history[0].snapshot.bars = JSON.parse(JSON.stringify(baseSong.bars));
      if (parsed.summary) {
        baseSong.history[0].assistantSummary += ` · AI 曲式分析: ${parsed.summary}`;
      }
      baseSong.history[0].trace = {
        model: cfg.model,
        latencyMs: Date.now() - t0,
        repaired: false,
        rawPatch: { structureAnalysis: parsed },
      };
    }
    return parsed;
  }

  /**
   * Builds cache-friendly, per-song stateful multi-turn messages for DeepSeek:
   *  - Stable prefix (System Prompt + Full Score Grid) maximizes DeepSeek Prefix Context Cache hits!
   *  - Recent sliding window (last 5 turns of this song) preserves multi-turn conversational memory.
   */
  async function requestDeepSeekPatch(song, userPrompt, turns, includeConversationHistory = false) {
    const cfg = getConfig();
    if (!cfg.apiKey) throw new Error('DeepSeek API Key not configured');

    const t0 = Date.now();
    const ctx = buildFullScoreContext(song, turns);
    const baseScoreMsg = `SONG_META:\n${JSON.stringify(ctx.meta)}\n\nFULL_SCORE_8SLOT_GRID:\n${ctx.fullScoreCompactGrid}`;
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: baseScoreMsg },
      { role: 'assistant', content: '{"status":"score_loaded","ready":true}' },
    ];

    if (includeConversationHistory && Array.isArray(turns) && turns.length > 1) {
      const recent = turns.slice(-5).filter(t => t && t.version > 1 && t.userPrompt);
      for (const t of recent) {
        messages.push({ role: 'user', content: `[History ${t.id}] ${t.userPrompt}` });
        const compactReply = {
          reply: t.assistantSummary || '',
          tags: t.tags || [],
          ...(t.trace && t.trace.rawPatch && t.trace.rawPatch.ir ? { ir: t.trace.rawPatch.ir } : {}),
        };
        messages.push({ role: 'assistant', content: JSON.stringify(compactReply) });
      }
    }

    messages.push({ role: 'user', content: `USER_REQUEST:\n${userPrompt}` });

    const attachTrace = (parsed, repaired) => {
      parsed._trace = {
        model: cfg.model,
        latencyMs: Date.now() - t0,
        promptChars: SYSTEM_PROMPT.length + baseScoreMsg.length + userPrompt.length,
        contextTurns: includeConversationHistory ? Math.min(5, Math.max(0, (turns || []).length - 1)) : 0,
        repaired,
        rawPatch: {
          reply: parsed.reply,
          tags: parsed.tags,
          baseVersionId: parsed.baseVersionId,
          ...(parsed.ir ? { ir: parsed.ir } : {}),
          ...(Array.isArray(parsed.ops) ? { ops: parsed.ops } : {}),
        },
      };
      return parsed;
    };

    const raw1 = await callChatApi(cfg, messages);
    try {
      const parsed = extractJsonSafely(raw1);
      if (parsed && typeof parsed === 'object' && (parsed.ir || Array.isArray(parsed.ops))) return attachTrace(parsed, false);
      throw new Error('Response JSON missing "ir" object or "ops" array');
    } catch (firstErr) {
      const repairMessages = [
        ...messages,
        { role: 'assistant', content: raw1 },
        { role: 'user', content: `Your previous output failed validation (${firstErr.message}). Return ONLY a valid JSON object with "reply", "tags", and "ir" object.` },
      ];
      const raw2 = await callChatApi(cfg, repairMessages);
      return attachTrace(extractJsonSafely(raw2), true);
    }
  }

  /**
   * Compiles a DeepSeek MusicIR v0.1 response into playable bars via PianoStudio.musicIR.
   */
  function applyMusicPatch(song, patch) {
    if (patch && patch.ir && PianoStudio.musicIR) {
      return PianoStudio.musicIR.compile(song, patch.ir);
    }
    return {
      bars: JSON.parse(JSON.stringify(song.bars)),
      bpm: song.bpm,
      theme: song.theme || 'studio-dark',
      chordTones: song.chordTones || {},
    };
  }

  /**
   * Computes key-aware diatonic chords & section bar numbers for any uploaded song
   * so DeepSeek receives exact harmonic targets for all 9 recipes.
   */
  function buildAuto9Recipes(baseSong) {
    const { pitchClassToSemitone, SEMITONE_TO_FLAT, SEMITONE_TO_SHARP } = PianoStudio.theory;
    const preferSharps = !!(baseSong && baseSong.keySignature && baseSong.keySignature.preferSharps);
    const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;
    const tonic = (baseSong && baseSong.keySignature && baseSong.keySignature.tonic) || 'C';
    const tSemi = pitchClassToSemitone(tonic) || 0;
    const deg = (iv) => names[(tSemi + iv) % 12];

    const I = deg(0);
    const II = deg(2);
    const III = deg(4);
    const IV = deg(5);
    const V = deg(7);
    const VI = deg(9);
    const VII = deg(11);

    const baseBpm = (baseSong && baseSong.bpm) || 72;
    const lyricalRockBpm = Math.min(108, Math.max(baseBpm + 4, Math.round(baseBpm * 1.12)));
    const fastRockBpm = Math.min(132, Math.max(94, Math.round(baseBpm * 1.55)));
    const chineseMinorBpm = Math.max(48, baseBpm - 4);
    const liveBandBpm = Math.min(116, Math.max(baseBpm + 4, Math.round(baseBpm * 1.15)));

    // Find first bar numbers of Intro, Verse, Chorus for 1:1 New Song prompt
    const bars = (baseSong && baseSong.bars) || [];
    const findStart = (re, fallback) => {
      const idx = bars.findIndex(b => re.test(b.section || ''));
      return idx >= 0 ? idx + 1 : fallback;
    };
    const verseStart = findStart(/verse/i, 5);
    const chorusStart = findStart(/chorus/i, Math.min(21, Math.max(9, Math.floor(bars.length / 3))));

    return [
      {
        label: '2 · Lyrical Rock',
        prompt: `使用 MusicIR v0.1 将 v1 改编为抒情摇滚八度变奏版：不要输出 harmony（保留 v1 原曲精确的半小节和弦进行）；form.bpm = ${lyricalRockBpm}, theme = "taipei-nocturne"；texture.bySection 中主歌/前奏/间奏左手用 ripple-8th、右手保持 melody clean，副歌（"chorus*" & "final*"）左手用 rock-power、右手 melody+harmony (triad)。`,
        fallbackStyle: 'rock-power',
      },
      {
        label: '3 · New Song (1:1)',
        prompt: `使用 MusicIR v0.1 创作 1:1 段落骨架对齐的同基因原创新歌（${tonic} 大调）：harmony 使用富有戏剧张力的流行和声进行（含半小节流动，如主歌 ["I | V/7","vi7 | iii/5","IVmaj7 | I/3","ii7 | V"]，副歌 ["IVmaj7","V","iii7","vi7","ii7","V","Iadd9","I"]，clashPolicy: "soften-chord"）；melody 必须使用 source: "compose-from-motifs"，结合原曲气质**完全原创** 3 组极具歌唱性、带呼吸休止(".")与长音("-")的 2 小节相对简谱动机（M_intro / M_verse / M_chorus），并用 plan 展开覆盖全曲所有段落（intro, verse*, inter*, chorus*, final*, outro）；texture 主歌 ballad-158，副歌 chorus-octave + triad，theme = "taipei-nocturne"。`,
        fallbackStyle: 'ballad-158',
      },
      {
        label: '4 · Fast Rock',
        prompt: `使用 MusicIR v0.1 改编为高燃疾风摇滚快版：不要输出 harmony（保留 v1 原曲精确的半小节和弦进行）；form.bpm = ${fastRockBpm}, theme = "taipei-nocturne"；全曲左手（"*"）用 rock-chug，副歌（"chorus*" & "final*"）右手用 melody+harmony (octave)。`,
        fallbackStyle: 'rock-chug',
      },
      {
        label: '5 · Pop 4536251',
        prompt: `使用 MusicIR v0.1 重配为流行标准进行：harmony.clashPolicy = "soften-chord"，主歌（"verse*"）用 ["I","vi7","IVmaj7","V"]，副歌（"chorus*" & "final*"）用 4536251 ["IVmaj7","V","iii7","vi7","ii7","V","Iadd9","I"]；全曲左手（"*"）用 ripple-8th，副歌右手 dyad。`,
        fallbackStyle: 'ripple-8th',
      },
      {
        label: '6 · Canon Variant',
        prompt: `使用 MusicIR v0.1 重配为丝滑卡农下行低音变体：harmony.clashPolicy = "soften-chord"，全曲（"*"）用 ["I","V/7","vi7","iii/5","IVmaj7","I/3","ii7","V"]，全曲左手 ballad-158，副歌右手 dyad。`,
        fallbackStyle: 'ballad-158',
      },
      {
        label: '7 · 中国风大调',
        prompt: `使用 MusicIR v0.1 改编为中国风大调五声版（宫调式）：melody.scaleSnap = "major-pentatonic"；harmony.clashPolicy = "soften-chord"，全曲（"*"）用 ["Iadd9","V6","vi7","iii7","IVmaj7","Iadd9","ii7","V6"]；全曲左手 guzheng-open，右手 melody+harmony (pentatonic-open)，theme = "taipei-nocturne"。`,
        fallbackStyle: 'guzheng-open',
      },
      {
        label: '8 · 中国风小调',
        prompt: `使用 MusicIR v0.1 改编为中国风小调五声悲情版（羽调式，关系小调）：form.bpm = ${chineseMinorBpm}, theme = "taipei-nocturne"；melody.scaleSnap = "minor-pentatonic"；harmony.clashPolicy = "soften-chord"，全曲（"*"）用 ["vi9","IVmaj7","V6","iii7","ii7","III7","vi7","V"]；全曲左手 guzheng-open，右手 melody+harmony (pentatonic-open)。`,
        fallbackStyle: 'guzheng-open',
      },
      {
        label: '9 · 舞台自弹自唱版',
        prompt: `使用 MusicIR v0.1 制作舞台自弹自唱纯伴奏版：不要输出 harmony（保留 v1 原曲精确的半小节和弦进行）；texture.bySection 中前奏/间奏/尾奏（intro, inter*, outro）左手 ballad-158、右手 melody (clean)；主歌（verse*）左手 ballad-158、右手 comping (half-pad)；副歌（chorus*, final*）左手 ballad-158、右手 comping (chorus-comp)。`,
        fallbackStyle: 'ballad-158',
      },
      {
        label: '10 · 现场乐队伴奏版',
        prompt: `使用 MusicIR v0.1 制作 Livehouse 现场乐队摇滚纯伴奏版：不要输出 harmony（保留 v1 原曲精确的半小节和弦进行）；form.bpm = ${liveBandBpm}, theme = "taipei-nocturne"；texture.bySection 中前奏/间奏/尾奏（intro, inter*, outro）左手 ballad-158、右手 melody (clean)；主歌（verse*）左手 ripple-8th、右手 comping (quarter-drive)；副歌（chorus*, final*）左手 rock-power、右手 comping (live-syncopated)。`,
        fallbackStyle: 'rock-power',
      },
    ];
  }

  /**
   * Automatically generates v2..v10 in parallel (concurrency=3) using the user's BYOK DeepSeek.
   * Calls onVariantReady(recipeIndex, result) as each finishes so UI updates live in strict v2..v10 order!
   */
  async function generate9VariantsWithDeepSeek(baseSong, onVariantReady, onProgress) {
    const recipes = buildAuto9Recipes(baseSong);
    const total = recipes.length;
    let completed = 0;
    const queue = recipes.map((recipe, idx) => ({ recipe, idx }));

    const worker = async () => {
      while (queue.length > 0) {
        const job = queue.shift();
        if (!job) break;
        const { recipe, idx } = job;
        try {
          const patch = await requestDeepSeekPatch(baseSong, recipe.prompt, baseSong.history);
          const { bars, bpm, theme, chordTones } = applyMusicPatch(baseSong, patch);
          completed++;
          if (onProgress) onProgress(completed, total, recipe.label);
          if (onVariantReady) {
            onVariantReady(idx, {
              timestamp: recipe.label,
              userPrompt: recipe.prompt,
              assistantSummary: patch.reply || `DeepSeek arranged ${recipe.label}.`,
              tags: ['deepseek-auto', ...(Array.isArray(patch.tags) ? patch.tags : [])],
              bars,
              bpm,
              theme,
              chordTones,
              trace: patch._trace || null,
            });
          }
        } catch (err) {
          completed++;
          if (onProgress) onProgress(completed, total, recipe.label);
          const fallbackBars = PianoStudio.lhTransforms
            ? PianoStudio.lhTransforms.applyToBars(baseSong.bars, baseSong, recipe.fallbackStyle)
            : baseSong.bars;
          if (onVariantReady) {
            onVariantReady(idx, {
              timestamp: recipe.label,
              userPrompt: recipe.prompt,
              assistantSummary: `DeepSeek fallback (${err.message.slice(0, 80)}) — applied local ${recipe.fallbackStyle}.`,
              tags: ['fallback', recipe.fallbackStyle],
              bars: fallbackBars,
              bpm: baseSong.bpm,
              theme: baseSong.theme || 'studio-dark',
            });
          }
        }
      }
    };

    const concurrency = 3;
    await Promise.all(Array.from({ length: concurrency }, () => worker()));
  }

  /**
   * Skill + Browser-Native MCP Tool-Calling Agent Loop for DeepSeek (BYOK).
   * Replaces brittle one-shot compiler prompts with an interactive tool loop:
   *   Inspect -> Compose/Arrange -> Lint -> Fix -> Persist to IndexedDB.
   */
  async function runAgentTurnWithSkillAndTools(app, userPrompt, onStatus) {
    const cfg = getConfig();
    if (!cfg.apiKey) {
      throw new Error('Please configure your DeepSeek API Key first.');
    }
    if (!PianoStudio.mcpTools) {
      throw new Error('Studio MCP tools module is not loaded.');
    }

    const endpoint = `${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`;
    const tools = PianoStudio.mcpTools.getToolDefinitions();
    const messages = [
      { role: 'system', content: PianoStudio.mcpTools.ARRANGER_SKILL_PROMPT },
    ];

    // Include compact recent chat turns for multi-turn continuity
    const turns = app && app.historyManager ? app.historyManager.getTurns() : [];
    turns.slice(-6).forEach(t => {
      if (t.userPrompt) messages.push({ role: 'user', content: String(t.userPrompt).slice(0, 300) });
      if (t.assistantSummary) {
        messages.push({ role: 'assistant', content: `[${t.id} · ${t.timestamp || ''}] ${String(t.assistantSummary).slice(0, 300)}` });
      }
    });
    messages.push({ role: 'user', content: userPrompt });

    const toolLog = [];
    let finalReply = '';
    const MAX_ROUNDS = 14;

    for (let round = 0; round < MAX_ROUNDS; round++) {
      if (onStatus) onStatus(round === 0 ? 'Thinking with Arranger Skill…' : `Tool step ${round + 1}…`);

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.apiKey}`,
        },
        body: JSON.stringify({
          model: cfg.model || 'deepseek-chat',
          temperature: 0.45,
          tools,
          tool_choice: 'auto',
          messages,
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        throw new Error(`API HTTP ${res.status}: ${errText.slice(0, 180)}`);
      }

      const data = await res.json();
      const msg = data.choices && data.choices[0] && data.choices[0].message;
      if (!msg) throw new Error('Empty response from DeepSeek API.');

      messages.push(msg);

      const toolCalls = Array.isArray(msg.tool_calls) ? msg.tool_calls : [];
      if (toolCalls.length === 0) {
        finalReply = (msg.content || '').trim();
        break;
      }

      for (const tc of toolCalls) {
        const fnName = tc.function && tc.function.name;
        let parsedArgs = {};
        try {
          parsedArgs = tc.function && tc.function.arguments ? JSON.parse(tc.function.arguments) : {};
        } catch (e) {
          parsedArgs = {};
        }

        const labelHint = parsedArgs.label || parsedArgs.title || parsedArgs.versionId || '';
        if (onStatus) onStatus(`🔧 ${fnName}${labelHint ? ` (${labelHint})` : ''}…`);

        const result = await PianoStudio.mcpTools.executeTool(app, fnName, parsedArgs);
        toolLog.push({ tool: fnName, label: labelHint, ok: !!result.ok, saved: !!result.savedToIndexedDB });

        messages.push({
          role: 'tool',
          tool_call_id: tc.id,
          content: JSON.stringify(result),
        });
      }
    }

    return {
      reply: finalReply || 'Done! All changes have been applied and saved to IndexedDB.',
      toolLog,
    };
  }

  PianoStudio.byok = {
    getConfig,
    saveConfig,
    isConfigured,
    laneToStepGrid,
    stepGridToLane,
    buildFullScoreContext,
    analyzeSongStructureWithDeepSeek,
    requestDeepSeekPatch,
    applyMusicPatch,
    buildAuto9Recipes,
    generate9VariantsWithDeepSeek,
    runAgentTurnWithSkillAndTools,
  };
})(window);
