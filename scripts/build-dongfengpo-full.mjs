#!/usr/bin/env node
/**
 * Builds the 4-version Chinese-Style Lyrical Rock song conversation:
 *   songs/dong-feng-po-evolution.js
 *   - v1: Full 94-bar MIDI reproduction from 074_周杰伦_东风破.mid (73 BPM)
 *   - v2: Full 94-bar Chinese Lyrical Rock variation (80 BPM, power-5th/octave rock LH + pentatonic RH)
 *   - v3: Full 36-bar Original New Song "Ink & Thunder (墨染東風)" — Chinese Lyrical Rock (82 BPM)
 *   - v4: Fast Rock Version "Ink & Thunder · 疾風搖滾快版" (122 BPM, driving 8th-note rock octaves!)
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795755422198_3865e6be.mid';

const theoryCode = fs.readFileSync(path.join(rootDir, 'engine', 'music-theory.js'), 'utf8');
const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(theoryCode, sb);
const { parseNote, pitchClassToSemitone, getItemNotes } = sb.PianoStudio.theory;
const { lhBallad, lhRipple, lhChorusDrive, oct, chord } = sb.PianoStudio.helpers;

const NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NAMES_FLAT  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const m2n = (m, flats = false) => (flats ? NAMES_FLAT : NAMES_SHARP)[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);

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
  // G Major (Bars 1-70)
  'G':      ['G', 'B', 'D'],
  'Gadd9':  ['G', 'A', 'B', 'D'],
  'D/F♯':   ['D', 'F#', 'A'],
  'Em':     ['E', 'G', 'B'],
  'Em7':    ['E', 'G', 'B', 'D'],
  'Bm':     ['B', 'D', 'F#'],
  'Bm7':    ['B', 'D', 'F#', 'A'],
  'C':      ['C', 'E', 'G'],
  'Cmaj9':  ['C', 'E', 'G', 'B', 'D'],
  'Am7':    ['A', 'C', 'E', 'G'],
  'D':      ['D', 'F#', 'A'],
  'D5':     ['D', 'A', 'E'],
  // A♭ Major Modulation (Bars 71-94)
  'A♭':     ['Ab', 'C', 'Eb'],
  'E♭/G':   ['Eb', 'G', 'Bb'],
  'Fm':     ['F', 'Ab', 'C'],
  'Fm7':    ['F', 'Ab', 'C', 'Eb'],
  'Cm7':    ['C', 'Eb', 'G', 'Bb'],
  'D♭':     ['Db', 'F', 'Ab'],
  'D♭maj9': ['Db', 'F', 'Ab', 'C', 'Eb'],
  'B♭m7':   ['Bb', 'Db', 'F', 'Ab'],
  'E♭':     ['Eb', 'G', 'Bb'],
  'A♭add9': ['Ab', 'Bb', 'C', 'Eb'],
};

function inferChord(bassMidi, isModulated) {
  const pc = ((bassMidi % 12) + 12) % 12;
  if (!isModulated) {
    if (pc === 7) return 'G';
    if (pc === 6) return 'D/F♯';
    if (pc === 4) return 'Em';
    if (pc === 11) return 'Bm';
    if (pc === 0) return 'C';
    if (pc === 9) return 'Am7';
    if (pc === 2) return 'D';
    return 'G';
  }
  if (pc === 8) return 'A♭';
  if (pc === 7) return 'E♭/G';
  if (pc === 5) return 'Fm';
  if (pc === 0) return 'Cm7';
  if (pc === 1) return 'D♭';
  if (pc === 10) return 'B♭m7';
  if (pc === 3) return 'E♭';
  return 'A♭';
}

function sectionForBar(idx) {
  if (idx < 4) return { section: 'Intro', dynamic: 'mp', cue: 'Iconic 東風破 Pipa/Erhu opening (G Major)' };
  if (idx < 21) return { section: 'Verse 1', dynamic: 'mp', cue: idx < 12 ? '一盞離愁 孤單佇立在窗口' : '一壺漂泊 浪跡天涯難入喉' };
  if (idx < 37) return { section: 'Chorus 1', dynamic: 'f', cue: idx < 29 ? '誰在用琵琶彈奏 一曲東風破' : '歲月在牆上剝落 看見小時候' };
  if (idx < 45) return { section: 'Interlude', dynamic: 'mf', cue: 'Erhu & Pipa instrumental bridge' };
  if (idx < 54) return { section: 'Verse 2', dynamic: 'mp', cue: '籬笆外的古道 我牽著你走過' };
  if (idx < 70) return { section: 'Chorus 2', dynamic: 'f', cue: '誰在用琵琶彈奏 一曲東風破 (Chorus 2)' };
  if (idx < 86) return { section: 'Final Chorus (A♭)', dynamic: 'ff', colorShift: true, cue: '✦ +1 Semitone Key Change to A♭ Major! Soaring climax!' };
  return { section: 'Outro', dynamic: idx >= 91 ? 'pp' : 'p', colorShift: true, cue: idx >= 91 ? 'rit. — Fading East Wind coda in A♭ Major' : 'Outro — A♭ Major pentatonic echo' };
}

const tracks = parseMidi(MIDI_PATH);
const melNotes = tracks[1].notes;
const brNotes = tracks[2].notes;
const pnoNotes = tracks[3].notes;

const START_OFFSET = 0.47;
const TOTAL_BARS = 94;
let prevMel = 71;

// =========================================================================
// v1: FULL 94-BAR MIDI REPRODUCTION OF 東風破
// =========================================================================
const v1Bars = [];
for (let b = 0; b < TOTAL_BARS; b++) {
  const b0 = START_OFFSET + b * 4;
  const b1 = b0 + 4;
  const meta = sectionForBar(b);
  const isMod = b >= 70;

  const mBar = melNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const brBar = brNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const pBar = pnoNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);

  const rhSource = mBar.length > 0 ? mBar : (brBar.length > 0 ? brBar : pBar.filter(n => n.midi >= 60));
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
      const names = cell.midis.slice(-2).map(m => m2n(m, isMod));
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
      const names = picked.map(m => m2n(m, isMod));
      return names.length === 1
        ? { note: names[0], beat, dur: cell.dur }
        : { notes: names, beat, dur: cell.dur };
    });

  const lowestBass = lhCandidates.length ? Math.min(...lhCandidates.map(n => n.midi)) : (isMod ? 44 : 43);
  const chordName = inferChord(lowestBass, isMod);

  const barObj = {
    section: meta.section,
    barNumber: b + 1,
    chord: chordName,
    dynamic: meta.dynamic,
    pedal: b === TOTAL_BARS - 1 ? 'hold' : 'clean-bar',
    lhLabel: `MIDI Piano Track (${chordName})`,
    cue: meta.cue,
    lh: lh.length ? lh : [{ note: m2n(Math.max(36, Math.min(55, lowestBass)), isMod), beat: 0, dur: 8 }],
    rh,
  };
  if (meta.colorShift) barObj.colorShift = true;
  if (b >= TOTAL_BARS - 3) barObj.ritFactor = b === TOTAL_BARS - 1 ? 0.56 : 0.8;
  if (b === TOTAL_BARS - 1) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

// Helper for Chinese Lyrical Rock LH patterns
function lhRockPowerDrive(bassMidi, chordSemis, flats) {
  const root = m2n(bassMidi, flats);
  const fifth = m2n(bassMidi + 7, flats);
  const octNote = m2n(bassMidi + 12, flats);
  // Power-5th rock pulse: Beat 1 octave+5th, 2 fifth, 2& power-chord, 3 octave, 3& fifth, 4 power-chord
  return [
    { notes: [root, fifth, octNote], beat: 0, dur: 2 },
    { note: fifth, beat: 2, dur: 1 },
    { notes: [root, octNote], beat: 3, dur: 1 },
    { notes: [root, fifth, octNote], beat: 4, dur: 2 },
    { note: fifth, beat: 6, dur: 1 },
    { notes: [fifth, octNote], beat: 7, dur: 1 },
  ];
}

function lhFastRockChug(bassMidi, flats) {
  const root = m2n(bassMidi, flats);
  const fifth = m2n(bassMidi + 7, flats);
  const octNote = m2n(bassMidi + 12, flats);
  return [
    { notes: [root, octNote], beat: 0, dur: 1 },
    { note: fifth, beat: 1, dur: 1 },
    { note: octNote, beat: 2, dur: 1 },
    { notes: [root, fifth], beat: 3, dur: 1 },
    { notes: [root, octNote], beat: 4, dur: 1 },
    { note: fifth, beat: 5, dur: 1 },
    { note: octNote, beat: 6, dur: 1 },
    { notes: [fifth, octNote], beat: 7, dur: 1 },
  ];
}

// =========================================================================
// v2: FULL 94-BAR CHINESE LYRICAL ROCK VARIATION OF 東風破 (80 BPM)
// =========================================================================
const v2Bars = v1Bars.map((bar, idx) => {
  const isMod = idx >= 70;
  const isChorus = /Chorus/.test(bar.section);
  const isIntroOrOutro = /Intro|Outro/.test(bar.section);
  const chordSemis = (CHORD_TONES[bar.chord] || ['G', 'B', 'D']).map(pitchClassToSemitone);
  const firstLh = getItemNotes(bar.lh[0]);
  let bassMidi = firstLh.length ? parseNote(firstLh[0]).midi : (isMod ? 44 : 43);
  while (bassMidi > 45) bassMidi -= 12;
  while (bassMidi < 33) bassMidi += 12;

  let newLh = bar.lh;
  let lhLabel = bar.lhLabel;
  if (bar.isRolledEnd) {
    newLh = [{ note: 'Ab2', beat: 0, dur: 8 }, { note: 'Eb3', beat: 1, dur: 7 }, { note: 'Ab3', beat: 2, dur: 6 }];
    lhLabel = 'Rolled A♭add9 Rock Ballad Ending';
  } else if (isChorus) {
    newLh = lhRockPowerDrive(bassMidi, chordSemis, isMod);
    lhLabel = `Lyrical Rock Power-5th Drive (${bar.chord})`;
  } else if (isIntroOrOutro) {
    newLh = lhBallad(m2n(bassMidi, isMod), m2n(bassMidi + 7, isMod), m2n(bassMidi + 12, isMod), m2n(bassMidi + 14, isMod));
    lhLabel = `Guzheng 1–5–8–9 Open Spread (${bar.chord})`;
  } else {
    newLh = lhRipple(m2n(bassMidi, isMod), m2n(bassMidi + 7, isMod), m2n(bassMidi + 12, isMod), m2n(bassMidi + 14, isMod));
    lhLabel = `Lyrical Rock 8th Groove (${bar.chord})`;
  }

  // Enrich RH with Chinese pentatonic 4ths/5ths & rock chorus chords
  const newRh = bar.rh.map(item => {
    const notes = getItemNotes(item);
    if (!notes.length) return item;
    const topMidi = parseNote(notes[notes.length - 1]).midi;
    const shouldFill = isChorus ? (item.beat % 2 === 0 || item.dur >= 2) : (item.beat === 0 || item.dur >= 2);
    if (!shouldFill) return item;
    // Prefer open Chinese-wind 4th/5th (5, 7 semitones) + chord 3rd
    const low1 = (() => {
      for (const iv of [5, 7, 4, 3]) {
        const c = topMidi - iv;
        if (chordSemis.includes(c % 12)) return c;
      }
      return topMidi - 7;
    })();
    const low2 = isChorus ? topMidi - 12 : null;
    const uniq = Array.from(new Set([low2, low1, topMidi].filter(x => x !== null && x >= 55))).sort((a, b) => a - b);
    return uniq.length > 1
      ? { notes: uniq.map(m => m2n(m, isMod)), beat: item.beat, dur: item.dur, motion: item.motion }
      : item;
  });

  return { ...bar, lh: newLh, lhLabel, rh: newRh };
});

// =========================================================================
// v3: NEW SONG FROM CORE IDEA — "Ink & Thunder (墨染東風)" (36 bars, 82 BPM)
// Chinese-Style Lyrical Rock (中國風抒情搖滾): G Major Pentatonic -> A♭ Major Climax!
// =========================================================================
function buildNewChineseRockSong(isFast) {
  const bars = [];
  let n = 1;
  const add = (b) => bars.push({ barNumber: n++, pedal: 'clean-bar', ...b });
  const shiftChord = (notes, delta, flats) => notes.map(nt => m2n(parseNote(nt).midi + delta, flats));
  const makeLh = (bassMidi, chordName, mode, flats) => {
    if (isFast) return lhFastRockChug(bassMidi, flats);
    if (mode === 'chorus') return lhRockPowerDrive(bassMidi, [], flats);
    if (mode === 'intro') return lhBallad(m2n(bassMidi, flats), m2n(bassMidi + 7, flats), m2n(bassMidi + 12, flats), m2n(bassMidi + 14, flats));
    return lhRipple(m2n(bassMidi, flats), m2n(bassMidi + 7, flats), m2n(bassMidi + 12, flats), m2n(bassMidi + 14, flats));
  };

  // 1. Guzheng Pentatonic Intro (4 bars) — Open 4th/5th Chinese chimes (G-A-B-D-E)
  add({ section: 'Guzheng Intro', chord: 'Gadd9', dynamic: isFast ? 'f' : 'mp',
    lhLabel: isFast ? 'Fast Rock 8th Chug (G)' : 'Guzheng 1–5–8–9 Spread (G)',
    cue: isFast ? '⚡ Fast Guzheng-Rock Riff! Driving 122 BPM intro' : 'Guzheng pentatonic chimes (D5→E5→G5→E5→D5)',
    lh: makeLh(43, 'Gadd9', 'intro', false),
    rh: [chord(['A4', 'D5'], 0, 1, '•'), { note: 'E5', beat: 1, dur: 1, motion: '↑' }, chord(['B4', 'G5'], 2, 2, '↑'), { note: 'E5', beat: 4, dur: 1, motion: '↓' }, { note: 'D5', beat: 5, dur: 1, motion: '↓' }, chord(['G4', 'B4'], 6, 2, '↓')] });
  add({ section: 'Guzheng Intro', chord: 'Em7', dynamic: isFast ? 'f' : 'mp',
    lhLabel: isFast ? 'Fast Rock 8th Chug (Em)' : 'Guzheng 1–5–8–9 Spread (Em)',
    cue: 'Pentatonic answer E5 → D5 → B4 → A4',
    lh: makeLh(40, 'Em7', 'intro', false),
    rh: [chord(['B4', 'E5'], 0, 2, '↑'), { note: 'D5', beat: 2, dur: 1, motion: '↓' }, { note: 'B4', beat: 3, dur: 1, motion: '↓' }, chord(['E4', 'A4'], 4, 2, '↓'), chord(['E4', 'G4'], 6, 2, '↓')] });
  add({ section: 'Guzheng Intro', chord: 'Cmaj9', dynamic: isFast ? 'f' : 'mp',
    lhLabel: isFast ? 'Fast Rock 8th Chug (C)' : 'Guzheng 1–5–8–9 Spread (C)',
    cue: 'Soaring open 5th chime G4+D5 → E5 → G5',
    lh: makeLh(36, 'Cmaj9', 'intro', false),
    rh: [chord(['G4', 'D5'], 0, 2, '↑'), { note: 'E5', beat: 2, dur: 2, motion: '↑' }, chord(['B4', 'G5'], 4, 2, '↑'), { note: 'E5', beat: 6, dur: 2, motion: '↓' }] });
  add({ section: 'Guzheng Intro', chord: 'D5', dynamic: isFast ? 'f' : 'mf',
    lhLabel: isFast ? 'Fast Rock Power Build (D5)' : 'Rock Drum-Fill Swell (D5)',
    cue: 'Power-5th D5 launch into Verse 1!',
    lh: makeLh(38, 'D5', 'chorus', false),
    rh: [chord(['A4', 'D5', 'E5'], 0, 4, '↓'), chord(['A4', 'D5'], 4, 2, '='), chord(['A4', 'E5'], 6, 2, '↑')] });

  // 2. Lyrical Rock Verse 1 (8 bars: G -> D/F# -> Em7 -> Bm7 -> Cmaj9 -> G -> Am7 -> D)
  add({ section: 'Verse 1', chord: 'G', dynamic: 'mf', lhLabel: isFast ? 'Fast Rock Chug (G)' : 'Lyrical Rock 8th Groove (G)',
    cue: 'Pentatonic storytelling: B4 → D5 → E5 → D5 → B4',
    lh: makeLh(43, 'G', 'verse', false),
    rh: [chord(['G4', 'B4'], 1, 1, '↓'), { note: 'D5', beat: 2, dur: 1, motion: '↑' }, { note: 'E5', beat: 3, dur: 1, motion: '↑' }, chord(['G4', 'D5'], 4, 2, '↓'), { note: 'B4', beat: 6, dur: 2, motion: '↓' }] });
  add({ section: 'Verse 1', chord: 'D/F♯', dynamic: 'mf', lhLabel: isFast ? 'Fast Rock Chug (F♯)' : 'Canon Rock Bass (D/F♯)',
    cue: 'Descending slash bass F♯2 under A4 → B4 → D5',
    lh: makeLh(42, 'D/F♯', 'verse', false),
    rh: [chord(['F#4', 'A4'], 0, 2, '↓'), { note: 'B4', beat: 2, dur: 2, motion: '↑' }, chord(['F#4', 'D5'], 4, 2, '↑'), { note: 'A4', beat: 6, dur: 2, motion: '↓' }] });
  add({ section: 'Verse 1', chord: 'Em7', dynamic: 'mf', lhLabel: isFast ? 'Fast Rock Chug (Em)' : 'Lyrical Rock 8th Groove (Em)',
    cue: 'Chinese-wind sigh: B4 → A4 → G4 → E4 → G4',
    lh: makeLh(40, 'Em7', 'verse', false),
    rh: [chord(['E4', 'B4'], 0, 2, '↑'), { note: 'A4', beat: 2, dur: 1, motion: '↓' }, { note: 'G4', beat: 3, dur: 1, motion: '↓' }, chord(['E4', 'G4'], 4, 2, '='), { note: 'A4', beat: 6, dur: 2, motion: '↑' }] });
  add({ section: 'Verse 1', chord: 'Bm7', dynamic: 'mf', lhLabel: isFast ? 'Fast Rock Chug (Bm)' : 'Lyrical Rock 8th Groove (Bm)',
    cue: 'Ancient-scroll minor cadence B4 → D5 → A4',
    lh: makeLh(35, 'Bm7', 'verse', false),
    rh: [chord(['F#4', 'B4'], 0, 3, '↑'), { note: 'D5', beat: 3, dur: 1, motion: '↑' }, chord(['F#4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Verse 1', chord: 'Cmaj9', dynamic: 'mf', lhLabel: isFast ? 'Fast Rock Chug (C)' : 'Lyrical Rock 8th Groove (C)',
    cue: 'Warm surge G4 → A4 → B4 → D5 → E5',
    lh: makeLh(36, 'Cmaj9', 'verse', false),
    rh: [chord(['E4', 'G4'], 0, 2, '↓'), { note: 'A4', beat: 2, dur: 1, motion: '↑' }, { note: 'B4', beat: 3, dur: 1, motion: '↑' }, chord(['G4', 'D5'], 4, 2, '↑'), chord(['G4', 'E5'], 6, 2, '↑')] });
  add({ section: 'Verse 1', chord: 'G', dynamic: 'mf', lhLabel: isFast ? 'Fast Rock Chug (G)' : 'Lyrical Rock 8th Groove (G)',
    cue: 'Open pentatonic arch D5 → B4 → G4',
    lh: makeLh(43, 'G', 'verse', false),
    rh: [chord(['G4', 'D5'], 0, 3, '↓'), { note: 'B4', beat: 3, dur: 1, motion: '↓' }, chord(['D4', 'G4'], 4, 4, '↓')] });
  add({ section: 'Verse 1', chord: 'Am7', dynamic: 'f', lhLabel: isFast ? 'Fast Rock Chug (Am)' : 'Pre-Chorus Push (Am7)',
    cue: 'Building guitar-like intensity A4 → B4 → C5 → D5',
    lh: makeLh(33, 'Am7', 'verse', false),
    rh: [chord(['E4', 'A4'], 0, 2, '↑'), { note: 'B4', beat: 2, dur: 2, motion: '↑' }, chord(['E4', 'C5'], 4, 2, '↑'), chord(['G4', 'D5'], 6, 2, '↑')] });
  add({ section: 'Verse 1', chord: 'D', dynamic: 'f', lhLabel: isFast ? 'Fast Rock Crash (D)' : 'Chorus Launch (D)',
    cue: 'Soaring rock pickup into Chorus 1: D5 → E5 → G5!',
    lh: makeLh(38, 'D', 'chorus', false),
    rh: [chord(['A4', 'D5', 'F#5'], 0, 4, '↑'), { note: 'D5', beat: 4, dur: 1, motion: '↓' }, { note: 'E5', beat: 5, dur: 1, motion: '↑' }, chord(['B4', 'G5'], 6, 2, '↑')] });

  // 3. Anthemic Chinese Rock Chorus (8 bars helper, transposable for A♭ climax!)
  const addChorus = (secName, delta, flats, isShift) => {
    const c = (name) => {
      if (!delta) return name;
      const map = { 'G': 'A♭', 'D/F♯': 'E♭/G', 'Em7': 'Fm7', 'Bm7': 'Cm7', 'Cmaj9': 'D♭maj9', 'Am7': 'B♭m7', 'D': 'E♭' };
      return map[name] || name;
    };
    const ch = (arr, beat, dur, motion) => chord(shiftChord(arr, delta, flats), beat, dur, motion);
    const nt = (s, beat, dur, motion) => ({ note: m2n(parseNote(s).midi + delta, flats), beat, dur, motion });
    const flag = isShift ? { colorShift: true } : {};

    add({ section: secName, chord: c('G'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('G')})` : `Rock Power-5th Drive (${c('G')})`,
      cue: isShift ? '✦ +1 Semitone Key-Up Climax! Full octave rock power!' : 'Anthemic Chinese Rock Hook — G5 → E5 → D5 → E5!',
      lh: makeLh(43 + delta, c('G'), 'chorus', flats),
      rh: [ch(['G4', 'D5', 'G5'], 0, 2, '↑'), ch(['G4', 'B4', 'E5'], 2, 2, '↓'), ch(['G4', 'B4', 'D5'], 4, 2, '↓'), ch(['G4', 'B4', 'E5'], 6, 2, '↑')] });
    add({ section: secName, chord: c('D/F♯'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('D/F♯')})` : `Rock Slash Drive (${c('D/F♯')})`,
      cue: 'Soaring pentatonic leap to A5 peak!',
      lh: makeLh(42 + delta, c('D/F♯'), 'chorus', flats),
      rh: [ch(['A4', 'D5', 'F#5'], 0, 2, '↑'), ch(['A4', 'D5', 'A5'], 2, 2, '↑'), ch(['A4', 'D5', 'G5'], 4, 2, '↓'), ch(['A4', 'D5', 'F#5'], 6, 2, '↓')] });
    add({ section: secName, chord: c('Em7'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('Em7')})` : `Rock Power-5th Drive (${c('Em7')})`,
      cue: 'Heroic minor descent E5 → D5 → B4 → D5',
      lh: makeLh(40 + delta, c('Em7'), 'chorus', flats),
      rh: [ch(['G4', 'B4', 'E5'], 0, 2, '↓'), ch(['G4', 'B4', 'D5'], 2, 2, '↓'), ch(['E4', 'G4', 'B4'], 4, 2, '↓'), ch(['G4', 'B4', 'D5'], 6, 2, '↑')] });
    add({ section: secName, chord: c('Bm7'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('Bm7')})` : `Rock Power-5th Drive (${c('Bm7')})`,
      cue: 'Bittersweet ancient-wind suspension',
      lh: makeLh(35 + delta, c('Bm7'), 'chorus', flats),
      rh: [ch(['F#4', 'B4', 'D5'], 0, 3, '='), nt('B4', 3, 1, '↓'), ch(['F#4', 'A4', 'D5'], 4, 4, '↑')] });
    add({ section: secName, chord: c('Cmaj9'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('Cmaj9')})` : `Rock Power-5th Drive (${c('Cmaj9')})`,
      cue: 'Sweeping lyrical rock arch E5 → G5 → E5 → D5',
      lh: makeLh(36 + delta, c('Cmaj9'), 'chorus', flats),
      rh: [ch(['G4', 'B4', 'E5'], 0, 2, '↑'), ch(['B4', 'E5', 'G5'], 2, 2, '↑'), ch(['G4', 'B4', 'E5'], 4, 2, '↓'), ch(['G4', 'B4', 'D5'], 6, 2, '↓')] });
    add({ section: secName, chord: c('G'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('G')})` : `Rock Power-5th Drive (${c('G')})`,
      cue: 'Resonant resolution D5 → B4 → G4 → B4',
      lh: makeLh(43 + delta, c('G'), 'chorus', flats),
      rh: [ch(['G4', 'B4', 'D5'], 0, 2, '='), ch(['D4', 'G4', 'B4'], 2, 2, '↓'), ch(['D4', 'G4'], 4, 2, '↓'), ch(['D4', 'G4', 'B4'], 6, 2, '↑')] });
    add({ section: secName, chord: c('Am7'), dynamic: isShift ? 'ff' : 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Chug (${c('Am7')})` : `Rock Power-5th Drive (${c('Am7')})`,
      cue: 'Driving climb C5 → D5 → E5 → G5',
      lh: makeLh(33 + delta, c('Am7'), 'chorus', flats),
      rh: [ch(['E4', 'A4', 'C5'], 0, 2, '↑'), ch(['G4', 'B4', 'D5'], 2, 2, '↑'), ch(['G4', 'C5', 'E5'], 4, 2, '↑'), ch(['B4', 'E5', 'G5'], 6, 2, '↑')] });
    add({ section: secName, chord: c('D'), dynamic: 'f', ...flag,
      lhLabel: isFast ? `⚡ Fast Rock Crash (${c('D')})` : `Rock Turnaround (${c('D')})`,
      cue: isShift ? 'Grand climax landing before Outro!' : 'Hold soaring D5 before Guitar/Guzheng Bridge!',
      lh: makeLh(38 + delta, c('D'), 'chorus', flats),
      rh: [ch(['A4', 'D5', 'F#5'], 0, 4, '↓'), ch(['A4', 'D5', 'E5'], 4, 4, '↓')] });
  };

  addChorus('Chorus 1', 0, false, false);

  // 4. Pentatonic Rock Bridge + Modulation Prep (4 bars: Em -> C -> D -> Eb!)
  add({ section: 'Rock Bridge', chord: 'Em7', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Rock Solo (Em)' : 'Guitar/Erhu Solo Feel (Em)',
    cue: 'Rapid pentatonic solo lick: G5→E5→D5→E5→G5→A5!',
    lh: makeLh(40, 'Em7', 'chorus', false),
    rh: [{ note: 'G5', beat: 0, dur: 1, motion: '↑' }, { note: 'E5', beat: 1, dur: 1, motion: '↓' }, { note: 'D5', beat: 2, dur: 1, motion: '↓' }, { note: 'E5', beat: 3, dur: 1, motion: '↑' }, chord(['B4', 'G5'], 4, 2, '↑'), chord(['D5', 'A5'], 6, 2, '↑')] });
  add({ section: 'Rock Bridge', chord: 'Cmaj9', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Rock Solo (C)' : 'Soaring Solo Peak (C)',
    cue: 'Cascading Guzheng sweep A5 → G5 → E5 → D5',
    lh: makeLh(36, 'Cmaj9', 'chorus', false),
    rh: [chord(['C5', 'A5'], 0, 2, '='), chord(['B4', 'G5'], 2, 2, '↓'), chord(['G4', 'E5'], 4, 2, '↓'), chord(['G4', 'D5'], 6, 2, '↓')] });
  add({ section: 'Rock Bridge', chord: 'D', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Drum Build (D)' : 'Tension Build (D)',
    cue: 'Prepare for +1 semitone modulation to A♭ Major!',
    lh: makeLh(38, 'D', 'chorus', false),
    rh: [chord(['A4', 'D5', 'F#5'], 0, 4, '↑'), chord(['A4', 'D5', 'F#5'], 4, 4, '=')] });
  add({ section: 'Rock Bridge', chord: 'E♭', dynamic: 'ff', colorShift: true, lhLabel: '✦ Key-Up Pivot Dominant: E♭ (A♭ Major!)',
    cue: '✦ KEY CHANGE! E♭ dominant launches Final Chorus in A♭ Major!',
    lh: makeLh(39, 'E♭', 'chorus', true),
    rh: [chord(['Bb4', 'Eb5', 'G5'], 0, 4, '↑'), chord(['Bb4', 'Eb5', 'Ab5'], 4, 4, '↑')] });

  // 5. Modulated Final Chorus in A♭ Major (+1 semitone!) (8 bars)
  addChorus('Final Chorus (A♭)', 1, true, true);

  // 6. Rolled Pentatonic Outro in A♭ Major (4 bars, rit.)
  add({ section: 'Outro', chord: 'A♭add9', dynamic: 'mp', colorShift: true,
    lhLabel: 'Guzheng 1–5–8–9 Echo (A♭)', cue: 'Echo the opening Guzheng chime in A♭ Major',
    lh: lhBallad('Ab2', 'Eb3', 'Ab3', 'Bb3'),
    rh: [chord(['Bb4', 'Eb5'], 0, 2, '↓'), { note: 'F5', beat: 2, dur: 1, motion: '↑' }, chord(['C5', 'Ab5'], 3, 2, '↑'), { note: 'F5', beat: 5, dur: 1, motion: '↓' }, chord(['Bb4', 'Eb5'], 6, 2, '↓')] });
  add({ section: 'Outro', chord: 'Fm7', dynamic: 'p', colorShift: true,
    lhLabel: 'Soft Pentatonic Echo (Fm7)', cue: 'Wind settles over Fm7',
    lh: lhBallad('F2', 'C3', 'F3', 'Ab3'),
    rh: [chord(['C5', 'F5'], 0, 4, '↑'), chord(['Ab4', 'Eb5'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'D♭maj9', dynamic: 'pp', colorShift: true, ritFactor: 0.78,
    lhLabel: 'Gentle D♭maj9 Sigh', cue: 'rit. — Slowing down smoothly...',
    lh: lhBallad('Db2', 'Ab2', 'Db3', 'Eb3'),
    rh: [chord(['F4', 'Ab4', 'Eb5'], 0, 4, '='), chord(['F4', 'Ab4', 'C5'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'A♭add9', dynamic: 'pp', pedal: 'hold', colorShift: true, ritFactor: 0.52, isRolledEnd: true,
    lhLabel: 'Warm Rolled A♭add9 Ending', cue: 'rit. — Ink & Thunder (墨染東風) rolled pentatonic resolution',
    lh: [{ note: 'Ab2', beat: 0, dur: 8 }, { note: 'Eb3', beat: 1, dur: 7 }, { note: 'Ab3', beat: 2, dur: 6 }],
    rh: [{ note: 'Bb4', beat: 3, dur: 5, motion: '↓' }, chord(['C5', 'Eb5', 'Ab5'], 4, 4, '↑')] });

  return bars;
}

const v3Bars = buildNewChineseRockSong(false);
const v4Bars = buildNewChineseRockSong(true);

const songObj = {
  id: 'dong-feng-po-evolution',
  title: 'East Wind → Ink & Thunder',
  subtitle: '東風破 · 中國風抒情搖滾 (4版本含快版)',
  artist: 'Full 94b MIDI · Lyrical Rock · New Song · 122 BPM Fast Rock',
  theme: 'taipei-nocturne',
  bpm: 122,
  defaultJianpu: true,
  keyboardRange: ['A1', 'A5'],
  keySignature: {
    tonic: 'G',
    preferSharps: true,
    label: 'G Major → A♭ Major Climax · Chinese Pentatonic',
    colorShiftLabel: '✦ +1 Semitone Key Change: A♭ Major (B♭, E♭, A♭, D♭)',
    blackKeys: ['F#'],
    borrowedNotes: ['Ab', 'Bb', 'Db', 'Eb'],
    scaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
  },
  chordTones: CHORD_TONES,
  bars: v4Bars,
  history: [
    {
      id: 'v1',
      version: 1,
      timestamp: 'Stage 1 · Full Reproduce',
      userPrompt: 'Reproduce the full song from 074_周杰伦_东风破.mid (73 BPM)',
      assistantSummary: `Extracted all ${v1Bars.length} bars from your 東風破 MIDI (Intro, Verse 1, Chorus 1, Interlude, Verse 2, Chorus 2, +1 semitone A♭ Major Final Chorus, Outro).`,
      tags: ['reproduce', `${v1Bars.length} bars`, '73 BPM'],
      snapshot: { bars: v1Bars, bpm: 73, theme: 'studio-dark' },
    },
    {
      id: 'v2',
      version: 2,
      timestamp: 'Stage 2 · Lyrical Rock Variation',
      userPrompt: 'Transform 東風破 into Chinese-style Lyrical Rock (中國風抒情搖滾)',
      assistantSummary: `Re-arranged all ${v2Bars.length} bars at 80 BPM with Guzheng 1–5–8–9 open spreads, lyrical rock 8th grooves, power-5th/octave chorus drives, and open 4th/5th pentatonic RH harmonies.`,
      tags: ['lyrical-rock', `${v2Bars.length} bars`, '80 BPM'],
      snapshot: { bars: v2Bars, bpm: 80, theme: 'taipei-nocturne' },
    },
    {
      id: 'v3',
      version: 3,
      timestamp: 'Stage 3 · New Song (Lyrical Rock)',
      userPrompt: 'Write a new Chinese-style Lyrical Rock song from the core idea of 東風破',
      assistantSummary: `Composed "Ink & Thunder (墨染東風)" — a ${v3Bars.length}-bar original Chinese lyrical rock ballad (82 BPM) with Guzheng intro, anthemic rock chorus, pentatonic solo bridge, and +1 semitone A♭ Major climax.`,
      tags: ['new-song', `${v3Bars.length} bars`, '82 BPM'],
      snapshot: { bars: v3Bars, bpm: 82, theme: 'taipei-nocturne' },
    },
    {
      id: 'v4',
      version: 4,
      timestamp: 'Stage 4 · Fast Rock Version',
      userPrompt: 'Add a 4th Fast Rock version (疾風搖滾快版)',
      assistantSummary: `Created the high-energy 122 BPM Fast Rock edition of "Ink & Thunder (墨染東風 · 疾風搖滾快版)" with relentless 8th-note LH rock octave/5th chugs and punchy pentatonic riffs.`,
      tags: ['fast-version', '122 BPM', 'rock-chug'],
      snapshot: { bars: v4Bars, bpm: 122, theme: 'taipei-nocturne' },
    },
  ],
};

const outCode = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(songObj, null, 2)});\n})(window);\n`;
const outPath = path.join(rootDir, 'songs', 'dong-feng-po-evolution.js');
fs.writeFileSync(outPath, outCode, 'utf8');
console.log(`Built 4-version songs/dong-feng-po-evolution.js: v1=${v1Bars.length}b(73bpm), v2=${v2Bars.length}b(80bpm), v3=${v3Bars.length}b(82bpm), v4=${v4Bars.length}b(122bpm)`);
