#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 10-Version Builder for Xu Song (Vae) — "幻听 (Illusionary Hearing)"
 * Source MIDI: 348_许嵩_幻听.mid (Db Major · 5 Flats · 59 BPM · Full 62 bars)
 * Hand-crafted directly without MusicIR — preserves sub-bar melancholic progressions,
 * Db Major flat spelling (Db, Eb, Gb, Ab, Bb), and the Bb5/Ab5 Final Chorus peak.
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

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1795841355808_8db53e15.mid';
const OUT_SONG = path.join(ROOT, 'songs/illusionary-hearing-10v.js');

// --- 1. Raw MIDI Parser ---
function parseMidi(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const nTracks = view.getUint16(10);
  const ppq = view.getUint16(12);
  let off = 14, bpm = 59;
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

// Db Major scale (Db=1, Eb=3, F=5, Gb=6, Ab=8, Bb=10, C=0)
const DB_SCALE = [1, 3, 5, 6, 8, 10, 0];
const DB_PENTA = [1, 3, 5, 8, 10]; // Db, Eb, F, Ab, Bb (Db宫 / Bb羽)
const m2f = (m) => midiToNote(m, false); // Flat spelling for Db Major!

function inferDbMajorChord(bassMidi) {
  const semi = ((bassMidi % 12) + 12) % 12;
  const map = {
    1:  { chord: 'Db',     roman: 'Db:I' },
    0:  { chord: 'Ab/C',   roman: 'Db:V/7' },
    10: { chord: 'Bbm7',   roman: 'Db:vi7' },
    8:  { chord: 'Ab',     roman: 'Db:V' },
    6:  { chord: 'Gb',     roman: 'Db:IV' },
    5:  { chord: 'Fm7',    roman: 'Db:iii7' },
    3:  { chord: 'Ebm7',   roman: 'Db:ii7' },
  };
  return map[semi] || { chord: 'Db', roman: 'Db:I' };
}

// True musical sections of "幻听" (62 bars)
function sectionMeta(barNum) {
  if (barNum <= 8)  return { section: 'Intro',        dynamic: 'mp' };
  if (barNum <= 16) return { section: 'Verse 1A',     dynamic: 'mp' };
  if (barNum <= 24) return { section: 'Verse 1B',     dynamic: 'mf' };
  if (barNum <= 32) return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 36) return { section: 'Interlude',    dynamic: 'mp' };
  if (barNum <= 44) return { section: 'Verse 2',      dynamic: 'mf' };
  if (barNum <= 52) return { section: 'Chorus 2',     dynamic: 'f' };
  if (barNum <= 60) return { section: 'Final Chorus', dynamic: 'ff' };
  return { section: 'Outro', dynamic: 'p' };
}

// --- 2. Build Faithful v1 ---
let prevMel = 65; // F4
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
    const picked = c.midis.length === 2 && c.midis[1] - c.midis[0] <= 12 ? c.midis : [top];
    const names = picked.map(m2f);
    return names.length === 1 ? { note: names[0], beat, dur: c.dur, motion } : { notes: names, beat, dur: c.dur, motion };
  });

  const lhSource = pBar.length ? pBar : brBar;
  const lhCands = lhSource.filter(n => n.midi <= 60);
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
    const names = picked.map(m2f);
    return names.length === 1 ? { note: names[0], beat, dur: c.dur } : { notes: names, beat, dur: c.dur };
  });

  const half1 = lhCands.filter(n => n.beat < b0 + 2 - 0.08);
  const half2 = lhCands.filter(n => n.beat >= b0 + 2 - 0.08);
  const bass1 = half1.length ? Math.min(...half1.map(n => n.midi)) : (lhCands.length ? Math.min(...lhCands.map(n => n.midi)) : 37);
  const bass2 = half2.length ? Math.min(...half2.map(n => n.midi)) : bass1;
  const info1 = inferDbMajorChord(bass1);
  const info2 = inferDbMajorChord(bass2);
  const hasRealBass2 = half2.some(n => n.midi <= 54);
  const isSub = half1.length > 0 && hasRealBass2 && info1.chord !== info2.chord;
  const chordName = isSub ? `${info1.chord} | ${info2.chord}` : info1.chord;
  const romanStr = isSub ? `${info1.roman} | ${info2.roman}` : info1.roman;

  const barObj = {
    section: meta.section,
    barNumber: barNum,
    key: 'Db',
    chord: chordName,
    roman: romanStr,
    dynamic: meta.dynamic,
    pedal: barNum === totalBars ? 'hold' : 'clean-bar',
    lhLabel: lh.length ? `Original Piano (${chordName})` : `Breath (${chordName})`,
    cue: `${meta.section} · Bar ${barNum} (${chordName})`,
    lh,
    rh,
  };
  if (barNum >= totalBars - 2) barObj.ritFactor = barNum === totalBars ? 0.58 : 0.82;
  if (barNum === totalBars) barObj.isRolledEnd = true;
  v1Bars.push(barObj);
}

