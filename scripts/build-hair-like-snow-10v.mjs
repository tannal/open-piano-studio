#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 10-Version Builder for Jay Chou — "发如雪 (Hair Like Snow)"
 * Source MIDI: 236_周杰伦_发如雪.mid (B Major · 5 Sharps · Full 137 bars)
 * Hand-crafted directly without MusicIR — tailored to Jay Chou's B Major Canon & Chinese-wind DNA.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

global.window = global;
eval(fs.readFileSync(path.join(ROOT, 'engine/music-theory.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/music-linter.js'), 'utf8'));

const {
  midiToNote, parseNote, parseChordSymbol, pickBassMidi,
  buildAccompanyPad, getChordSemitones, chordPitchClasses, getItemNotes,
} = global.PianoStudio.theory;
const { buildSongObservabilityReport, formatReportAsMarkdown } = global.PianoStudio.linter;

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795836790634_d882e45a.mid';
const OUT_SONG = path.join(ROOT, 'songs/hair-like-snow-10v.js');

// --- 1. Raw MIDI Parser (Full 137 bars, preserving MELODY, BRIDGE, PIANO) ---
function parseMidi(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const nTracks = view.getUint16(10);
  const ppq = view.getUint16(12);
  let off = 14, bpm = 116;
  const tracks = [];
  for (let t = 0; t < nTracks; t++) {
    const len = view.getUint32(off + 4);
    off += 8;
    const end = off + len;
    let tick = 0, run = 0, name = '';
    const active = new Map(), notes = [];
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
        const tp = st & 0xf0, ch = st & 0x0f;
        const d1 = view.getUint8(off++);
        const d2 = (tp === 0xc0 || tp === 0xd0) ? 0 : view.getUint8(off++);
        const key = `${ch}:${d1}`;
        if (tp === 0x90 && d2 > 0) active.set(key, { midi: d1, beat: tick / ppq });
        else if ((tp === 0x80 || (tp === 0x90 && d2 === 0)) && active.has(key)) {
          const a = active.get(key); active.delete(key);
          notes.push({ midi: a.midi, beat: a.beat, dur: Math.max(0.25, tick / ppq - a.beat) });
        }
      }
    }
    tracks.push({ name, notes });
  }
  return { bpm, tracks };
}

const { bpm: rawBpm, tracks } = parseMidi(fs.readFileSync(MIDI_PATH));
const melTrack = tracks.find(t => /mel/i.test(t.name)) || tracks[1];
const brTrack = tracks.find(t => /bridge/i.test(t.name)) || tracks[2];
const pnoTrack = tracks.find(t => /piano/i.test(t.name)) || tracks[3];
const allNotes = tracks.flatMap(t => t.notes);

const minBeat = Math.min(...allNotes.map(n => n.beat));
const maxBeat = Math.max(...allNotes.map(n => n.beat + n.dur));
const totalBars = Math.ceil((maxBeat - minBeat) / 4);

// B Major scale (B=11, C#=1, D#=3, E=4, F#=6, G#=8, A#=10)
const B_SCALE = [11, 1, 3, 4, 6, 8, 10];
const B_PENTA = [11, 1, 3, 6, 8]; // B, C#, D#, F#, G# (宫商角徵羽)
const m2s = (m) => midiToNote(m, true);

// Accurate B Major Canon chord inference from bass pitch class
function inferBMajorChord(bassMidi) {
  const semi = ((bassMidi % 12) + 12) % 12;
  const map = {
    11: { chord: 'B',      roman: 'B:I' },
    10: { chord: 'F#/A#',  roman: 'B:V/7' },
    8:  { chord: 'G#m7',   roman: 'B:vi7' },
    6:  { chord: 'F#',     roman: 'B:V' },
    4:  { chord: 'E',      roman: 'B:IV' },
    3:  { chord: 'B/D#',   roman: 'B:I/3' },
    1:  { chord: 'C#m7',   roman: 'B:ii7' },
    2:  { chord: 'B/D',    roman: 'B:I/b3' },
    9:  { chord: 'A',      roman: 'B:bVII' },
  };
  return map[semi] || { chord: 'B', roman: 'B:I' };
}

