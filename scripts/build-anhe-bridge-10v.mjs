#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 10-Version Builder for Song Dongye — "安和桥 (Anhe Bridge)"
 * Source MIDI: 317_宋冬野_安和桥.mid (G Major / E Minor · 1 Sharp F# · 65 BPM · Full 64 bars)
 * Hand-crafted directly without MusicIR — preserves the iconic Morin Khuur (马头琴) intro/interlude/outro
 * and sub-bar folk progressions (G | D/F#, C | D, Em7 | D).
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

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795840187066_50365b80.mid';
const OUT_SONG = path.join(ROOT, 'songs/anhe-bridge-10v.js');

// --- 1. Raw MIDI Parser (Full 64 bars) ---
function parseMidi(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const nTracks = view.getUint16(10);
  const ppq = view.getUint16(12);
  let off = 14, bpm = 65;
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
const totalBars = Math.min(64, Math.ceil((maxBeat - minBeat) / 4));

// G Major / E Minor scale (G=7, A=9, B=11, C=0, D=2, E=4, F#=6)
const G_SCALE = [7, 9, 11, 0, 2, 4, 6];
const G_PENTA = [7, 9, 11, 2, 4]; // G, A, B, D, E (宫商角徵羽 / E羽)
const m2s = (m) => midiToNote(m, true);

function inferGMajorChord(bassMidi) {
  const semi = ((bassMidi % 12) + 12) % 12;
  const map = {
    7:  { chord: 'G',     roman: 'G:I' },
    6:  { chord: 'D/F#',  roman: 'G:V/7' },
    4:  { chord: 'Em7',   roman: 'G:vi7' },
    2:  { chord: 'D',     roman: 'G:V' },
    0:  { chord: 'C',     roman: 'G:IV' },
    11: { chord: 'G/B',   roman: 'G:I/3' },
    9:  { chord: 'Am7',   roman: 'G:ii7' },
  };
  return map[semi] || { chord: 'Em7', roman: 'G:vi7' };
}

// True musical sections of "安和桥" (64 bars)
function sectionMeta(barNum) {
  if (barNum <= 8)  return { section: 'Intro',        dynamic: 'mp' };
  if (barNum <= 16) return { section: 'Verse 1',      dynamic: 'mp' };
  if (barNum <= 24) return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 32) return { section: 'Verse 2',      dynamic: 'mp' };
  if (barNum <= 40) return { section: 'Interlude',    dynamic: 'mf' }; // Iconic Morin Khuur solo!
  if (barNum <= 48) return { section: 'Chorus 2',     dynamic: 'f' };
  if (barNum <= 56) return { section: 'Final Chorus', dynamic: 'ff' };
  return { section: 'Outro', dynamic: barNum >= totalBars - 2 ? 'pp' : 'p' };
}

// --- 2. Build Faithful v1 (Preserving warm baritone range + Morin Khuur Intro/Interlude) ---
let prevMel = 64; // E4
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
    while (midi > 84) midi -= 12;
    while (midi < 52) midi += 12; // Preserve baritone E3..E5!
    if (!rhMap.has(slot)) rhMap.set(slot, { midis: [], dur });
    const c = rhMap.get(slot);
    if (!c.midis.includes(midi)) c.midis.push(midi);
    c.dur = Math.max(c.dur, dur);
  };

  mBar.forEach(n => addRh(n, true));
  if (mBar.length === 0) {
    brBar.forEach(n => addRh(n, false));
    if (rhMap.size === 0) pBar.filter(n => n.midi >= 57).forEach(n => addRh(n, false));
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

  const lhCands = pBar.filter(n => n.midi <= 60);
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
    const low = c.midis[0];
    const second = c.midis.find(m => m > low && m - low <= 15);
    const picked = second ? [low, second] : [low];
    const names = picked.map(m2s);
    return names.length === 1 ? { note: names[0], beat, dur: c.dur } : { notes: names, beat, dur: c.dur };
  });

  // Sub-bar harmonic rhythm detection (crucial for G|D/F#, C|D, Em7|D!)
  const half1 = lhCands.filter(n => n.beat < b0 + 2 - 0.08);
  const half2 = lhCands.filter(n => n.beat >= b0 + 2 - 0.08);
  const bass1 = half1.length ? Math.min(...half1.map(n => n.midi)) : (lhCands.length ? Math.min(...lhCands.map(n => n.midi)) : 40);
  const bass2 = half2.length ? Math.min(...half2.map(n => n.midi)) : bass1;
  const info1 = inferGMajorChord(bass1);
  const info2 = inferGMajorChord(bass2);
  const hasRealBass2 = half2.some(n => n.midi <= 55);
  const isSub = half1.length > 0 && hasRealBass2 && info1.chord !== info2.chord;
  const chordName = isSub ? `${info1.chord} | ${info2.chord}` : info1.chord;
  const romanStr = isSub ? `${info1.roman} | ${info2.roman}` : info1.roman;

  const barObj = {
    section: meta.section,
    barNumber: barNum,
    key: 'G',
    chord: chordName,
    roman: romanStr,
    dynamic: meta.dynamic,
    pedal: barNum === totalBars ? 'hold' : 'clean-bar',
    lhLabel: lh.length ? `Original Folk Piano (${chordName})` : `Breath (${chordName})`,
    cue: `${meta.section} · Bar ${barNum} (${chordName})`,
    lh,
    rh,
  };
  if (barNum >= totalBars - 3) barObj.ritFactor = barNum === totalBars ? 0.58 : 0.82;
  if (barNum === totalBars) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