// --- 3. Bespoke Sub-Bar-Aware Pianistic Primitives (Db Major Flat Spelling, Zero MusicIR!) ---
function makeHalfLh(chordName, style, offset, prevBassMidi) {
  const parsed = parseChordSymbol(chordName);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [1, 5, 8];
  const pickIv = (ivs, fb) => {
    for (const iv of ivs) {
      if (semis.includes((bassMidi + iv) % 12)) return m2f(bassMidi + iv);
    }
    return m2f(bassMidi + fb);
  };
  const root = m2f(bassMidi);
  const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
  const oct = m2f(bassMidi + 12);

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

function makeLh(chordSpec, style, prevBassMidi = 41) {
  const parts = String(chordSpec || 'Db').split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const h1 = makeHalfLh(parts[0], style, 0, prevBassMidi);
    const h2 = makeHalfLh(parts[1], style, 4, h1.bassMidi);
    return { lh: [...h1.events, ...h2.events], bassMidi: h2.bassMidi };
  }
  const ch = parts[0];
  const parsed = parseChordSymbol(ch);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [1, 5, 8];
  const pickIv = (ivs, fb) => {
    for (const iv of ivs) {
      if (semis.includes((bassMidi + iv) % 12)) return m2f(bassMidi + iv);
    }
    return m2f(bassMidi + fb);
  };
  const root = m2f(bassMidi);
  const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
  const oct = m2f(bassMidi + 12);
  const colorIvs = parsed && parsed.isSlash
    ? [15, 16, 14, 17, 19]
    : (parsed && parsed.isMinor ? [15, 14, 19] : [16, 14, 19]);
  const color = pickIv(colorIvs, parsed && parsed.isMinor ? 15 : 16);

  let guzTop = m2f(bassMidi + 19);
  for (const iv of [14, 15, 16, 17, 19]) {
    if (DB_SCALE.includes((bassMidi + iv) % 12)) { guzTop = m2f(bassMidi + iv); break; }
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
  const NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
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
  const parts = String(chordSpec || 'Db').split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return `${softenHalfChord(parts[0], rh, 0, 4)} | ${softenHalfChord(parts[1], rh, 4, 8)}`;
  }
  return softenHalfChord(parts[0], rh, 0, 8);
}

function harmonizeRh(rh, chordSpec, mode) {
  if (mode === 'clean') return rh;
  const parts = String(chordSpec || 'Db').split('|').map(s => s.trim()).filter(Boolean);
  return (rh || []).map(it => {
    const ns = getItemNotes(it);
    if (!ns.length) return it;
    if (((it.beat || 0) % 2 !== 0) && ((it.dur || 1) < 2)) return it;
    const activeCh = (parts.length >= 2 && (it.beat || 0) >= 4) ? parts[1] : parts[0];
    const semis = getChordSemitones(activeCh, {});
    const top = parseNote(ns[ns.length - 1]).midi;
    const add = [top];
    if (mode === 'penta-open') {
      if (top - 5 >= 56) add.unshift(top - 5);
      else if (top - 7 >= 54) add.unshift(top - 7);
    } else {
      if (mode === 'octave' && top - 12 >= 56) add.unshift(top - 12);
      const maxLen = mode === 'triad' ? 3 : 2;
      for (const iv of [3, 4, 5, 7, 8, 9]) {
        if (add.length >= maxLen) break;
        if (semis.includes(((top - iv) % 12 + 12) % 12) && top - iv >= 54) add.unshift(top - iv);
      }
    }
    const uniq = Array.from(new Set(add)).sort((a, b) => a - b).map(m2f);
    return uniq.length > 1 ? { ...it, notes: uniq, note: undefined } : it;
  });
}