// True musical structure of "发如雪" (verified bar-by-bar from MIDI)
function sectionMeta(barNum) {
  if (barNum <= 4)   return { section: 'Intro',        dynamic: 'mp' };
  if (barNum <= 20)  return { section: 'Verse 1',      dynamic: 'mp' };
  if (barNum <= 28)  return { section: 'Pre-Chorus 1', dynamic: 'mf' };
  if (barNum <= 44)  return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 52)  return { section: 'Interlude 1',  dynamic: 'mf' };
  if (barNum <= 68)  return { section: 'Verse 2',      dynamic: 'mp' };
  if (barNum <= 76)  return { section: 'Pre-Chorus 2', dynamic: 'mf' };
  if (barNum <= 92)  return { section: 'Chorus 2',     dynamic: 'f' };
  if (barNum <= 100) return { section: 'Rap Bridge',   dynamic: 'f' };
  if (barNum <= 116) return { section: 'Final Chorus', dynamic: 'ff' };
  return { section: 'Outro', dynamic: barNum >= totalBars - 4 ? 'p' : 'mf' };
}

// --- 2. Build Faithful v1 ---
let prevMel = 71; // B4
const v1Bars = [];
for (let b = 0; b < totalBars; b++) {
  const b0 = minBeat + b * 4, b1 = b0 + 4, barNum = b + 1;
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
    while (midi > 87) midi -= 12;
    while (midi < 59) midi += 12;
    if (!rhMap.has(slot)) rhMap.set(slot, { midis: [], dur });
    const c = rhMap.get(slot);
    if (!c.midis.includes(midi)) c.midis.push(midi);
    c.dur = Math.max(c.dur, dur);
  };

  mBar.forEach(n => addRh(n, true));
  if (mBar.length === 0) {
    brBar.filter(n => n.midi >= 59).forEach(n => addRh(n, false));
    if (rhMap.size === 0) pBar.filter(n => n.midi >= 62).forEach(n => addRh(n, false));
  }

  const rh = Array.from(rhMap.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => {
    c.midis.sort((a, b) => a - b);
    const top = c.midis[c.midis.length - 1];
    const motion = top > prevMel ? '↑' : top < prevMel ? '↓' : '=';
    prevMel = top;
    const picked = c.midis.length === 2 && c.midis[1] - c.midis[0] <= 12 ? c.midis : [top];
    const names = picked.map(m2s);
    return names.length === 1 ? { note: names[0], beat, dur: c.dur, motion } : { notes: names, beat, dur: c.dur, motion };
  });

  const lhSource = pBar.length ? pBar : brBar;
  const lhCands = lhSource.filter(n => n.midi <= 63);
  const lhMap = new Map();
  lhCands.forEach(n => {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    let midi = n.midi;
    while (midi < 35) midi += 12;
    if (!lhMap.has(slot)) lhMap.set(slot, { midis: [], dur });
    const c = lhMap.get(slot);
    if (!c.midis.includes(midi)) c.midis.push(midi);
    c.dur = Math.max(c.dur, dur);
  });

  const lh = Array.from(lhMap.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => {
    c.midis.sort((a, b) => a - b);
    const low = c.midis[0];
    const second = c.midis.find(m => m > low && m - low <= 15);
    const picked = second ? [low, second] : [low];
    const names = picked.map(m2s);
    return names.length === 1 ? { note: names[0], beat, dur: c.dur } : { notes: names, beat, dur: c.dur };
  });

  // Primary bass detection (beat 0..3) — in 发如雪, chords change cleanly once per bar!
  const firstHalf = lhCands.filter(n => n.beat < b0 + 2 - 0.08);
  const bassMidi = firstHalf.length
    ? Math.min(...firstHalf.map(n => n.midi))
    : (lhCands.length ? Math.min(...lhCands.map(n => n.midi)) : 47);
  const chInfo = inferBMajorChord(bassMidi);

  // Refine bar 8/16/32/40/56/80/104: D#m/F# when F# bass is the 4th bar of the Canon descent (G#m7 -> D#m/F# -> E)
  let chordName = chInfo.chord;
  let romanStr = chInfo.roman;
  const prevBar = v1Bars[b - 1];
  if (chordName === 'F#' && prevBar && prevBar.chord === 'G#m7' && !/Pre-Chorus/i.test(meta.section)) {
    chordName = 'D#m/F#';
    romanStr = 'B:iii/5';
  }

  const barObj = {
    section: meta.section,
    barNumber: barNum,
    key: 'B',
    chord: chordName,
    roman: romanStr,
    dynamic: meta.dynamic,
    pedal: barNum === totalBars ? 'hold' : 'clean-bar',
    lhLabel: lh.length ? `Original Piano (${chordName})` : `Guzheng / Breath (${chordName})`,
    cue: `${meta.section} · Bar ${barNum} (${chordName})`,
    lh,
    rh,
  };
  if (barNum >= totalBars - 3) barObj.ritFactor = barNum === totalBars ? 0.58 : 0.82;
  if (barNum === totalBars) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

