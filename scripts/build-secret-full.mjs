#!/usr/bin/env node
/**
 * Builds the full-length 3-stage song conversation for songs/secret-evolution.js:
 *  - v1: Full 88-bar faithful reproduction directly from 063_周杰伦_不能说的秘密.mid
 *  - v2: Full 88-bar Concert Nocturne & Octave Variation (fuller RH chords + upgraded LH)
 *  - v3: Full 40-bar Original New Song ("Unspoken Time · 未說的時光") from the core DNA
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795753476114_e4f104f6.mid';

// Load music-theory helpers
const theoryCode = fs.readFileSync(path.join(rootDir, 'engine', 'music-theory.js'), 'utf8');
const sb = { window: {} };
sb.window = sb;
vm.runInNewContext(theoryCode, sb);
const { parseNote, midiToNote, pitchClassToSemitone, getItemNotes } = sb.PianoStudio.theory;
const { lhBallad, lhRipple, lhChorusDrive, oct, chord, bassHold } = sb.PianoStudio.helpers;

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

function inferChord(bassMidi, allMidis) {
  const pc = ((bassMidi % 12) + 12) % 12;
  const set = new Set(allMidis.map(m => ((m % 12) + 12) % 12));
  if (pc === 7) return 'G';
  if (pc === 4) return 'Em';
  if (pc === 0) return set.has(3) ? 'Cm' : 'C';
  if (pc === 2) return 'D';
  if (pc === 11) return set.has(2) && !set.has(7) ? 'Bm' : 'G/B';
  if (pc === 9) return 'Am7';
  if (pc === 6) return 'D/F♯';
  return 'G';
}

function sectionForBarIdx(idx) {
  if (idx < 4) return { section: 'Intro', dynamic: 'mp', cue: 'Iconic 不能說的秘密 piano opening' };
  if (idx < 20) return { section: 'Verse 1', dynamic: 'mp', cue: idx < 8 ? '冷咖啡離開了杯墊 我忍住的情緒在很後面' : idx < 12 ? '拼命想挽回的從前 在我臉上依舊清晰可見' : '最美的不是下雨天 — Verse 1 build' };
  if (idx < 36) return { section: 'Chorus 1', dynamic: 'f', cue: idx < 24 ? '最美的不是下雨天 是曾與你躲過雨的屋簷' : idx < 28 ? '回憶的畫面 在盪著鞦韆 夢開始不甜' : idx < 32 ? '你說把愛漸漸放下會走更遠 又何必去改變' : '你用你的指尖阻止我說再見 想像你在身邊' };
  if (idx < 44) return { section: 'Interlude', dynamic: 'mf', cue: 'Instrumental piano interlude (Secret motif)' };
  if (idx < 60) return { section: 'Verse 2', dynamic: 'mp', cue: 'Verse 2 — return to intimate storytelling' };
  if (idx < 76) return { section: 'Final Chorus', dynamic: 'f', cue: 'Final Chorus — soaring emotional climax!' };
  return { section: 'Outro', dynamic: idx >= 84 ? 'pp' : 'p', cue: idx >= 84 ? 'rit. — Fading Secret piano coda' : 'Outro — echoing the Secret motif' };
}

const tracks = parseMidi(MIDI_PATH);
const melNotes = tracks[1].notes;
const brNotes = tracks[2].notes;
const pnoNotes = tracks[3].notes;

const START_OFFSET = 27.75; // Exact Beat 1 of Bar 1 in this MIDI
const TOTAL_BARS = 88;
let prevMelMidi = 72;

// =========================================================================
// BUILD v1: FULL 88-BAR FAITHFUL REPRODUCTION DIRECTLY FROM MIDI
// =========================================================================
const v1Bars = [];
for (let b = 0; b < TOTAL_BARS; b++) {
  const b0 = START_OFFSET + b * 4;
  const b1 = b0 + 4;
  const meta = sectionForBarIdx(b);

  const mBar = melNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const brBar = brNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
  const pBar = pnoNotes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);

  // RH source: vocal MELODY when present, otherwise BRIDGE piano lead!
  const rhSource = mBar.length > 0 ? mBar : brBar;
  const rhMap = new Map();
  for (const n of rhSource) {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    // Keep within comfortable keyboard range G3..A5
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
      const motion = top > prevMelMidi ? '↑' : top < prevMelMidi ? '↓' : '=';
      prevMelMidi = top;
      const names = cell.midis.slice(-2).map(m2n);
      return names.length === 1
        ? { note: names[0], beat, dur: cell.dur, motion }
        : { notes: names, beat, dur: cell.dur, motion };
    });

  // LH source: PIANO track (notes below C4, plus chord tones)
  const lhMap = new Map();
  const lhCandidates = pBar.filter(n => n.midi <= 64);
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
      // Keep lowest bass + up to 2 chord tones for clean playable hand span
      const picked = cell.midis.length <= 2
        ? cell.midis
        : [cell.midis[0], cell.midis[cell.midis.length - 1]];
      const names = picked.map(m2n);
      return names.length === 1
        ? { note: names[0], beat, dur: cell.dur }
        : { notes: names, beat, dur: cell.dur };
    });

  const allBarMidis = [...pBar.map(n => n.midi), ...rhSource.map(n => n.midi)];
  const lowestBass = lhCandidates.length
    ? Math.min(...lhCandidates.map(n => n.midi))
    : (allBarMidis.length ? Math.min(...allBarMidis) : 43);
  const chordName = inferChord(lowestBass, allBarMidis);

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

// =========================================================================
// BUILD v2: FULL 88-BAR CONCERT NOCTURNE & OCTAVE VARIATION
// =========================================================================
const CHORD_TONES = {
  'G':      ['G', 'B', 'D'],
  'Gadd9':  ['G', 'A', 'B', 'D'],
  'D/F♯':   ['D', 'F#', 'A'],
  'Em':     ['E', 'G', 'B'],
  'Em7':    ['E', 'G', 'B', 'D'],
  'Em9':    ['E', 'G', 'B', 'D', 'F#'],
  'C':      ['C', 'E', 'G'],
  'Cmaj9':  ['C', 'E', 'G', 'B', 'D'],
  'G/B':    ['G', 'B', 'D'],
  'Bm':     ['B', 'D', 'F#'],
  'Bm7':    ['B', 'D', 'F#', 'A'],
  'Am7':    ['A', 'C', 'E', 'G'],
  'D':      ['D', 'F#', 'A'],
  'D9':     ['D', 'F#', 'A', 'C', 'E'],
  'Cm':     ['C', 'Eb', 'G'],
  'Cm6':    ['C', 'Eb', 'G', 'A'],
};

function pickByPriority(bassMidi, chordSemis, intervals, fallback) {
  for (const iv of intervals) {
    const m = bassMidi + iv;
    if (chordSemis.includes(m % 12)) return m2n(m);
  }
  return m2n(bassMidi + fallback);
}

const v2Bars = v1Bars.map((bar, idx) => {
  const isChorus = /Chorus/.test(bar.section);
  const isIntroOrOutro = /Intro|Outro/.test(bar.section);
  const chordPcs = CHORD_TONES[bar.chord] || ['G', 'B', 'D'];
  const chordSemis = chordPcs.map(pitchClassToSemitone);

  const firstLhNotes = getItemNotes(bar.lh[0]);
  const rawBassMidi = firstLhNotes.length ? parseNote(firstLhNotes[0]).midi : 43;
  // Normalize bass into warm grand-piano register A1..G2 (33..45)
  let bassMidi = rawBassMidi;
  while (bassMidi > 45) bassMidi -= 12;
  while (bassMidi < 33) bassMidi += 12;
  const bassNote = m2n(bassMidi);
  const fifth = pickByPriority(bassMidi, chordSemis, [7, 8, 6], 7);
  const octNote = m2n(bassMidi + 12);
  const tenth = pickByPriority(bassMidi, chordSemis, [16, 15, 14, 19], 16);

  let newLh = bar.lh;
  let lhLabel = bar.lhLabel;
  if (bar.isRolledEnd) {
    newLh = [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }];
    lhLabel = 'Warm Rolled Gadd9 Ending';
  } else if (isChorus) {
    newLh = lhChorusDrive(bassNote, fifth, octNote, tenth);
    lhLabel = `Concert Octave + 10th Drive (${bar.chord})`;
  } else if (isIntroOrOutro) {
    newLh = lhBallad(bassNote, fifth, octNote, tenth);
    lhLabel = `1–5–8–10 Nocturne Spread (${bar.chord})`;
  } else {
    newLh = lhRipple(bassNote, fifth, octNote, tenth);
    lhLabel = `Flowing 8th-Note Ripple (${bar.chord})`;
  }

  // Enrich RH with chordal inner voices & chorus 6ths/octaves
  const newRh = bar.rh.map((item, rIdx) => {
    const notes = getItemNotes(item);
    if (notes.length === 0) return item;
    const topMidi = parseNote(notes[notes.length - 1]).midi;
    const shouldHarmonize = isChorus ? (item.beat % 2 === 0 || item.dur >= 2) : (item.beat === 0 || item.dur >= 2);
    if (!shouldHarmonize) return item;

    const inner1 = (() => {
      for (const iv of [3, 4, 5, 8, 9]) {
        const c = topMidi - iv;
        if (chordSemis.includes(c % 12)) return c;
      }
      return null;
    })();
    const inner2 = isChorus ? (() => {
      for (const iv of [7, 8, 9, 12]) {
        const c = topMidi - iv;
        if (c !== inner1 && chordSemis.includes(c % 12)) return c;
      }
      return null;
    })() : null;

    const stacked = [inner2, inner1, topMidi].filter(x => x !== null).sort((a, b) => a - b);
    const uniq = Array.from(new Set(stacked)).map(m2n);
    return uniq.length > 1
      ? { notes: uniq, beat: item.beat, dur: item.dur, motion: item.motion }
      : item;
  });

  return {
    ...bar,
    lh: newLh,
    lhLabel,
    rh: newRh,
  };
});

// =========================================================================
// BUILD v3: FULL-LENGTH 40-BAR ORIGINAL NEW SONG ("Unspoken Time · 未說的時光")
// =========================================================================
function makeNewSongBars() {
  const bars = [];
  let n = 1;
  const add = (b) => bars.push({ barNumber: n++, pedal: 'clean-bar', ...b });

  // 1. Intro (4 bars, mp) — Ticking clock sigh over G -> D/F# -> Em9 -> Cmaj9
  add({ section: 'Intro', chord: 'Gadd9', dynamic: 'mp', lhLabel: '1–5–8–10 Spread: G', cue: 'Original ticking-clock motif (B4→A4→B4→D5)',
    lh: lhBallad('G2', 'D3', 'G3', 'B3'),
    rh: [chord(['D4', 'B4'], 0, 2, '•'), { note: 'A4', beat: 2, dur: 1, motion: '↓' }, { note: 'B4', beat: 3, dur: 1, motion: '↑' }, chord(['F#4', 'D5'], 4, 2, '↑'), { note: 'A4', beat: 6, dur: 2, motion: '↓' }] });
  add({ section: 'Intro', chord: 'D/F♯', dynamic: 'mp', lhLabel: 'Canon Descent: F♯2', cue: 'Descending bass F♯2 under sighing D5 → C5 → B4',
    lh: lhBallad('F#2', 'D3', 'F#3', 'A3'),
    rh: [chord(['F#4', 'D5'], 0, 2, '↑'), { note: 'C5', beat: 2, dur: 1, motion: '↓' }, { note: 'B4', beat: 3, dur: 1, motion: '↓' }, chord(['D4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Intro', chord: 'Em9', dynamic: 'mp', lhLabel: '1–5–8–10 Spread: Em9', cue: 'Nostalgic Em9 resonance',
    lh: lhBallad('E2', 'B2', 'E3', 'G3'),
    rh: [chord(['D4', 'G4', 'B4'], 0, 2, '↑'), { note: 'A4', beat: 2, dur: 1, motion: '↓' }, { note: 'G4', beat: 3, dur: 1, motion: '↓' }, chord(['D4', 'F#4', 'B4'], 4, 4, '↑')] });
  add({ section: 'Intro', chord: 'Cmaj9', dynamic: 'mp', lhLabel: '1–5–8–10 Spread: Cmaj9', cue: 'Shimmering Cmaj9 pause before Verse 1',
    lh: lhBallad('C2', 'G2', 'C3', 'E3'),
    rh: [chord(['E4', 'G4', 'B4'], 0, 4, '='), chord(['E4', 'G4', 'A4'], 4, 4, '↓')] });

  // 2. Verse 1 (8 bars, mp) — Repeated-note Secret DNA transformed into fresh melody
  const verseBlock = (secName) => {
    add({ section: secName, chord: 'G', dynamic: 'mp', lhLabel: 'Flowing 8th Ripple: G', cue: 'Repeated-note sighing phrase (B4-B4-B4-D5-A4)',
      lh: lhRipple('G2', 'D3', 'G3', 'B3'),
      rh: [chord(['D4', 'B4'], 1, 1, '↑'), { note: 'B4', beat: 2, dur: 1, motion: '=' }, { note: 'B4', beat: 3, dur: 1, motion: '=' }, chord(['G4', 'D5'], 4, 2, '↑'), { note: 'B4', beat: 6, dur: 1, motion: '↓' }, { note: 'A4', beat: 7, dur: 1, motion: '↓' }] });
    add({ section: secName, chord: 'Em9', dynamic: 'mp', lhLabel: 'Flowing 8th Ripple: Em9', cue: 'Warm answer phrase on Em9',
      lh: lhRipple('E2', 'B2', 'E3', 'G3'),
      rh: [chord(['D4', 'G4'], 0, 2, '↓'), { note: 'G4', beat: 2, dur: 1, motion: '=' }, { note: 'A4', beat: 3, dur: 1, motion: '↑' }, chord(['D4', 'B4'], 4, 2, '↑'), { note: 'G4', beat: 6, dur: 2, motion: '↓' }] });
    add({ section: secName, chord: 'Cmaj9', dynamic: 'mp', lhLabel: 'Flowing 8th Ripple: Cmaj9', cue: 'Rising repeated C5 → D5 → E5',
      lh: lhRipple('C2', 'G2', 'C3', 'E3'),
      rh: [chord(['E4', 'C5'], 1, 1, '↑'), { note: 'C5', beat: 2, dur: 1, motion: '=' }, { note: 'C5', beat: 3, dur: 1, motion: '=' }, chord(['G4', 'D5'], 4, 2, '↑'), chord(['G4', 'E5'], 6, 2, '↑')] });
    add({ section: secName, chord: 'D9', dynamic: 'mp', lhLabel: 'Flowing 8th Ripple: D9', cue: 'Gentle suspended turnaround on D9',
      lh: lhRipple('D2', 'A2', 'D3', 'F#3'),
      rh: [chord(['F#4', 'D5'], 0, 4, '↓'), chord(['E4', 'A4', 'C5'], 4, 4, '↓')] });
    add({ section: secName, chord: 'G', dynamic: 'mf', lhLabel: 'Flowing 8th Ripple: G', cue: 'Second half of Verse — higher lift to E5',
      lh: lhRipple('G2', 'D3', 'G3', 'B3'),
      rh: [chord(['G4', 'D5'], 1, 1, '↑'), { note: 'D5', beat: 2, dur: 1, motion: '=' }, { note: 'E5', beat: 3, dur: 1, motion: '↑' }, chord(['G4', 'B4', 'D5'], 4, 2, '↓'), { note: 'B4', beat: 6, dur: 2, motion: '↓' }] });
    add({ section: secName, chord: 'Em7', dynamic: 'mf', lhLabel: 'Flowing 8th Ripple: Em7', cue: 'Bittersweet minor curve B4 → C5 → D5',
      lh: lhRipple('E2', 'B2', 'E3', 'G3'),
      rh: [chord(['E4', 'B4'], 0, 2, '='), { note: 'B4', beat: 2, dur: 1, motion: '=' }, { note: 'C5', beat: 3, dur: 1, motion: '↑' }, chord(['G4', 'D5'], 4, 2, '↑'), { note: 'B4', beat: 6, dur: 2, motion: '↓' }] });
    add({ section: secName, chord: 'Cmaj9', dynamic: 'mf', lhLabel: 'Flowing 8th Ripple: Cmaj9', cue: 'Swell into the Chorus pickup',
      lh: lhRipple('C2', 'G2', 'C3', 'E3'),
      rh: [chord(['E4', 'G4', 'C5'], 0, 2, '↑'), { note: 'D5', beat: 2, dur: 2, motion: '↑' }, chord(['G4', 'B4', 'E5'], 4, 4, '↑')] });
    add({ section: secName, chord: 'D9', dynamic: 'mf', lhLabel: 'Chorus Lift: D2+D3 → A2 → F♯3', cue: 'High-leap Chorus pickup: D5 → E5 → G5 → F♯5!',
      lh: lhChorusDrive('D2', 'A2', 'D3', 'F#3'),
      rh: [chord(['F#4', 'A4', 'D5'], 0, 4, '↓'), { note: 'D5', beat: 4, dur: 1, motion: '=' }, { note: 'E5', beat: 5, dur: 1, motion: '↑' }, chord(['B4', 'G5'], 6, 1, '↑'), chord(['A4', 'F#5'], 7, 1, '↓')] });
  };

  const chorusBlock = (secName) => {
    add({ section: secName, chord: 'G', dynamic: 'f', lhLabel: 'Octave Drive: G', cue: 'Original Chorus Hook — E5 → D5 → B4 → D5',
      lh: lhChorusDrive('G2', 'D3', 'G3', 'B3'),
      rh: [chord(['G4', 'B4', 'E5'], 0, 2, '↓'), chord(['G4', 'B4', 'D5'], 2, 2, '↓'), chord(['D4', 'G4', 'B4'], 4, 2, '↓'), chord(['G4', 'B4', 'D5'], 6, 2, '↑')] });
    add({ section: secName, chord: 'D/F♯', dynamic: 'f', lhLabel: 'Octave Slash Bass: D/F♯', cue: 'Soaring leap to A5 peak over F♯2!',
      lh: lhChorusDrive('F#2', 'D3', 'F#3', 'A3'),
      rh: [chord(['F#4', 'A4', 'D5'], 0, 2, '='), chord(['F#4', 'A4', 'C5'], 2, 2, '↓'), chord(['A4', 'D5', 'A5'], 4, 2, '↑'), chord(['A4', 'D5', 'G5'], 6, 2, '↓')] });
    add({ section: secName, chord: 'Em7', dynamic: 'f', lhLabel: 'Octave Drive: Em7', cue: 'Cascading 6ths F♯5 → E5 → D5 → B4',
      lh: lhChorusDrive('E2', 'B2', 'E3', 'G3'),
      rh: [chord(['A4', 'F#5'], 0, 2, '↓'), chord(['G4', 'E5'], 2, 2, '↓'), chord(['F#4', 'D5'], 4, 2, '↓'), chord(['E4', 'B4'], 6, 2, '↓')] });
    add({ section: secName, chord: 'Bm7', dynamic: 'f', lhLabel: 'Octave Drive: Bm7', cue: 'Bittersweet Bm7 answer',
      lh: lhChorusDrive('B1', 'F#2', 'B2', 'D3'),
      rh: [chord(['F#4', 'D5'], 0, 3, '↑'), { note: 'C5', beat: 3, dur: 1, motion: '↓' }, chord(['D4', 'F#4', 'B4'], 4, 2, '↓'), chord(['F#4', 'A4', 'D5'], 6, 2, '↑')] });
    add({ section: secName, chord: 'Cmaj9', dynamic: 'f', lhLabel: 'Octave Drive: Cmaj9', cue: 'Warm Cmaj9 surge E5 → D5 → C5 → B4',
      lh: lhChorusDrive('C2', 'G2', 'C3', 'E3'),
      rh: [chord(['G4', 'B4', 'E5'], 0, 2, '↑'), chord(['G4', 'B4', 'D5'], 2, 2, '↓'), chord(['E4', 'G4', 'C5'], 4, 2, '↓'), chord(['E4', 'G4', 'B4'], 6, 2, '↓')] });
    add({ section: secName, chord: 'G/B', dynamic: 'f', lhLabel: 'Octave Slash Bass: G/B', cue: 'Stepwise bass C2 → B1 → A1',
      lh: lhChorusDrive('B1', 'G2', 'B2', 'D3'),
      rh: [chord(['D4', 'G4', 'B4'], 0, 2, '='), chord(['G4', 'D5'], 2, 2, '↑'), chord(['G4', 'E5'], 4, 2, '↑'), chord(['G4', 'D5'], 6, 2, '↓')] });
    add({ section: secName, chord: 'Am7', dynamic: 'f', lhLabel: 'Octave Drive: Am7', cue: 'Emotional crest on C5 → D5 → E5',
      lh: lhChorusDrive('A1', 'E2', 'A2', 'C3'),
      rh: [chord(['E4', 'G4', 'C5'], 0, 2, '↓'), { note: 'B4', beat: 2, dur: 1, motion: '↓' }, { note: 'C5', beat: 3, dur: 1, motion: '↑' }, chord(['F#4', 'A4', 'D5'], 4, 2, '↑'), chord(['G4', 'C5', 'E5'], 6, 2, '↑')] });
    add({ section: secName, chord: 'D9', dynamic: 'mf', lhLabel: 'Resolution Turn: D9', cue: 'Exhale gently from D5 → B4 → A4',
      lh: lhBallad('D2', 'A2', 'D3', 'F#3'),
      rh: [chord(['F#4', 'A4', 'D5'], 0, 3, '↓'), chord(['E4', 'G4', 'B4'], 3, 3, '↓'), chord(['D4', 'F#4', 'A4'], 6, 2, '↓')] });
  };

  verseBlock('Verse 1');
  chorusBlock('Chorus 1');

  // 4. Interlude (4 bars, mf) — Clockwork piano solo
  add({ section: 'Interlude', chord: 'Gadd9', dynamic: 'mf', lhLabel: '1–5–8–10 Spread: G', cue: 'Clockwork piano interlude in high register',
    lh: lhBallad('G2', 'D3', 'G3', 'B3'),
    rh: [chord(['B4', 'G5'], 0, 2, '↑'), { note: 'F#5', beat: 2, dur: 1, motion: '↓' }, { note: 'G5', beat: 3, dur: 1, motion: '↑' }, chord(['D5', 'A5'], 4, 2, '↑'), { note: 'G5', beat: 6, dur: 2, motion: '↓' }] });
  add({ section: 'Interlude', chord: 'Em9', dynamic: 'mf', lhLabel: '1–5–8–10 Spread: Em9', cue: 'Descending arpeggio sparkle',
    lh: lhBallad('E2', 'B2', 'E3', 'G3'),
    rh: [chord(['B4', 'F#5'], 0, 2, '↓'), { note: 'E5', beat: 2, dur: 2, motion: '↓' }, chord(['G4', 'D5'], 4, 2, '↓'), { note: 'B4', beat: 6, dur: 2, motion: '↓' }] });
  add({ section: 'Interlude', chord: 'Cmaj9', dynamic: 'mp', lhLabel: '1–5–8–10 Spread: Cmaj9', cue: 'Softening into the Minor-4 Bridge',
    lh: lhBallad('C2', 'G2', 'C3', 'E3'),
    rh: [chord(['E4', 'G4', 'C5'], 0, 4, '↑'), chord(['E4', 'G4', 'B4'], 4, 4, '↓')] });
  add({ section: 'Interlude', chord: 'D9', dynamic: 'mp', lhLabel: '1–5–8–10 Spread: D9', cue: 'Prepare for the Minor-4 Cm6 Bridge!',
    lh: lhBallad('D2', 'A2', 'D3', 'F#3'),
    rh: [chord(['F#4', 'A4', 'D5'], 0, 4, '↑'), chord(['F#4', 'A4', 'C5'], 4, 4, '↓')] });

  // 5. Bridge & Quiet Drop (4 bars, mf -> pp) — Borrowed Cm6 Color Shift!
  add({ section: 'Bridge (Cm6)', chord: 'Cm6', dynamic: 'mf', colorShift: true, lhLabel: '✦ Borrowed Cm6 (E♭!): C2→G2→C3→E♭3', cue: '✦ Heartbreak Color Shift: Borrowed Minor-4 Cm6 (E♭!)',
    lh: lhRipple('C2', 'G2', 'C3', 'Eb3'),
    rh: [chord(['Eb4', 'G4', 'C5'], 0, 3, '='), { note: 'D5', beat: 3, dur: 1, motion: '↑' }, chord(['Eb4', 'G4', 'C5'], 4, 2, '↓'), chord(['Eb4', 'G4', 'A4'], 6, 2, '↓')] });
  add({ section: 'Bridge (Cm6)', chord: 'G/B', dynamic: 'mp', lhLabel: 'Tender Release: B1→G2→B2→D3', cue: 'E♭ melts warmly into G/B',
    lh: lhBallad('B1', 'G2', 'B2', 'D3'),
    rh: [chord(['D4', 'G4', 'B4'], 0, 4, '↑'), chord(['G4', 'D5'], 4, 4, '↑')] });
  add({ section: 'Bridge (Cm6)', chord: 'Am7', dynamic: 'pp', isQuietDrop: true, lhLabel: 'Quiet Drop: Single Bass A1', cue: 'Whisper-soft Quiet Drop before Final Chorus',
    lh: bassHold('A1'),
    rh: [chord(['E4', 'C5'], 1, 3, '↓'), chord(['E4', 'B4'], 4, 4, '↓')] });
  add({ section: 'Bridge (Cm6)', chord: 'D9', dynamic: 'mf', lhLabel: 'Crescendo Swell: D2+D3 → A2 → F♯3', cue: 'Swell back up into the Final Octave Chorus!',
    lh: lhChorusDrive('D2', 'A2', 'D3', 'F#3'),
    rh: [chord(['F#4', 'A4', 'D5'], 0, 4, '↑'), { note: 'D5', beat: 4, dur: 1, motion: '=' }, { note: 'E5', beat: 5, dur: 1, motion: '↑' }, chord(['B4', 'G5'], 6, 1, '↑'), chord(['A4', 'F#5'], 7, 1, '↓')] });

  // 6. Final Chorus (8 bars, f)
  chorusBlock('Final Chorus');

  // 7. Rainy Outro (4 bars, p -> pp, rit.)
  add({ section: 'Outro', chord: 'Gadd9', dynamic: 'p', lhLabel: '1–5–8–10 Spread: G', cue: 'Gentle echo of the opening ticking-clock motif',
    lh: lhBallad('G2', 'D3', 'G3', 'B3'),
    rh: [chord(['D4', 'B4'], 0, 2, '↑'), { note: 'A4', beat: 2, dur: 1, motion: '↓' }, { note: 'B4', beat: 3, dur: 1, motion: '↑' }, chord(['F#4', 'D5'], 4, 4, '↑')] });
  add({ section: 'Outro', chord: 'D/F♯', dynamic: 'p', lhLabel: 'Canon Descent: F♯2', cue: 'Soft descending bass F♯2',
    lh: lhBallad('F#2', 'D3', 'F#3', 'A3'),
    rh: [chord(['F#4', 'D5'], 0, 4, '='), chord(['D4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'Cm6', dynamic: 'pp', colorShift: true, ritFactor: 0.76, lhLabel: '✦ Final Minor-4 Sigh: Cm6 (E♭)', cue: 'rit. — One last bittersweet Cm6 (E♭) sigh...',
    lh: lhBallad('C2', 'G2', 'C3', 'Eb3'),
    rh: [chord(['Eb4', 'G4', 'C5'], 0, 4, '↑'), chord(['Eb4', 'G4', 'A4'], 4, 4, '↓')] });
  add({ section: 'Outro', chord: 'Gadd9', dynamic: 'pp', pedal: 'hold', ritFactor: 0.52, isRolledEnd: true, lhLabel: 'Warm Rolled Gadd9 Ending', cue: 'rit. — Unspoken Time (未說的時光) final resolution',
    lh: [{ note: 'G2', beat: 0, dur: 8 }, { note: 'D3', beat: 1, dur: 7 }, { note: 'G3', beat: 2, dur: 6 }],
    rh: [{ note: 'A4', beat: 3, dur: 5, motion: '=' }, chord(['B4', 'D5', 'G5'], 4, 4, '↑')] });

  return bars;
}

const v3Bars = makeNewSongBars();

const songObj = {
  id: 'secret-evolution',
  title: 'Secret → Unspoken Time',
  subtitle: '不能說的秘密 · 完整版 → 變奏 → 原創',
  artist: 'Full 88-Bar MIDI Reproduction · Variation · 40-Bar New Song',
  theme: 'studio-dark',
  bpm: 72,
  defaultJianpu: true,
  keyboardRange: ['A1', 'A5'],
  keySignature: {
    tonic: 'G',
    preferSharps: true,
    label: 'G Major · 1 Black Key: F♯ (7)',
    colorShiftLabel: '✦ Borrowed Minor-4 Cm6 (E♭)',
    blackKeys: ['F#'],
    borrowedNotes: ['Eb'],
    scaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
  },
  chordTones: CHORD_TONES,
  // Start active on v1 (Full Faithful MIDI Reproduction) so pressing Play immediately plays the recognizable full Secret!
  bars: v1Bars,
  history: [
    {
      id: 'v1',
      version: 1,
      timestamp: 'Stage 1 · Full Reproduce',
      userPrompt: 'Reproduce the full song from 063_周杰伦_不能说的秘密.mid so I can immediately recognize Jay Chou\'s Secret',
      assistantSummary: `Extracted all ${v1Bars.length} musical bars directly from your MIDI (Intro, Verse 1, Chorus 1, Interlude, Verse 2, Final Chorus, Outro) at 72 BPM in G Major.`,
      tags: ['full-midi', `${v1Bars.length} bars`, 'G major'],
      snapshot: { bars: v1Bars, bpm: 72, theme: 'studio-dark' },
    },
    {
      id: 'v2',
      version: 2,
      timestamp: 'Stage 2 · Full Variation',
      userPrompt: 'Make a fuller concert Nocturne & Octave variation of the entire 88-bar song',
      assistantSummary: `Transformed all ${v2Bars.length} bars with 1–5–8–10 Nocturne spreads, continuous 8th-note verse ripples, Octave + 10th chorus drives, and richer 2–3 note RH harmonies.`,
      tags: ['full-variation', `${v2Bars.length} bars`, 'taipei-nocturne'],
      snapshot: { bars: v2Bars, bpm: 72, theme: 'taipei-nocturne' },
    },
    {
      id: 'v3',
      version: 3,
      timestamp: 'Stage 3 · Full New Song',
      userPrompt: 'Write a full-length original new song from the core idea of 不能說的秘密',
      assistantSummary: `Composed "Unspoken Time (未說的時光)" — a complete ${v3Bars.length}-bar original piano ballad (Intro, Verse 1, Chorus 1, Interlude, Cm6 Bridge & Quiet Drop, Final Chorus, Outro) built from Secret's harmonic & motivic DNA.`,
      tags: ['new-song', `${v3Bars.length} bars`, 'original-melody'],
      snapshot: { bars: v3Bars, bpm: 72, theme: 'taipei-nocturne' },
    },
  ],
};

const outCode = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(songObj, null, 2)});\n})(window);\n`;
const outPath = path.join(rootDir, 'songs', 'secret-evolution.js');
fs.writeFileSync(outPath, outCode, 'utf8');
console.log(`Built full songs/secret-evolution.js: v1=${v1Bars.length}b, v2=${v2Bars.length}b, v3=${v3Bars.length}b`);