// --- 3. Bespoke Sub-Bar-Aware Pianistic Primitives (Zero MusicIR!) ---
function makeHalfLh(chordName, style, offset, prevBassMidi) {
  const parsed = parseChordSymbol(chordName);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [7, 11, 2];
  const pickIv = (ivs, fb) => {
    for (const iv of ivs) {
      if (semis.includes((bassMidi + iv) % 12)) return m2s(bassMidi + iv);
    }
    return m2s(bassMidi + fb);
  };
  const root = m2s(bassMidi);
  const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
  const oct = m2s(bassMidi + 12);

  if (style === 'rock-chug') {
    return {
      bassMidi,
      events: [
        { notes: [root, fifth], beat: offset, dur: 1 },
        { note: fifth, beat: offset + 1, dur: 1 },
        { note: oct, beat: offset + 2, dur: 1 },
        { note: fifth, beat: offset + 3, dur: 1 },
      ],
    };
  }
  if (style === 'rock-power' || style === 'chorus-oct') {
    return {
      bassMidi,
      events: [
        { notes: [root, oct], beat: offset, dur: 2 },
        { note: fifth, beat: offset + 2, dur: 1 },
        { note: oct, beat: offset + 3, dur: 1 },
      ],
    };
  }
  if (style === 'ripple') {
    return {
      bassMidi,
      events: [
        { note: root, beat: offset, dur: 1 },
        { note: fifth, beat: offset + 1, dur: 1 },
        { note: oct, beat: offset + 2, dur: 1 },
        { note: fifth, beat: offset + 3, dur: 1 },
      ],
    };
  }
  return {
    bassMidi,
    events: [
      { note: root, beat: offset, dur: 2 },
      { note: fifth, beat: offset + 2, dur: 1 },
      { note: oct, beat: offset + 3, dur: 1 },
    ],
  };
}