// --- 3. Bespoke Pianistic Realization Primitives (Direct, Zero MusicIR!) ---
function makeLh(chordName, style, prevBassMidi = 47) {
  const parsed = parseChordSymbol(chordName);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [11, 3, 6];
  const pickIv = (ivs, fb) => {
    for (const iv of ivs) {
      if (semis.includes((bassMidi + iv) % 12)) return m2s(bassMidi + iv);
    }
    return m2s(bassMidi + fb);
  };
  const root = m2s(bassMidi);
  const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
  const oct = m2s(bassMidi + 12);
  const colorIvs = parsed && parsed.isSlash
    ? [15, 16, 14, 17, 19]
    : (parsed && parsed.isMinor ? [15, 14, 19] : [16, 14, 19]);
  const color = pickIv(colorIvs, parsed && parsed.isMinor ? 15 : 16);

  // Strictly diatonic B-major upper color for Guzheng open arpeggio
  let guzTop = m2s(bassMidi + 19);
  for (const iv of [14, 15, 16, 17, 19]) {
    if (B_SCALE.includes((bassMidi + iv) % 12)) { guzTop = m2s(bassMidi + iv); break; }
  }

  let lh;
  if (style === 'guzheng') {
    lh = [
      { note: root, beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { note: oct, beat: 3, dur: 1 },
      { note: guzTop, beat: 4, dur: 2 },
      { note: fifth, beat: 6, dur: 1 },
      { note: oct, beat: 7, dur: 1 },
    ];
  } else if (style === 'ballad') {
    lh = [
      { note: root, beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { note: oct, beat: 3, dur: 2 },
      { note: color, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 2 },
    ];
  } else if (style === 'ripple') {
    lh = [
      { note: root, beat: 0, dur: 1 },
      { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 1 },
      { note: color, beat: 3, dur: 1 },
      { note: oct, beat: 4, dur: 1 },
      { note: fifth, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 1 },
      { note: fifth, beat: 7, dur: 1 },
    ];
  } else if (style === 'rock-power') {
    lh = [
      { notes: [root, oct], beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { note: oct, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 2 },
      { notes: [oct, color], beat: 6, dur: 2 },
    ];
  } else if (style === 'rock-chug') {
    lh = [
      { notes: [root, fifth], beat: 0, dur: 1 },
      { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 1 },
      { note: fifth, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 1 },
      { note: fifth, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 1 },
      { note: fifth, beat: 7, dur: 1 },
    ];
  } else {
    lh = [
      { notes: [root, oct], beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { notes: [oct, color], beat: 3, dur: 2 },
      { note: fifth, beat: 5, dur: 1 },
      { notes: [oct, color], beat: 6, dur: 2 },
    ];
  }
  return { lh, bassMidi };
}

function softenChordForMelody(chordName, rh) {
  const parsed = parseChordSymbol(chordName);
  if (!parsed || parsed.chordSemis.length < 3) return chordName;
  const core = parsed.chordSemis.slice(0, 3);
  const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  for (const it of (rh || [])) {
    if (((it.beat || 0) % 2 !== 0) || ((it.dur || 1) < 2)) continue;
    const ns = getItemNotes(it);
    if (!ns.length) continue;
    const semi = parseNote(ns[ns.length - 1]).semitone;
    if (parsed.chordSemis.includes(semi)) continue;
    if (core.some(cs => ((semi - cs + 12) % 12) === 1)) {
      if ((semi - parsed.rootSemi + 12) % 12 === 5 && !parsed.isMinor) {
        return parsed.isSlash ? `${parsed.root}sus4/${parsed.bass}` : `${parsed.root}sus4`;
      }
      return semi === parsed.bassSemi ? `${NAMES[semi]}add9` : `${NAMES[semi]}/${parsed.bass}`;
    }
  }
  return chordName;
}

function harmonizeRh(rh, chordName, mode) {
  if (mode === 'clean') return rh;
  const semis = getChordSemitones(chordName, {});
  return (rh || []).map(it => {
    const ns = getItemNotes(it);
    if (!ns.length) return it;
    if (((it.beat || 0) % 2 !== 0) && ((it.dur || 1) < 2)) return it;
    const top = parseNote(ns[ns.length - 1]).midi;
    const add = [top];
    if (mode === 'penta-open') {
      if (top - 5 >= 57) add.unshift(top - 5);
      else if (top - 7 >= 55) add.unshift(top - 7);
    } else {
      if (mode === 'octave' && top - 12 >= 57) add.unshift(top - 12);
      const maxLen = mode === 'triad' ? 3 : 2;
      for (const iv of [3, 4, 5, 7, 8, 9]) {
        if (add.length >= maxLen) break;
        if (semis.includes(((top - iv) % 12 + 12) % 12) && top - iv >= 55) add.unshift(top - iv);
      }
    }
    const uniq = Array.from(new Set(add)).sort((a, b) => a - b).map(m2s);
    return uniq.length > 1 ? { ...it, notes: uniq, note: undefined } : it;
  });
}

function snapPentatonic(rh) {
  let prevOrig = null, prevSnap = null;
  const nearest = (m, dir) => {
    if (B_PENTA.includes(((m % 12) + 12) % 12)) return m;
    for (let d = 1; d <= 3; d++) {
      const up = m + d, dn = m - d;
      if (dir > 0 && B_PENTA.includes(((up % 12) + 12) % 12)) return up;
      if (dir <= 0 && B_PENTA.includes(((dn % 12) + 12) % 12)) return dn;
      if (dir > 0 && B_PENTA.includes(((dn % 12) + 12) % 12)) return dn;
      if (dir <= 0 && B_PENTA.includes(((up % 12) + 12) % 12)) return up;
    }
    return m;
  };
  const step = (m, dir) => {
    for (let d = 1; d <= 4; d++) {
      const c = m + dir * d;
      if (c >= 59 && c <= 87 && B_PENTA.includes(((c % 12) + 12) % 12)) return c;
    }
    return m;
  };
  return (rh || []).map(it => {
    const orig = getItemNotes(it).map(n => parseNote(n).midi);
    if (!orig.length) return it;
    const top = orig[orig.length - 1];
    let sTop = nearest(top, prevOrig !== null && top > prevOrig ? 1 : -1);
    if (prevOrig !== null && top !== prevOrig && sTop === prevSnap) {
      sTop = step(sTop, top > prevOrig ? 1 : -1);
    }
    prevOrig = top;
    prevSnap = sTop;
    const delta = sTop - top;
    const out = Array.from(new Set(orig.map((m, i) => i === orig.length - 1 ? sTop : nearest(m + delta, -1))))
      .sort((a, b) => a - b).map(m2s);
    return out.length === 1 ? { ...it, note: out[0], notes: undefined } : { ...it, notes: out, note: undefined };
  });
}

// Bespoke 4-bar Guide-Tone Top-Voice Arc Comping (for v9 & v10)
function makeCompingRh(chordName, mode, phrasePos, isFinal) {
  const arc = isFinal
    ? [73, 76, 78, 75] // Final Chorus: C#5 -> E5 -> F#5 -> D#5
    : (mode === 'live-chorus' || mode === 'stage-chorus')
      ? [71, 75, 78, 75] // Chorus 1/2: B4 -> D#5 -> F#5 -> D#5
      : [68, 71, 73, 71]; // Verse: G#4 -> B4 -> C#5 -> B4
  const pad = buildAccompanyPad(chordName, arc[phrasePos % 4], true);
  const low = pad[0], mid = pad[1] || pad[0], hi = pad[pad.length - 1];

  if (mode === 'live-chorus') {
    if (phrasePos === 3) {
      return [
        { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 2 },
        { notes: pad, beat: 4, dur: 1 }, { note: mid, beat: 5, dur: 1 },
        { note: hi, beat: 6, dur: 1 }, { notes: [mid, hi], beat: 7, dur: 1 },
      ];
    }
    if (phrasePos === 2) {
      return [
        { notes: pad, beat: 0, dur: 2 }, { note: hi, beat: 2, dur: 1 },
        { notes: pad, beat: 3, dur: 1 }, { notes: pad, beat: 4, dur: 2 },
        { notes: pad, beat: 6, dur: 1 }, { note: hi, beat: 7, dur: 1 },
      ];
    }
    return [
      { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 1 },
      { notes: pad, beat: 3, dur: 1 }, { notes: pad, beat: 4, dur: 2 },
      { notes: pad, beat: 6, dur: 2 },
    ];
  }
  if (mode === 'live-verse') {
    if (phrasePos === 3) {
      return [
        { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 2 },
        { notes: pad, beat: 4, dur: 1 }, { note: low, beat: 5, dur: 1 },
        { note: mid, beat: 6, dur: 1 }, { note: hi, beat: 7, dur: 1 },
      ];
    }
    if (phrasePos === 1) {
      return [
        { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 1 },
        { note: hi, beat: 3, dur: 1 }, { notes: pad, beat: 4, dur: 2 },
        { notes: pad, beat: 6, dur: 2 },
      ];
    }
    return [
      { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 2 },
      { notes: pad, beat: 4, dur: 3 }, { notes: pad, beat: 7, dur: 1 },
    ];
  }
  if (mode === 'stage-chorus') {
    if (phrasePos === 3) {
      return [
        { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 2 },
        { notes: pad, beat: 4, dur: 2 }, { note: mid, beat: 6, dur: 1 }, { note: hi, beat: 7, dur: 1 },
      ];
    }
    return [
      { notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 1 },
      { notes: pad, beat: 3, dur: 1 }, { notes: pad, beat: 4, dur: 2 },
      { notes: pad, beat: 6, dur: 2 },
    ];
  }
  // stage-verse
  if (phrasePos === 3) {
    return [
      { notes: pad, beat: 0, dur: 4 }, { notes: pad, beat: 4, dur: 2 },
      { note: mid, beat: 6, dur: 1 }, { note: hi, beat: 7, dur: 1 },
    ];
  }
  return [{ notes: pad, beat: 0, dur: 4 }, { notes: pad, beat: 4, dur: 4 }];
}

// --- 4. Hand-Composed Original 1:1 New Song "雪落长亭" (B Major Pentatonic Melodies) ---
function composeNewSongRh(section, localIdx) {
  const mk = (arr) => arr.map(([note, beat, dur]) => ({ note, beat, dur }));
  if (section === 'Intro' || section === 'Outro') {
    const seq = [
      mk([['F#5', 0, 2], ['G#5', 2, 1], ['B5', 3, 1], ['G#5', 4, 2], ['F#5', 6, 2]]),
      mk([['D#5', 0, 2], ['C#5', 2, 1], ['B4', 3, 1], ['C#5', 4, 4]]),
      mk([['F#5', 0, 2], ['G#5', 2, 1], ['B5', 3, 1], ['C#6', 4, 2], ['B5', 6, 2]]),
      mk([['G#5', 0, 2], ['F#5', 2, 2], ['D#5', 4, 4]]),
    ];
    return seq[localIdx % seq.length];
  }
  if (/Verse/i.test(section)) {
    const seq = [
      mk([['D#5', 1, 1], ['F#5', 2, 2], ['G#5', 4, 2], ['F#5', 6, 1], ['D#5', 7, 1]]),
      mk([['C#5', 0, 2], ['B4', 2, 1], ['G#4', 3, 1], ['B4', 4, 4]]),
      mk([['D#5', 1, 1], ['F#5', 2, 2], ['B5', 4, 2], ['G#5', 6, 1], ['F#5', 7, 1]]),
      mk([['D#5', 0, 2], ['C#5', 2, 2], ['C#5', 4, 3]]),
      mk([['B4', 1, 1], ['C#5', 2, 1], ['D#5', 3, 1], ['F#5', 4, 2], ['D#5', 6, 2]]),
      mk([['C#5', 0, 2], ['B4', 2, 1], ['G#4', 3, 1], ['F#4', 4, 4]]),
      mk([['G#4', 1, 1], ['B4', 2, 1], ['C#5', 3, 1], ['D#5', 4, 2], ['F#5', 6, 2]]),
      mk([['D#5', 0, 2], ['C#5', 2, 2], ['B4', 4, 4]]),
    ];
    return seq[localIdx % seq.length];
  }
  if (/Pre-Chorus/i.test(section)) {
    const seq = [
      mk([['E5', 0, 2], ['D#5', 2, 1], ['C#5', 3, 1], ['B4', 4, 2], ['C#5', 6, 2]]),
      mk([['D#5', 0, 2], ['F#5', 2, 2], ['G#5', 4, 4]]),
      mk([['G#5', 0, 2], ['F#5', 2, 1], ['D#5', 3, 1], ['C#5', 4, 2], ['D#5', 6, 2]]),
      mk([['F#5', 0, 4], ['F#5', 4, 2], ['G#5', 6, 2]]),
    ];
    return seq[localIdx % seq.length];
  }
  if (/Interlude|Rap/i.test(section)) {
    const seq = [
      mk([['B4', 0, 1], ['C#5', 1, 1], ['D#5', 2, 1], ['D#5', 3, 1], ['F#5', 4, 2], ['D#5', 6, 2]]),
      mk([['C#5', 0, 1], ['B4', 1, 1], ['G#4', 2, 2], ['B4', 4, 2], ['C#5', 6, 2]]),
    ];
    return seq[localIdx % seq.length];
  }
  // Chorus & Final Chorus
  const lift = /Final/i.test(section);
  const seq = [
    mk([[lift ? 'B5' : 'F#5', 0, 2], ['G#5', 2, 1], ['B5', 3, 1], ['C#6', 4, 2], ['B5', 6, 1], ['G#5', 7, 1]]),
    mk([['F#5', 0, 2], ['G#5', 2, 2], ['D#5', 4, 4]]),
    mk([['G#5', 0, 2], ['B5', 2, 1], ['C#6', 3, 1], [lift ? 'D#6' : 'B5', 4, 2], ['G#5', 6, 2]]),
    mk([['F#5', 0, 2], ['D#5', 2, 2], ['F#5', 4, 4]]),
    mk([['E5', 0, 2], ['F#5', 2, 1], ['G#5', 3, 1], ['B5', 4, 2], ['G#5', 6, 2]]),
    mk([['F#5', 0, 2], ['D#5', 2, 1], ['C#5', 3, 1], ['D#5', 4, 4]]),
    mk([['C#5', 0, 2], ['D#5', 2, 1], ['F#5', 3, 1], ['G#5', 4, 2], ['F#5', 6, 2]]),
    mk([['D#5', 0, 2], ['C#5', 2, 2], ['B4', 4, 4]]),
  ];
  return seq[localIdx % seq.length];
}

// --- 5. Build All 10 Variants Directly ---
const CANON_B = ['B', 'F#/A#', 'G#m7', 'D#m/F#', 'Emaj7', 'B/D#', 'C#m7', 'F#'];
const POP_VERSE = ['B', 'G#m7', 'Emaj7', 'F#'];
const POP_CHORUS = ['Emaj7', 'F#', 'D#m7', 'G#m7', 'C#m7', 'F#', 'Badd9', 'B'];
const CN_MAJ = ['Badd9', 'F#6', 'G#m7', 'D#m7', 'Emaj7', 'Badd9', 'C#m7', 'F#6'];
const CN_MIN = ['G#m9', 'Emaj7', 'F#6', 'D#m7', 'C#m7', 'D#7', 'G#m7', 'F#'];

function buildVariant(fn) {
  let prevBass = 47;
  const secCounters = new Map();
  return v1Bars.map((b, idx) => {
    const localIdx = secCounters.get(b.section) || 0;
    secCounters.set(b.section, localIdx + 1);
    const out = fn(b, idx, localIdx, prevBass);
    prevBass = out.bassMidi ?? prevBass;
    return out.bar;
  });
}

// v2: Concert Guzheng Ballad
const v2Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const { lh, bassMidi } = b.lh.length ? makeLh(b.chord, isCh ? 'ballad' : 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, b.chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Concert Ballad' : 'Guzheng Open'} (${b.chord})` } };
});

// v3: 1:1 Original New Song "雪落长亭"
const v3Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewSongRh(b.section, localIdx);
  const chord = softenChordForMelody(CANON_B[localIdx % 8], rawRh);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `雪落长亭 (${chord})` } };
});