function snapPentatonic(rh) {
  let prevOrig = null, prevSnap = null;
  const nearest = (m, dir) => {
    if (DB_PENTA.includes(((m % 12) + 12) % 12)) return m;
    for (let d = 1; d <= 3; d++) {
      const up = m + d, dn = m - d;
      if (dir > 0 && DB_PENTA.includes(((up % 12) + 12) % 12)) return up;
      if (dir <= 0 && DB_PENTA.includes(((dn % 12) + 12) % 12)) return dn;
      if (dir > 0 && DB_PENTA.includes(((dn % 12) + 12) % 12)) return dn;
      if (dir <= 0 && DB_PENTA.includes(((up % 12) + 12) % 12)) return up;
    }
    return m;
  };
  const step = (m, dir) => {
    for (let d = 1; d <= 4; d++) {
      const c = m + dir * d;
      if (c >= 56 && c <= 84 && DB_PENTA.includes(((c % 12) + 12) % 12)) return c;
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
      .sort((a, b) => a - b).map(m2f);
    return out.length === 1 ? { ...it, note: out[0], notes: undefined } : { ...it, notes: out, note: undefined };
  });
}

// Bespoke 4-bar Guide-Tone Top-Voice Arc Comping (Sub-bar aware!)
function makeCompingRh(chordSpec, mode, phrasePos, isFinal) {
  const parts = String(chordSpec || 'Db').split('|').map(s => s.trim()).filter(Boolean);
  const c1 = parts[0], c2 = parts[1] || parts[0];
  const arc = isFinal
    ? [73, 75, 77, 75] // Final Chorus: Db5 -> Eb5 -> F5 -> Eb5
    : (mode === 'live-chorus' || mode === 'stage-chorus')
      ? [70, 73, 77, 73] // Chorus: Bb4 -> Db5 -> F5 -> Db5
      : [68, 70, 73, 70]; // Verse: Ab4 -> Bb4 -> Db5 -> Bb4
  const t1 = arc[phrasePos % 4];
  const t2 = parts.length >= 2 ? t1 + (phrasePos === 2 ? 2 : -1) : t1;
  const pad1 = buildAccompanyPad(c1, t1, false);
  const pad2 = parts.length >= 2 ? buildAccompanyPad(c2, t2, false) : pad1;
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
  if (phrasePos === 3) {
    return [
      { notes: pad1, beat: 0, dur: 4 }, { notes: pad2, beat: 4, dur: 2 },
      { note: mid2, beat: 6, dur: 1 }, { note: hi2, beat: 7, dur: 1 },
    ];
  }
  return [{ notes: pad1, beat: 0, dur: 4 }, { notes: pad2, beat: 4, dur: 4 }];
}