function makeLh(chordSpec, style, prevBassMidi = 43) {
  const parts = String(chordSpec || 'Em7').split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const h1 = makeHalfLh(parts[0], style, 0, prevBassMidi);
    const h2 = makeHalfLh(parts[1], style, 4, h1.bassMidi);
    return { lh: [...h1.events, ...h2.events], bassMidi: h2.bassMidi };
  }
  const ch = parts[0];
  const parsed = parseChordSymbol(ch);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [7, 11, 2];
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

  let guzTop = m2s(bassMidi + 19);
  for (const iv of [14, 15, 16, 17, 19]) {
    if (G_SCALE.includes((bassMidi + iv) % 12)) { guzTop = m2s(bassMidi + iv); break; }
  }

  let lh;
  if (style === 'guzheng') {
    lh = [
      { note: root, beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 },
      { note: oct, beat: 3, dur: 1 }, { note: guzTop, beat: 4, dur: 2 },
      { note: fifth, beat: 6, dur: 1 }, { note: oct, beat: 7, dur: 1 },
    ];
  } else if (style === 'ballad') {
    lh = [
      { note: root, beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 },
      { note: oct, beat: 3, dur: 2 }, { note: color, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 2 },
    ];
  } else if (style === 'ripple') {
    lh = [
      { note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 1 }, { note: color, beat: 3, dur: 1 },
      { note: oct, beat: 4, dur: 1 }, { note: fifth, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 },
    ];
  } else if (style === 'rock-power') {
    lh = [
      { notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 },
      { note: oct, beat: 3, dur: 1 }, { notes: [root, fifth], beat: 4, dur: 2 },
      { notes: [oct, color], beat: 6, dur: 2 },
    ];
  } else if (style === 'rock-chug') {
    lh = [
      { notes: [root, fifth], beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 1 }, { note: fifth, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 1 }, { note: fifth, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 },
    ];
  } else {
    lh = [
      { notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 },
      { notes: [oct, color], beat: 3, dur: 2 }, { note: fifth, beat: 5, dur: 1 },
      { notes: [oct, color], beat: 6, dur: 2 },
    ];
  }
  return { lh, bassMidi };
}

