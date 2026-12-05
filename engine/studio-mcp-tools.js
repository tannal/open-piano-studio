(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  // Embedded copy of skills/piano-arranger-10v/SKILL.md (synced v2 — 14-variant + Practice Ladder + Multi-Stem)
  const ARRANGER_SKILL_PROMPT = `You are an elite concert pianist, Mandopop/ballad arranger, and interactive music studio agent inside Open Piano Studio.
You operate via browser-native MCP tools that directly inspect, compose, arrange, lint, and persist songs & chat transcripts to IndexedDB.

## Core Agentic Workflow
1. INSPECT FIRST: Call \`get_song_overview\` (and \`read_bars\` on key sections) before arranging or answering detailed score questions. If sections look mislabeled, call \`set_song_structure\`.
2. COMPOSE / ARRANGE:
   - For "14 variants" (or "10 variants"): Call \`create_variant\` one variant at a time so every paid variant is immediately saved to IndexedDB and visible in the UI.
   - For a brand-new original song: Call \`create_new_song\` with complete musical form (Intro, Verse, Chorus, Outro — 16–32 bars, singable stepwise melodies, clear chord progressions).
   - For targeted edits: Call \`create_variant\` (to branch cleanly like Git) or \`update_bars\` (for surgical bar fixes).
   - For pure music theory Q&A, chord explanations, or practice advice: Answer clearly in the user's language (your full reply is persisted to IndexedDB).
3. SELF-AUDIT & FIX: Call \`lint_version\` after creating/editing. Aim for Grade S (95–100): 100% Bass Match, 0 Minor-3rd Clashes, 0 Strong-Beat Melody Clashes, 0 Hand-Span Violations. If clashes exist, call \`update_bars\` to fix them.

## Canonical 14-Variant Playbook
- v2: Arena / Lyrical Rock Ballad (+4-8 BPM, taipei-nocturne): Verse \`ripple\`, Chorus/Bridge \`rock-power\` + RH \`triad\`, \`breathRestOnLastBar: true\` on pre-chorus Verses.
- v3: 1:1 Original New Song (same key & section skeleton): Use \`barEdits\` to write a fresh, singable original melody over the song's harmonic skeleton, with a memorable new title.
- v4: Fast Pop-Rock (+18-24 BPM, taipei-nocturne): Full-song \`rock-chug\` LH + Chorus RH \`octave\`.
- v5: Pop 1645 + 4536251 (original BPM, studio-dark): Reharmonize Verse to I-vi-IV-V and Chorus to IV-V-iii-vi-ii-V-I with \`softenClashes: true\` + \`ripple\` LH.
- v6: Canon Nocturne (-4-6 BPM, studio-dark): Descending Canon chords (I, V/7, vi7, iii/5, IV, I/3, ii7, V) + \`ballad\` LH + \`softenClashes: true\`.
- v7: Chinese Major Pentatonic (宫调古风): \`snapPentatonic: true\`, \`guzheng\` LH, \`penta-open\` RH, \`softenClashes: true\`.
- v8: Chinese Minor Melancholic (羽调断肠, -4-8 BPM, taipei-nocturne): Relative minor chords (vi9, IVmaj7, V6, iii7, ii7, III7), \`snapPentatonic: true\`, \`guzheng\` LH, \`penta-open\` RH.
- v9: Stage Self-Accompany (舞台自弹自唱): \`preserveHook: true\` on Intro/Interlude/Outro; vocal sections use \`ballad\` LH + \`comping-stage\` RH (4-bar Guide-Tone Top-Voice Arc).
- v10: Livehouse Band Comping (现场乐队伴奏, +8-10 BPM, taipei-nocturne): \`preserveHook: true\` on Intro/Interlude/Outro; Verse \`ripple\` + \`comping-live\`, Chorus \`rock-power\` + \`comping-live\`, \`breathRestOnLastBar: true\` on Verses.
- v11: 练琴① 左手单音 + 右手单音 (~92% BPM): LH \`root-only\` (beat 0 bass root only) + RH \`clean\` single-note melody.
- v12: 练琴② 左手 1-5-1 万能骨架 (original BPM): LH \`1-5-1\` (root-5th-octave) + RH \`clean\` single-note melody.
- v13: 练琴③ 左手自动挡 + 右手补和弦 (original BPM): LH \`1-5-1\` + RH \`dyad\` (Verse) / \`triad\` (Chorus) on strong beats.
- v14: 练琴④ 左手加密织体（半拍流动）(original BPM): LH \`ripple\` (8th-note flow) + RH \`dyad\` / \`triad\`.

## Musical Rules
- Sharp keys (G, D, A, E, B) -> spell with #; Flat keys (F, Bb, Eb, Ab, Db) -> spell with b. Respect mid-song modulations (\`bar.key\`).
- 8-slot bar grid: beat = 0..7 (eighth notes, supports \`.5\` 16th-note subdivisions in v1), dur = 1..8.
- Sub-bar chords use "Chord1 | Chord2" (beat 0 and beat 4).
- Always confirm to the user what was created, its Linter score, and that it has been saved to IndexedDB.`;

  // --- Helper: Persist any song (uploaded OR built-in with local edits) to IndexedDB ---
  async function persistCurrentSongToIndexedDB(app) {
    if (!app || !app.song || !PianoStudio.songStore) return false;
    try {
      const base = PianoStudio.songs[app.song.id] || app.song;
      const turns = app.historyManager ? app.historyManager.getTurns() : (base.history || []);
      const toSave = {
        ...base,
        bars: app.song.bars,
        bpm: app.song.bpm,
        theme: app.song.theme,
        chordTones: app.song.chordTones || base.chordTones || {},
        history: turns,
        hasLocalCreations: true,
        updatedAt: Date.now(),
      };
      PianoStudio.songs[toSave.id] = toSave;
      await PianoStudio.songStore.saveSong(toSave);
      return true;
    } catch (e) {
      console.warn('[MCP Tools] IndexedDB persist failed:', e);
      return false;
    }
  }

  // --- Pianistic Texture Helpers for Browser MCP Execution ---
  function getScalePitchClasses(tonic, preferSharps) {
    const { pitchClassToSemitone } = PianoStudio.theory;
    const t = pitchClassToSemitone(tonic) || 0;
    return [0, 2, 4, 5, 7, 9, 11].map(iv => (t + iv) % 12);
  }

  function getPentaPitchClasses(tonic) {
    const { pitchClassToSemitone } = PianoStudio.theory;
    const t = pitchClassToSemitone(tonic) || 0;
    return [0, 2, 4, 7, 9].map(iv => (t + iv) % 12);
  }

  function noteMidi(n) {
    const p = PianoStudio.theory.parseNote(n);
    return p ? p.midi : null;
  }

  function activeChordAt(chordSpec, beat) {
    const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2 && beat >= 4) return parts[1];
    return parts[0] || 'C';
  }

  function makeLhForBar(chordSpec, style, prevBassMidi, tonic, preferSharps) {
    const { parseChordSymbol, pickBassMidi, midiToNote } = PianoStudio.theory;
    const scalePcs = getScalePitchClasses(tonic, preferSharps);
    const fmt = (m) => midiToNote(m, preferSharps);

    const buildHalf = (ch, offset, pBass) => {
      const parsed = parseChordSymbol(ch);
      const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, pBass) : pBass;
      const semis = parsed ? parsed.chordSemis : [0, 4, 7];
      const pickIv = (ivs, fb) => {
        for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return fmt(bassMidi + iv);
        return fmt(bassMidi + fb);
      };
      const root = fmt(bassMidi);
      const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
      const oct = fmt(bassMidi + 12);
      if (style === 'root-only') {
        return { bassMidi, events: [{ note: root, beat: offset, dur: 4 }] };
      }
      if (style === '1-5-1') {
        return { bassMidi, events: [
          { note: root, beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 1 }, { note: oct, beat: offset + 3, dur: 1 },
        ] };
      }
      if (style === 'rock-chug') {
        return { bassMidi, events: [
          { notes: [root, fifth], beat: offset, dur: 1 }, { note: fifth, beat: offset + 1, dur: 1 },
          { note: oct, beat: offset + 2, dur: 1 }, { note: fifth, beat: offset + 3, dur: 1 },
        ] };
      }
      if (style === 'rock-power' || style === 'chorus-oct') {
        return { bassMidi, events: [
          { notes: [root, oct], beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 1 }, { note: oct, beat: offset + 3, dur: 1 },
        ] };
      }
      if (style === 'ripple') {
        return { bassMidi, events: [
          { note: root, beat: offset, dur: 1 }, { note: fifth, beat: offset + 1, dur: 1 },
          { note: oct, beat: offset + 2, dur: 1 }, { note: fifth, beat: offset + 3, dur: 1 },
        ] };
      }
      return { bassMidi, events: [
        { note: root, beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 1 }, { note: oct, beat: offset + 3, dur: 1 },
      ] };
    };

    const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const h1 = buildHalf(parts[0], 0, prevBassMidi);
      const h2 = buildHalf(parts[1], 4, h1.bassMidi);
      return { bassMidi: h2.bassMidi, lh: [...h1.events, ...h2.events] };
    }

    const parsed = parseChordSymbol(parts[0] || 'C');
    const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
    const semis = parsed ? parsed.chordSemis : [0, 4, 7];
    const pickIv = (ivs, fb) => {
      for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return fmt(bassMidi + iv);
      return fmt(bassMidi + fb);
    };
    const root = fmt(bassMidi);
    const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
    const oct = fmt(bassMidi + 12);
    const tenth = parsed && parsed.isSlash ? pickIv([15, 16, 17, 14, 12], 15) : pickIv([15, 16, 14, 17], 16);
    const ninth = pickIv([14, 15, 16, 12], 14);
    const diatonicUp = [14, 15, 16, 17].find(iv => scalePcs.includes((bassMidi + iv) % 12)) || 14;

    if (style === 'root-only') {
      return { bassMidi, lh: [{ note: root, beat: 0, dur: 8 }] };
    }
    if (style === '1-5-1') {
      return { bassMidi, lh: [
        { note: root, beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 },
        { note: oct, beat: 4, dur: 4 },
      ] };
    }
    if (style === 'rock-chug') {
      return { bassMidi, lh: [
        { notes: [root, fifth], beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
        { note: oct, beat: 2, dur: 1 }, { note: fifth, beat: 3, dur: 1 },
        { notes: [root, fifth], beat: 4, dur: 1 }, { note: fifth, beat: 5, dur: 1 },
        { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 },
      ] };
    }
    if (style === 'rock-power') {
      return { bassMidi, lh: [
        { notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 }, { note: oct, beat: 3, dur: 1 },
        { notes: [root, fifth], beat: 4, dur: 2 }, { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 },
      ] };
    }
    if (style === 'chorus-oct') {
      return { bassMidi, lh: [
        { notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 },
        { note: oct, beat: 4, dur: 2 }, { note: tenth, beat: 6, dur: 2 },
      ] };
    }
    if (style === 'guzheng') {
      return { bassMidi, lh: [
        { note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
        { note: oct, beat: 2, dur: 2 }, { note: fmt(bassMidi + diatonicUp), beat: 4, dur: 2 },
        { note: oct, beat: 6, dur: 2 },
      ] };
    }
    if (style === 'ripple') {
      return { bassMidi, lh: [
        { note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
        { note: oct, beat: 2, dur: 1 }, { note: ninth, beat: 3, dur: 1 },
        { note: tenth, beat: 4, dur: 1 }, { note: oct, beat: 5, dur: 1 },
        { note: fifth, beat: 6, dur: 1 }, { note: oct, beat: 7, dur: 1 },
      ] };
    }
    return { bassMidi, lh: [
      { note: root, beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 },
      { note: oct, beat: 4, dur: 2 }, { note: tenth, beat: 6, dur: 2 },
    ] };
  }

  function softenChordForMelody(chordSpec, rh, tonic, preferSharps) {
    const { parseChordSymbol, midiToNote, getItemNotes } = PianoStudio.theory;
    const fmtName = (semi) => midiToNote(60 + semi, preferSharps).replace(/\d+$/, '');
    const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);

    const fixOne = (ch, bMin, bMax) => {
      const parsed = parseChordSymbol(ch);
      if (!parsed) return ch;
      const strong = (rh || []).filter(it => (it.beat || 0) >= bMin && (it.beat || 0) < bMax && ((it.beat || 0) % 2 === 0));
      const clashes = (cand) => {
        const cp = parseChordSymbol(cand);
        if (!cp) return true;
        return strong.some(it => getItemNotes(it).some(n => {
          const m = noteMidi(n);
          if (m == null) return false;
          const pc = ((m % 12) + 12) % 12;
          return cp.chordSemis.some(c => { const d = Math.abs(pc - c); return Math.min(d, 12 - d) === 1; });
        }));
      };
      if (!clashes(ch)) return ch;
      const rn = fmtName(parsed.rootSemi);
      const bn = fmtName(parsed.bassSemi);
      const bass = parsed.isSlash ? '/' + bn : '';
      const tSemi = PianoStudio.theory.pitchClassToSemitone(tonic) || 0;
      const I = fmtName(tSemi), IV = fmtName((tSemi + 5) % 12), V = fmtName((tSemi + 7) % 12), vi = fmtName((tSemi + 9) % 12), ii = fmtName((tSemi + 2) % 12);
      const cands = [
        ...(parsed.isMinor ? [`${rn}m7${bass}`, `${rn}sus4${bass}`, `${rn}sus2${bass}`] : [`${rn}sus4${bass}`, `${rn}sus2${bass}`]),
        `${I}/${bn}`, `${IV}/${bn}`, `${V}/${bn}`, `${vi}m/${bn}`,
        I, IV, `${ii}m7`, V, `${vi}m7`, `${V}sus4`, `${I}sus2`,
      ];
      for (const c of cands) {
        const clean = c.includes('/') && c.split('/')[0].replace(/m|7|sus\d/g, '') === c.split('/')[1] ? c.split('/')[0] : c;
        if (!clashes(clean)) return clean;
      }
      return ch;
    };
    return parts.length >= 2 ? `${fixOne(parts[0], 0, 4)} | ${fixOne(parts[1], 4, 8)}` : fixOne(parts[0], 0, 8);
  }

  function transformRhForBar(rh, chordSpec, style, tonic, preferSharps, phrasePos, isChorus) {
    const { midiToNote, getChordSemitones, buildAccompanyPad, getItemNotes } = PianoStudio.theory;
    const fmt = (m) => midiToNote(m, preferSharps);
    const penta = getPentaPitchClasses(tonic);

    if (style === 'comping-stage' || style === 'comping-live') {
      const arc = style === 'comping-live'
        ? (isChorus ? [76, 79, 81, 78] : [71, 74, 72, 71])
        : (isChorus ? [76, 79, 78, 76] : [71, 74, 76, 74]);
      const targetTop = arc[phrasePos % 4];
      const padAt = (beat, dur, delta = 0) => ({
        notes: buildAccompanyPad(activeChordAt(chordSpec, beat), targetTop + delta, { preferSharps, minMidi: 60, maxMidi: 83 }),
        beat, dur,
      });
      if (style === 'comping-live' && isChorus) {
        return [padAt(0, 2), padAt(2, 1, 2), padAt(3, 1, 0), padAt(4, 2, 2), padAt(6, 1, 3), padAt(7, 1, 0)];
      }
      if (style === 'comping-live') {
        return [padAt(0, 3), padAt(3, 1, 2), padAt(4, 2, 0), padAt(6, 2, phrasePos === 3 ? 2 : -1)];
      }
      if (isChorus) {
        return [padAt(0, 2), padAt(2, 2, 2), padAt(4, 2, 0), padAt(6, 2, phrasePos === 3 ? 3 : -2)];
      }
      const evs = [padAt(0, 4), padAt(4, 4, 0)];
      if (phrasePos === 3) {
        const fill = padAt(6, 2, 2).notes;
        evs[1] = padAt(4, 2, 0);
        evs.push({ note: fill[fill.length - 1], beat: 6, dur: 2 });
      }
      return evs;
    }

    if (!rh || !rh.length) return [];
    return rh.map((it, idx) => {
      const midis = getItemNotes(it).map(noteMidi).filter(m => m != null);
      if (!midis.length) return it;
      const top = Math.max(...midis);
      const isStrong = (it.beat === 0 || it.beat === 4) || idx === 0;
      const semis = getChordSemitones(activeChordAt(chordSpec, it.beat || 0));

      if (style === 'clean' || !isStrong) return { ...it, note: fmt(top), notes: undefined };
      if (style === 'octave') return { ...it, note: undefined, notes: [fmt(top - 12), fmt(top)] };
      if (style === 'penta-open') {
        const below = [top - 7, top - 5, top - 12].find(m => m >= 55 && penta.includes(((m % 12) + 12) % 12));
        return below ? { ...it, note: undefined, notes: [fmt(below), fmt(top)] } : { ...it, note: fmt(top), notes: undefined };
      }
      if (style === 'triad') {
        const cands = [];
        for (let m = top - 3; m >= top - 10; m--) if (semis.includes(((m % 12) + 12) % 12)) cands.push(m);
        const picked = cands.slice(0, 2).reverse().concat([top]);
        return picked.length >= 2 ? { ...it, note: undefined, notes: picked.map(fmt) } : { ...it, note: fmt(top), notes: undefined };
      }
      const below = [top - 3, top - 4, top - 5, top - 7, top - 8, top - 9].find(m => semis.includes(((m % 12) + 12) % 12));
      return below ? { ...it, note: undefined, notes: [fmt(below), fmt(top)] } : { ...it, note: fmt(top), notes: undefined };
    });
  }

  function snapRhPentatonic(rh, tonic, preferSharps) {
    const { midiToNote, getItemNotes } = PianoStudio.theory;
    const penta = getPentaPitchClasses(tonic);
    let prev = null;
    return (rh || []).map(it => {
      const midis = getItemNotes(it).map(noteMidi).filter(m => m != null);
      if (!midis.length) return it;
      const top = Math.max(...midis);
      let best = top, bestDist = 99;
      for (let d = -2; d <= 2; d++) {
        const cand = top + d;
        if (penta.includes(((cand % 12) + 12) % 12)) {
          const score = Math.abs(d) + (prev != null && cand === prev ? 0.45 : 0);
          if (score < bestDist) { bestDist = score; best = cand; }
        }
      }
      prev = best;
      return { ...it, note: midiToNote(best, preferSharps), notes: undefined };
    });
  }

  // --- MCP Tool Definitions (OpenAI / DeepSeek Function Calling Compatible) ---
  function getToolDefinitions() {
    return [
      {
        type: 'function',
        function: {
          name: 'get_song_overview',
          description: 'Inspect the currently loaded song: title, key signature, BPM, total bars, section map, and all existing versions with Music Linter health scores.',
          parameters: { type: 'object', properties: {}, required: [] },
        },
      },
      {
        type: 'function',
        function: {
          name: 'read_bars',
          description: 'Read exact bars (chord, section, RH melody, LH accompaniment) from the current song or a specific version.',
          parameters: {
            type: 'object',
            properties: {
              startBar: { type: 'integer', description: '1-based start bar number' },
              endBar: { type: 'integer', description: '1-based end bar number (inclusive, max 24 bars per call)' },
              versionId: { type: 'string', description: 'Optional version id like "v1". Defaults to active version.' },
            },
            required: ['startBar', 'endBar'],
          },
        },
      },
      {
        type: 'function',
        function: {
          name: 'set_song_structure',
          description: 'Label true musical sections (Intro, Verse 1, Chorus 1, Interlude, Bridge, Final Chorus, Outro) on the current song and save to IndexedDB.',
          parameters: {
            type: 'object',
            properties: {
              sections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    startBar: { type: 'integer' },
                    endBar: { type: 'integer' },
                    dynamic: { type: 'string', enum: ['pp', 'p', 'mp', 'mf', 'f', 'ff'] },
                  },
                  required: ['name', 'startBar', 'endBar'],
                },
              },
            },
            required: ['sections'],
          },
        },
      },
      {
        type: 'function',
        function: {
          name: 'create_variant',
          description: 'Create and commit a new playable version (v2..v10+) on the current song, immediately updating the browser UI and saving to IndexedDB so paid API tokens are never lost.',
          parameters: {
            type: 'object',
            properties: {
              label: { type: 'string', description: 'Short version title, e.g. "2 · Arena Rock Ballad" or "6 · Canon Nocturne"' },
              summary: { type: 'string', description: 'Concise musical summary shown in the chatbox' },
              bpm: { type: 'integer', description: 'Optional new BPM' },
              theme: { type: 'string', enum: ['studio-dark', 'taipei-nocturne'] },
              baseVersionId: { type: 'string', description: 'Base version to branch from (default "v1")' },
              tags: { type: 'array', items: { type: 'string' } },
              transposeSemitones: { type: 'integer', description: 'Optional transposition in semitones (-6..+6)' },
              sectionTransforms: {
                type: 'array',
                description: 'Ordered rules matching sections by regex (e.g. "Chorus|Bridge", "Verse", ".*")',
                items: {
                  type: 'object',
                  properties: {
                    sectionMatch: { type: 'string', description: 'Regex string matching section name, e.g. "Chorus|Bridge", "Verse", "Intro|Outro", ".*"' },
                    lhStyle: { type: 'string', enum: ['keep', 'root-only', '1-5-1', 'ballad', 'ripple', 'rock-power', 'rock-chug', 'chorus-oct', 'guzheng'] },
                    rhStyle: { type: 'string', enum: ['keep', 'clean', 'dyad', 'triad', 'octave', 'penta-open', 'comping-stage', 'comping-live'] },
                    chordProgression: { type: 'array', items: { type: 'string' }, description: 'Optional repeating chord array for bars in this section (e.g. ["G","D/F#","Em7","Bm/D","C","G/B","Am7","D"])' },
                    softenClashes: { type: 'boolean', description: 'Automatically soften strong-beat melody/chord clashes' },
                    snapPentatonic: { type: 'boolean', description: 'Contour-preserving pentatonic snap for Chinese-style variants' },
                    breathRestOnLastBar: { type: 'boolean', description: 'Drop LH on beats 6-7 of the last bar of this section for dramatic breath' },
                    preserveHook: { type: 'boolean', description: 'Keep original RH hook intact (useful for Intro/Interlude/Outro in comping variants)' },
                  },
                  required: ['sectionMatch'],
                },
              },
              barEdits: {
                type: 'array',
                description: 'Optional exact per-bar overrides (e.g. for composing a 1:1 original new song melody or fixing specific bars)',
                items: {
                  type: 'object',
                  properties: {
                    barNumber: { type: 'integer' },
                    chord: { type: 'string' },
                    dynamic: { type: 'string' },
                    rh: { type: 'array', items: { type: 'object' } },
                    lh: { type: 'array', items: { type: 'object' } },
                  },
                  required: ['barNumber'],
                },
              },
            },
            required: ['label', 'summary'],
          },
        },
      },
      {
        type: 'function',
        function: {
          name: 'create_new_song',
          description: 'Compose and register a brand-new original piano song from scratch, load it live in the studio, and save it permanently to IndexedDB.',
          parameters: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              artist: { type: 'string' },
              subtitle: { type: 'string' },
              tonic: { type: 'string', description: 'Key tonic, e.g. "G", "C", "Db", "Eb", "F", "D", "A", "E", "B"' },
              bpm: { type: 'integer' },
              theme: { type: 'string', enum: ['studio-dark', 'taipei-nocturne'] },
              bars: {
                type: 'array',
                description: 'Full list of bars (16-32+ bars). If lh is omitted on a bar, clean voice-led ballad LH is generated automatically from chord.',
                items: {
                  type: 'object',
                  properties: {
                    section: { type: 'string' },
                    chord: { type: 'string' },
                    dynamic: { type: 'string' },
                    lhStyle: { type: 'string', enum: ['ballad', 'ripple', 'rock-power', 'rock-chug', 'guzheng'] },
                    rh: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          note: { type: 'string' },
                          notes: { type: 'array', items: { type: 'string' } },
                          beat: { type: 'integer' },
                          dur: { type: 'integer' },
                        },
                      },
                    },
                    lh: { type: 'array', items: { type: 'object' } },
                  },
                  required: ['section', 'chord', 'rh'],
                },
              },
            },
            required: ['title', 'tonic', 'bpm', 'bars'],
          },
        },
      },
      {
        type: 'function',
        function: {
          name: 'update_bars',
          description: 'Surgically edit specific bars of a version (e.g. fix Linter clashes, change chords, add breath rests) and immediately persist to IndexedDB.',
          parameters: {
            type: 'object',
            properties: {
              versionId: { type: 'string', description: 'Target version id (defaults to active version)' },
              edits: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    barNumber: { type: 'integer' },
                    chord: { type: 'string' },
                    dynamic: { type: 'string' },
                    lhStyle: { type: 'string', enum: ['root-only', '1-5-1', 'ballad', 'ripple', 'rock-power', 'rock-chug', 'chorus-oct', 'guzheng'] },
                    breathRest: { type: 'boolean', description: 'Drop LH beats 6-7 for breath' },
                    rh: { type: 'array', items: { type: 'object' } },
                    lh: { type: 'array', items: { type: 'object' } },
                  },
                  required: ['barNumber'],
                },
              },
            },
            required: ['edits'],
          },
        },
      },
      {
        type: 'function',
        function: {
          name: 'lint_version',
          description: 'Run the deterministic Music Linter on a version to audit Bass Match %, Minor 3rd Clashes, Strong-Beat Melody Clashes, Hand-Span Violations, and Voice-Leading Jump.',
          parameters: {
            type: 'object',
            properties: {
              versionId: { type: 'string', description: 'Version id like "v2" (defaults to active version)' },
            },
            required: [],
          },
        },
      },
    ];
  }

  // --- Structured Argument Validation for MCP Tools ---
  function validateToolArgs(toolName, args) {
    if (!args || typeof args !== 'object') {
      return { ok: false, error: 'Tool arguments must be a JSON object.' };
    }
    if (toolName === 'read_bars') {
      if (typeof args.startBar !== 'number' || typeof args.endBar !== 'number') {
        return { ok: false, error: 'read_bars requires integer startBar and endBar (1-based).', hint: 'Example: {"startBar": 1, "endBar": 16}' };
      }
    }
    if (toolName === 'set_song_structure') {
      if (!Array.isArray(args.sections) || args.sections.length === 0) {
        return { ok: false, error: 'set_song_structure requires a non-empty sections array.' };
      }
    }
    if (toolName === 'create_variant') {
      if (!args.label || typeof args.label !== 'string') {
        return { ok: false, error: 'create_variant requires a non-empty string "label".' };
      }
      if (!args.summary || typeof args.summary !== 'string') {
        return { ok: false, error: 'create_variant requires a non-empty string "summary".' };
      }
    }
    if (toolName === 'create_new_song') {
      if (!args.title || !Array.isArray(args.bars) || args.bars.length === 0) {
        return { ok: false, error: 'create_new_song requires "title" and a non-empty "bars" array.' };
      }
    }
    if (toolName === 'update_bars') {
      if (!Array.isArray(args.edits) || args.edits.length === 0) {
        return { ok: false, error: 'update_bars requires a non-empty "edits" array with barNumber.' };
      }
    }
    return { ok: true };
  }

  // --- MCP Tool Executor (Runs Directly Inside Browser Against Live Studio State) ---
  async function executeTool(app, toolName, args = {}) {
    if (!app || !app.song) return { ok: false, error: 'No song loaded in Studio.' };
    const validation = validateToolArgs(toolName, args);
    if (!validation.ok) return validation;
    const { transposeChordSymbol, midiToNote, chordPitchClasses, getItemNotes } = PianoStudio.theory;
    const tonic = (app.song.keySignature && app.song.keySignature.tonic) || 'C';
    const preferSharps = !!(app.song.keySignature && app.song.keySignature.preferSharps);

    if (toolName === 'get_song_overview') {
      const turns = app.historyManager ? app.historyManager.getTurns() : [];
      const versions = turns.map(t => {
        const l = PianoStudio.linter && t.snapshot ? PianoStudio.linter.lintBars(t.snapshot.bars, app.song) : null;
        return {
          id: t.id,
          label: t.timestamp,
          bpm: t.snapshot ? t.snapshot.bpm : app.song.bpm,
          grade: l ? `${l.grade} (${l.healthScore})` : 'n/a',
        };
      });
      return {
        ok: true,
        id: app.song.id,
        title: app.song.title,
        artist: app.song.artist || '',
        tonic,
        preferSharps,
        bpm: app.song.bpm,
        totalBars: app.song.bars.length,
        sections: app.sections.map(s => ({ name: s.name, startBar: s.startIdx + 1, endBar: s.endIdx + 1, bars: s.count })),
        activeVersion: app.historyManager && app.historyManager.getActiveTurn() ? app.historyManager.getActiveTurn().id : 'v1',
        versions,
      };
    }

    if (toolName === 'read_bars') {
      const turns = app.historyManager ? app.historyManager.getTurns() : [];
      const targetTurn = args.versionId ? turns.find(t => t.id === args.versionId) : null;
      const bars = targetTurn && targetTurn.snapshot ? targetTurn.snapshot.bars : app.song.bars;
      const start = Math.max(1, args.startBar || 1);
      const end = Math.min(bars.length, Math.max(start, Math.min(start + 23, args.endBar || start + 7)));
      const slice = bars.slice(start - 1, end).map((b, i) => ({
        bar: start + i,
        section: b.section,
        chord: b.chord,
        dynamic: b.dynamic || 'mf',
        rh: (b.rh || []).map(it => `${it.beat}:${getItemNotes(it).join('+')}/${it.dur || 1}`).join(' '),
        lh: (b.lh || []).map(it => `${it.beat}:${getItemNotes(it).join('+')}/${it.dur || 1}`).join(' '),
      }));
      return { ok: true, bars: slice };
    }

    if (toolName === 'set_song_structure') {
      const sections = Array.isArray(args.sections) ? args.sections : [];
      const turns = app.historyManager ? app.historyManager.getTurns() : [];
      const applySec = (barList) => {
        sections.forEach(sec => {
          for (let n = sec.startBar; n <= sec.endBar; n++) {
            const b = barList[n - 1];
            if (b) {
              b.section = sec.name;
              if (sec.dynamic) b.dynamic = sec.dynamic;
            }
          }
        });
      };
      applySec(app.song.bars);
      turns.forEach(t => { if (t.snapshot && t.snapshot.bars) applySec(t.snapshot.bars); });
      app._rebuildSections();
      app.renderAll();
      if (app.workspaceShell) app.workspaceShell.onSongOrVersionChanged();
      const saved = await persistCurrentSongToIndexedDB(app);
      return { ok: true, sectionsUpdated: sections.length, savedToIndexedDB: saved };
    }

    if (toolName === 'create_variant') {
      const turns = app.historyManager ? app.historyManager.getTurns() : [];
      const baseTurn = turns.find(t => t.id === (args.baseVersionId || 'v1')) || turns[0];
      const sourceBars = JSON.parse(JSON.stringify((baseTurn && baseTurn.snapshot && baseTurn.snapshot.bars) || app.song.bars));
      const rules = Array.isArray(args.sectionTransforms) ? args.sectionTransforms : [];
      const editsMap = new Map();
      (args.barEdits || []).forEach(e => editsMap.set(e.barNumber, e));

      // Section-level counters & last-bar detection
      const secCounts = {};
      const secLastIdx = {};
      sourceBars.forEach((b, i) => { secLastIdx[b.section] = i; });

      let prevBass = 43;
      const newBars = sourceBars.map((bar, idx) => {
        const b = { ...bar };
        const localIdx = secCounts[b.section] || 0;
        secCounts[b.section] = localIdx + 1;
        const isLastOfSec = secLastIdx[b.section] === idx;
        const isChorus = /Chorus|Bridge|Final/i.test(b.section || '');

        // Optional transposition
        if (args.transposeSemitones) {
          const dt = args.transposeSemitones;
          b.chord = String(b.chord || 'C').split('|').map(c => transposeChordSymbol(c.trim(), dt, preferSharps)).join(' | ');
          const shiftList = (list) => (list || []).map(it => {
            const ns = getItemNotes(it).map(n => { const m = noteMidi(n); return m != null ? midiToNote(m + dt, preferSharps) : n; });
            return ns.length === 1 ? { ...it, note: ns[0], notes: undefined } : { ...it, note: undefined, notes: ns };
          });
          b.rh = shiftList(b.rh);
          b.lh = shiftList(b.lh);
        }

        // Apply matching sectionTransforms in order
        for (const rule of rules) {
          let re;
          try { re = new RegExp(rule.sectionMatch, 'i'); } catch (e) { continue; }
          if (!re.test(b.section || '')) continue;

          if (Array.isArray(rule.chordProgression) && rule.chordProgression.length) {
            b.chord = rule.chordProgression[localIdx % rule.chordProgression.length];
          }
          if (rule.snapPentatonic && !rule.preserveHook) {
            b.rh = snapRhPentatonic(b.rh, tonic, preferSharps);
          }
          if (rule.softenClashes) {
            b.chord = softenChordForMelody(b.chord, b.rh, tonic, preferSharps);
          }
          if (rule.lhStyle && rule.lhStyle !== 'keep' && (b.lh && b.lh.length > 0)) {
            const res = makeLhForBar(b.chord, rule.lhStyle, prevBass, tonic, preferSharps);
            b.lh = res.lh;
            prevBass = res.bassMidi;
            b.lhLabel = `${rule.lhStyle} (${b.chord})`;
          }
          if (rule.rhStyle && rule.rhStyle !== 'keep' && !rule.preserveHook) {
            b.rh = transformRhForBar(b.rh, b.chord, rule.rhStyle, tonic, preferSharps, localIdx % 4, isChorus);
            b.rhRole = rule.rhStyle.startsWith('comping') ? 'comping' : (rule.rhStyle === 'clean' ? 'melody' : 'melody+harmony');
          }
          if (rule.breathRestOnLastBar && isLastOfSec) {
            b.lh = (b.lh || []).filter(it => (it.beat || 0) < 6);
          }
        }

        // Apply surgical per-bar edits
        const ed = editsMap.get(b.barNumber || idx + 1);
        if (ed) {
          if (ed.chord) b.chord = ed.chord;
          if (ed.dynamic) b.dynamic = ed.dynamic;
          if (Array.isArray(ed.rh)) b.rh = ed.rh;
          if (Array.isArray(ed.lh)) b.lh = ed.lh;
        }
        return b;
      });

      // Ensure chordTones cover any new chords
      const chordTones = { ...(app.song.chordTones || {}) };
      newBars.forEach(b => {
        String(b.chord || '').split('|').map(s => s.trim()).filter(Boolean).forEach(ch => {
          if (!chordTones[ch]) {
            const pcs = chordPitchClasses(ch, preferSharps);
            if (pcs.length >= 2) chordTones[ch] = pcs;
          }
        });
      });
      app.song.chordTones = chordTones;

      const turn = app.historyManager.commit({
        userPrompt: args.label || 'AI Arrangement',
        assistantSummary: args.summary || 'Created new variation via Studio MCP tools.',
        tags: ['deepseek-mcp', ...(Array.isArray(args.tags) ? args.tags : [])],
        bars: newBars,
        bpm: args.bpm || app.song.bpm,
        theme: args.theme || app.song.theme,
      });
      turn.timestamp = args.label || turn.timestamp;
      app._applyHistoryTurn(turn);
      app._renderSongSidebar();

      const saved = await persistCurrentSongToIndexedDB(app);
      const lint = PianoStudio.linter ? PianoStudio.linter.lintBars(newBars, app.song) : null;
      return {
        ok: true,
        versionId: turn.id,
        label: turn.timestamp,
        savedToIndexedDB: saved,
        lint: lint ? {
          grade: lint.grade,
          healthScore: lint.healthScore,
          bassMatchRate: lint.bassMatchRate,
          minorClashCount: lint.minorClashCount,
          melodyClashCount: lint.melodyClashCount,
          handSpanViolations: lint.handSpanViolations,
        } : null,
      };
    }

    if (toolName === 'create_new_song') {
      const sharpTonics = ['G', 'D', 'A', 'E', 'B', 'F#'];
      const newTonic = args.tonic || 'C';
      const newPreferSharps = sharpTonics.includes(newTonic);
      const rawBars = Array.isArray(args.bars) ? args.bars : [];
      if (!rawBars.length) return { ok: false, error: 'bars array is empty.' };

      let prevBass = 43;
      const chordTones = {};
      const builtBars = rawBars.map((b, idx) => {
        const chord = b.chord || newTonic;
        let lh = Array.isArray(b.lh) && b.lh.length ? b.lh : null;
        if (!lh) {
          const res = makeLhForBar(chord, b.lhStyle || 'ballad', prevBass, newTonic, newPreferSharps);
          lh = res.lh;
          prevBass = res.bassMidi;
        }
        String(chord).split('|').map(s => s.trim()).filter(Boolean).forEach(ch => {
          if (!chordTones[ch]) {
            const pcs = chordPitchClasses(ch, newPreferSharps);
            if (pcs.length >= 2) chordTones[ch] = pcs;
          }
        });
        return {
          section: b.section || 'Verse 1',
          barNumber: idx + 1,
          key: newTonic,
          chord,
          dynamic: b.dynamic || 'mf',
          pedal: idx === rawBars.length - 1 ? 'hold' : 'clean-bar',
          lhLabel: `${b.lhStyle || 'Ballad'} (${chord})`,
          cue: `${b.section || 'Verse'} · Bar ${idx + 1}`,
          lh,
          rh: Array.isArray(b.rh) ? b.rh : [],
        };
      });

      const slug = `ai-${Date.now().toString(36)}`;
      const newSong = {
        id: slug,
        title: args.title || 'Untitled Original',
        subtitle: args.subtitle || 'AI Original Creation',
        artist: args.artist || (app.workspaceShell ? app.workspaceShell.profile.name : 'AI + Creator'),
        bpm: args.bpm || 72,
        theme: args.theme || 'studio-dark',
        isUploaded: true,
        defaultJianpu: true,
        keyboardRange: ['C2', 'C6'],
        keySignature: {
          tonic: newTonic,
          label: `${newTonic} Major`,
          preferSharps: newPreferSharps,
          blackKeys: [],
          scaleNotes: [],
        },
        chordTones,
        bars: builtBars,
        history: [{
          id: 'v1',
          version: 1,
          timestamp: '1 · Original Composition',
          userPrompt: `Compose original song "${args.title || 'Untitled'}" in ${newTonic} Major (${args.bpm || 72} BPM)`,
          assistantSummary: `Composed ${builtBars.length}-bar original piece in ${newTonic} Major and saved to IndexedDB.`,
          tags: ['ai-original', `${newTonic}-major`, `${builtBars.length} bars`],
          snapshot: { bars: builtBars, bpm: args.bpm || 72, theme: args.theme || 'studio-dark' },
        }],
      };

      PianoStudio.registerSong(newSong);
      if (PianoStudio.songStore) await PianoStudio.songStore.saveSong(newSong);
      app._populateSongSwitcher();
      app.loadSong(newSong.id, true);
      const lint = PianoStudio.linter ? PianoStudio.linter.lintBars(builtBars, newSong) : null;
      return {
        ok: true,
        songId: newSong.id,
        title: newSong.title,
        bars: builtBars.length,
        savedToIndexedDB: true,
        lint: lint ? { grade: lint.grade, healthScore: lint.healthScore, bassMatchRate: lint.bassMatchRate, melodyClashCount: lint.melodyClashCount } : null,
      };
    }

    if (toolName === 'update_bars') {
      const turns = app.historyManager ? app.historyManager.getTurns() : [];
      const targetTurn = args.versionId ? turns.find(t => t.id === args.versionId) : (app.historyManager ? app.historyManager.getActiveTurn() : null);
      const bars = targetTurn && targetTurn.snapshot ? targetTurn.snapshot.bars : app.song.bars;
      let prevBass = 43;
      let modified = 0;

      (args.edits || []).forEach(ed => {
        const b = bars[(ed.barNumber || 1) - 1];
        if (!b) return;
        modified++;
        if (ed.chord) b.chord = ed.chord;
        if (ed.dynamic) b.dynamic = ed.dynamic;
        if (Array.isArray(ed.rh)) b.rh = ed.rh;
        if (Array.isArray(ed.lh)) {
          b.lh = ed.lh;
        } else if (ed.lhStyle || ed.chord) {
          const res = makeLhForBar(b.chord, ed.lhStyle || 'ballad', prevBass, tonic, preferSharps);
          b.lh = res.lh;
          prevBass = res.bassMidi;
        }
        if (ed.breathRest) {
          b.lh = (b.lh || []).filter(it => (it.beat || 0) < 6);
        }
      });

      if (targetTurn) app._applyHistoryTurn(targetTurn);
      const saved = await persistCurrentSongToIndexedDB(app);
      const lint = PianoStudio.linter ? PianoStudio.linter.lintBars(bars, app.song) : null;
      return {
        ok: true,
        modifiedBars: modified,
        savedToIndexedDB: saved,
        lint: lint ? { grade: lint.grade, healthScore: lint.healthScore, bassMatchRate: lint.bassMatchRate, minorClashCount: lint.minorClashCount, melodyClashCount: lint.melodyClashCount } : null,
      };
    }

    if (toolName === 'lint_version') {
      const turns = app.historyManager ? app.historyManager.getTurns() : [];
      const targetTurn = args.versionId ? turns.find(t => t.id === args.versionId) : (app.historyManager ? app.historyManager.getActiveTurn() : null);
      const bars = targetTurn && targetTurn.snapshot ? targetTurn.snapshot.bars : app.song.bars;
      if (!PianoStudio.linter) return { ok: false, error: 'Linter unavailable.' };
      const l = PianoStudio.linter.lintBars(bars, app.song);
      return {
        ok: true,
        versionId: targetTurn ? targetTurn.id : 'v1',
        grade: l.grade,
        healthScore: l.healthScore,
        bassMatchRate: l.bassMatchRate,
        minorClashCount: l.minorClashCount,
        minorClashBars: l.minorClashBars.slice(0, 8),
        melodyClashCount: l.melodyClashCount,
        melodyClashBars: l.melodyClashBars.slice(0, 8),
        handSpanViolations: l.handSpanViolations,
        avgVoiceLeadingJump: l.avgVoiceLeadingJump,
      };
    }

    return { ok: false, error: `Unknown MCP tool: ${toolName}` };
  }

  // --- Workspace Backup & Restore (Protects Paid Creations, Uploaded MIDIs & DeepSeek Chat Transcripts) ---
  async function exportAllUserCreations() {
    if (!PianoStudio.songStore) return null;
    const saved = await PianoStudio.songStore.loadAllSongs();
    const chatThreads = PianoStudio.chatStore ? await PianoStudio.chatStore.loadAllThreads() : [];
    return JSON.stringify({
      format: 'open-piano-studio-backup-v2',
      exportedAt: new Date().toISOString(),
      songs: saved,
      chatThreads,
    }, null, 2);
  }

  async function importUserCreations(jsonStr, app) {
    const data = JSON.parse(jsonStr);
    const list = Array.isArray(data.songs) ? data.songs : [];
    let count = 0;
    for (const s of list) {
      if (s && s.id && Array.isArray(s.bars)) {
        PianoStudio.registerSong(s);
        if (PianoStudio.songStore) await PianoStudio.songStore.saveSong(s);
        count++;
      }
    }
    const threads = Array.isArray(data.chatThreads) ? data.chatThreads : [];
    if (PianoStudio.chatStore) {
      for (const th of threads) {
        if (th && th.songId && Array.isArray(th.messages)) {
          await PianoStudio.chatStore.saveThread(th.songId, th.messages);
        }
      }
    }
    if (app) {
      app._populateSongSwitcher();
      app._renderSongSidebar();
      if (app.song && app._hydrateChatThreadForSong) {
        await app._hydrateChatThreadForSong(app.song.id);
      }
    }
    return count;
  }

  PianoStudio.mcpTools = {
    ARRANGER_SKILL_PROMPT,
    getToolDefinitions,
    executeTool,
    persistCurrentSongToIndexedDB,
    exportAllUserCreations,
    importUserCreations,
  };
})(window);