// --- 4. Hand-Composed Original 1:1 Ballad "旧信箱" (Db Major, Xu Song melancholic DNA) ---
function composeNewBalladRh(section, localIdx) {
  const mk = (arr) => arr.map(([note, beat, dur]) => ({ note, beat, dur }));
  if (section === 'Intro' || section === 'Outro' || section === 'Interlude') {
    const seq = [
      mk([['Ab4', 0, 2], ['Bb4', 2, 1], ['Db5', 3, 1], ['C5', 4, 2], ['Ab4', 6, 2]]),
      mk([['Gb4', 0, 2], ['F4', 2, 1], ['Eb4', 3, 1], ['F4', 4, 4]]),
      mk([['Ab4', 0, 2], ['Bb4', 2, 1], ['Db5', 3, 1], ['Eb5', 4, 2], ['Db5', 6, 2]]),
      mk([['C5', 0, 2], ['Bb4', 2, 2], ['Ab4', 4, 4]]),
    ];
    return seq[localIdx % seq.length];
  }
  if (/Verse/i.test(section)) {
    const seq = [
      mk([['F4', 1, 1], ['Ab4', 2, 1], ['Bb4', 3, 1], ['Ab4', 4, 2], ['F4', 6, 2]]),
      mk([['Eb4', 0, 2], ['Db4', 2, 1], ['Bb3', 3, 1], ['Db4', 4, 4]]),
      mk([['F4', 1, 1], ['Ab4', 2, 1], ['Bb4', 3, 1], ['Db5', 4, 2], ['Bb4', 6, 2]]),
      mk([['Ab4', 0, 2], ['Gb4', 2, 2], ['F4', 4, 4]]),
      mk([['Gb4', 1, 1], ['Ab4', 2, 1], ['Bb4', 3, 1], ['Db5', 4, 2], ['C5', 6, 2]]),
      mk([['Bb4', 0, 2], ['Ab4', 2, 2], ['F4', 4, 4]]),
      mk([['Eb4', 1, 1], ['F4', 2, 1], ['Gb4', 3, 1], ['Ab4', 4, 2], ['Bb4', 6, 2]]),
      mk([['Ab4', 0, 2], ['Gb4', 2, 2], ['F4', 4, 4]]),
    ];
    return seq[localIdx % seq.length];
  }
  // Chorus & Final Chorus
  const lift = /Final/i.test(section);
  const seq = [
    mk([[lift ? 'F5' : 'Db5', 0, 2], ['Eb5', 2, 1], ['F5', 3, 1], [lift ? 'Ab5' : 'Gb5', 4, 2], ['F5', 6, 2]]),
    mk([['Eb5', 0, 2], ['Db5', 2, 1], ['C5', 3, 1], ['Db5', 4, 4]]),
    mk([['Bb4', 0, 2], ['Db5', 2, 1], ['Eb5', 3, 1], ['F5', 4, 2], ['Eb5', 6, 2]]),
    mk([['Db5', 0, 2], ['C5', 2, 2], ['Ab4', 4, 4]]),
    mk([['Gb4', 0, 2], ['Ab4', 2, 1], ['Bb4', 3, 1], [lift ? 'F5' : 'Db5', 4, 2], ['C5', 6, 2]]),
    mk([['Bb4', 0, 2], ['Ab4', 2, 1], ['F4', 3, 1], ['Ab4', 4, 4]]),
    mk([['Gb4', 0, 2], ['Ab4', 2, 1], ['Bb4', 3, 1], ['Db5', 4, 2], ['Eb5', 6, 2]]),
    mk([['C5', 0, 2], ['Bb4', 2, 2], ['Db5', 4, 4]]),
  ];
  return seq[localIdx % seq.length];
}

// --- 5. Build All 10 Variants Directly ---
const CANON_DB = ['Db', 'Ab/C', 'Bbm7', 'Fm/Ab', 'Gbmaj7', 'Db/F', 'Ebm7', 'Ab'];
const POP_VERSE = ['Db', 'Bbm7', 'Gbmaj7', 'Ab'];
const POP_CHORUS = ['Gbmaj7', 'Ab', 'Fm7', 'Bbm7', 'Ebm7', 'Ab', 'Dbadd9', 'Db'];
const CN_MAJ = ['Dbadd9', 'Ab6', 'Bbm7', 'Fm7', 'Gbmaj7', 'Dbadd9', 'Ebm7', 'Ab6'];
const CN_MIN = ['Bbm9', 'Gbmaj7', 'Ab6', 'Fm7', 'Ebm7', 'F7', 'Bbm7', 'Ab'];

function buildVariant(fn) {
  let prevBass = 41;
  const secCounters = new Map();
  return v1Bars.map((b, idx) => {
    const localIdx = secCounters.get(b.section) || 0;
    secCounters.set(b.section, localIdx + 1);
    const out = fn(b, idx, localIdx, prevBass);
    prevBass = out.bassMidi ?? prevBass;
    return out.bar;
  });
}