// v4: Fast Chinese Rock (142 BPM)
const v4Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const { lh, bassMidi } = b.lh.length ? makeLh(b.chord, 'rock-chug', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, b.chord, isCh ? 'octave' : 'clean');
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Fast Rock Chug (${b.chord})` } };
});

// v5: Pop 1645 + 4536251
const v5Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawCh = isCh ? POP_CHORUS[localIdx % 8] : (/Verse/i.test(b.section) ? POP_VERSE[localIdx % 4] : b.chord);
  const chord = softenChordForMelody(rawCh, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `4536251 Ripple (${chord})` } };
});

// v6: Pure Canon Nocturne
const v6Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordForMelody(CANON_B[localIdx % 8], b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

// v7: 中国风大调 (B 宫调式丝竹版)
const v7Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordForMelody(CN_MAJ[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(snapped, chord, 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `古筝宫调 (${chord})` } };
});

// v8: 中国风小调 (G# 羽调式悲情版)
const v8Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordForMelody(CN_MIN[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `古风羽调 (${chord})` } };
});

// v9: 舞台自弹自唱伴奏版
const v9Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isFinal = /Final/i.test(b.section);
  const { lh, bassMidi } = b.lh.length ? makeLh(b.chord, 'ballad', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = isHook ? b.rh : makeCompingRh(b.chord, isCh ? 'stage-chorus' : 'stage-verse', localIdx % 4, isFinal);
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `舞台自弹自唱 (${b.chord})` } };
});

// v10: 现场乐队摇滚伴奏版
const v10Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isFinal = /Final/i.test(b.section);
  const lhStyle = isHook ? 'ballad' : (isCh ? 'rock-power' : 'ripple');
  let { lh, bassMidi } = b.lh.length ? makeLh(b.chord, lhStyle, prevBass) : { lh: [], bassMidi: prevBass };
  let rh = isHook ? b.rh : makeCompingRh(b.chord, isCh ? 'live-chorus' : 'live-verse', localIdx % 4, isFinal);
  // Dramatic breath-rest right before Chorus 1 (Bar 28) & Final Chorus (Bar 100)
  if (b.barNumber === 28 || b.barNumber === 100) {
    lh = lh.filter(it => (it.beat || 0) < 6);
    rh = rh.filter(it => (it.beat || 0) < 6);
  }
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `现场乐队伴奏 (${b.chord})` } };
});

// Collect all chordTones cleanly
const chordTones = {};
[v1Bars, v2Bars, v3Bars, v4Bars, v5Bars, v6Bars, v7Bars, v8Bars, v9Bars, v10Bars].forEach(list => {
  list.forEach(b => {
    if (b.chord && !chordTones[b.chord]) {
      const pcs = chordPitchClasses(b.chord, true);
      if (pcs.length >= 2) chordTones[b.chord] = pcs;
    }
  });
});

const history = [
  {
    id: 'v1', version: 1, timestamp: '1 · Original MIDI',
    userPrompt: '导入并高保真还原《发如雪》（周杰伦 · B 大调 · 完整 137 小节）',
    assistantSummary: `已精确提取全曲 ${totalBars} 小节（B 大调 · ${rawBpm} BPM），保留前奏/尾奏古筝过门与经典 B 大调卡农下行和声。`,
    tags: ['original-midi', 'B-major', `${totalBars} bars`],
    snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' },
  },
  {
    id: 'v2', version: 2, timestamp: '2 · Concert Guzheng Ballad',
    userPrompt: '手写古筝抒情演奏版：主歌开放五九度古筝分解，副歌演唱会饱满三音加厚。',
    assistantSummary: '古筝抒情演奏版（114 BPM · Taipei Nocturne）：B 大调纯正调内古筝分解织体，副歌转饱满抒情八度十度分解与强拍三音和声。',
    tags: ['bespoke', 'guzheng-ballad', 'taipei-nocturne'],
    snapshot: { bars: v2Bars, bpm: 114, theme: 'taipei-nocturne' },
  },
  {
    id: 'v3', version: 3, timestamp: '3 · New Song 《雪落长亭》',
    userPrompt: '保留《发如雪》1:1 段落骨架与 B 大调卡农中国风基因，手写原创新歌《雪落长亭》。',
    assistantSummary: '1:1 原创新歌《雪落长亭》（B 大调 · 114 BPM）：完全对齐原曲 137 小节段落与高潮点，手写全新五声古风前奏、问答主歌、拉升预副歌与 D♯6 终极高潮副歌。',
    tags: ['bespoke', 'new-song', '1:1-skeleton'],
    snapshot: { bars: v3Bars, bpm: 114, theme: 'taipei-nocturne' },
  },
  {
    id: 'v4', version: 4, timestamp: '4 · Fast Chinese Rock',
    userPrompt: '高燃古风疾风摇滚快版：提速至 142 BPM，紧凑八分摇滚低音 + 副歌八度爆发。',
    assistantSummary: '古风疾风摇滚版（142 BPM）：全曲左手紧凑摇滚八分引擎，副歌右手全面八度爆发。',
    tags: ['bespoke', 'fast-rock', '142-bpm'],
    snapshot: { bars: v4Bars, bpm: 142, theme: 'taipei-nocturne' },
  },
  {
    id: 'v5', version: 5, timestamp: '5 · Pop 4536251',
    userPrompt: '重配为流行 1645 + 4536251 进行，自动消解强拍撞音，配流畅八分波浪。',
    assistantSummary: '流行标准进行版（116 BPM）：主歌 1645，副歌 4536251（Emaj7→F♯→D♯m7→G♯m7→C♯m7→F♯→B），自动消解强拍撞音。',
    tags: ['bespoke', 'pop-4536251', 'ripple-8th'],
    snapshot: { bars: v5Bars, bpm: 116, theme: 'studio-dark' },
  },
  {
    id: 'v6', version: 6, timestamp: '6 · Pure Canon Nocturne',
    userPrompt: '纯粹 B 大调卡农夜曲版：110 BPM，丝滑级进下行低音与 1-5-8-10 丝绒分解。',
    assistantSummary: '卡农夜曲版（110 BPM）：全曲贯通 B→A♯→G♯→F♯→E→D♯→C♯→F♯ 级进下行低音，柔化所有强拍撞音。',
    tags: ['bespoke', 'canon-nocturne', 'ballad-158'],
    snapshot: { bars: v6Bars, bpm: 110, theme: 'studio-dark' },
  },
  {
    id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版',
    userPrompt: 'B 宫调式中国风大调五声版：古筝开放分解 + 空灵四五度右手织体。',
    assistantSummary: 'B 宫调式古风大调版（112 BPM）：保留轮廓的纯正五声旋律 + 古筝开放分解 + 四五度空灵和音。',
    tags: ['bespoke', 'chinese-major', 'pentatonic'],
    snapshot: { bars: v7Bars, bpm: 112, theme: 'taipei-nocturne' },
  },
  {
    id: 'v8', version: 8, timestamp: '8 · 古风小调断肠版',
    userPrompt: 'G♯ 羽调式悲情中国风小调版：106 BPM，关系小调悲情古风和声。',
    assistantSummary: 'G♯ 羽调式古风小调版（106 BPM）：G♯m9→Emaj7→F♯6→D♯m7→C♯m7→D♯7 悲情和声色彩 + 纯正调内古筝分解。',
    tags: ['bespoke', 'chinese-minor', 'yu-mode'],
    snapshot: { bars: v8Bars, bpm: 106, theme: 'taipei-nocturne' },
  },
  {
    id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版',
    userPrompt: '舞台自弹自唱纯伴奏版：保留前奏/间奏/尾奏经典钩子，主副歌用 4 小节顶音弧线伴奏托住人声。',
    assistantSummary: '舞台自弹自唱版（114 BPM）：保留前奏/间奏/尾奏经典古筝旋律，主副歌采用 4 小节 Guide-Tone 顶音弧线与尾拍轻过门。',
    tags: ['bespoke', 'self-accompany', 'guide-tone-arc'],
    snapshot: { bars: v9Bars, bpm: 114, theme: 'studio-dark' },
  },
  {
    id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版',
    userPrompt: 'Livehouse 现场乐队伴奏版：122 BPM，进副歌前留半拍气口，副歌强力八度 + 切分顶音弧线与第 4 小节乐队过门。',
    assistantSummary: '现场乐队摇滚伴奏版（122 BPM · Taipei Nocturne）：保留前奏/间奏/尾奏，第 28/100 小节进副歌前留半拍呼吸气口，副歌强力八度 + 切分顶音弧线与过门加花。',
    tags: ['bespoke', 'live-band', 'breath-rest'],
    snapshot: { bars: v10Bars, bpm: 122, theme: 'taipei-nocturne' },
  },
];

const finalSong = {
  id: 'hair-like-snow-10v',
  title: '发如雪 (Hair Like Snow)',
  subtitle: '10-Version Bespoke Lab',
  artist: '周杰伦 Jay Chou',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: false,
  keyboardRange: ['B1', 'D#6'],
  keySignature: {
    tonic: 'B',
    label: 'B Major · 5 Sharps (F♯, C♯, G♯, D♯, A♯)',
    preferSharps: true,
    blackKeys: ['F#', 'C#', 'G#', 'D#', 'A#'],
    scaleNotes: ['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#'],
    colorShiftLabel: '✦ B Major Canon · Chinese Pentatonic',
  },
  chordTones,
  bars: v1Bars,
  history,
};

const report = buildSongObservabilityReport(finalSong, history);
console.log(formatReportAsMarkdown(report).split('## Diagnostics')[0]);

const outJs = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(finalSong, null, 2)});\n})(window);\n`;
fs.writeFileSync(OUT_SONG, outJs, 'utf8');
console.log(`Saved ${OUT_SONG} (${(outJs.length / 1024).toFixed(1)} KB)`);