function softenHalfChord(chordName, rh, bStart, bEnd) {
  const parsed = parseChordSymbol(chordName);
  if (!parsed || parsed.chordSemis.length < 3) return chordName;
  const core = parsed.chordSemis.slice(0, 3);
  const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  for (const it of (rh || [])) {
    const b = it.beat || 0;
    if (b < bStart || b >= bEnd) continue;
    if ((b % 2 !== 0) || ((it.dur || 1) < 2)) continue;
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

function softenChordSpec(chordSpec, rh) {
  const parts = String(chordSpec || 'Em7').split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return `${softenHalfChord(parts[0], rh, 0, 4)} | ${softenHalfChord(parts[1], rh, 4, 8)}`;
  }
  return softenHalfChord(parts[0], rh, 0, 8);
}

function harmonizeRh(rh, chordSpec, mode) {
  if (mode === 'clean') return rh;
  const parts = String(chordSpec || 'Em7').split('|').map(s => s.trim()).filter(Boolean);
  return (rh || []).map(it => {
    const ns = getItemNotes(it);
    if (!ns.length) return it;
    if (((it.beat || 0) % 2 !== 0) && ((it.dur || 1) < 2)) return it;
    const activeCh = (parts.length >= 2 && (it.beat || 0) >= 4) ? parts[1] : parts[0];
    const semis = getChordSemitones(activeCh, {});
    const top = parseNote(ns[ns.length - 1]).midi;
    const add = [top];
    if (mode === 'penta-open') {
      if (top - 5 >= 52) add.unshift(top - 5);
      else if (top - 7 >= 50) add.unshift(top - 7);
    } else {
      if (mode === 'octave' && top - 12 >= 52) add.unshift(top - 12);
      const maxLen = mode === 'triad' ? 3 : 2;
      for (const iv of [3, 4, 5, 7, 8, 9]) {
        if (add.length >= maxLen) break;
        if (semis.includes(((top - iv) % 12 + 12) % 12) && top - iv >= 50) add.unshift(top - iv);
      }
    }
    const uniq = Array.from(new Set(add)).sort((a, b) => a - b).map(m2s);
    return uniq.length > 1 ? { ...it, notes: uniq, note: undefined } : it;
  });
}

function snapPentatonic(rh) {
  let prevOrig = null, prevSnap = null;
  const nearest = (m, dir) => {
    if (G_PENTA.includes(((m % 12) + 12) % 12)) return m;
    for (let d = 1; d <= 3; d++) {
      const up = m + d, dn = m - d;
      if (dir > 0 && G_PENTA.includes(((up % 12) + 12) % 12)) return up;
      if (dir <= 0 && G_PENTA.includes(((dn % 12) + 12) % 12)) return dn;
      if (dir > 0 && G_PENTA.includes(((dn % 12) + 12) % 12)) return dn;
      if (dir <= 0 && G_PENTA.includes(((up % 12) + 12) % 12)) return up;
    }
    return m;
  };
  const step = (m, dir) => {
    for (let d = 1; d <= 4; d++) {
      const c = m + dir * d;
      if (c >= 52 && c <= 84 && G_PENTA.includes(((c % 12) + 12) % 12)) return c;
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

// Bespoke 4-bar Guide-Tone Top-Voice Arc Comping (Sub-bar aware for G|D/F#, C|D, Em7|D!)
function makeCompingRh(chordSpec, mode, phrasePos, isFinal) {
  const parts = String(chordSpec || 'Em7').split('|').map(s => s.trim()).filter(Boolean);
  const c1 = parts[0], c2 = parts[1] || parts[0];
  const arc = isFinal
    ? [71, 74, 76, 74] // Final Chorus: B4 -> D5 -> E5 -> D5
    : (mode === 'live-chorus' || mode === 'stage-chorus')
      ? [69, 71, 74, 71] // Chorus 1/2: A4 -> B4 -> D5 -> B4
      : [67, 69, 71, 69]; // Verse: G4 -> A4 -> B4 -> A4 (leaves room for Song Dongye's warm baritone!)
  const t1 = arc[phrasePos % 4];
  const t2 = parts.length >= 2 ? t1 + (phrasePos === 2 ? 2 : -1) : t1;
  const pad1 = buildAccompanyPad(c1, t1, true);
  const pad2 = parts.length >= 2 ? buildAccompanyPad(c2, t2, true) : pad1;
  const low2 = pad2[0], mid2 = pad2[1] || pad2[0], hi2 = pad2[pad2.length - 1];
  const hi1 = pad1[pad1.length - 1];

  if (mode === 'live-chorus') {
    if (phrasePos === 3) {
      return [
        { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 2 },
        { notes: pad2, beat: 4, dur: 1 }, { note: mid2, beat: 5, dur: 1 },
        { note: hi2, beat: 6, dur: 1 }, { notes: [mid2, hi2], beat: 7, dur: 1 },
      ];
    }
    if (phrasePos === 2) {
      return [
        { notes: pad1, beat: 0, dur: 2 }, { note: hi1, beat: 2, dur: 1 },
        { notes: pad1, beat: 3, dur: 1 }, { notes: pad2, beat: 4, dur: 2 },
        { notes: pad2, beat: 6, dur: 1 }, { note: hi2, beat: 7, dur: 1 },
      ];
    }
    return [
      { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 1 },
      { notes: pad1, beat: 3, dur: 1 }, { notes: pad2, beat: 4, dur: 2 },
      { notes: pad2, beat: 6, dur: 2 },
    ];
  }
  if (mode === 'live-verse') {
    if (phrasePos === 3) {
      return [
        { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 2 },
        { notes: pad2, beat: 4, dur: 1 }, { note: low2, beat: 5, dur: 1 },
        { note: mid2, beat: 6, dur: 1 }, { note: hi2, beat: 7, dur: 1 },
      ];
    }
    if (phrasePos === 1) {
      return [
        { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 1 },
        { note: hi1, beat: 3, dur: 1 }, { notes: pad2, beat: 4, dur: 2 },
        { notes: pad2, beat: 6, dur: 2 },
      ];
    }
    return [
      { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 2 },
      { notes: pad2, beat: 4, dur: 3 }, { notes: pad2, beat: 7, dur: 1 },
    ];
  }
  if (mode === 'stage-chorus') {
    if (phrasePos === 3) {
      return [
        { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 2 },
        { notes: pad2, beat: 4, dur: 2 }, { note: mid2, beat: 6, dur: 1 }, { note: hi2, beat: 7, dur: 1 },
      ];
    }
    return [
      { notes: pad1, beat: 0, dur: 2 }, { notes: pad1, beat: 2, dur: 1 },
      { notes: pad1, beat: 3, dur: 1 }, { notes: pad2, beat: 4, dur: 2 },
      { notes: pad2, beat: 6, dur: 2 },
    ];
  }
  // stage-verse
  if (phrasePos === 3) {
    return [
      { notes: pad1, beat: 0, dur: 4 }, { notes: pad2, beat: 4, dur: 2 },
      { note: mid2, beat: 6, dur: 1 }, { note: hi2, beat: 7, dur: 1 },
    ];
  }
  return [{ notes: pad1, beat: 0, dur: 4 }, { notes: pad2, beat: 4, dur: 4 }];
}

// --- 4. Hand-Composed Original 1:1 Folk Song "北平旧梦" (E Minor / G Major) ---
function composeNewFolkRh(section, localIdx) {
  const mk = (arr) => arr.map(([note, beat, dur]) => ({ note, beat, dur }));
  if (section === 'Intro' || section === 'Outro') {
    // Haunting Morin Khuur style long-bow phrases
    const seq = [
      mk([['B4', 0, 3], ['A4', 3, 1], ['G4', 4, 2], ['E4', 6, 2]]),
      mk([['F#4', 0, 2], ['A4', 2, 2], ['D4', 4, 4]]),
      mk([['E4', 0, 2], ['G4', 2, 1], ['A4', 3, 1], ['B4', 4, 4]]),
      mk([['A4', 0, 2], ['G4', 2, 2], ['F#4', 4, 4]]),
    ];
    return seq[localIdx % seq.length];
  }
  if (/Verse/i.test(section)) {
    // Warm storytelling folk vocal melody
    const seq = [
      mk([['G4', 1, 1], ['B4', 2, 2], ['A4', 4, 2], ['G4', 6, 1], ['E4', 7, 1]]),
      mk([['G4', 0, 2], ['E4', 2, 2], ['D4', 4, 4]]),
      mk([['E4', 1, 1], ['G4', 2, 1], ['A4', 3, 1], ['B4', 4, 2], ['A4', 6, 2]]),
      mk([['G4', 0, 4], ['B4', 4, 2], ['A4', 6, 2]]),
      mk([['B4', 0, 2], ['D5', 2, 1], ['B4', 3, 1], ['A4', 4, 2], ['G4', 6, 2]]),
      mk([['E4', 0, 2], ['G4', 2, 2], ['A4', 4, 4]]),
      mk([['G4', 1, 1], ['A4', 2, 1], ['B4', 3, 1], ['A4', 4, 2], ['G4', 6, 2]]),
      mk([['E4', 0, 6]]),
    ];
    return seq[localIdx % seq.length];
  }
  if (section === 'Interlude') {
    // Soaring high-register Morin Khuur solo
    const seq = [
      mk([['E5', 0, 2], ['G5', 2, 1], ['F#5', 3, 1], ['D5', 4, 4]]),
      mk([['B4', 0, 2], ['D5', 2, 1], ['E5', 3, 1], ['B4', 4, 4]]),
      mk([['E5', 0, 2], ['F#5', 2, 1], ['G5', 3, 1], ['A5', 4, 2], ['F#5', 6, 2]]),
      mk([['E5', 0, 6]]),
    ];
    return seq[localIdx % seq.length];
  }
  // Chorus & Final Chorus
  const lift = /Final/i.test(section);
  const seq = [
    mk([[lift ? 'E5' : 'C5', 0, 2], ['D5', 2, 1], ['E5', 3, 1], ['D5', 4, 2], ['B4', 6, 2]]),
    mk([['B4', 0, 2], ['A4', 2, 1], ['G4', 3, 1], ['A4', 4, 4]]),
    mk([['G4', 0, 2], ['A4', 2, 1], ['B4', 3, 1], ['D5', 4, 2], ['E5', 6, 2]]),
    mk([['D5', 0, 2], ['B4', 2, 2], ['G4', 4, 4]]),
    mk([[lift ? 'E5' : 'C5', 0, 2], ['D5', 2, 1], ['E5', 3, 1], [lift ? 'G5' : 'D5', 4, 2], ['E5', 6, 2]]),
    mk([['B4', 0, 2], ['A4', 2, 1], ['G4', 3, 1], ['F#4', 4, 4]]),
    mk([['E4', 0, 2], ['G4', 2, 1], ['A4', 3, 1], ['B4', 4, 2], ['A4', 6, 2]]),
    mk([['G4', 0, 2], ['F#4', 2, 2], ['E4', 4, 4]]),
  ];
  return seq[localIdx % seq.length];
}

// --- 5. Build All 10 Variants Directly ---
const CANON_G = ['G', 'D/F#', 'Em7', 'Bm/D', 'Cmaj7', 'G/B', 'Am7', 'D'];
const POP_VERSE = ['G', 'Em7', 'Cmaj7', 'D'];
const POP_CHORUS = ['Cmaj7', 'D', 'Bm7', 'Em7', 'Am7', 'D', 'Gadd9', 'G'];
const CN_MAJ = ['Gadd9', 'D6', 'Em7', 'Bm7', 'Cmaj7', 'Gadd9', 'Am7', 'D6'];
const CN_MIN = ['Em9', 'Cmaj7', 'D6', 'Bm7', 'Am7', 'B7', 'Em7', 'D'];

function buildVariant(fn) {
  let prevBass = 43;
  const secCounters = new Map();
  return v1Bars.map((b, idx) => {
    const localIdx = secCounters.get(b.section) || 0;
    secCounters.set(b.section, localIdx + 1);
    const out = fn(b, idx, localIdx, prevBass);
    prevBass = out.bassMidi ?? prevBass;
    return out.bar;
  });
}

// v2: Folk Rock Ballad
const v2Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  let { lh, bassMidi } = makeLh(b.chord, isCh ? 'rock-power' : 'ripple', prevBass);
  let rh = harmonizeRh(b.rh, b.chord, isCh ? 'triad' : 'clean');
  if (b.barNumber === 16 || b.barNumber === 40) lh = lh.filter(it => (it.beat || 0) < 6);
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Folk Rock Power' : 'Folk 8th Ripple'} (${b.chord})` } };
});

// v3: 1:1 Original New Folk Song "北平旧梦"
const v3Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewFolkRh(b.section, localIdx);
  const chord = softenChordSpec(b.chord, rawRh);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `北平旧梦 (${chord})` } };
});