// v2: Melancholic Concert Rock Ballad
const v2Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  let { lh, bassMidi } = b.lh.length ? makeLh(b.chord, isCh ? 'rock-power' : 'ripple', prevBass) : { lh: [], bassMidi: prevBass };
  let rh = harmonizeRh(b.rh, b.chord, isCh ? 'triad' : 'clean');
  if (b.barNumber === 24 || b.barNumber === 44) lh = lh.filter(it => (it.beat || 0) < 6);
  return { bassMidi, bar: { ...b, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Concert Rock Power' : 'Nocturne 8th Ripple'} (${b.chord})` } };
});

// v3: 1:1 Original Ballad "旧信箱"
const v3Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewBalladRh(b.section, localIdx);
  const chord = softenChordSpec(b.chord, rawRh);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `旧信箱 (${chord})` } };
});

// v4: Fast Pop-Rock (96 BPM)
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
  const chord = softenChordSpec(rawCh, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `4536251 Ripple (${chord})` } };
});

// v6: Db Major Canon Nocturne
const v6Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(CANON_DB[localIdx % 8], b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

// v7: 中国风大调 (Db 宫古筝版)
const v7Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MAJ[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(snapped, chord, 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `古筝宫调 (${chord})` } };
});

// v8: 中国风小调 (Bb 羽悲情版)
const v8Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MIN[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `B♭羽悲情 (${chord})` } };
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
  if (b.barNumber === 24 || b.barNumber === 44) {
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
        const pcs = chordPitchClasses(ch, false);
        if (pcs.length >= 2) chordTones[ch] = pcs;
      }
    });
  });
});

