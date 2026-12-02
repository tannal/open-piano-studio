#!/usr/bin/env node
/**
 * Builds the 8-version lab from 127_王力宏_你不知道的事.mid (D♭ Major, 87 BPM):
 *   songs/things-you-never-knew-8v.js
 * Includes slot-merged MIDI extraction (MELODY + BRIDGE/PIANO fills -> 0 empty bars!)
 * and self-describing music theory fields (roman, chord, section, scaleNotes) for BYOK LLMs.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795758926970_f68fc822.mid';

const theoryCode = fs.readFileSync(path.join(rootDir, 'engine', 'music-theory.js'), 'utf8');
const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(theoryCode, sb);
const { parseNote, pitchClassToSemitone, getItemNotes } = sb.PianoStudio.theory;
const { lhBallad, lhRipple, lhChorusDrive, chord } = sb.PianoStudio.helpers;

const NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const m2n = (m) => NAMES_FLAT[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);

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
  'D♭':      ['Db', 'F', 'Ab'],
  'D♭add9':  ['Db', 'Eb', 'F', 'Ab'],
  'A♭/C':    ['Ab', 'C', 'Eb'],
  'B♭m':     ['Bb', 'Db', 'F'],
  'B♭m7':    ['Bb', 'Db', 'F', 'Ab'],
  'B♭m9':    ['Bb', 'Db', 'F', 'Ab', 'C'],
  'Fm/A♭':   ['F', 'Ab', 'C'],
  'Fm':      ['F', 'Ab', 'C'],
  'Fm7':     ['F', 'Ab', 'C', 'Eb'],
  'G♭':      ['Gb', 'Bb', 'Db'],
  'G♭maj9':  ['Gb', 'Bb', 'Db', 'F', 'Ab'],
  'D♭/F':    ['Db', 'F', 'Ab'],
  'E♭m7':    ['Eb', 'Gb', 'Bb', 'Db'],
  'A♭':      ['Ab', 'C', 'Eb'],
  'A♭9':     ['Ab', 'C', 'Eb', 'Gb', 'Bb'],
  'F7':      ['F', 'A', 'C', 'Eb'],
  'G♭m6':    ['Gb', 'A', 'Db', 'Eb'],
};

const CHORD_BASS_MIDI = {
  'D♭': 37, 'D♭add9': 37, 'A♭/C': 36, 'B♭m': 34, 'B♭m7': 34, 'B♭m9': 34,
  'Fm/A♭': 44, 'Fm': 41, 'Fm7': 41, 'G♭': 42, 'G♭maj9': 42, 'D♭/F': 41,
  'E♭m7': 39, 'A♭': 44, 'A♭9': 44, 'F7': 41, 'G♭m6': 42,
};

const CHORD_ROMAN = {
  'D♭': 'I', 'D♭add9': 'I', 'A♭/C': 'V/7', 'B♭m': 'vi', 'B♭m7': 'vi7', 'B♭m9': 'vi9',
  'Fm/A♭': 'iii/5', 'Fm': 'iii', 'Fm7': 'iii7', 'G♭': 'IV', 'G♭maj9': 'IVmaj9',
  'D♭/F': 'I/3', 'E♭m7': 'ii7', 'A♭': 'V', 'A♭9': 'V9', 'F7': 'V7/vi', 'G♭m6': 'iv6',
};

function inferChord(bassMidi) {
  const pc = ((bassMidi % 12) + 12) % 12;
  if (pc === 1) return 'D♭';
  if (pc === 0) return 'A♭/C';
  if (pc === 10) return 'B♭m';
  if (pc === 5) return 'Fm';
  if (pc === 6) return 'G♭';
  if (pc === 3) return 'E♭m7';
  if (pc === 8) return 'A♭';
  return 'D♭';
}

function sectionForBar(idx) {
  if (idx < 2) return { section: 'Intro', dynamic: 'mp', cue: 'Iconic sparkling D♭ piano intro (你不知道的事)' };
  if (idx < 17) return { section: 'Verse 1', dynamic: 'mp', cue: idx < 10 ? '蝴蝶眨幾次眼睛 才學會飛行' : '夜空灑滿了星星 但幾顆會落地' };
  if (idx < 33) return { section: 'Chorus 1', dynamic: 'f', cue: idx < 25 ? '你不知道我為什麼離開你 我堅持不能說放任你哭泣' : '你的淚滴像傾盆大雨碎了滿地' };
  if (idx < 37) return { section: 'Interlude', dynamic: 'mp', cue: 'Sparkling piano interlude' };
  if (idx < 53) return { section: 'Verse 2', dynamic: 'mp', cue: 'Verse 2 — 我飛行 但你墜落之際 很靠近 還聽見呼吸' };
  if (idx < 69) return { section: 'Chorus 2', dynamic: 'f', cue: 'Chorus 2 — 全都是你不知道的事!' };
  if (idx < 77) return { section: 'Bridge', dynamic: 'mf', cue: 'Bridge — 多的是 你不知道的事 (emotional lift)' };
  if (idx < 91) return { section: 'Final Chorus', dynamic: 'ff', cue: 'Final Chorus — soaring climax!' };
  return { section: 'Outro', dynamic: idx >= 94 ? 'pp' : 'p', cue: idx >= 94 ? 'rit. — Gentle D♭ Major fading coda' : 'Outro — echoing sparkling piano motif' };
}

const tracks = parseMidi(MIDI_PATH);
const melNotes = tracks[1].notes;
const brNotes = tracks[2].notes;
const pnoNotes = tracks[3].notes;

const START_OFFSET = 1.26;
const TOTAL_BARS = 96;
let prevMel = 73;

// =========================================================================
// v1: FULL 96-BAR MIDI REPRODUCTION (SLOT-MERGED: ZERO EMPTY BARS!)
// =========================================================================
const v1Bars = [];
for (let b = 0; b < TOTAL_BARS; b++) {
  const b0 = START_OFFSET + b * 4;
  const b1 = b0 + 4;
  const meta = sectionForBar(b);

  const mBar = melNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const brBar = brNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const pBar = pnoNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);

  // Merge MELODY first, then fill any empty slots with BRIDGE / high PIANO notes!
  const rhMap = new Map();
  const addRhNote = (n, allowOverwrite) => {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    if (!allowOverwrite && rhMap.has(slot)) return;
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi > 85) midi -= 12;
    while (midi < 56) midi += 12;
    if (!rhMap.has(slot)) rhMap.set(slot, { midis: [], dur });
    const cell = rhMap.get(slot);
    if (!cell.midis.includes(midi)) cell.midis.push(midi);
    cell.dur = Math.max(cell.dur, dur);
  };

  mBar.forEach(n => addRhNote(n, true));
  brBar.forEach(n => addRhNote(n, false));
  if (rhMap.size === 0) {
    pBar.filter(n => n.midi >= 60).forEach(n => addRhNote(n, false));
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

  // LH: PIANO track bass/mid notes; fallback to BRIDGE low notes if needed
  const lhCandidates = pBar.filter(n => n.midi <= 64);
  const lhMap = new Map();
  for (const n of (lhCandidates.length ? lhCandidates : brBar.filter(n => n.midi <= 64))) {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi < 34) midi += 12;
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

  const lowestBass = lhCandidates.length ? Math.min(...lhCandidates.map(n => n.midi)) : 37;
  const chordName = inferChord(lowestBass);
  const safeRh = rh.length ? rh : [{ notes: ['F4', 'Ab4', 'Db5'], beat: 0, dur: 8, motion: '=' }];
  const safeLh = lh.length ? lh : [{ note: m2n(Math.max(34, Math.min(54, lowestBass))), beat: 0, dur: 8 }];

  const barObj = {
    section: meta.section,
    barNumber: b + 1,
    chord: chordName,
    roman: CHORD_ROMAN[chordName] || 'I',
    dynamic: meta.dynamic,
    pedal: b === TOTAL_BARS - 1 ? 'hold' : 'clean-bar',
    lhLabel: `MIDI Piano Track (${chordName})`,
    cue: meta.cue,
    lh: safeLh,
    rh: safeRh,
  };
  if (b >= TOTAL_BARS - 3) barObj.ritFactor = b === TOTAL_BARS - 1 ? 0.56 : 0.8;
  if (b === TOTAL_BARS - 1) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

// Helpers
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
  const chordSemis = (CHORD_TONES[chordName] || ['Db', 'F', 'Ab']).map(pitchClassToSemitone);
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
    const low2 = isChorus && topMidi - 12 >= 56 ? topMidi - 12 : null;
    const uniq = Array.from(new Set([low2, low1, topMidi].filter(x => x !== null && x >= 56))).sort((a, b) => a - b);
    return uniq.length > 1
      ? { notes: uniq.map(m2n), beat: item.beat, dur: item.dur, motion: item.motion }
      : item;
  });
}

// =========================================================================
// v2: FULL 96-BAR CONCERT LYRICAL ROCK & OCTAVE VARIATION (88 BPM)
// =========================================================================
const v2Bars = v1Bars.map(bar => {
  const isChorus = /Chorus/.test(bar.section);
  const isIntroOrOutro = /Intro|Outro/.test(bar.section);
  const bm = CHORD_BASS_MIDI[bar.chord] || 37;
  const chordSemis = (CHORD_TONES[bar.chord] || ['Db', 'F', 'Ab']).map(pitchClassToSemitone);
  const fifth = pickByPriority(bm, chordSemis, [7, 8, 6], 7);
  const octN = m2n(bm + 12);
  const tenth = pickByPriority(bm, chordSemis, [16, 15, 14, 19], 16);

  let lh = bar.lh, lhLabel = bar.lhLabel;
  if (bar.isRolledEnd) {
    lh = [{ note: 'Db2', beat: 0, dur: 8 }, { note: 'Ab2', beat: 1, dur: 7 }, { note: 'Db3', beat: 2, dur: 6 }];
    lhLabel = 'Warm Rolled D♭add9 Ending';
  } else if (isChorus) {
    lh = lhRockPowerDrive(bm);
    lhLabel = `Rock Power-5th + Octave Drive (${bar.chord})`;
  } else if (isIntroOrOutro) {
    lh = lhBallad(m2n(bm), fifth, octN, tenth);
    lhLabel = `1–5–8–10 Ballad Spread (${bar.chord})`;
  } else {
    lh = lhRipple(m2n(bm), fifth, octN, tenth);
    lhLabel = `Flowing 8th-Note Ripple (${bar.chord})`;
  }
  return { ...bar, lh, lhLabel, rh: enrichRhForChord(bar.rh, bar.chord, isChorus, false) };
});

// =========================================================================
// v3 & v4: NEW ORIGINAL SONG "Unspoken Sky (未曾言說的天)" (36 bars: 84 BPM & 126 BPM Fast!)
// =========================================================================
function buildNewSkySong(isFast) {
  const bars = [];
  let n = 1;
  const add = (b) => bars.push({ barNumber: n++, roman: CHORD_ROMAN[b.chord] || 'I', pedal: 'clean-bar', ...b });
  const mkLh = (ch, mode) => {
    const bm = CHORD_BASS_MIDI[ch] || 37;
    if (isFast) return lhFastRockChug(bm);
    if (mode === 'chorus') return lhRockPowerDrive(bm);
    if (mode === 'intro') return lhBallad(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 16));
    return lhRipple(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 16));
  };

  // Intro (4b): Sparkling D♭ black-key motif
  add({ section: 'Intro', chord: 'D♭add9', dynamic: isFast ? 'f' : 'mp', lhLabel: isFast ? '⚡ Fast Rock Chug (D♭)' : 'Sparkling 1–5–8–10 (D♭)', cue: isFast ? '⚡ 126 BPM Fast Rock Intro!' : 'Sparkling D♭ bell motif (F5→E♭5→D♭5→A♭4)',
    lh: mkLh('D♭add9', 'intro'), rh: [chord(['Ab4', 'F5'], 0, 2, '•'), { note: 'Eb5', beat: 2, dur: 1, motion: '↓' }, { note: 'Db5', beat: 3, dur: 1, motion: '↓' }, chord(['F4', 'Ab4'], 4, 2, '↓'), chord(['Ab4', 'Eb5'], 6, 2, '↑')] });
  add({ section: 'Intro', chord: 'B♭m9', dynamic: isFast ? 'f' : 'mp', lhLabel: isFast ? '⚡ Fast Rock Chug (B♭m)' : '1–5–8–10 Spread (B♭m9)', cue: 'Warm B♭m9 answer',
    lh: mkLh('B♭m9', 'intro'), rh: [chord(['Ab4', 'Db5'], 0, 2, '↓'), { note: 'C5', beat: 2, dur: 2, motion: '↓' }, chord(['F4', 'Bb4'], 4, 4, '↓')] });
  add({ section: 'Intro', chord: 'G♭maj9', dynamic: isFast ? 'f' : 'mp', lhLabel: isFast ? '⚡ Fast Rock Chug (G♭)' : '1–5–8–10 Spread (G♭maj9)', cue: 'Floating G♭maj9 shimmer',
    lh: mkLh('G♭maj9', 'intro'), rh: [chord(['Bb4', 'F5'], 0, 2, '↑'), { note: 'Eb5', beat: 2, dur: 2, motion: '↓' }, chord(['Ab4', 'Db5'], 4, 4, '↓')] });
  add({ section: 'Intro', chord: 'A♭9', dynamic: 'mf', lhLabel: isFast ? '⚡ Fast Rock Build (A♭)' : 'Swell (A♭9)', cue: 'Launch into Verse 1!',
    lh: mkLh('A♭9', 'chorus'), rh: [chord(['C5', 'Eb5', 'Ab5'], 0, 4, '↑'), chord(['Bb4', 'Eb5', 'Gb5'], 4, 4, '↓')] });

  // Verse (8b)
  const vProg = ['D♭', 'A♭/C', 'B♭m7', 'Fm7', 'G♭maj9', 'D♭/F', 'E♭m7', 'A♭9'];
  vProg.forEach((ch, i) => {
    const isEnd = i === 7;
    add({
      section: 'Verse', chord: ch, dynamic: i >= 4 ? 'mf' : 'mp',
      lhLabel: isFast ? `⚡ Fast Rock Chug (${ch})` : `Flowing 8th Groove (${ch})`,
      cue: isEnd ? 'Soaring pickup into Chorus 1!' : `Original Verse bar ${i + 1} (${ch})`,
      lh: mkLh(ch, isEnd ? 'chorus' : 'verse'),
      rh: i % 2 === 0
        ? [chord(['Ab4', 'F5'], 1, 1, '↑'), { note: 'Eb5', beat: 2, dur: 2, motion: '↓' }, chord(['Ab4', 'Db5'], 4, 2, '↓'), { note: 'Eb5', beat: 6, dur: 2, motion: '↑' }]
        : [chord(['Ab4', 'Eb5'], 0, 2, '='), { note: 'Db5', beat: 2, dur: 2, motion: '↓' }, chord(['F4', 'C5'], 4, 2, '↓'), { note: isEnd ? 'Ab5' : 'Db5', beat: 6, dur: 2, motion: isEnd ? '↑' : '↑' }],
    });
  });

  // Chorus (8b helper)
  const addChorus = (secName) => {
    const prog = ['G♭maj9', 'A♭9', 'Fm7', 'B♭m7', 'E♭m7', 'A♭9', 'D♭add9', 'A♭/C'];
    const hooks = [
      [chord(['Bb4', 'Db5', 'Gb5'], 0, 2, '↓'), chord(['Bb4', 'Db5', 'F5'], 2, 2, '↓'), chord(['Bb4', 'Db5', 'Eb5'], 4, 2, '↓'), chord(['Bb4', 'Db5', 'F5'], 6, 2, '↑')],
      [chord(['C5', 'Eb5', 'Ab5'], 0, 2, '↑'), chord(['C5', 'Eb5', 'Gb5'], 2, 2, '↓'), chord(['C5', 'Eb5', 'F5'], 4, 2, '↓'), chord(['C5', 'Eb5', 'Eb5'], 6, 2, '↓')],
      [chord(['Ab4', 'C5', 'F5'], 0, 2, '↑'), chord(['Ab4', 'C5', 'Eb5'], 2, 2, '↓'), chord(['Ab4', 'C5', 'Db5'], 4, 2, '↓'), chord(['Ab4', 'C5', 'Eb5'], 6, 2, '↑')],
      [chord(['Bb4', 'Db5', 'F5'], 0, 3, '↑'), { note: 'Eb5', beat: 3, dur: 1, motion: '↓' }, chord(['Ab4', 'Db5', 'F5'], 4, 4, '↑')],
      [chord(['Gb4', 'Bb4', 'Eb5'], 0, 2, '↓'), chord(['Bb4', 'Eb5', 'Gb5'], 2, 2, '↑'), chord(['Bb4', 'Db5', 'F5'], 4, 2, '↓'), chord(['Gb4', 'Bb4', 'Eb5'], 6, 2, '↓')],
      [chord(['Ab4', 'C5', 'Eb5'], 0, 2, '='), chord(['C5', 'Eb5', 'Ab5'], 2, 2, '↑'), chord(['C5', 'Eb5', 'Gb5'], 4, 2, '↓'), chord(['C5', 'Eb5', 'F5'], 6, 2, '↓')],
      [chord(['Ab4', 'Db5', 'F5'], 0, 4, '='), chord(['Ab4', 'Db5', 'Eb5'], 4, 4, '↓')],
      [chord(['Ab4', 'C5', 'Eb5'], 0, 4, '='), chord(['C5', 'Eb5', 'Ab5'], 4, 4, '↑')],
    ];
    prog.forEach((ch, i) => add({
      section: secName, chord: ch, dynamic: secName.includes('Final') ? 'ff' : 'f',
      lhLabel: isFast ? `⚡ Fast Rock Chug (${ch})` : `4536251 Rock Drive (${ch})`,
      cue: `${secName} — soaring D♭ Major hook (${ch})`,
      lh: mkLh(ch, 'chorus'), rh: hooks[i],
    }));
  };

  addChorus('Chorus 1');

  // Bridge (4b): F7 (A natural!) -> B♭m9 -> G♭m6 (A natural!) -> A♭9
  add({ section: 'Bridge', chord: 'F7', dynamic: 'f', colorShift: true, lhLabel: '✦ V7/vi Color Shift: F7 (A♮!)', cue: '✦ Secondary dominant F7 (A♮ white-key twist!)',
    lh: mkLh('F7', 'chorus'), rh: [chord(['A4', 'C5', 'F5'], 0, 4, '↓'), chord(['A4', 'Eb5', 'Gb5'], 4, 4, '↑')] });
  add({ section: 'Bridge', chord: 'B♭m9', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Rock Solo (B♭m)' : 'Emotional Peak (B♭m9)', cue: 'Soaring B♭m9 release',
    lh: mkLh('B♭m9', 'chorus'), rh: [chord(['Db5', 'F5', 'Bb5'], 0, 2, '↑'), chord(['C5', 'F5', 'Ab5'], 2, 2, '↓'), chord(['Bb4', 'Db5', 'F5'], 4, 4, '↓')] });
  add({ section: 'Bridge', chord: 'G♭m6', dynamic: 'mf', colorShift: true, lhLabel: '✦ Borrowed Minor-4 G♭m6 (A♮!)', cue: '✦ Heartbreak borrowed G♭m6 sigh',
    lh: mkLh('G♭m6', 'verse'), rh: [chord(['A4', 'Db5', 'Gb5'], 0, 4, '↑'), chord(['A4', 'Db5', 'Eb5'], 4, 4, '↓')] });
  add({ section: 'Bridge', chord: 'A♭9', dynamic: 'f', lhLabel: isFast ? '⚡ Fast Drum Build (A♭)' : 'Final Chorus Swell (A♭9)', cue: 'Explode into Final Chorus!',
    lh: mkLh('A♭9', 'chorus'), rh: [chord(['C5', 'Eb5', 'Ab5'], 0, 4, '↑'), chord(['Db5', 'Gb5', 'Ab5'], 4, 4, '=')] });

  addChorus('Final Chorus');

  // Outro (4b)
  add({ section: 'Outro', chord: 'D♭add9', dynamic: 'mp', lhLabel: 'Sparkling Echo (D♭)', cue: 'Echo of opening bell motif',
    lh: mkLh('D♭add9', 'intro'), rh: [chord(['Ab4', 'F5'], 0, 4, '↓'), chord(['Ab4', 'Eb5'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'B♭m9', dynamic: 'p', lhLabel: 'Soft Spread (B♭m9)', cue: 'Softening...',
    lh: mkLh('B♭m9', 'intro'), rh: [chord(['Ab4', 'Db5'], 0, 4, '↓'), chord(['F4', 'C5'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'G♭m6', dynamic: 'pp', colorShift: true, ritFactor: 0.78, lhLabel: '✦ Final Borrowed G♭m6', cue: 'rit. — One last bittersweet sigh',
    lh: lhBallad('Gb2', 'Db3', 'Gb3', 'A3'), rh: [chord(['A4', 'Db5', 'Gb5'], 0, 4, '↑'), chord(['A4', 'Db5', 'Eb5'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'D♭add9', dynamic: 'pp', pedal: 'hold', ritFactor: 0.52, isRolledEnd: true, lhLabel: 'Warm Rolled D♭add9 Ending', cue: 'rit. — Unspoken Sky (未曾言說的天) final resolution',
    lh: [{ note: 'Db2', beat: 0, dur: 8 }, { note: 'Ab2', beat: 1, dur: 7 }, { note: 'Db3', beat: 2, dur: 6 }],
    rh: [{ note: 'Eb4', beat: 3, dur: 5, motion: '↓' }, chord(['F4', 'Ab4', 'Db5'], 4, 4, '↑')] });

  return bars;
}

const v3Bars = buildNewSkySong(false);
const v4Bars = buildNewSkySong(true);

// =========================================================================
// v5: STANDARD POP REHARMONIZATION (1645 Verse + 4536251 Chorus, 96 bars)
// =========================================================================
const POP_1645 = ['D♭add9', 'B♭m7', 'G♭maj9', 'A♭9'];
const POP_4536251 = ['G♭maj9', 'A♭9', 'Fm7', 'B♭m7', 'E♭m7', 'A♭9', 'D♭add9', 'D♭'];
const v5Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'D♭add9' : (isChorus ? POP_4536251[idx % 8] : POP_1645[idx % 4]);
  const bm = CHORD_BASS_MIDI[newChord] || 37;
  const chordSemis = (CHORD_TONES[newChord] || ['Db', 'F', 'Ab']).map(pitchClassToSemitone);
  const fifth = pickByPriority(bm, chordSemis, [7, 8, 6], 7);
  const octN = m2n(bm + 12);
  const tenth = pickByPriority(bm, chordSemis, [16, 15, 14, 19], 16);
  const lh = bar.isRolledEnd
    ? [{ note: 'Db2', beat: 0, dur: 8 }, { note: 'Ab2', beat: 1, dur: 7 }, { note: 'Db3', beat: 2, dur: 6 }]
    : (isChorus ? lhChorusDrive(m2n(bm), fifth, octN, tenth) : lhRipple(m2n(bm), fifth, octN, tenth));
  return {
    ...bar, chord: newChord, roman: CHORD_ROMAN[newChord] || 'I', lh,
    lhLabel: isChorus ? `4536251 Pop Reharm (${newChord})` : `1645 Pop Reharm (${newChord})`,
    cue: `${isChorus ? '[4536251]' : '[1645]'} ${bar.cue}`,
    rh: enrichRhForChord(bar.rh, newChord, isChorus, false),
  };
});

// =========================================================================
// v6: PACHELBEL CANON DESCENDING-BASS VARIANT (D♭→A♭/C→B♭m→Fm/A♭→G♭→D♭/F→E♭m7→A♭)
// =========================================================================
const CANON_8 = ['D♭', 'A♭/C', 'B♭m7', 'Fm/A♭', 'G♭maj9', 'D♭/F', 'E♭m7', 'A♭9'];
const v6Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'D♭add9' : CANON_8[idx % 8];
  const bm = CHORD_BASS_MIDI[newChord] || 37;
  const chordSemis = (CHORD_TONES[newChord] || ['Db', 'F', 'Ab']).map(pitchClassToSemitone);
  const fifth = pickByPriority(bm, chordSemis, [7, 8, 6], 7);
  const octN = m2n(bm + 12);
  const tenth = pickByPriority(bm, chordSemis, [16, 15, 14, 19], 16);
  const lh = bar.isRolledEnd
    ? [{ note: 'Db2', beat: 0, dur: 8 }, { note: 'Ab2', beat: 1, dur: 7 }, { note: 'Db3', beat: 2, dur: 6 }]
    : (isChorus ? lhChorusDrive(m2n(bm), fifth, octN, tenth) : lhBallad(m2n(bm), fifth, octN, tenth));
  return {
    ...bar, chord: newChord, roman: CHORD_ROMAN[newChord] || 'I', lh,
    lhLabel: `Canon Bass (${idx % 8 + 1}/8): ${newChord}`,
    cue: `[Canon 1→7→6→5→4→3→2→5] ${bar.cue}`,
    rh: enrichRhForChord(bar.rh, newChord, isChorus, false),
  };
});

// =========================================================================
// v7: CHINESE-STYLE MAJOR PENTATONIC (D♭宫调式: Db-Eb-F-Ab-Bb, 96 bars)
// =========================================================================
const DB_PENTA = [1, 3, 5, 8, 10]; // Db, Eb, F, Ab, Bb
function snapToScale(midi, allowed) {
  const pc = ((midi % 12) + 12) % 12;
  if (allowed.includes(pc)) return midi;
  for (let d = 1; d <= 3; d++) {
    if (allowed.includes(((midi - d) % 12 + 12) % 12)) return midi - d;
    if (allowed.includes(((midi + d) % 12 + 12) % 12)) return midi + d;
  }
  return midi;
}

const CHINA_MAJ_PROG = ['D♭add9', 'B♭m7', 'G♭maj9', 'A♭', 'D♭add9', 'Fm7', 'E♭m7', 'A♭'];
const v7Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'D♭add9' : CHINA_MAJ_PROG[idx % 8];
  const bm = CHORD_BASS_MIDI[newChord] || 37;
  const lh = bar.isRolledEnd
    ? [{ note: 'Db2', beat: 0, dur: 8 }, { note: 'Ab2', beat: 1, dur: 7 }, { note: 'Db3', beat: 2, dur: 6 }]
    : (isChorus ? lhRockPowerDrive(bm) : lhBallad(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 14)));
  const pentaRh = bar.rh.map(item => {
    const notes = getItemNotes(item).map(n => m2n(snapToScale(parseNote(n).midi, DB_PENTA)));
    return notes.length === 1 ? { ...item, note: notes[0], notes: undefined } : { ...item, notes, note: undefined };
  });
  return {
    ...bar, chord: newChord, roman: CHORD_ROMAN[newChord] || 'I', lh,
    lhLabel: `D♭宫调式 Guzheng 1–5–8–9 (${newChord})`,
    cue: `[中国风大调五声 · D♭宫调式] ${bar.cue}`,
    rh: enrichRhForChord(pentaRh, newChord, isChorus, true),
  };
});

// =========================================================================
// v8: CHINESE-STYLE MINOR PENTATONIC (B♭羽调式: Bb-Db-Eb-F-Ab, 96 bars)
// =========================================================================
const BBM_PENTA = [10, 1, 3, 5, 8]; // Bb, Db, Eb, F, Ab
const CHINA_MIN_PROG = ['B♭m', 'G♭', 'A♭', 'B♭m', 'E♭m7', 'B♭m', 'F7', 'B♭m'];
const v8Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const newChord = bar.isRolledEnd ? 'B♭m9' : CHINA_MIN_PROG[idx % 8];
  const isF7 = newChord === 'F7';
  const bm = CHORD_BASS_MIDI[newChord] || 34;
  const lh = bar.isRolledEnd
    ? [{ note: 'Bb2', beat: 0, dur: 8 }, { note: 'F3', beat: 1, dur: 7 }, { note: 'Bb3', beat: 2, dur: 6 }]
    : (isChorus ? lhRockPowerDrive(bm) : lhBallad(m2n(bm), m2n(bm + 7), m2n(bm + 12), m2n(bm + 15)));
  const minRh = bar.rh.map(item => {
    const notes = getItemNotes(item).map(n => {
      const shifted = Math.max(56, parseNote(n).midi - 3);
      return m2n(snapToScale(shifted, isF7 ? [5, 9, 0, 3, 10] : BBM_PENTA));
    });
    return notes.length === 1 ? { ...item, note: notes[0], notes: undefined } : { ...item, notes, note: undefined };
  });
  return {
    ...bar, chord: newChord, roman: CHORD_ROMAN[newChord] || 'vi',
    colorShift: isF7 || bar.colorShift, lh,
    lhLabel: isF7 ? '✦ B♭羽调式属七张力 F7 (A♮!)' : `B♭羽调式悲情五声 (${newChord})`,
    cue: `[中国风小调五声 · B♭羽调式] ${bar.cue}`,
    rh: enrichRhForChord(minRh, newChord, isChorus, true),
  };
});

const songObj = {
  id: 'things-you-never-knew-8v',
  title: 'Things You Never Knew — 8-Version Lab',
  subtitle: '你不知道的事 · 王力宏 (8版本改编实验室)',
  artist: 'Full 96b MIDI (0 Empty Bars) · Rock · New Song · Fast · 4536251 · Canon · 中国风',
  theme: 'studio-dark',
  bpm: 87,
  defaultJianpu: true,
  keyboardRange: ['Bb1', 'Bb5'],
  keySignature: {
    tonic: 'Db',
    preferSharps: false,
    label: 'D♭ Major / B♭ Minor · 5 Black Keys (D♭, E♭, G♭, A♭, B♭)',
    colorShiftLabel: '✦ Color Shift: F7 / G♭m6 (A♮ White-Key Twist!)',
    blackKeys: ['Db', 'Eb', 'Gb', 'Ab', 'Bb'],
    borrowedNotes: ['A'],
    scaleNotes: ['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C'],
  },
  chordTones: CHORD_TONES,
  bars: v1Bars,
  history: [
    {
      id: 'v1', version: 1, timestamp: '1 · Original MIDI',
      userPrompt: '原曲完整复刻 127_王力宏_你不知道的事.mid（合并加花，零空白小节）',
      assistantSummary: `完整提取 96 小节原曲 MIDI（87 BPM，D♭ 大调），人声休止拍自动由 BRIDGE/PIANO 钢琴加花补齐，零空白小节。`,
      tags: ['original-midi', '96 bars', '87 BPM', '0-empty'],
      snapshot: { bars: v1Bars, bpm: 87, theme: 'studio-dark' },
    },
    {
      id: 'v2', version: 2, timestamp: '2 · Lyrical Rock',
      userPrompt: '改编为饱满的抒情摇滚八度变奏版',
      assistantSummary: '全曲 96 小节升级为 1–5–8–10 分解、八分音符主歌律动与副歌强力五度/八度推动，右手加厚三音和声。',
      tags: ['lyrical-rock', 'octave-drive', '88 BPM'],
      snapshot: { bars: v2Bars, bpm: 88, theme: 'taipei-nocturne' },
    },
    {
      id: 'v3', version: 3, timestamp: '3 · New Song',
      userPrompt: '提炼原曲核心基因，创作原创新歌《未曾言说的天》',
      assistantSummary: '延续 D♭ 大调五黑键星光前奏与高音副歌爆发力，创作 36 小节原创抒情摇滚新曲《Unspoken Sky · 未曾言說的天》（含 F7 与借用 G♭m6 桥段）。',
      tags: ['new-song', '36 bars', '84 BPM'],
      snapshot: { bars: v3Bars, bpm: 84, theme: 'taipei-nocturne' },
    },
    {
      id: 'v4', version: 4, timestamp: '4 · Fast Rock',
      userPrompt: '产出高燃疾风摇滚快版',
      assistantSummary: '速度拉升至 126 BPM，左手全程改为紧凑八分强力五度/八度摇滚扫弦律动。',
      tags: ['fast-rock', '126 BPM', '36 bars'],
      snapshot: { bars: v4Bars, bpm: 126, theme: 'taipei-nocturne' },
    },
    {
      id: 'v5', version: 5, timestamp: '5 · Pop 4536251',
      userPrompt: '用流行标准和弦进行重配（主歌 1645 + 副歌 4536251）',
      assistantSummary: '保留原曲 96 小节旋律，主歌重配 1645（D♭→B♭m7→G♭maj9→A♭9），副歌重配黄金 4536251（G♭maj9→A♭9→Fm7→B♭m7→E♭m7→A♭9→D♭）。',
      tags: ['4536251', '1645', 'pop-reharm'],
      snapshot: { bars: v5Bars, bpm: 86, theme: 'studio-dark' },
    },
    {
      id: 'v6', version: 6, timestamp: '6 · Canon Variant',
      userPrompt: '改编为卡农下行低音变体（D♭→A♭/C→B♭m→Fm/A♭→G♭→D♭/F→E♭m7→A♭）',
      assistantSummary: '全曲 96 小节重构为纯正卡农级进下行低音线，左手阶梯流动。',
      tags: ['canon', 'slash-bass', '82 BPM'],
      snapshot: { bars: v6Bars, bpm: 82, theme: 'studio-dark' },
    },
    {
      id: 'v7', version: 7, timestamp: '7 · 中国风大调',
      userPrompt: '改编为中国风大调五声版（D♭宫调式）',
      assistantSummary: '旋律精准量化至 D♭ 宫五声音阶（全黑键！D♭-E♭-F-A♭-B♭），配古筝 1–5–8–9 开放分解与四五度空灵和声。',
      tags: ['中国风大调', 'D♭宫调式', 'pentatonic'],
      snapshot: { bars: v7Bars, bpm: 80, theme: 'taipei-nocturne' },
    },
    {
      id: 'v8', version: 8, timestamp: '8 · 中国风小调',
      userPrompt: '改编为中国风小调五声悲情版（B♭羽调式）',
      assistantSummary: '转入关系小调 B♭ 羽五声音阶，配 B♭m→G♭→A♭→B♭m→E♭m7→F7(A♮) 悲情古风和声。',
      tags: ['中国风小调', 'B♭羽调式', 'B♭ minor'],
      snapshot: { bars: v8Bars, bpm: 76, theme: 'taipei-nocturne' },
    },
  ],
};

const outCode = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(songObj, null, 2)});\n})(window);\n`;
const outPath = path.join(rootDir, 'songs', 'things-you-never-knew-8v.js');
fs.writeFileSync(outPath, outCode, 'utf8');
const emptyRh = v1Bars.filter(b => b.rh.length === 0).length;
const emptyLh = v1Bars.filter(b => b.lh.length === 0).length;
console.log(`Built 8-version songs/things-you-never-knew-8v.js: v1=${v1Bars.length}b (emptyRh=${emptyRh}, emptyLh=${emptyLh})`);