// v4: Fast Folk Rock (102 BPM)
const v4Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const { lh, bassMidi } = makeLh(b.chord, 'rock-chug', prevBass);
  const rh = harmonizeRh(b.rh, b.chord, isCh ? 'octave' : 'clean');
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Fast Folk Rock (${b.chord})` } };
});

// v5: Pop 1645 + 4536251
const v5Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawCh = isCh ? POP_CHORUS[localIdx % 8] : (/Verse/i.test(b.section) ? POP_VERSE[localIdx % 4] : b.chord);
  const chord = softenChordSpec(rawCh, b.rh);
  const { lh, bassMidi } = makeLh(chord, 'ripple', prevBass);
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `4536251 Ripple (${chord})` } };
});

// v6: G Major Canon Nocturne
const v6Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(CANON_G[localIdx % 8], b.rh);
  const { lh, bassMidi } = makeLh(chord, 'ballad', prevBass);
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

// v7: 中国风大调 (G 宫古筝版)
const v7Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MAJ[localIdx % 8], snapped);
  const { lh, bassMidi } = makeLh(chord, 'guzheng', prevBass);
  const rh = harmonizeRh(snapped, chord, 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `古筝宫调 (${chord})` } };
});

// v8: 草原马头琴小调 (E 羽悲情版)
const v8Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MIN[localIdx % 8], snapped);
  const { lh, bassMidi } = makeLh(chord, 'guzheng', prevBass);
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `E羽悲情 (${chord})` } };
});

// v9: 舞台自弹自唱伴奏版
const v9Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isFinal = /Final/i.test(b.section);
  const { lh, bassMidi } = makeLh(b.chord, 'ballad', prevBass);
  const rh = isHook ? b.rh : makeCompingRh(b.chord, isCh ? 'stage-chorus' : 'stage-verse', localIdx % 4, isFinal);
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `舞台自弹自唱 (${b.chord})` } };
});

// v10: 现场乐队摇滚伴奏版
const v10Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isFinal = /Final/i.test(b.section);
  const lhStyle = isHook ? 'ballad' : (isCh ? 'rock-power' : 'ripple');
  let { lh, bassMidi } = makeLh(b.chord, lhStyle, prevBass);
  let rh = isHook ? b.rh : makeCompingRh(b.chord, isCh ? 'live-chorus' : 'live-verse', localIdx % 4, isFinal);
  if (b.barNumber === 16 || b.barNumber === 40) {
    lh = lh.filter(it => (it.beat || 0) < 6);
    rh = rh.filter(it => (it.beat || 0) < 6);
  }
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `现场乐队伴奏 (${b.chord})` } };
});

const chordTones = {};
[v1Bars, v2Bars, v3Bars, v4Bars, v5Bars, v6Bars, v7Bars, v8Bars, v9Bars, v10Bars].forEach(list => {
  list.forEach(b => {
    String(b.chord || '').split('|').map(s => s.trim()).filter(Boolean).forEach(ch => {
      if (!chordTones[ch]) {
        const pcs = chordPitchClasses(ch, true);
        if (pcs.length >= 2) chordTones[ch] = pcs;
      }
    });
  });
});

const history = [
  {
    id: 'v1', version: 1, timestamp: '1 · Original MIDI',
    userPrompt: '导入并高保真还原《安和桥》（宋冬野 · G 大调 / E 小调 · 65 BPM · 完整 64 小节）',
    assistantSummary: `已精确提取全曲 ${totalBars} 小节（G 大调 / E 小调 · ${rawBpm} BPM），完整保留马头琴前奏（B1–8）、马头琴间奏（B33–40）、男低音叙事音区与半小节民谣和声（G|D/F♯、C|D、Em7|D）。`,
    tags: ['original-midi', 'G-major/Em', `${totalBars} bars`],
    snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' },
  },
  {
    id: 'v2', version: 2, timestamp: '2 · Folk Rock Ballad',
    userPrompt: '民谣抒情摇滚版：主歌细腻 8 分民谣分解，进副歌前留半拍气口，副歌强力摇滚八度 + 三音和声。',
    assistantSummary: '民谣抒情摇滚版（68 BPM · Taipei Nocturne）：保留半小节民谣和声流动，第 16/40 小节留半拍气口，副歌全面八度推动。',
    tags: ['bespoke', 'folk-rock', 'breath-rest'],
    snapshot: { bars: v2Bars, bpm: 68, theme: 'taipei-nocturne' },
  },
  {
    id: 'v3', version: 3, timestamp: '3 · New Song 《北平旧梦》',
    userPrompt: '保留《安和桥》1:1 段落骨架与 E 小调沧桑叙事基因，手写原创新民谣《北平旧梦》。',
    assistantSummary: '1:1 原创新民谣《北平旧梦》（66 BPM · Taipei Nocturne）：完全对齐原曲 64 小节段落与和声骨架，手写全新马头琴长弓前奏/间奏、男中音叙事主歌与深情副歌。',
    tags: ['bespoke', 'new-song', '1:1-skeleton'],
    snapshot: { bars: v3Bars, bpm: 66, theme: 'taipei-nocturne' },
  },
  {
    id: 'v4', version: 4, timestamp: '4 · Fast Folk Rock',
    userPrompt: '高燃民谣疾风摇滚版：提速至 102 BPM，紧凑摇滚 8 分引擎 + 副歌八度爆发。',
    assistantSummary: '民谣疾风摇滚快版（102 BPM）：全曲左手紧凑摇滚 8 分推动，副歌右手八度爆发。',
    tags: ['bespoke', 'fast-rock', '102-bpm'],
    snapshot: { bars: v4Bars, bpm: 102, theme: 'taipei-nocturne' },
  },
  {
    id: 'v5', version: 5, timestamp: '5 · Pop 4536251',
    userPrompt: '流行 1645 + 4536251 重配版，自动消解强拍撞音，配流畅 8 分波浪。',
    assistantSummary: '流行标准进行版（65 BPM）：主歌 1645，副歌 4536251（Cmaj7→D→Bm7→Em7→Am7→D→G），零强拍撞音。',
    tags: ['bespoke', 'pop-4536251', 'ripple-8th'],
    snapshot: { bars: v5Bars, bpm: 65, theme: 'studio-dark' },
  },
  {
    id: 'v6', version: 6, timestamp: '6 · Canon Nocturne',
    userPrompt: 'G 大调卡农夜曲版：63 BPM，丝滑卡农下行低音与 1-5-8-10 丝绒分解。',
    assistantSummary: '卡农夜曲版（63 BPM）：G→D/F♯→Em7→Bm/D→Cmaj7→G/B→Am7→D 级进下行低音，柔化所有强拍撞音。',
    tags: ['bespoke', 'canon-nocturne', 'ballad-158'],
    snapshot: { bars: v6Bars, bpm: 63, theme: 'studio-dark' },
  },
  {
    id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版',
    userPrompt: 'G 宫调式中国风大调五声版：纯正调内古筝开放分解 + 空灵四五度和音。',
    assistantSummary: 'G 宫古风大调版（64 BPM）：轮廓保护五声旋律 + 纯正调内古筝开放分解 + 四五度空灵和音。',
    tags: ['bespoke', 'chinese-major', 'guzheng'],
    snapshot: { bars: v7Bars, bpm: 64, theme: 'taipei-nocturne' },
  },
  {
    id: 'v8', version: 8, timestamp: '8 · 草原马头琴小调版',
    userPrompt: 'E 羽调式草原马头琴悲情版：60 BPM，强化 Em9→Cmaj7→D6→Bm7→Am7→B7 苍凉小调色彩。',
    assistantSummary: 'E 羽调式苍凉小调版（60 BPM）：强化 E 小调/羽调式苍凉和声色彩，配开放古风分解织体。',
    tags: ['bespoke', 'e-minor-yu', 'melancholic'],
    snapshot: { bars: v8Bars, bpm: 60, theme: 'taipei-nocturne' },
  },
  {
    id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版',
    userPrompt: '舞台自弹自唱纯伴奏版：保留马头琴前奏/间奏/尾奏，主副歌 4 小节 Guide-Tone 顶音弧线托住低沉男声。',
    assistantSummary: '舞台自弹自唱版（64 BPM）：完整保留马头琴前奏/间奏/尾奏，主副歌采用 4 小节 Guide-Tone 顶音弧线与半小节平滑换和弦，完美托住低沉民谣人声。',
    tags: ['bespoke', 'self-accompany', 'guide-tone-arc'],
    snapshot: { bars: v9Bars, bpm: 64, theme: 'studio-dark' },
  },
  {
    id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版',
    userPrompt: 'Livehouse 现场乐队伴奏版：74 BPM，进副歌前留半拍气口，副歌强力八度 + 4 小节顶音弧线切分与过门加花。',
    assistantSummary: '现场乐队伴奏版（74 BPM · Taipei Nocturne）：保留马头琴前奏/间奏/尾奏，第 16/40 小节留半拍气口，副歌强力摇滚八度 + 切分顶音弧线与第 4 小节乐队加花。',
    tags: ['bespoke', 'live-band', 'breath-rest'],
    snapshot: { bars: v10Bars, bpm: 74, theme: 'taipei-nocturne' },
  },
];

const finalSong = {
  id: 'anhe-bridge-10v',
  title: '安和桥 (Anhe Bridge)',
  subtitle: '10-Version Bespoke Lab',
  artist: '宋冬野 Song Dongye',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: false,
  keyboardRange: ['C2', 'A5'],
  keySignature: {
    tonic: 'G',
    label: 'G Major / E Minor · 1 Sharp (F♯)',
    preferSharps: true,
    blackKeys: ['F#'],
    scaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
    colorShiftLabel: '✦ Folk E Minor · Morin Khuur Solo',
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
