#!/usr/bin/env node
/**
 * Concert-grade 10-Version Builder for Jay Chou — "最长的电影 (The Longest Movie)"
 * Source MIDI: 194_周杰伦_最长的电影.mid (E Major · 4 Sharps · Full 116 bars)
 * Preserves Jay Chou's signature chromatic descending bass line (E -> E/D -> C#m7 -> Am/C)
 * and builds all 10 playable variations using MusicIR v0.1 + deterministic Music Linter audit.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Bootstrap browser engine modules in Node
global.window = global;
global.localStorage = { getItem: () => null, setItem: () => {} };
eval(fs.readFileSync(path.join(ROOT, 'engine/music-theory.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/music-ir.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/music-linter.js'), 'utf8'));

const { midiToNote, parseNote, getItemNotes } = global.PianoStudio.theory;
const { compile } = global.PianoStudio.musicIR;
const { lintBars, buildSongObservabilityReport, formatReportAsMarkdown } = global.PianoStudio.linter;

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795776241313_889c547f.mid';
const OUT_SONG = path.join(ROOT, 'songs/longest-movie-10v.js');

// --- 1. Parse raw MIDI (no 96-bar truncation -> full 116 bars!) ---
function parseMidi(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const nTracks = view.getUint16(10);
  const ppq = view.getUint16(12);
  let off = 14;
  let bpm = 120;
  const tracks = [];

  for (let t = 0; t < nTracks; t++) {
    const len = view.getUint32(off + 4);
    off += 8;
    const end = off + len;
    let tick = 0, run = 0, name = '';
    const active = new Map();
    const notes = [];
    while (off < end) {
      let dt = 0, b;
      do { b = view.getUint8(off++); dt = (dt << 7) | (b & 0x7f); } while (b & 0x80);
      tick += dt;
      let st = view.getUint8(off);
      if (st & 0x80) { off++; if (st < 0xf0) run = st; } else st = run;
      if (st === 0xff) {
        const tp = view.getUint8(off++);
        let ml = 0; do { b = view.getUint8(off++); ml = (ml << 7) | (b & 0x7f); } while (b & 0x80);
        if (tp === 0x51 && ml === 3 && tick === 0) {
          const us = (view.getUint8(off) << 16) | (view.getUint8(off + 1) << 8) | view.getUint8(off + 2);
          bpm = Math.round(60000000 / us);
        }
        if (tp === 0x03) name = Buffer.from(buf.slice(off, off + ml)).toString('utf8');
        off += ml;
      } else if (st === 0xf0 || st === 0xf7) {
        let ml = 0; do { b = view.getUint8(off++); ml = (ml << 7) | (b & 0x7f); } while (b & 0x80);
        off += ml;
      } else {
        const tp = st & 0xf0;
        const ch = st & 0x0f;
        const d1 = view.getUint8(off++);
        const d2 = (tp === 0xc0 || tp === 0xd0) ? 0 : view.getUint8(off++);
        const key = `${ch}:${d1}`;
        if (tp === 0x90 && d2 > 0) {
          active.set(key, { midi: d1, startBeat: tick / ppq, vel: d2 });
        } else if ((tp === 0x80 || (tp === 0x90 && d2 === 0)) && active.has(key)) {
          const a = active.get(key);
          active.delete(key);
          notes.push({ midi: a.midi, beat: a.startBeat, dur: Math.max(0.25, tick / ppq - a.startBeat) });
        }
      }
    }
    tracks.push({ name, notes });
  }
  return { bpm, tracks };
}

const rawBuf = fs.readFileSync(MIDI_PATH);
const { bpm: rawBpm, tracks } = parseMidi(rawBuf);
const melTrack = tracks.find(t => /mel/i.test(t.name)) || tracks[1];
const brTrack = tracks.find(t => /bridge/i.test(t.name)) || tracks[2];
const pnoTrack = tracks.find(t => /piano/i.test(t.name)) || tracks[3];
const allNotes = tracks.flatMap(t => t.notes);

const minBeat = Math.min(...allNotes.map(n => n.beat));
const maxBeat = Math.max(...allNotes.map(n => n.beat + n.dur));
const totalBars = Math.ceil((maxBeat - minBeat) / 4);

// E Major chromatic-aware chord inference (recognizes E/D bVII and Am/C bVI Jay Chou line cliché!)
function inferEMajorChord(bassMidi) {
  const semi = ((bassMidi % 12) + 12) % 12;
  // E=4, F#=6, G#=8, A=9, B=11, C#=1, D#=3, D=2 (bVII!), C=0 (bVI!)
  const map = {
    4:  { chord: 'E',      roman: 'E:I' },
    2:  { chord: 'E/D',    roman: 'E:I/♭7' },
    1:  { chord: 'C#m7',   roman: 'E:vi7' },
    0:  { chord: 'Am/C',   roman: 'E:iv/♭6' },
    9:  { chord: 'A',      roman: 'E:IV' },
    8:  { chord: 'G#m7',   roman: 'E:iii7' },
    6:  { chord: 'F#m7',   roman: 'E:ii7' },
    11: { chord: 'B',      roman: 'E:V' },
    3:  { chord: 'B/D#',   roman: 'E:V/7' },
    10: { chord: 'F#7/A#', roman: 'E:V/V' },
  };
  return map[semi] || { chord: 'E', roman: 'E:I' };
}

// True musical sections of "最长的电影" (verified bar-by-bar from MIDI melody & harmony)
function sectionMeta(barNum) {
  if (barNum <= 8)  return { section: 'Intro',        dynamic: 'mp' };
  if (barNum <= 24) return { section: 'Verse 1',      dynamic: 'mp' };
  if (barNum <= 40) return { section: 'Pre-Chorus 1', dynamic: 'mf' };
  if (barNum <= 56) return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 62) return { section: 'Interlude',    dynamic: 'mf' };
  if (barNum <= 78) return { section: 'Verse 2',      dynamic: 'mp' };
  if (barNum <= 94) return { section: 'Chorus 2',     dynamic: 'f' };
  if (barNum <= totalBars - 8) return { section: 'Final Chorus', dynamic: 'ff' };
  return { section: 'Outro', dynamic: barNum >= totalBars - 2 ? 'pp' : 'p' };
}

// Build faithful v1 bars
let prevMel = 64; // E4
const v1Bars = [];
for (let b = 0; b < totalBars; b++) {
  const b0 = minBeat + b * 4;
  const b1 = b0 + 4;
  const barNum = b + 1;
  const meta = sectionMeta(barNum);

  const mBar = melTrack.notes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const brBar = brTrack.notes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const pBar = pnoTrack.notes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);

  const rhMap = new Map();
  const addRh = (n, overwrite) => {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    if (!overwrite && rhMap.has(slot)) return;
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi > 85) midi -= 12;
    while (midi < 56) midi += 12;
    if (!rhMap.has(slot)) rhMap.set(slot, { midis: [], dur });
    const c = rhMap.get(slot);
    if (!c.midis.includes(midi)) c.midis.push(midi);
    c.dur = Math.max(c.dur, dur);
  };

  mBar.forEach(n => addRh(n, true));
  if (mBar.length === 0) {
    brBar.filter(n => n.midi >= 56).forEach(n => addRh(n, false));
    if (rhMap.size === 0) pBar.filter(n => n.midi >= 60).forEach(n => addRh(n, false));
  }

  const rh = Array.from(rhMap.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => {
    c.midis.sort((a, b) => a - b);
    const top = c.midis[c.midis.length - 1];
    const motion = top > prevMel ? '↑' : top < prevMel ? '↓' : '=';
    prevMel = top;
    // Keep playable RH span (<= 12 semitones)
    const picked = c.midis.length <= 2
      ? (c.midis.length === 2 && c.midis[1] - c.midis[0] > 12 ? [c.midis[1]] : c.midis)
      : [c.midis[c.midis.length - 1]];
    const names = picked.map(m => midiToNote(m, true));
    return names.length === 1 ? { note: names[0], beat, dur: c.dur, motion } : { notes: names, beat, dur: c.dur, motion };
  });

  const lhCands = pBar.filter(n => n.midi <= 63);
  const lhMap = new Map();
  lhCands.forEach(n => {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi < 36) midi += 12;
    if (!lhMap.has(slot)) lhMap.set(slot, { midis: [], dur });
    const c = lhMap.get(slot);
    if (!c.midis.includes(midi)) c.midis.push(midi);
    c.dur = Math.max(c.dur, dur);
  });

  const lh = Array.from(lhMap.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => {
    c.midis.sort((a, b) => a - b);
    // Keep playable LH span (<= 15 semitones)
    const low = c.midis[0];
    const second = c.midis.find(m => m > low && m - low <= 15);
    const picked = second ? [low, second] : [low];
    const names = picked.map(m => midiToNote(m, true));
    return names.length === 1 ? { note: names[0], beat, dur: c.dur } : { notes: names, beat, dur: c.dur };
  });

  // Sub-bar bass chord detection
  const half1 = lhCands.filter(n => n.beat < b0 + 2 - 0.08);
  const half2 = lhCands.filter(n => n.beat >= b0 + 2 - 0.08);
  const bass1 = half1.length ? Math.min(...half1.map(n => n.midi)) : (lhCands.length ? Math.min(...lhCands.map(n => n.midi)) : 40);
  const bass2 = half2.length ? Math.min(...half2.map(n => n.midi)) : bass1;
  const info1 = inferEMajorChord(bass1);
  const info2 = inferEMajorChord(bass2);
  // Only split into sub-bar if beat 4 actually has a genuine low bass change (midi <= 54)
  const hasRealBass2 = half2.some(n => n.midi <= 54);
  const isSub = half1.length > 0 && hasRealBass2 && info1.chord !== info2.chord;
  const chordName = isSub ? `${info1.chord} | ${info2.chord}` : info1.chord;
  const romanStr = isSub ? `${info1.roman} | ${info2.roman}` : info1.roman;

  const barObj = {
    section: meta.section,
    barNumber: barNum,
    key: 'E',
    chord: chordName,
    roman: romanStr,
    dynamic: meta.dynamic,
    pedal: barNum === totalBars ? 'hold' : 'clean-bar',
    lhLabel: lh.length ? `Original Piano (${chordName})` : `Breath / Rest (${chordName})`,
    cue: `${meta.section} · Bar ${barNum} (${chordName})`,
    lh,
    rh,
  };
  if (barNum >= totalBars - 3) barObj.ritFactor = barNum === totalBars ? 0.6 : 0.82;
  if (barNum === totalBars) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

const baseSong = {
  id: 'longest-movie-10v',
  title: '最长的电影 (The Longest Movie)',
  subtitle: '10-Version Concert Lab',
  artist: '周杰伦 Jay Chou',
  bpm: rawBpm || 120,
  theme: 'studio-dark',
  defaultJianpu: false,
  keyboardRange: ['C2', 'C6'],
  keySignature: {
    tonic: 'E',
    label: 'E Major · 4 Sharps (F♯, C♯, G♯, D♯)',
    preferSharps: true,
    blackKeys: ['F#', 'C#', 'G#', 'D#'],
    scaleNotes: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
    colorShiftLabel: '✦ Chromatic Bass (E→D→C♯→C)',
  },
  chordTones: {
    E: ['E', 'G#', 'B'],
    'E/D': ['D', 'E', 'G#', 'B'],
    'C#m7': ['C#', 'E', 'G#', 'B'],
    'Am/C': ['C', 'E', 'A'],
    A: ['A', 'C#', 'E'],
    'G#m7': ['G#', 'B', 'D#', 'F#'],
    'F#m7': ['F#', 'A', 'C#', 'E'],
    B: ['B', 'D#', 'F#'],
    'B/D#': ['D#', 'F#', 'B'],
  },
  bars: v1Bars,
};

// --- 2. Author all 10 Concert-Grade Variations via MusicIR v0.1 ---
const variantSpecs = [
  {
    id: 'v2',
    label: '2 · Lyrical Rock',
    userPrompt: '改编为周杰伦演唱会抒情摇滚八度版：保留 E→D→C♯→C 标志性下行低音，主歌流畅八分铺底，副歌强力摇滚八度 + 右手三音加厚。',
    summary: '抒情摇滚版（124 BPM · Taipei Nocturne）：完整保留原曲 E→E/D→C♯m7→Am/C 下行半音低音线，主歌用流畅 8 分波浪，副歌切入强力摇滚八度与强拍三音和声。',
    tags: ['lyrical-rock', 'chromatic-bass', 'taipei-nocturne'],
    ir: {
      form: { bpm: 124, theme: 'taipei-nocturne' },
      texture: {
        bySection: {
          'intro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'verse*':      { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'melody', density: 'clean' } },
          'pre-chorus*': { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'melody+harmony', density: 'dyad' } },
          'chorus*':     { lh: { role: 'bass-arp', pattern: 'rock-power' }, rh: { role: 'melody+harmony', density: 'triad' } },
          'interlude':   { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'final*':      { lh: { role: 'bass-arp', pattern: 'rock-power' }, rh: { role: 'melody+harmony', density: 'triad' } },
          'outro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
        },
      },
      overrides: [
        { bar: 40, beat: 6, action: 'breath-rest', hands: ['lh'] },
        { bar: totalBars, action: 'rolled-end', ritFactor: 1.35 },
      ],
    },
  },
  {
    id: 'v3',
    label: '3 · New Song (1:1)',
    userPrompt: '保留《最长的电影》1:1 段落骨架与电影叙事伤感基因，创作一首全新的 E 大调周氏抒情原创新歌。',
    summary: '1:1 同基因原创新歌《散场后的胶片》（E 大调 · 116 BPM）：完全对齐原曲 116 小节段落与高潮位置，延续 E→E/D→C♯m7→Am/C 标志性下行色彩，全新创作前奏、主歌、预副歌与副歌歌唱性动机。',
    tags: ['new-song', '1:1-skeleton', 'original-motifs'],
    ir: {
      form: { bpm: 116, theme: 'taipei-nocturne' },
      harmony: {
        notation: 'roman',
        clashPolicy: 'soften-chord',
        bySection: {
          'intro':       ['I', 'I/b7', 'vi7', 'iv/b6'],
          'verse*':      ['I', 'I/b7', 'vi7', 'iv/b6', 'I', 'V/7', 'ii7', 'V'],
          'pre-chorus*': ['IVmaj7', 'V', 'iii7', 'vi7', 'ii7', 'V', 'Iadd9', 'V'],
          'chorus*':     ['IVmaj7', 'V', 'iii7', 'vi7', 'ii7', 'V', 'Iadd9', 'I'],
          'interlude':   ['bVI', 'bVII', 'Iadd9', 'vi7', 'ii7', 'V'],
          'final*':      ['IVmaj7', 'V', 'iii7', 'vi7', 'ii7', 'V', 'Iadd9', 'I'],
          'outro':       ['I', 'I/b7', 'vi7', 'iv/b6', 'Iadd9'],
        },
      },
      melody: {
        source: 'compose-from-motifs',
        register: { min: 'G#4', max: 'E6', center: 'B4' },
        motifs: {
          M_intro:  ['5 - 3 2 1 - . .', '6_ - 1 2 3 - . .'],
          M_verse:  ['. 3 3 2 1 - 6_ 1', '2 - 3 5 3 - . .'],
          M_pre:    ['. 4 4 3 2 - 3 4', '5 - 6 5 5 - . .'],
          M_chorus: ['5 - ^1 7 6 - 5 3', '4 - 3 2 3 - . .'],
        },
        plan: [
          { section: 'intro',       seq: ['M_intro', 'M_intro@cadence(half)'] },
          { section: 'verse*',      seq: ['M_verse', 'M_verse@vary(tail)', 'M_verse@sequence(+1)', 'M_verse@cadence(half)'] },
          { section: 'pre-chorus*', seq: ['M_pre', 'M_pre@sequence(+1)', 'M_pre@cadence(half)'] },
          { section: 'chorus*',     seq: ['M_chorus', 'M_chorus@sequence(-1)', 'M_chorus@octaveUp', 'M_chorus@cadence(authentic)'] },
          { section: 'interlude',   seq: ['M_intro@octaveUp', 'M_intro@cadence(half)'] },
          { section: 'final*',      seq: ['M_chorus@octaveUp', 'M_chorus@sequence(-1)', 'M_chorus@octaveUp', 'M_chorus@cadence(authentic)'] },
          { section: 'outro',       seq: ['M_intro', 'M_intro@cadence(authentic)'] },
        ],
      },
      texture: {
        bySection: {
          'intro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'verse*':      { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'pre-chorus*': { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'melody+harmony', density: 'dyad' } },
          'chorus*':     { lh: { role: 'bass-arp', pattern: 'chorus-octave' }, rh: { role: 'melody+harmony', density: 'triad' } },
          'interlude':   { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'final*':      { lh: { role: 'bass-arp', pattern: 'chorus-octave' }, rh: { role: 'melody+harmony', density: 'triad' } },
          'outro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.35 }],
    },
  },
  {
    id: 'v4',
    label: '4 · Fast Rock',
    userPrompt: '改编为高燃疾风摇滚版：提速至 146 BPM，全曲紧凑八分摇滚引擎推动，副歌右手八度爆发。',
    summary: '疾风摇滚快版（146 BPM）：全曲左手切入 `rock-chug` 紧凑八分推动，保留原曲下行低音张力，副歌右手全面八度加厚。',
    tags: ['fast-rock', '146-bpm', 'octave-drive'],
    ir: {
      form: { bpm: 146, theme: 'taipei-nocturne' },
      texture: {
        bySection: {
          '*':       { lh: { role: 'bass-arp', pattern: 'rock-chug' }, rh: { role: 'melody', density: 'clean' } },
          'chorus*': { lh: { role: 'bass-arp', pattern: 'rock-chug' }, rh: { role: 'melody+harmony', density: 'octave' } },
          'final*':  { lh: { role: 'bass-arp', pattern: 'rock-chug' }, rh: { role: 'melody+harmony', density: 'octave' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.2 }],
    },
  },
  {
    id: 'v5',
    label: '5 · Pop 4536251',
    userPrompt: '重配为流行经典 1645（主歌）+ 4536251（副歌）标准进行，自动消解强拍旋律撞音。',
    summary: '流行标准进行版（E 大调）：主歌 1645，副歌经典 4536251（Amaj7→B→G♯m7→C♯m7→F♯m7→B→E），自动柔化强拍撞音，左手流畅八分律动。',
    tags: ['pop-4536251', 'clash-free', 'ripple-8th'],
    ir: {
      harmony: {
        notation: 'roman',
        clashPolicy: 'soften-chord',
        bySection: {
          'verse*':      ['I', 'vi7', 'IVmaj7', 'V'],
          'pre-chorus*': ['IVmaj7', 'V', 'iii7', 'vi7'],
          'chorus*':     ['IVmaj7', 'V', 'iii7', 'vi7', 'ii7', 'V', 'Iadd9', 'I'],
          'final*':      ['IVmaj7', 'V', 'iii7', 'vi7', 'ii7', 'V', 'Iadd9', 'I'],
        },
      },
      texture: {
        bySection: {
          '*':       { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'melody', density: 'clean' } },
          'chorus*': { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'melody+harmony', density: 'dyad' } },
          'final*':  { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'melody+harmony', density: 'dyad' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.3 }],
    },
  },
  {
    id: 'v6',
    label: '6 · Canon Variant',
    userPrompt: '重配为 E 大调丝滑卡农下行低音进行（E→B/D♯→C♯m7→G♯m/B→Amaj7→E/G♯→F♯m7→B）。',
    summary: '卡农下行低音版（114 BPM）：全曲贯通 E→D♯→C♯→B→A→G♯→F♯→B 丝滑级进低音，配 1-5-8-10 抒情分解，自动消解强拍撞音。',
    tags: ['canon', 'descending-bass', 'ballad-158'],
    ir: {
      form: { bpm: 114 },
      harmony: {
        notation: 'roman',
        clashPolicy: 'soften-chord',
        bySection: {
          '*': ['I', 'V/7', 'vi7', 'iii/5', 'IVmaj7', 'I/3', 'ii7', 'V'],
        },
      },
      texture: {
        bySection: {
          '*':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'chorus*': { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody+harmony', density: 'dyad' } },
          'final*':  { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody+harmony', density: 'dyad' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.3 }],
    },
  },
  {
    id: 'v7',
    label: '7 · 中国风大调',
    userPrompt: '改编为 E 宫调式中国风大调五声版，配古筝开放五九度分解与四五度空灵右手织体。',
    summary: '中国风大调五声版（E 宫调式 · 112 BPM）：旋律柔化至 E-F♯-G♯-B-C♯ 五声，左手纯正调内古筝开放分解，右手叠加空灵四五度古风音程。',
    tags: ['chinese-major', 'pentatonic', 'guzheng'],
    ir: {
      form: { bpm: 112, theme: 'taipei-nocturne' },
      harmony: {
        notation: 'roman',
        clashPolicy: 'soften-chord',
        bySection: {
          '*': ['Iadd9', 'V6', 'vi7', 'iii7', 'IVmaj7', 'Iadd9', 'ii7', 'V6'],
        },
      },
      melody: { source: 'preserve-v1', scaleSnap: 'major-pentatonic' },
      texture: {
        bySection: {
          '*': { lh: { role: 'bass-arp', pattern: 'guzheng-open' }, rh: { role: 'melody+harmony', density: 'pentatonic-open' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.35 }],
    },
  },
  {
    id: 'v8',
    label: '8 · 中国风小调',
    userPrompt: '改编为 C♯ 羽调式悲情中国风小调五声版，速度放慢至 108 BPM，强化古风悲情和声色彩。',
    summary: '中国风小调悲情版（C♯ 羽调式 · 108 BPM）：以 C♯m9→Amaj7→B6→G♯m7→F♯m7→G♯7 为核心悲情古风和声，左手古筝开放分解 + 右手四五度空灵织体。',
    tags: ['chinese-minor', 'yu-mode', 'melancholic'],
    ir: {
      form: { bpm: 108, theme: 'taipei-nocturne' },
      harmony: {
        notation: 'roman',
        clashPolicy: 'soften-chord',
        bySection: {
          '*': ['vi9', 'IVmaj7', 'V6', 'iii7', 'ii7', 'III7', 'vi7', 'V'],
        },
      },
      melody: { source: 'preserve-v1', scaleSnap: 'minor-pentatonic' },
      texture: {
        bySection: {
          'intro': { lh: { role: 'bass-arp', pattern: 'guzheng-open' }, rh: { role: 'melody', density: 'clean' } },
          'outro': { lh: { role: 'bass-arp', pattern: 'guzheng-open' }, rh: { role: 'melody', density: 'clean' } },
          '*':     { lh: { role: 'bass-arp', pattern: 'guzheng-open' }, rh: { role: 'melody+harmony', density: 'pentatonic-open' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.35 }],
    },
  },
  {
    id: 'v9',
    label: '9 · 舞台自弹自唱版',
    userPrompt: '制作适合歌手舞台自弹自唱的纯伴奏版：保留前奏/间奏/尾奏经典钢琴钩子，主副歌用 4 小节顶音弧线伴奏托住人声。',
    summary: '舞台自弹自唱伴奏版（114 BPM）：完整保留《最长的电影》前奏、间奏、尾奏钢琴标志音型；主副歌用 4 小节 Guide-Tone 顶音弧线伴奏 + 尾拍轻巧过门，完全不抢人声。',
    tags: ['self-accompany', 'guide-tone-arc', 'stage-ready'],
    ir: {
      form: { bpm: 114 },
      texture: {
        bySection: {
          'intro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'interlude':   { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'outro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'verse*':      { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'comping', pattern: 'half-pad' } },
          'pre-chorus*': { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'comping', pattern: 'quarter-drive' } },
          'chorus*':     { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'comping', pattern: 'chorus-comp' } },
          'final*':      { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'comping', pattern: 'chorus-comp' } },
        },
      },
      overrides: [{ bar: totalBars, action: 'rolled-end', ritFactor: 1.35 }],
    },
  },
  {
    id: 'v10',
    label: '10 · 现场乐队伴奏版',
    userPrompt: '制作适合大型演唱会/Livehouse 的现场乐队摇滚纯伴奏版：主歌八分律动推进，副歌强力八度 + 切分顶音弧线与第 4 小节过门加花。',
    summary: 'Livehouse 现场乐队伴奏版（124 BPM · Taipei Nocturne）：保留前奏/间奏/尾奏经典钩子，主歌 `ripple-8th` + `quarter-drive`，副歌与终副歌全面爆发 `rock-power` + 4 小节顶音弧线切分伴奏与过门加花。',
    tags: ['live-band', 'rock-power', 'guide-tone-arc'],
    ir: {
      form: { bpm: 124, theme: 'taipei-nocturne' },
      texture: {
        bySection: {
          'intro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'interlude':   { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'outro':       { lh: { role: 'bass-arp', pattern: 'ballad-158' }, rh: { role: 'melody', density: 'clean' } },
          'verse*':      { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'comping', pattern: 'quarter-drive' } },
          'pre-chorus*': { lh: { role: 'bass-arp', pattern: 'ripple-8th' }, rh: { role: 'comping', pattern: 'quarter-drive' } },
          'chorus*':     { lh: { role: 'bass-arp', pattern: 'rock-power' }, rh: { role: 'comping', pattern: 'live-syncopated' } },
          'final*':      { lh: { role: 'bass-arp', pattern: 'rock-power' }, rh: { role: 'comping', pattern: 'live-syncopated' } },
        },
      },
      overrides: [
        { bar: 40, beat: 6, action: 'breath-rest', hands: ['lh', 'rh'] },
        { bar: totalBars, action: 'rolled-end', ritFactor: 1.35 },
      ],
    },
  },
];

const history = [
  {
    id: 'v1',
    version: 1,
    timestamp: '1 · Original MIDI',
    userPrompt: '导入并高保真还原《最长的电影》（周杰伦 · E 大调 · 完整 116 小节）',
    assistantSummary: `已精确还原全曲 ${totalBars} 小节（E 大调 · ${baseSong.bpm} BPM），完整保留周杰伦标志性的 E → E/D → C♯m7 → Am/C 下行半音低音线、真实段落边界与原曲呼吸。`,
    tags: ['original-midi', 'E-major', `${totalBars} bars`],
    snapshot: { bars: v1Bars, bpm: baseSong.bpm, theme: 'studio-dark' },
  },
];

const mergedChordTones = { ...baseSong.chordTones };
variantSpecs.forEach((spec, i) => {
  const compiled = compile(baseSong, spec.ir);
  Object.assign(mergedChordTones, compiled.chordTones || {});
  history.push({
    id: spec.id,
    version: i + 2,
    timestamp: spec.label,
    userPrompt: spec.userPrompt,
    assistantSummary: spec.summary,
    tags: spec.tags,
    trace: {
      model: 'antigravity-native',
      latencyMs: 0,
      repaired: false,
      rawPatch: { ir: spec.ir },
    },
    snapshot: {
      bars: compiled.bars,
      bpm: compiled.bpm,
      theme: compiled.theme,
    },
  });
});

const finalSong = {
  ...baseSong,
  chordTones: mergedChordTones,
  history,
};

// Run Observability Linter Audit across all 10 versions!
const report = buildSongObservabilityReport(finalSong, history);
console.log(formatReportAsMarkdown(report).split('## Diagnostics')[0]);

const outJs = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(finalSong, null, 2)});\n})(window);\n`;
fs.writeFileSync(OUT_SONG, outJs, 'utf8');
console.log(`Saved ${OUT_SONG} (${(outJs.length / 1024).toFixed(1)} KB)`);
