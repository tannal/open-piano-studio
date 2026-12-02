#!/usr/bin/env node
/**
 * Builds the 8-version master song conversation from 113_萧敬腾_会痛的石头.mid:
 *   songs/aching-stone-8v.js
 *   - v1: Full 92-bar Original MIDI Reproduction (77 BPM)
 *   - v2: Full 92-bar Concert Lyrical Rock & Octave Variation (80 BPM)
 *   - v3: Full 36-bar Original New Song "Cracked Marble (裂紋之石)" (78 BPM)
 *   - v4: Fast Rock Version "Cracked Marble · 疾风摇滚快版" (122 BPM)
 *   - v5: Standard Pop Reharmonization (1645 Verse + 4536251 Chorus, 78 BPM)
 *   - v6: Pachelbel Canon Descending-Bass Variant (1->7->6->5->4->3->2->5, 76 BPM)
 *   - v7: Chinese-Style Major Pentatonic Adaptation (宫调式 G-A-B-D-E, 76 BPM)
 *   - v8: Chinese-Style Minor Pentatonic Adaptation (羽调式 E-G-A-B-D, 74 BPM)
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795756180394_502d0a16.mid';

const theoryCode = fs.readFileSync(path.join(rootDir, 'engine', 'music-theory.js'), 'utf8');
const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(theoryCode, sb);
const { parseNote, pitchClassToSemitone, getItemNotes } = sb.PianoStudio.theory;
const { lhBallad, lhRipple, lhChorusDrive, chord } = sb.PianoStudio.helpers;

const NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const m2n = (m) => NAMES_SHARP[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);

function parseMidi(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 14;
  const ppq = buf.readUInt16BE(12);
  const readStr = (n) => { const s = buf.toString('ascii', pos, pos + n); pos += n; return s; };
  const readU32 = () => { const v = buf.readUInt32BE(pos); pos += 4; return v; };
  const readVar = () => {
    let v = 0;
    while (true) {
      const b = buf[pos++];
      v = (v << 7) | (b & 0x7f);
      if (!(b & 0x80)) break;
    }
    return v;
  };
  const tracks = [];
  while (pos < buf.length) {
    readStr(4);
    const len = readU32();
    const end = pos + len;
    let tick = 0, rs = 0, name = '';
    const notes = [], open = new Map();
    while (pos < end) {
      tick += readVar();
      let st = buf[pos];
      if (st < 0x80) st = rs;
      else { pos++; if (st < 0xf0) rs = st; }
      if (st === 0xff) {
        const mt = buf[pos++], ml = readVar(), d = buf.subarray(pos, pos + ml);
        pos += ml;
        if (mt === 0x03) name = d.toString('utf8');
      } else if (st === 0xf0 || st === 0xf7) {
        pos += readVar();
      } else {
        const t = st & 0xf0, ch = st & 0x0f, d1 = buf[pos++], d2 = (t === 0xc0 || t === 0xd0) ? 0 : buf[pos++];
        if (t === 0x90 && d2 > 0) open.set(`${ch}:${d1}`, { tick, midi: d1, vel: d2 });
        else if (t === 0x80 || (t === 0x90 && d2 === 0)) {
          const o = open.get(`${ch}:${d1}`);
          if (o) {
            notes.push({ beat: o.tick / ppq, dur: Math.max(0.25, (tick - o.tick) / ppq), midi: d1 });
            open.delete(`${ch}:${d1}`);
          }
        }
      }
    }
    tracks.push({ name, notes });
  }
  return tracks;
}

const CHORD_TONES = {
  'G':      ['G', 'B', 'D'],
  'Gadd9':  ['G', 'A', 'B', 'D'],
  'D/F♯':   ['D', 'F#', 'A'],
  'Em':     ['E', 'G', 'B'],
  'Em7':    ['E', 'G', 'B', 'D'],
  'Em9':    ['E', 'G', 'B', 'D', 'F#'],
  'Bm/D':   ['B', 'D', 'F#'],
  'Bm':     ['B', 'D', 'F#'],
  'Bm7':    ['B', 'D', 'F#', 'A'],
  'C':      ['C', 'E', 'G'],
  'Cmaj9':  ['C', 'E', 'G', 'B', 'D'],
  'G/B':    ['G', 'B', 'D'],
  'Am7':    ['A', 'C', 'E', 'G'],
  'D':      ['D', 'F#', 'A'],
  'D9':     ['D', 'F#', 'A', 'C', 'E'],
  'B7':     ['B', 'D#', 'F#', 'A'],
  'Cm6':    ['C', 'Eb', 'G', 'A'],
};

const CHORD_BASS_MIDI = {
  'G': 43, 'Gadd9': 43, 'D/F♯': 42, 'Em': 40, 'Em7': 40, 'Em9': 40,
  'Bm/D': 38, 'Bm': 35, 'Bm7': 35, 'C': 36, 'Cmaj9': 36, 'G/B': 35,
  'Am7': 33, 'D': 38, 'D9': 38, 'B7': 35, 'Cm6': 36,
};

function inferChord(bassMidi) {
  const pc = ((bassMidi % 12) + 12) % 12;
  if (pc === 7) return 'G';
  if (pc === 6) return 'D/F♯';
  if (pc === 4) return 'Em';
  if (pc === 11) return 'Bm';
  if (pc === 0) return 'C';
  if (pc === 9) return 'Am7';
  if (pc === 2) return 'D';
  return 'G';
}

function sectionForBar(idx) {
  if (idx < 10) return { section: 'Intro', dynamic: 'mp', cue: 'Iconic 會痛的石頭 brooding piano intro (G → Em → C)' };
  if (idx < 18) return { section: 'Verse 1', dynamic: 'mp', cue: 'Verse 1 — 我們從未想過 會這樣愛著' };
  if (idx < 26) return { section: 'Pre-Chorus', dynamic: 'mf', cue: 'Pre-Chorus — rising tension toward Chorus' };
  if (idx < 42) return { section: 'Chorus 1', dynamic: 'f', cue: 'Chorus 1 — 我是一顆會痛的石頭!' };
  if (idx < 50) return { section: 'Interlude', dynamic: 'mf', cue: 'Instrumental piano interlude' };
  if (idx < 66) return { section: 'Verse 2', dynamic: 'mp', cue: 'Verse 2 & Pre-Chorus 2 — deeper emotional build' };
  if (idx < 84) return { section: 'Final Chorus', dynamic: 'ff', cue: 'Final Chorus — soaring rock-ballad climax!' };
  return { section: 'Outro', dynamic: idx >= 89 ? 'pp' : 'p', cue: idx >= 89 ? 'rit. — Quiet stone-still coda' : 'Outro — fading resonance' };
}

const tracks = parseMidi(MIDI_PATH);
const melNotes = tracks[1].notes;
const brNotes = tracks[2].notes;
const pnoNotes = tracks[3].notes;

const START_OFFSET = 0.44;
const TOTAL_BARS = 92;
let prevMel = 71;

// =========================================================================
// v1: FULL 92-BAR ORIGINAL MIDI REPRODUCTION
// =========================================================================
const v1Bars = [];
for (let b = 0; b < TOTAL_BARS; b++) {
  const b0 = START_OFFSET + b * 4;
  const b1 = b0 + 4;
  const meta = sectionForBar(b);

  const mBar = melNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const brBar = brNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const pBar = pnoNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);

  const rhSource = mBar.length > 0 ? mBar : (brBar.length > 0 ? brBar : pBar.filter(n => n.midi >= 62));
  const rhMap = new Map();
  for (const n of rhSource) {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi > 84) midi -= 12;
    while (midi < 55) midi += 12;
    if (!rhMap.has(slot)) rhMap.set(slot, { midis: [], dur });
    const cell = rhMap.get(slot);
    if (!cell.midis.includes(midi)) cell.midis.push(midi);
    cell.dur = Math.max(cell.dur, dur);
  }

  const rh = Array.from(rhMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([beat, cell]) => {
      cell.midis.sort((a, b) => a - b);
      const top = cell.midis[cell.midis.length - 1];
      const motion = top > prevMel ? '↑' : top < prevMel ? '↓' : '=';
      prevMel = top;
      const names = cell.midis.slice(-2).map(m2n);
      return names.length === 1
        ? { note: names[0], beat, dur: cell.dur, motion }
        : { notes: names, beat, dur: cell.dur, motion };
    });

  const lhCandidates = pBar.filter(n => n.midi <= 64);
  const lhMap = new Map();
  for (const n of lhCandidates) {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi < 33) midi += 12;
    if (!lhMap.has(slot)) lhMap.set(slot, { midis: [], dur });
    const cell = lhMap.get(slot);
    if (!cell.midis.includes(midi)) cell.midis.push(midi);
    cell.dur = Math.max(cell.dur, dur);
  }

  const lh = Array.from(lhMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([beat, cell]) => {
      cell.midis.sort((a, b) => a - b);
      const picked = cell.midis.length <= 2 ? cell.midis : [cell.midis[0], cell.midis[cell.midis.length - 1]];
      const names = picked.map(m2n);
      return names.length === 1 ? { note: names[0], beat, dur: cell.dur } : { notes: names, beat, dur: cell.dur };
    });

  const lowestBass = lhCandidates.length ? Math.min(...lhCandidates.map(n => n.midi)) : 43;
  const chordName = inferChord(lowestBass);

  const barObj = {
    section: meta.section,
    barNumber: b + 1,
    chord: chordName,
    dynamic: meta.dynamic,
    pedal: b === TOTAL_BARS - 1 ? 'hold' : 'clean-bar',
    lhLabel: `MIDI Piano Track (${chordName})`,
    cue: meta.cue,
    lh: lh.length ? lh : [{ note: m2n(Math.max(36, Math.min(55, lowestBass))), beat: 0, dur: 8 }],
    rh,
  };
  if (b >= TOTAL_BARS - 3) barObj.ritFactor = b === TOTAL_BARS - 1 ? 0.56 : 0.8;
  if (b === TOTAL_BARS - 1) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

// Shared helpers for reharmonization & stylization
function pickByPriority(bassMidi, chordSemis, intervals, fallback) {
  for (const iv of intervals) {
    const m = bassMidi + iv;
    if (chordSemis.includes(m % 12)) return m2n(m);
  }
  return m2n(bassMidi + fallback);
}

function lhRockPowerDrive(bassMidi) {
  const root = m2n(bassMidi), fifth = m2n(bassMidi + 7), octN = m2n(bassMidi + 12);
  return [
    { notes: [root, fifth, octN], beat: 0, dur: 2 },
    { note: fifth, beat: 2, dur: 1 },
    { notes: [root, octN], beat: 3, dur: 1 },
    { notes: [root, fifth, octN], beat: 4, dur: 2 },
    { note: fifth, beat: 6, dur: 1 },
    { notes: [fifth, octN], beat: 7, dur: 1 },
  ];
}

function lhFastRockChug(bassMidi) {
  const root = m2n(bassMidi), fifth = m2n(bassMidi + 7), octN = m2n(bassMidi + 12);
  return [
    { notes: [root, octN], beat: 0, dur: 1 },
    { note: fifth, beat: 1, dur: 1 },
    { note: octN, beat: 2, dur: 1 },
    { notes: [root, fifth], beat: 3, dur: 1 },
    { notes: [root, octN], beat: 4, dur: 1 },
    { note: fifth, beat: 5, dur: 1 },
    { note: octN, beat: 6, dur: 1 },
    { notes: [fifth, octN], beat: 7, dur: 1 },
  ];
}

function enrichRhForChord(rh, chordName, isChorus, preferPentatonic = false) {
  const chordSemis = (CHORD_TONES[chordName] || ['G', 'B', 'D']).map(pitchClassToSemitone);
  const intervals = preferPentatonic ? [5, 7, 4, 3] : [3, 4, 5, 8, 9];
  return rh.map(item => {
    const notes = getItemNotes(item);
    if (!notes.length) return item;
    const topMidi = parseNote(notes[notes.length - 1]).midi;
    const shouldFill = isChorus ? (item.beat % 2 === 0 || item.dur >= 2) : (item.beat === 0 || item.dur >= 2);
    if (!shouldFill) return item;
    let low1 = null;
    for (const iv of intervals) {
      if (chordSemis.includes((topMidi - iv) % 12)) { low1 = topMidi - iv; break; }
    }
    const low2 = isChorus && topMidi - 12 >= 55 ? topMidi - 12 : null;
    const uniq = Array.from(new Set([low2, low1, topMidi].filter(x => x !== null && x >= 55))).sort((a, b) => a - b);
    return uniq.length > 1
      ? { notes: uniq.map(m2n), beat: item.beat, dur: item.dur, motion: item.motion }
      : item;
  });
}

// =========================================================================
// v2: FULL 92-BAR CONCERT LYRICAL ROCK & OCTAVE VARIATION (80 BPM)
// =========================================================================
const v2Bars = v1Bars.map(bar => {
  const isChorus = /Chorus/.test(bar.section);
  const isIntroOrOutro = /Intro|Outro/.test(bar.section);
  const bassMidi = CHORD_BASS_MIDI[bar.chord] || 43;
  const chordSemis = (CHORD_TONES[bar.chord] || ['G', 'B', 'D']).map(pitchClassToSemitone);
  const fifth = pickByPriority(bassMidi, chordSemis, [7, 8, 6], 7);
  const octN = m2n(bassMidi + 12);
  const tenth = pickByPriority(bassMidi, chordSemis, [16, 15, 14, 19], 16);

  let lh = bar.lh, lhLabel = bar.lhLabel;
  if (bar.isRolledEnd) {
    lh = [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }];
    lhLabel = 'Warm Rolled Gadd9 Ending';
  } else if (isChorus) {
    lh = lhRockPowerDrive(bassMidi);
    lhLabel = `Rock Power-5th + Octave Drive (${bar.chord})`;
  } else if (isIntroOrOutro) {
    lh = lhBallad(m2n(bassMidi), fifth, octN, tenth);
    lhLabel = `1–5–8–10 Ballad Spread (${bar.chord})`;
  } else {
    lh = lhRipple(m2n(bassMidi), fifth, octN, tenth);
    lhLabel = `Flowing 8th-Note Ripple (${bar.chord})`;
  }
  return { ...bar, lh, lhLabel, rh: enrichRhForChord(bar.rh, bar.chord, isChorus, false) };
});

// =========================================================================
// v3 & v4: NEW ORIGINAL SONG "Cracked Marble (裂紋之石)" (36 bars: 78 BPM & 122 BPM Fast!)
// =========================================================================
function buildNewStoneSong(isFast) {
  const bars = [];
  let n = 1;
  const add = (b) => bars.push({ barNumber: n++, pedal: 'clean-bar', ...b });
  const mkLh = (chordName, mode) => {
    const bm = CHORD_BASS_MIDI[chordName] || 43;
    if (isFast) return lhFastRockChug(bm);
    if (mode === 'chorus') return lhRockPowerDrive(bm);
    if (mode === 'intro') return lhBallad(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 16));
    return lhRipple(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 16));
  };

  // Intro (4b): Brooding G -> Em -> Cmaj9 -> D9
  add({ section: 'Intro', chord: 'Gadd9', dynamic: isFast ? 'f' : 'mp', lhLabel: isFast ? '⚡ Fast Rock Chug (G)' : '1–5–8–10 Spread (G)', cue: isFast ? '⚡ 122 BPM Fast Rock Intro!' : 'Brooding stone-pulse opening motif',
    lh: mkLh('Gadd9', 'intro'), rh: [chord(['D4', 'B4'], 0, 2, '•'), { note: 'A4', beat: 2, dur: 1, motion: '↓' }, { note: 'G4', beat: 3, dur: 1, motion: '↓' }, chord(['D4', 'A4'], 4, 2, '↑'), chord(['D4', 'B4'], 6, 2, '↑')] });
  add({ section: 'Intro', chord: 'Em9', dynamic: isFast ? 'f' : 'mp', lhLabel: isFast ? '⚡ Fast Rock Chug (Em)' : '1–5–8–10 Spread (Em)', cue: 'Echoing minor sigh F♯4 → G4 → B4',
    lh: mkLh('Em9', 'intro'), rh: [chord(['D4', 'F#4'], 0, 2, '↓'), { note: 'G4', beat: 2, dur: 2, motion: '↑' }, chord(['E4', 'B4'], 4, 4, '↑')] });
  add({ section: 'Intro', chord: 'Cmaj9', dynamic: isFast ? 'f' : 'mp', lhLabel: isFast ? '⚡ Fast Rock Chug (C)' : '1–5–8–10 Spread (C)', cue: 'Warm Cmaj9 swell D5 → C5 → B4',
    lh: mkLh('Cmaj9', 'intro'), rh: [chord(['E4', 'B4', 'D5'], 0, 2, '↑'), { note: 'C5', beat: 2, dur: 2, motion: '↓' }, chord(['E4', 'G4', 'B4'], 4, 4, '↓')] });
  add({ section: 'Intro', chord: 'D9', dynamic: 'mf', lhLabel: isFast ? '⚡ Fast Rock Build (D)' : 'Rock Swell (D9)', cue: 'Launch into Verse 1!',
    lh: mkLh('D9', 'chorus'), rh: [chord(['F#4', 'A4', 'D5'], 0, 4, '↑'), chord(['F#4', 'A4', 'C5'], 4, 4, '↓')] });

  // Verse (8b)
  const verseProg = ['G', 'Em7', 'Cmaj9', 'D9', 'G', 'Em7', 'Am7', 'D9'];
  verseProg.forEach((ch, i) => {
    const isEnd = i === 7;
    add({
      section: 'Verse', chord: ch, dynamic: i >= 4 ? 'mf' : 'mp',
      lhLabel: isFast ? `⚡ Fast Rock Chug (${ch})` : `Rock Ballad 8th Groove (${ch})`,
      cue: isEnd ? 'Soaring pickup into Chorus!' : `Original Verse bar ${i + 1} (${ch})`,
      lh: mkLh(ch, isEnd ? 'chorus' : 'verse'),
      rh: i % 2 === 0
        ? [chord(['G4', 'B4'], 1, 1, '↑'), { note: 'D5', beat: 2, dur: 2, motion: '↑' }, chord(['G4', 'E5'], 4, 2, '↑'), { note: 'D5', beat: 6, dur: 2, motion: '↓' }]
        : [chord(['F#4', 'B4'], 0, 2, '↓'), { note: 'A4', beat: 2, dur: 2, motion: '↓' }, chord(['F#4', 'D5'], 4, 2, '↑'), { note: isEnd ? 'G5' : 'B4', beat: 6, dur: 2, motion: isEnd ? '↑' : '↓' }],
    });
  });

  // Chorus (8b helper)
  const addChorus = (secName) => {
    const prog = ['G', 'D/F♯', 'Em7', 'Bm7', 'Cmaj9', 'G/B', 'Am7', 'D9'];
    const hooks = [
      [chord(['G4', 'B4', 'G5'], 0, 2, '↑'), chord(['G4', 'B4', 'F#5'], 2, 2, '↓'), chord(['G4', 'B4', 'D5'], 4, 2, '↓'), chord(['G4', 'B4', 'E5'], 6, 2, '↑')],
      [chord(['A4', 'D5', 'F#5'], 0, 2, '↑'), chord(['A4', 'D5', 'A5'], 2, 2, '↑'), chord(['A4', 'D5', 'G5'], 4, 2, '↓'), chord(['A4', 'D5', 'F#5'], 6, 2, '↓')],
      [chord(['G4', 'B4', 'E5'], 0, 2, '↓'), chord(['G4', 'B4', 'D5'], 2, 2, '↓'), chord(['E4', 'G4', 'B4'], 4, 2, '↓'), chord(['G4', 'B4', 'D5'], 6, 2, '↑')],
      [chord(['F#4', 'B4', 'D5'], 0, 3, '='), { note: 'C5', beat: 3, dur: 1, motion: '↓' }, chord(['F#4', 'A4', 'D5'], 4, 4, '↑')],
      [chord(['G4', 'B4', 'E5'], 0, 2, '↑'), chord(['B4', 'E5', 'G5'], 2, 2, '↑'), chord(['G4', 'B4', 'E5'], 4, 2, '↓'), chord(['G4', 'B4', 'D5'], 6, 2, '↓')],
      [chord(['D4', 'G4', 'B4'], 0, 2, '↓'), chord(['G4', 'D5'], 2, 2, '↑'), chord(['G4', 'E5'], 4, 2, '↑'), chord(['G4', 'D5'], 6, 2, '↓')],
      [chord(['E4', 'A4', 'C5'], 0, 2, '↓'), chord(['G4', 'B4', 'D5'], 2, 2, '↑'), chord(['G4', 'C5', 'E5'], 4, 2, '↑'), chord(['B4', 'E5', 'G5'], 6, 2, '↑')],
      [chord(['A4', 'D5', 'F#5'], 0, 4, '↓'), chord(['A4', 'D5', 'E5'], 4, 4, '↓')],
    ];
    prog.forEach((ch, i) => add({
      section: secName, chord: ch, dynamic: secName.includes('Final') ? 'ff' : 'f',
      lhLabel: isFast ? `⚡ Fast Rock Chug (${ch})` : `Rock Power-5th Drive (${ch})`,
      cue: `${secName} — anthemic stone-rock melody (${ch})`,
      lh: mkLh(ch, 'chorus'), rh: hooks[i],
    }));
  };

  addChorus('Chorus 1');

  // Bridge (4b): B7 (D#) -> Em -> Cm6 (Eb!) -> D9
  add({ section: 'Bridge', chord: 'B7', dynamic: 'f', colorShift: true, lhLabel: '✦ Color Shift V7/vi: B7 (D♯)', cue: '✦ Secondary dominant B7 (D♯!) dramatic twist',
    lh: mkLh('B7', 'chorus'), rh: [chord(['F#4', 'D#5'], 0, 3, '↑'), { note: 'E5', beat: 3, dur: 1, motion: '↑' }, chord(['F#4', 'F#5'], 4, 4, '↑')] });
  add({ section: 'Bridge', chord: 'Em9', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Rock Solo (Em)' : 'Emotional Peak (Em9)', cue: 'Soaring E minor release',
    lh: mkLh('Em9', 'chorus'), rh: [chord(['B4', 'G5'], 0, 2, '↑'), chord(['B4', 'F#5'], 2, 2, '↓'), chord(['G4', 'E5'], 4, 4, '↓')] });
  add({ section: 'Bridge', chord: 'Cm6', dynamic: 'mf', colorShift: true, lhLabel: '✦ Borrowed Minor-4 Cm6 (E♭!)', cue: '✦ Heartbreak borrowed Cm6 (E♭) color shift',
    lh: mkLh('Cm6', 'verse'), rh: [chord(['Eb4', 'G4', 'C5'], 0, 4, '↓'), chord(['Eb4', 'G4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Bridge', chord: 'D9', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Drum Build (D)' : 'Final Chorus Swell (D9)', cue: 'Explode into Final Chorus!',
    lh: mkLh('D9', 'chorus'), rh: [chord(['A4', 'D5', 'F#5'], 0, 4, '↑'), chord(['B4', 'D5', 'G5'], 4, 4, '↑')] });

  addChorus('Final Chorus');

  // Outro (4b)
  add({ section: 'Outro', chord: 'Gadd9', dynamic: 'mp', lhLabel: '1–5–8–10 Spread (G)', cue: 'Echo of opening stone motif',
    lh: mkLh('Gadd9', 'intro'), rh: [chord(['D4', 'B4'], 0, 4, '↓'), chord(['D4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'Em9', dynamic: 'p', lhLabel: '1–5–8–10 Spread (Em)', cue: 'Softening...',
    lh: mkLh('Em9', 'intro'), rh: [chord(['D4', 'G4'], 0, 4, '↓'), chord(['D4', 'F#4'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'Cm6', dynamic: 'pp', colorShift: true, ritFactor: 0.78, lhLabel: '✦ Final Borrowed Cm6 (E♭)', cue: 'rit. — One last bittersweet E♭ sigh',
    lh: lhBallad('C2', 'G2', 'C3', 'Eb3'), rh: [chord(['Eb4', 'G4', 'C5'], 0, 4, '↑'), chord(['Eb4', 'G4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'Gadd9', dynamic: 'pp', pedal: 'hold', ritFactor: 0.52, isRolledEnd: true, lhLabel: 'Warm Rolled Gadd9 Ending', cue: 'rit. — Cracked Marble (裂紋之石) final resolution',
    lh: [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }],
    rh: [{ note: 'A4', beat: 3, dur: 5, motion: '=' }, chord(['B4', 'D5', 'G5'], 4, 4, '↑')] });

  return bars;
}

const v3Bars = buildNewStoneSong(false);
const v4Bars = buildNewStoneSong(true);

// =========================================================================
// v5: STANDARD POP REHARMONIZATION (1645 Verse + 4536251 Chorus, 92 bars)
// =========================================================================
const POP_1645 = ['Gadd9', 'Em7', 'Cmaj9', 'D9'];
const POP_4536251 = ['Cmaj9', 'D9', 'Bm7', 'Em7', 'Am7', 'D9', 'Gadd9', 'G'];
const v5Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'Gadd9' : (isChorus ? POP_4536251[idx % 8] : POP_1645[idx % 4]);
  const bm = CHORD_BASS_MIDI[newChord] || 43;
  const chordSemis = (CHORD_TONES[newChord] || ['G', 'B', 'D']).map(pitchClassToSemitone);
  const fifth = pickByPriority(bm, chordSemis, [7, 8, 6], 7);
  const octN = m2n(bm + 12);
  const tenth = pickByPriority(bm, chordSemis, [16, 15, 14, 19], 16);
  const lh = bar.isRolledEnd
    ? [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }]
    : (isChorus ? lhChorusDrive(m2n(bm), fifth, octN, tenth) : lhRipple(m2n(bm), fifth, octN, tenth));
  return {
    ...bar,
    chord: newChord,
    lh,
    lhLabel: isChorus ? `4536251 Pop Reharm (${newChord})` : `1645 Pop Reharm (${newChord})`,
    cue: `${isChorus ? '[4536251]' : '[1645]'} ${bar.cue}`,
    rh: enrichRhForChord(bar.rh, newChord, isChorus, false),
  };
});

// =========================================================================
// v6: PACHELBEL CANON DESCENDING-BASS VARIANT (1->7->6->5->4->3->2->5, 92 bars)
// =========================================================================
const CANON_8 = ['G', 'D/F♯', 'Em7', 'Bm/D', 'Cmaj9', 'G/B', 'Am7', 'D9'];
const v6Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'Gadd9' : CANON_8[idx % 8];
  const bm = CHORD_BASS_MIDI[newChord] || 43;
  const chordSemis = (CHORD_TONES[newChord] || ['G', 'B', 'D']).map(pitchClassToSemitone);
  const fifth = pickByPriority(bm, chordSemis, [7, 8, 6], 7);
  const octN = m2n(bm + 12);
  const tenth = pickByPriority(bm, chordSemis, [16, 15, 14, 19], 16);
  const lh = bar.isRolledEnd
    ? [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }]
    : (isChorus ? lhChorusDrive(m2n(bm), fifth, octN, tenth) : lhBallad(m2n(bm), fifth, octN, tenth));
  return {
    ...bar,
    chord: newChord,
    lh,
    lhLabel: `Canon Bass (${idx % 8 + 1}/8): ${newChord}`,
    cue: `[Canon 1→7→6→5→4→3→2→5] ${bar.cue}`,
    rh: enrichRhForChord(bar.rh, newChord, isChorus, false),
  };
});

// =========================================================================
// v7: CHINESE-STYLE MAJOR PENTATONIC ADAPTATION (宫调式: G-A-B-D-E, 92 bars)
// =========================================================================
const G_PENTA = [7, 9, 11, 2, 4]; // G, A, B, D, E
function snapToScale(midi, allowedSemis) {
  const pc = ((midi % 12) + 12) % 12;
  if (allowedSemis.includes(pc)) return midi;
  for (let d = 1; d <= 3; d++) {
    if (allowedSemis.includes(((midi - d) % 12 + 12) % 12)) return midi - d;
    if (allowedSemis.includes(((midi + d) % 12 + 12) % 12)) return midi + d;
  }
  return midi;
}

const CHINA_MAJ_PROG = ['Gadd9', 'Em7', 'Cmaj9', 'D', 'Gadd9', 'Bm7', 'Am7', 'D'];
const v7Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'Gadd9' : CHINA_MAJ_PROG[idx % 8];
  const bm = CHORD_BASS_MIDI[newChord] || 43;
  const lh = bar.isRolledEnd
    ? [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }]
    : (isChorus
        ? lhRockPowerDrive(bm)
        : lhBallad(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 14)));
  const pentaRh = bar.rh.map(item => {
    const notes = getItemNotes(item).map(n => m2n(snapToScale(parseNote(n).midi, G_PENTA)));
    return notes.length === 1 ? { ...item, note: notes[0], notes: undefined } : { ...item, notes, note: undefined };
  });
  return {
    ...bar,
    chord: newChord,
    lh,
    lhLabel: `宫调式 Guzheng 1–5–8–9 (${newChord})`,
    cue: `[中国风大调五声 · 宫调式] ${bar.cue}`,
    rh: enrichRhForChord(pentaRh, newChord, isChorus, true),
  };
});

// =========================================================================
// v8: CHINESE-STYLE MINOR PENTATONIC ADAPTATION (羽调式: E-G-A-B-D, 92 bars)
// =========================================================================
const E_MINOR_PENTA = [4, 7, 9, 11, 2]; // E, G, A, B, D (羽调式)
const CHINA_MIN_PROG = ['Em', 'C', 'D', 'Em', 'Am7', 'Em', 'B7', 'Em'];
const v8Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'Em9' : CHINA_MIN_PROG[idx % 8];
  const isB7 = newChord === 'B7';
  const bm = CHORD_BASS_MIDI[newChord] || 40;
  const lh = bar.isRolledEnd
    ? [{ note: 'E2', beat: 0, dur: 8 }, { note: 'B2', beat: 1, dur: 7 }, { note: 'E3', beat: 2, dur: 6 }]
    : (isChorus
        ? lhRockPowerDrive(bm)
        : lhBallad(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 15)));
  // Shift melody down a minor 3rd into E minor pentatonic (羽调式悲情色彩!)
  const minRh = bar.rh.map(item => {
    const notes = getItemNotes(item).map(n => {
      const shifted = Math.max(55, parseNote(n).midi - 3);
      return m2n(snapToScale(shifted, isB7 ? [4, 6, 7, 11, 3] : E_MINOR_PENTA));
    });
    return notes.length === 1 ? { ...item, note: notes[0], notes: undefined } : { ...item, notes, note: undefined };
  });
  return {
    ...bar,
    chord: newChord,
    colorShift: isB7 || bar.colorShift,
    lh,
    lhLabel: isB7 ? '✦ 羽调式属七张力 B7 (D♯!)' : `羽调式悲情五声 (${newChord})`,
    cue: `[中国风小调五声 · 羽调式] ${bar.cue}`,
    rh: enrichRhForChord(minRh, newChord, isChorus, true),
  };
});

const songObj = {
  id: 'aching-stone-8v',
  title: 'Aching Stone — 8-Version Lab',
  subtitle: '會痛的石頭 · 8版本改编实验室',
  artist: 'MIDI · Rock · New Song · Fast · 4536251 · Canon · 中国风大/小调',
  theme: 'studio-dark',
  bpm: 77,
  defaultJianpu: true,
  keyboardRange: ['A1', 'A5'],
  keySignature: {
    tonic: 'G',
    preferSharps: true,
    label: 'G Major / E Minor · 1 Black Key: F♯ (7)',
    colorShiftLabel: '✦ Color Shift: Secondary B7 (D♯) & Borrowed Cm6 (E♭)',
    blackKeys: ['F#'],
    borrowedNotes: ['D#', 'Eb'],
    scaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
  },
  chordTones: CHORD_TONES,
  bars: v1Bars,
  history: [
    {
      id: 'v1', version: 1, timestamp: '1 · Original MIDI',
      userPrompt: '原曲完整复刻 113_萧敬腾_会痛的石头.mid',
      assistantSummary: `完整提取 92 小节原曲 MIDI（Intro → Verse 1 → Pre-Chorus → Chorus 1 → Interlude → Verse 2 → Final Chorus → Outro，77 BPM，G 大调）。`,
      tags: ['original-midi', '92 bars', '77 BPM'],
      snapshot: { bars: v1Bars, bpm: 77, theme: 'studio-dark' },
    },
    {
      id: 'v2', version: 2, timestamp: '2 · Lyrical Rock',
      userPrompt: '改编为饱满的抒情摇滚八度变奏版',
      assistantSummary: '全曲 92 小节升级为 1–5–8–10 分解、八分音符主歌律动与副歌强力五度/八度推动，右手加厚三音和声。',
      tags: ['lyrical-rock', 'octave-drive', '80 BPM'],
      snapshot: { bars: v2Bars, bpm: 80, theme: 'taipei-nocturne' },
    },
    {
      id: 'v3', version: 3, timestamp: '3 · New Song',
      userPrompt: '提炼原曲核心情绪，创作原创新歌《裂纹之石》',
      assistantSummary: '保留 G→Em→C 沉郁铺垫与副歌爆发基因，创作 36 小节原创抒情摇滚新曲《Cracked Marble · 裂紋之石》（含 B7 与借用 Cm6 桥段）。',
      tags: ['new-song', '36 bars', '78 BPM'],
      snapshot: { bars: v3Bars, bpm: 78, theme: 'taipei-nocturne' },
    },
    {
      id: 'v4', version: 4, timestamp: '4 · Fast Rock',
      userPrompt: '产出高燃疾风摇滚快版',
      assistantSummary: '速度拉升至 122 BPM，左手改为连续八分强力五度/八度摇滚扫弦律动，适合高速爆发力练习。',
      tags: ['fast-rock', '122 BPM', '36 bars'],
      snapshot: { bars: v4Bars, bpm: 122, theme: 'taipei-nocturne' },
    },
    {
      id: 'v5', version: 5, timestamp: '5 · Pop 4536251',
      userPrompt: '用流行标准和弦进行重配（主歌 1645 + 副歌 4536251）',
      assistantSummary: '保留原曲 92 小节旋律，将主歌重配为经典 1645（G→Em7→Cmaj9→D9），副歌重配为黄金 4536251（Cmaj9→D9→Bm7→Em7→Am7→D9→G）。',
      tags: ['4536251', '1645', 'pop-reharm'],
      snapshot: { bars: v5Bars, bpm: 78, theme: 'studio-dark' },
    },
    {
      id: 'v6', version: 6, timestamp: '6 · Canon Variant',
      userPrompt: '改编为卡农下行低音变体（1→7→6→5→4→3→2→5）',
      assistantSummary: '全曲 92 小节重构为纯正卡农级进低音线（G→D/F♯→Em7→Bm/D→Cmaj9→G/B→Am7→D9），左手丝滑阶梯下行。',
      tags: ['canon', 'slash-bass', '76 BPM'],
      snapshot: { bars: v6Bars, bpm: 76, theme: 'studio-dark' },
    },
    {
      id: 'v7', version: 7, timestamp: '7 · 中国风大调',
      userPrompt: '改编为中国风大调五声版（宫调式 1-2-3-5-6）',
      assistantSummary: '旋律精准量化至 G 宫五声音阶（G-A-B-D-E），左手配古筝 1–5–8–9 开放分解，右手加入中国风四五度空灵和声。',
      tags: ['中国风大调', '宫调式', 'pentatonic'],
      snapshot: { bars: v7Bars, bpm: 76, theme: 'taipei-nocturne' },
    },
    {
      id: 'v8', version: 8, timestamp: '8 · 中国风小调',
      userPrompt: '改编为中国风小调五声悲情版（羽调式 E 小调）',
      assistantSummary: '转入关系小调 E 羽五声音阶（E-G-A-B-D），配 Em→C→D→Em→Am7→B7(D♯) 江湖悲情和声进行，彻底焕发古风武侠宿命感！',
      tags: ['中国风小调', '羽调式', 'E minor'],
      snapshot: { bars: v8Bars, bpm: 74, theme: 'taipei-nocturne' },
    },
  ],
};

const outCode = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(songObj, null, 2)});\n})(window);\n`;
const outPath = path.join(rootDir, 'songs', 'aching-stone-8v.js');
fs.writeFileSync(outPath, outCode, 'utf8');
console.log(`Built 8-version songs/aching-stone-8v.js: v1=${v1Bars.length}b .. v8=${v8Bars.length}b`);