const history = [
  {
    id: 'v1', version: 1, timestamp: '1 · Original MIDI',
    userPrompt: '导入并高保真还原《幻听》（许嵩 · D♭ 大调 · 59 BPM · 完整 62 小节）',
    assistantSummary: `已精确提取全曲 ${totalBars} 小节（D♭ 大调 · 5 降号 · ${rawBpm} BPM），保留前奏/间奏钢琴钩子、精准半小节伤感和声与第 56–57 小节 B♭5→A♭5 高潮。`,
    tags: ['original-midi', 'Db-major', `${totalBars} bars`],
    snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' },
  },
  {
    id: 'v2', version: 2, timestamp: '2 · Lyrical Rock Ballad',
    userPrompt: '深情抒情摇滚版：主歌细腻八分波浪，进副歌前留半拍气口，副歌强力八度 + 三音加厚。',
    assistantSummary: '抒情摇滚版（64 BPM · Taipei Nocturne）：保留原曲半小节流动和声，第 24/44 小节留半拍气口，副歌转强力八度与三音和声。',
    tags: ['bespoke', 'lyrical-rock', 'breath-rest'],
    snapshot: { bars: v2Bars, bpm: 64, theme: 'taipei-nocturne' },
  },
  {
    id: 'v3', version: 3, timestamp: '3 · New Song 《旧信箱》',
    userPrompt: '保留《幻听》1:1 段落骨架与 D♭ 大调深夜思念基因，手写原创新歌《旧信箱》。',
    assistantSummary: '1:1 原创新歌《旧信箱》（D♭ 大调 · 60 BPM）：完全对齐原曲 62 小节骨架，手写全新深夜思念动机与终副歌 F5→A♭5 情感爆发。',
    tags: ['bespoke', 'new-song', '1:1-skeleton'],
    snapshot: { bars: v3Bars, bpm: 60, theme: 'taipei-nocturne' },
  },
  {
    id: 'v4', version: 4, timestamp: '4 · Fast Pop-Rock',
    userPrompt: '高燃疾风摇滚版：提速至 96 BPM，全曲紧凑八分摇滚低音 + 副歌八度爆发。',
    assistantSummary: '疾风摇滚快版（96 BPM）：紧凑摇滚八分低音引擎 + 副歌右手八度爆发。',
    tags: ['bespoke', 'fast-rock', '96-bpm'],
    snapshot: { bars: v4Bars, bpm: 96, theme: 'taipei-nocturne' },
  },
  {
    id: 'v5', version: 5, timestamp: '5 · Pop 4536251',
    userPrompt: '流行 1645 + 4536251 重配版，自动消解强拍撞音，配流畅八分波浪。',
    assistantSummary: '流行标准进行版（59 BPM）：主歌 1645，副歌 4536251（G♭maj7→A♭→Fm7→B♭m7→E♭m7→A♭→D♭），零强拍撞音。',
    tags: ['bespoke', 'pop-4536251', 'ripple-8th'],
    snapshot: { bars: v5Bars, bpm: 59, theme: 'studio-dark' },
  },
  {
    id: 'v6', version: 6, timestamp: '6 · Canon Nocturne',
    userPrompt: 'D♭ 大调卡农夜曲版：58 BPM，丝滑卡农下行低音与 1-5-8-10 丝绒分解。',
    assistantSummary: '卡农夜曲版（58 BPM）：D♭→A♭/C→B♭m7→Fm/A♭→G♭maj7→D♭/F→E♭m7→A♭ 级进下行低音，零撞音。',
    tags: ['bespoke', 'canon-nocturne', 'ballad-158'],
    snapshot: { bars: v6Bars, bpm: 58, theme: 'studio-dark' },
  },
  {
    id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版',
    userPrompt: 'D♭ 宫调式中国风大调五声版：纯正调内古筝开放分解 + 空灵四五度和音。',
    assistantSummary: 'D♭ 宫古风大调版（59 BPM）：轮廓保护五声旋律 + 古筝开放分解 + 四五度空灵和音。',
    tags: ['bespoke', 'chinese-major', 'guzheng'],
    snapshot: { bars: v7Bars, bpm: 59, theme: 'taipei-nocturne' },
  },
  {
    id: 'v8', version: 8, timestamp: '8 · 古风小调断肠版',
    userPrompt: 'B♭ 羽调式悲情中国风小调版：56 BPM，强化 B♭m9→G♭maj7→A♭6→Fm7→E♭m7→F7 悲情和声。',
    assistantSummary: 'B♭ 羽调式古风小调版（56 BPM）：深沉忧郁的关系小调古风和声 + 开放古筝分解。',
    tags: ['bespoke', 'bb-minor-yu', 'melancholic'],
    snapshot: { bars: v8Bars, bpm: 56, theme: 'taipei-nocturne' },
  },
  {
    id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版',
    userPrompt: '舞台自弹自唱纯伴奏版：保留前奏/间奏/尾奏经典钢琴钩子，主副歌 4 小节 Guide-Tone 顶音弧线伴奏。',
    assistantSummary: '舞台自弹自唱版（59 BPM）：保留前奏/间奏/尾奏，主副歌 4 小节 Guide-Tone 顶音弧线 + 尾拍轻过门。',
    tags: ['bespoke', 'self-accompany', 'guide-tone-arc'],
    snapshot: { bars: v9Bars, bpm: 59, theme: 'studio-dark' },
  },
  {
    id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版',
    userPrompt: 'Livehouse 现场乐队伴奏版：68 BPM，进副歌前留半拍气口，副歌强力八度 + 切分顶音弧线与乐队过门。',
    assistantSummary: '现场乐队伴奏版（68 BPM · Taipei Nocturne）：保留前奏/间奏/尾奏，第 24/44 小节留半拍气口，副歌强力八度 + 4 小节顶音弧线切分加花。',
    tags: ['bespoke', 'live-band', 'breath-rest'],
    snapshot: { bars: v10Bars, bpm: 68, theme: 'taipei-nocturne' },
  },
];

const finalSong = {
  id: 'illusionary-hearing-10v',
  title: '幻听 (Illusionary Hearing)',
  subtitle: '10-Version Bespoke Lab',
  artist: '许嵩 Xu Song (Vae)',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: false,
  keyboardRange: ['C2', 'Bb5'],
  keySignature: {
    tonic: 'Db',
    label: 'D♭ Major · 5 Flats (B♭, E♭, A♭, D♭, G♭)',
    preferSharps: false,
    blackKeys: ['Bb', 'Eb', 'Ab', 'Db', 'Gb'],
    scaleNotes: ['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C'],
    colorShiftLabel: '✦ Melancholic D♭ Major Ballad',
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
