#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 10-Version Builder for Dave Wang (王杰) — "我是真的爱上你 (I Really Fell in Love With You)"
 * Source MIDI: 439_王杰_我是真的爱上你.mid (E Major -> F Major +1 modulation at Bar 69 · 67 BPM · 82 active bars)
 * Hand-crafted directly without MusicIR — preserves the exact E Major (B01-68) -> F Major (B69-82) key change,
 * Interlude rock solo (B38-45), and dramatic pre-chorus breath rests.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

global.window = global;
eval(fs.readFileSync(path.join(ROOT, 'engine/music-theory.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/music-linter.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/midi-parser-sota.js'), 'utf8'));

const {
  midiToNote, parseNote, parseChordSymbol, pickBassMidi,
  buildAccompanyPad, getChordSemitones, chordPitchClasses, getItemNotes,
} = global.PianoStudio.theory;
const { buildSongObservabilityReport, formatReportAsMarkdown } = global.PianoStudio.linter;
const { parseMidiBinary, extractHighFidelityBars } = global.PianoStudio.midiParserSota;

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1796175915166_2be1d8ca.mid';
const OUT_SONG = path.join(ROOT, 'songs/really-fell-in-love-with-you-10v.js');

// --- 1. Raw MIDI Parser ---
function parseMidi(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const nTracks = view.getUint16(10);
  const ppq = view.getUint16(12);
  let off = 14, bpm = 67;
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
const totalBars = 82; // Bar 83 is trailing release

const noteMidi = (n) => { const p = parseNote(n); return p ? p.midi : null; };

// Key context per bar: E Major (B01-68) -> F Major (B69-82)
function keyCtx(barNum) {
  if (barNum >= 69) {
    return {
      key: 'F',
      preferSharps: false,
      scale: [5, 7, 9, 10, 0, 2, 4], // F, G, A, Bb, C, D, E
      penta: [5, 7, 9, 0, 2],        // F, G, A, C, D
      fmt: (m) => midiToNote(m, false),
    };
  }
  return {
    key: 'E',
    preferSharps: true,
    scale: [4, 6, 8, 9, 11, 1, 3], // E, F#, G#, A, B, C#, D#
    penta: [4, 6, 8, 11, 1],       // E, F#, G#, B, C#
    fmt: (m) => midiToNote(m, true),
  };
}

function inferChordForKey(bassMidi, ctx) {
  const semi = ((bassMidi % 12) + 12) % 12;
  if (ctx.key === 'F') {
    const mapF = {
      5:  { chord: 'F',     roman: 'F:I' },
      4:  { chord: 'C/E',   roman: 'F:V/7' },
      2:  { chord: 'Dm7',   roman: 'F:vi7' },
      0:  { chord: 'C',     roman: 'F:V' },
      10: { chord: 'Bb',    roman: 'F:IV' },
      9:  { chord: 'Am7',   roman: 'F:iii7' },
      7:  { chord: 'Gm7',   roman: 'F:ii7' },
      3:  { chord: 'Eb',    roman: 'F:bVII' },
      1:  { chord: 'Db',    roman: 'F:bVI' },
    };
    return mapF[semi] || { chord: 'F', roman: 'F:I' };
  }
  const mapE = {
    4:  { chord: 'E',      roman: 'E:I' },
    3:  { chord: 'B/D#',   roman: 'E:V/7' },
    1:  { chord: 'C#m7',   roman: 'E:vi7' },
    11: { chord: 'B',      roman: 'E:V' },
    9:  { chord: 'A',      roman: 'E:IV' },
    8:  { chord: 'G#m7',   roman: 'E:iii7' },
    6:  { chord: 'F#m7',   roman: 'E:ii7' },
    2:  { chord: 'D',      roman: 'E:bVII' },
    7:  { chord: 'G',      roman: 'E:bIII' },
  };
  return mapE[semi] || { chord: 'E', roman: 'E:I' };
}

function sectionMeta(barNum) {
  if (barNum <= 6)  return { section: 'Intro',         dynamic: 'mp' };
  if (barNum <= 14) return { section: 'Verse 1A',      dynamic: 'mp' };
  if (barNum <= 22) return { section: 'Verse 1B',      dynamic: 'mf' };
  if (barNum <= 28) return { section: 'Pre-Chorus 1',  dynamic: 'mf' };
  if (barNum <= 37) return { section: 'Chorus 1',      dynamic: 'f' };
  if (barNum <= 45) return { section: 'Interlude',     dynamic: 'f' };
  if (barNum <= 53) return { section: 'Verse 2',       dynamic: 'mf' };
  if (barNum <= 59) return { section: 'Pre-Chorus 2',  dynamic: 'mf' };
  if (barNum <= 68) return { section: 'Chorus 2',      dynamic: 'ff' };
  if (barNum <= 77) return { section: 'Final Chorus',  dynamic: 'ff', colorShift: true };
  return { section: 'Outro', dynamic: 'p', colorShift: true };
}

// --- 2. Build High-Fidelity v1 via SOTA MIDI Parser (~95% note & accompaniment retention + auto downbeat alignment!) ---
const sotaParsed = parseMidiBinary(fs.readFileSync(MIDI_PATH));
const { bars: v1Bars, stats: v1Stats } = extractHighFidelityBars(sotaParsed, {
  preferSharps: true,
  alignDownbeat: true,
  maxBars: 84,
  keyForBar: (barNum) => {
    const c = keyCtx(barNum);
    return { key: c.key, preferSharps: c.preferSharps };
  },
  sectionForBar: (barNum) => sectionMeta(barNum),
  inferChordFn: (bassMidi, _notes, barNum) => inferChordForKey(bassMidi, keyCtx(barNum)),
});
console.log(`[SOTA v1] Raw notes: ${v1Stats.rawNotes} -> Kept: ${v1Stats.keptNotes} (${v1Stats.retentionPct}%) | Downbeat shift: +${v1Stats.phaseOffset} beats | Bars: ${v1Bars.length}`);

// --- 3. Key-Aware Bespoke Pianistic Primitives ---
function makeHalfLh(chordName, style, offset, prevBassMidi, ctx) {
  const parsed = parseChordSymbol(chordName);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [4, 8, 11];
  const pickIv = (ivs, fb) => {
    for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return ctx.fmt(bassMidi + iv);
    return ctx.fmt(bassMidi + fb);
  };
  const root = ctx.fmt(bassMidi);
  const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
  const oct = ctx.fmt(bassMidi + 12);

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
}

function makeFullLh(chordName, style, prevBassMidi, ctx) {
  const parsed = parseChordSymbol(chordName);
  const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
  const semis = parsed ? parsed.chordSemis : [4, 8, 11];
  const pickIv = (ivs, fb) => {
    for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return ctx.fmt(bassMidi + iv);
    return ctx.fmt(bassMidi + fb);
  };
  const root = ctx.fmt(bassMidi);
  const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
  const oct = ctx.fmt(bassMidi + 12);
  const tenth = parsed && parsed.isSlash ? pickIv([15, 16, 17, 14, 12], 15) : pickIv([15, 16, 14, 17], 16);
  const ninth = pickIv([14, 15, 16, 12], 14);
  const diatonicUpper = [14, 15, 16, 17].find(iv => ctx.scale.includes((bassMidi + iv) % 12)) || 14;

  if (style === 'rock-chug') {
    return { bassMidi, events: [
      { notes: [root, fifth], beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 1 }, { note: fifth, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 1 }, { note: fifth, beat: 5, dur: 1 },
      { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 },
    ] };
  }
  if (style === 'rock-power') {
    return { bassMidi, events: [
      { notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 }, { note: oct, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 2 }, { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 },
    ] };
  }
  if (style === 'chorus-oct') {
    return { bassMidi, events: [
      { notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 },
      { note: oct, beat: 4, dur: 2 }, { note: tenth, beat: 6, dur: 2 },
    ] };
  }
  if (style === 'guzheng') {
    return { bassMidi, events: [
      { note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 2 }, { note: ctx.fmt(bassMidi + diatonicUpper), beat: 4, dur: 2 },
      { note: oct, beat: 6, dur: 2 },
    ] };
  }
  if (style === 'ripple') {
    return { bassMidi, events: [
      { note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
      { note: oct, beat: 2, dur: 1 }, { note: ninth, beat: 3, dur: 1 },
      { note: tenth, beat: 4, dur: 1 }, { note: oct, beat: 5, dur: 1 },
      { note: fifth, beat: 6, dur: 1 }, { note: oct, beat: 7, dur: 1 },
    ] };
  }
  return { bassMidi, events: [
    { note: root, beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 },
    { note: oct, beat: 4, dur: 2 }, { note: tenth, beat: 6, dur: 2 },
  ] };
}

function makeLh(chordSpec, style, prevBassMidi, ctx) {
  const parts = String(chordSpec).split('|').map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const h1 = makeHalfLh(parts[0], style, 0, prevBassMidi, ctx);
    const h2 = makeHalfLh(parts[1], style, 4, h1.bassMidi, ctx);
    return { bassMidi: h2.bassMidi, lh: [...h1.events, ...h2.events] };
  }
  const f = makeFullLh(parts[0] || ctx.key, style, prevBassMidi, ctx);
  return { bassMidi: f.bassMidi, lh: f.events };
}

function activeChordAt(chordSpec, beat) {
  const parts = String(chordSpec).split('|').map(s => s.trim()).filter(Boolean);
  return (parts.length >= 2 && beat >= 4) ? parts[1] : (parts[0] || 'E');
}

function harmonizeRh(rh, chordSpec, mode, ctx) {
  if (!rh.length) return [];
  return rh.map((it, idx) => {
    const midis = getItemNotes(it).map(noteMidi).filter(n => n != null);
    if (!midis.length) return it;
    const topMidi = Math.max(...midis);
    const chord = activeChordAt(chordSpec, it.beat || 0);
    const semis = getChordSemitones(chord);
    const isStrong = (it.beat === 0 || it.beat === 4) || idx === 0;

    if (mode === 'clean' || !isStrong) return { ...it, note: ctx.fmt(topMidi), notes: undefined };
    if (mode === 'octave') return { ...it, note: undefined, notes: [ctx.fmt(topMidi - 12), ctx.fmt(topMidi)] };
    if (mode === 'penta-open') {
      const below = [topMidi - 7, topMidi - 5, topMidi - 12].find(m => m >= 55 && ctx.penta.includes(((m % 12) + 12) % 12));
      return below ? { ...it, note: undefined, notes: [ctx.fmt(below), ctx.fmt(topMidi)] } : { ...it, note: ctx.fmt(topMidi), notes: undefined };
    }
    if (mode === 'triad') {
      const cands = [];
      for (let m = topMidi - 3; m >= topMidi - 10; m--) if (semis.includes(((m % 12) + 12) % 12)) cands.push(m);
      const picked = cands.slice(0, 2).reverse().concat([topMidi]);
      return picked.length >= 2 ? { ...it, note: undefined, notes: picked.map(ctx.fmt) } : { ...it, note: ctx.fmt(topMidi), notes: undefined };
    }
    const below = [topMidi - 3, topMidi - 4, topMidi - 5, topMidi - 7, topMidi - 8, topMidi - 9].find(m => semis.includes(((m % 12) + 12) % 12));
    return below ? { ...it, note: undefined, notes: [ctx.fmt(below), ctx.fmt(topMidi)] } : { ...it, note: ctx.fmt(topMidi), notes: undefined };
  });
}

function softenChordSpec(chordSpec, rh, ctx) {
  const parts = String(chordSpec).split('|').map(s => s.trim()).filter(Boolean);
  const isF = ctx.key === 'F';
  const pillars = isF ? ['F', 'Bb', 'Gm7', 'C', 'Dm7', 'Csus4', 'Fsus2'] : ['E', 'A', 'F#m7', 'B', 'C#m7', 'Bsus4', 'Esus2'];
  const I = isF ? 'F' : 'E', IV = isF ? 'Bb' : 'A', V = isF ? 'C' : 'B', vi = isF ? 'Dm' : 'C#m';

  const fixOne = (ch, beatMin, beatMax) => {
    const parsed = parseChordSymbol(ch);
    if (!parsed) return ch;
    const strong = rh.filter(it => (it.beat || 0) >= beatMin && (it.beat || 0) < beatMax && ((it.beat || 0) % 2 === 0));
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
    const rn = ctx.fmt(60 + parsed.rootSemi).replace(/\d+$/, '');
    const bn = ctx.fmt(60 + parsed.bassSemi).replace(/\d+$/, '');
    const bass = parsed.isSlash ? '/' + bn : '';
    const cands = [
      ...(parsed.isMinor ? [`${rn}m7${bass}`, `${rn}sus4${bass}`, `${rn}sus2${bass}`] : [`${rn}sus4${bass}`, `${rn}sus2${bass}`]),
      `${I}/${bn}`, `${IV}/${bn}`, `${V}/${bn}`, `${vi}/${bn}`,
      ...pillars,
    ];
    for (const c of cands) {
      const clean = c.includes('/') && c.split('/')[0].replace(/m|7|sus\d/g, '') === c.split('/')[1] ? c.split('/')[0] : c;
      if (!clashes(clean)) return clean;
    }
    return ch;
  };
  return parts.length >= 2 ? `${fixOne(parts[0], 0, 4)} | ${fixOne(parts[1], 4, 8)}` : fixOne(parts[0], 0, 8);
}

function snapPentatonic(rh, ctx) {
  let prev = null;
  return rh.map(it => {
    const midis = getItemNotes(it).map(noteMidi).filter(n => n != null);
    if (!midis.length) return it;
    const top = Math.max(...midis);
    let best = top, bestDist = 99;
    for (let d = -2; d <= 2; d++) {
      const cand = top + d;
      if (ctx.penta.includes(((cand % 12) + 12) % 12)) {
        const score = Math.abs(d) + (prev != null && cand === prev ? 0.45 : 0);
        if (score < bestDist) { bestDist = score; best = cand; }
      }
    }
    prev = best;
    return { ...it, note: ctx.fmt(best), notes: undefined };
  });
}

function makeCompingRh(chordSpec, style, phrasePos, isClimax, ctx) {
  const shift = ctx.key === 'F' ? 1 : 0;
  const arcs = {
    'stage-verse':  [71, 73, 75, 73],
    'stage-chorus': isClimax ? [76, 78, 80, 76] : [75, 76, 78, 75],
    'live-verse':   [71, 73, 71, 70],
    'live-chorus':  isClimax ? [76, 80, 78, 76] : [75, 78, 76, 75],
  };
  const targetTop = (arcs[style] || arcs['stage-verse'])[phrasePos % 4] + shift;
  const padAt = (beat, dur, deltaTop = 0) => ({
    notes: buildAccompanyPad(activeChordAt(chordSpec, beat), targetTop + deltaTop, { preferSharps: ctx.preferSharps, minMidi: 60, maxMidi: 83 }),
    beat, dur,
  });
  const isSub = String(chordSpec).includes('|');

  if (style === 'stage-verse') {
    const evs = [padAt(0, 4), padAt(4, 4, isSub ? 2 : 0)];
    if (phrasePos === 3) {
      const fillTop = padAt(6, 2, 2).notes;
      evs[1] = padAt(4, 2, 0);
      evs.push({ note: fillTop[fillTop.length - 1], beat: 6, dur: 2 });
    }
    return evs;
  }
  if (style === 'stage-chorus') return [padAt(0, 2), padAt(2, 2, 2), padAt(4, 2, 0), padAt(6, 2, phrasePos === 3 ? 3 : -2)];
  if (style === 'live-verse') return [padAt(0, 3), padAt(3, 1, 2), padAt(4, 2, 0), padAt(6, 2, phrasePos === 3 ? 2 : -1)];
  return [padAt(0, 2), padAt(2, 1, 2), padAt(3, 1, 0), padAt(4, 2, 2), padAt(6, 1, 3), padAt(7, 1, 0)];
}

// --- 4. Hand-Crafted 1:1 Original Song for v3: "雨夜重逢 (Rainy Night Reunion)" (E Major -> F Major!) ---
function degEvents(spec, ctx) {
  const base = ctx.key === 'F' ? 65 : 64; // F4 or E4
  const DEG = {
    '5,': base - 5, '6,': base - 3, '7,': base - 1,
    '1': base, '2': base + 2, '3': base + 4, '4': base + 5, '5': base + 7, '6': base + 9, '7': base + 11,
    '1+': base + 12, '2+': base + 14, '3+': base + 16,
  };
  let prev = base + 4;
  return spec.map(([d, beat, dur]) => {
    const midi = DEG[d] || base + 4;
    const motion = midi > prev ? '↑' : midi < prev ? '↓' : '=';
    prev = midi;
    return { note: ctx.fmt(midi), beat, dur, motion };
  });
}

function composeNewSongRh(section, localIdx, ctx) {
  const m = localIdx % 8;
  if (section === 'Intro' || section === 'Outro') {
    const introP = [
      [['5', 2, 2], ['3', 4, 2], ['2', 6, 2]],
      [['3', 0, 2], ['5', 2, 2], ['6', 4, 4]],
      [['5', 0, 2], ['3', 2, 2], ['2', 4, 2], ['1', 6, 2]],
      [['2', 0, 4], ['5', 4, 4]],
      [['3', 0, 2], ['2', 2, 2], ['1', 4, 2], ['2', 6, 2]],
      [['1', 0, 8]],
    ];
    return degEvents(introP[localIdx % introP.length], ctx);
  }
  if (/Verse/i.test(section)) {
    const verseP = [
      [['3', 2, 2], ['5', 4, 2], ['5', 6, 2]],
      [['6', 0, 2], ['5', 2, 2], ['3', 4, 4]],
      [['2', 0, 2], ['3', 2, 2], ['5', 4, 2], ['3', 6, 2]],
      [['2', 0, 4], ['1', 4, 4]],
      [['5', 0, 2], ['6', 2, 2], ['1+', 4, 2], ['6', 6, 2]],
      [['5', 0, 2], ['3', 2, 2], ['2', 4, 4]],
      [['3', 0, 2], ['5', 2, 2], ['6', 4, 2], ['5', 6, 2]],
      [['3', 0, 4], ['2', 4, 4]],
    ];
    return degEvents(verseP[m], ctx);
  }
  if (/Pre-Chorus/i.test(section)) {
    const preP = [
      [['4', 0, 2], ['5', 2, 2], ['6', 4, 2], ['5', 6, 2]],
      [['3', 0, 2], ['5', 2, 2], ['6', 4, 4]],
      [['4', 0, 2], ['6', 2, 2], ['1+', 4, 2], ['7', 6, 2]],
      [['6', 0, 2], ['5', 2, 2], ['5', 4, 4]],
      [['6', 0, 2], ['7', 2, 2], ['1+', 4, 2], ['2+', 6, 2]],
      [['2+', 0, 4], ['5', 4, 4]],
    ];
    return degEvents(preP[localIdx % 6], ctx);
  }
  if (section === 'Interlude') {
    const interP = [
      [['1+', 0, 2], ['7', 2, 2], ['6', 4, 2], ['5', 6, 2]],
      [['6', 0, 2], ['1+', 2, 2], ['2+', 4, 4]],
      [['1+', 0, 2], ['7', 2, 2], ['6', 4, 2], ['5', 6, 2]],
      [['3', 0, 2], ['5', 2, 2], ['6', 4, 4]],
    ];
    return degEvents(interP[localIdx % 4], ctx);
  }
  // Chorus 1, Chorus 2, Final Chorus (+1 key shift!)
  const isFinal = /Final/i.test(section);
  const chorusP = [
    [['5', 0, 2], ['1+', 2, 2], ['1+', 4, 2], ['7', 6, 2]],
    [['6', 0, 2], ['5', 2, 2], ['6', 4, 4]],
    [['4', 0, 2], ['5', 2, 2], ['6', 4, 2], ['1+', 6, 2]],
    [['7', 0, 2], ['6', 2, 2], ['5', 4, 4]],
    [['5', 0, 2], ['1+', 2, 2], ['2+', 4, 2], [isFinal ? '3+' : '1+', 6, 2]],
    [['2+', 0, 2], ['1+', 2, 2], ['7', 4, 2], ['6', 6, 2]],
    [['6', 0, 2], ['5', 2, 2], ['4', 4, 2], ['3', 6, 2]],
    [['2', 0, 4], ['1', 4, 4]],
    [['1', 0, 8]],
  ];
  return degEvents(chorusP[localIdx % chorusP.length], ctx);
}

// --- 5. Key-Aware Harmonic Templates (E Major B01-68 -> F Major B69-82!) ---
const TEMPLATES = {
  E: {
    popV: ['E', 'C#m7', 'A', 'B'],
    popC: ['A', 'B', 'G#m7', 'C#m7', 'F#m7', 'B', 'E', 'E'],
    canon: ['E', 'B/D#', 'C#m7', 'G#m/B', 'A', 'E/G#', 'F#m7', 'B'],
    cnMaj: ['E', 'B/D#', 'C#m7', 'G#m7', 'A', 'E/G#', 'F#m7', 'B'],
    cnMin: ['C#m9', 'Amaj7', 'B6', 'G#m7', 'F#m7', 'G#7', 'C#m7', 'C#m7'],
  },
  F: {
    popV: ['F', 'Dm7', 'Bb', 'C'],
    popC: ['Bb', 'C', 'Am7', 'Dm7', 'Gm7', 'C', 'F', 'F'],
    canon: ['F', 'C/E', 'Dm7', 'Am/C', 'Bb', 'F/A', 'Gm7', 'C'],
    cnMaj: ['F', 'C/E', 'Dm7', 'Am7', 'Bb', 'F/A', 'Gm7', 'C'],
    cnMin: ['Dm9', 'Bbmaj7', 'C6', 'Am7', 'Gm7', 'A7', 'Dm7', 'Dm7'],
  },
};

function buildVariant(fn) {
  let prevBass = 40; // E2
  const secCount = {};
  return v1Bars.map((b, idx) => {
    const localIdx = secCount[b.section] || 0;
    secCount[b.section] = localIdx + 1;
    const ctx = keyCtx(b.barNumber);
    const res = fn(b, idx, localIdx, prevBass, ctx);
    prevBass = res.bassMidi != null ? res.bassMidi : prevBass;
    return res.bar;
  });
}

// v2: Classic Wang Jie Rock Ballad (72 BPM)
const v2Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus|Interlude/i.test(b.section);
  const isQuiet = /Intro|Verse 1A|Outro/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const style = isCh ? 'rock-power' : (isQuiet ? 'ballad' : 'ripple');
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, style, prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'clean', ctx);
  if (b.barNumber === 28 || b.barNumber === 59 || b.barNumber === 68) {
    lh = lh.filter(it => (it.beat || 0) < 6);
  }
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Rock Ballad Power' : 'Nocturne Ripple'} (${chord})` } };
});

// v3: 1:1 Original Song "雨夜重逢 (Rainy Night Reunion)"
const v3Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewSongRh(b.section, localIdx, ctx);
  const chord = softenChordSpec(b.chord, rawRh, ctx);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass, ctx);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `雨夜重逢 (${chord})` } };
});

// v4: Fast Pop-Rock (104 BPM)
const v4Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus|Interlude/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'rock-chug', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'octave' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Fast Rock Chug (${chord})` } };
});

// v5: Pop 1645 + 4536251
const v5Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const isCh = /Chorus/i.test(b.section);
  const rawCh = isCh ? tpl.popC[localIdx % 8] : (/Verse/i.test(b.section) ? tpl.popV[localIdx % 4] : b.chord);
  const chord = softenChordSpec(rawCh, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `4536251 Ripple (${chord})` } };
});

// v6: Canon Nocturne (E Major -> F Major!)
const v6Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const isCh = /Chorus/i.test(b.section);
  const rawCh = b.section === 'Interlude' ? b.chord : tpl.canon[localIdx % 8];
  const chord = softenChordSpec(rawCh, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

// v7: 中国风大调 (E宫 -> F宫 古筝版)
const v7Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const snapped = snapPentatonic(b.rh, ctx);
  const chord = softenChordSpec(tpl.cnMaj[localIdx % 8], snapped, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(snapped, chord, 'penta-open', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `古筝宫调 (${chord})` } };
});

// v8: 中国风小调 (C#羽 -> D羽 断肠版)
const v8Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const snapped = snapPentatonic(b.rh, ctx);
  const chord = softenChordSpec(tpl.cnMin[localIdx % 8], snapped, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `羽调悲情 (${chord})` } };
});

// v9: 舞台自弹自唱伴奏版
const v9Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isClimax = /Final/i.test(b.section);
  const chord = isHook ? softenChordSpec(b.chord, b.rh, ctx) : b.chord;
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = isHook ? b.rh : makeCompingRh(chord, isCh ? 'stage-chorus' : 'stage-verse', localIdx % 4, isClimax, ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `舞台自弹自唱 (${chord})` } };
});

// v10: 现场乐队摇滚伴奏版
const v10Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isClimax = /Final/i.test(b.section);
  const chord = isHook ? softenChordSpec(b.chord, b.rh, ctx) : b.chord;
  const lhStyle = isHook ? 'ballad' : (isCh ? 'rock-power' : 'ripple');
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, lhStyle, prevBass, ctx) : { lh: [], bassMidi: prevBass };
  let rh = isHook ? b.rh : makeCompingRh(chord, isCh ? 'live-chorus' : 'live-verse', localIdx % 4, isClimax, ctx);
  if (b.barNumber === 28 || b.barNumber === 59 || b.barNumber === 68) {
    lh = lh.filter(it => (it.beat || 0) < 6);
    rh = rh.filter(it => (it.beat || 0) < 6);
  }
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `现场乐队伴奏 (${chord})` } };
});

const chordTones = {};
[v1Bars, v2Bars, v3Bars, v4Bars, v5Bars, v6Bars, v7Bars, v8Bars, v9Bars, v10Bars].forEach(list => {
  list.forEach(b => {
    const preferSharps = b.key !== 'F';
    String(b.chord || '').split('|').map(s => s.trim()).filter(Boolean).forEach(ch => {
      if (!chordTones[ch]) {
        const pcs = chordPitchClasses(ch, preferSharps);
        if (pcs.length >= 2) chordTones[ch] = pcs;
      }
    });
  });
});

const history = [
  {
    id: 'v1', version: 1, timestamp: '1 · Original MIDI',
    userPrompt: '导入并高保真还原《我是真的爱上你》（王杰 · E大调→第69小节升半音转F大调 · 67 BPM · 82小节）',
    assistantSummary: `已精确还原全曲 ${totalBars} 小节（E 大调 4 升号，第 69 小节经典升半音转 F 大调 · ${rawBpm} BPM），完整保留前奏、间奏吉他摇滚段落与终副歌升调爆发。`,
    tags: ['original-midi', 'E->F-modulation', `${totalBars} bars`],
    snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' },
  },
  {
    id: 'v2', version: 2, timestamp: '2 · Classic Rock Ballad',
    userPrompt: '王杰深情摇滚抒情版：主歌八分波浪，进副歌与转调前留半拍气口，副歌强力八度 + 三音加厚。',
    assistantSummary: '深情摇滚抒情版（72 BPM · Taipei Nocturne）：第 28/59/68 小节留半拍气口，副歌与第 69 小节 F 大调转调强力八度爆发。',
    tags: ['bespoke', 'rock-ballad', 'breath-rest'],
    snapshot: { bars: v2Bars, bpm: 72, theme: 'taipei-nocturne' },
  },
  {
    id: 'v3', version: 3, timestamp: '3 · New Song 《雨夜重逢》',
    userPrompt: '保留《我是真的爱上你》1:1 段落骨架与 E→F 大调转调结构，手写原创新歌《雨夜重逢》。',
    assistantSummary: '1:1 原创新歌《雨夜重逢》（E→F 大调 · 68 BPM）：完全对齐原曲 82 小节与第 69 小节升半音转调高潮，手写全新沧桑深情动机。',
    tags: ['bespoke', 'new-song', 'E->F-shift'],
    snapshot: { bars: v3Bars, bpm: 68, theme: 'taipei-nocturne' },
  },
  {
    id: 'v4', version: 4, timestamp: '4 · Fast Pop-Rock',
    userPrompt: '高燃疾风摇滚版：提速至 104 BPM，全曲紧凑八分摇滚低音 + 副歌八度齐奏。',
    assistantSummary: '疾风摇滚快版（104 BPM）：全曲紧凑摇滚低音引擎 + 副歌与转调段落右手八度齐奏。',
    tags: ['bespoke', 'fast-rock', '104-bpm'],
    snapshot: { bars: v4Bars, bpm: 104, theme: 'taipei-nocturne' },
  },
  {
    id: 'v5', version: 5, timestamp: '5 · Pop 4536251',
    userPrompt: '流行 1645 + 4536251 重配版（自动跟随第 69 小节 E→F 转调），零撞音。',
    assistantSummary: '流行标准进行版（67 BPM）：主歌 1645，副歌 4536251，第 69 小节自动转 F 大调 4536251。',
    tags: ['bespoke', 'pop-4536251', 'ripple-8th'],
    snapshot: { bars: v5Bars, bpm: 67, theme: 'studio-dark' },
  },
  {
    id: 'v6', version: 6, timestamp: '6 · Canon Nocturne',
    userPrompt: '双调卡农夜曲版：64 BPM，E大调卡农下行低音并在第 69 小节丝滑转入 F大调卡农。',
    assistantSummary: '卡农夜曲版（64 BPM）：E→B/D♯→C♯m7→G♯m/B→A→E/G♯→F♯m7→B，第 69 小节无缝切入 F 大调卡农下行低音。',
    tags: ['bespoke', 'canon-nocturne', 'ballad-158'],
    snapshot: { bars: v6Bars, bpm: 64, theme: 'studio-dark' },
  },
  {
    id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版',
    userPrompt: 'E宫→F宫 中国风大调五声版：纯调内古筝开放分解 + 空灵四五度和音。',
    assistantSummary: 'E宫→F宫 古风大调版（67 BPM）：轮廓保护五声旋律 + 古筝开放分解 + 四五度空灵和音。',
    tags: ['bespoke', 'chinese-major', 'guzheng'],
    snapshot: { bars: v7Bars, bpm: 67, theme: 'taipei-nocturne' },
  },
  {
    id: 'v8', version: 8, timestamp: '8 · 古风小调断肠版',
    userPrompt: 'C♯羽→D羽 悲情中国风小调版：62 BPM，沧桑断肠和声 + 开放古筝分解。',
    assistantSummary: 'C♯羽→D羽 悲情古风小调版（62 BPM）：深沉苍凉的关系小调古风重配 + 开放古筝分解。',
    tags: ['bespoke', 'minor-yu', 'melancholic'],
    snapshot: { bars: v8Bars, bpm: 62, theme: 'taipei-nocturne' },
  },
  {
    id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版',
    userPrompt: '舞台自弹自唱纯伴奏版：保留前奏/间奏/尾奏钩子，主副歌 4 小节 Guide-Tone 顶音弧线伴奏。',
    assistantSummary: '舞台自弹自唱版（67 BPM）：保留前奏/间奏/尾奏，主副歌与 F 大调终副歌 4 小节 Guide-Tone 顶音弧线伴奏。',
    tags: ['bespoke', 'self-accompany', 'guide-tone-arc'],
    snapshot: { bars: v9Bars, bpm: 67, theme: 'studio-dark' },
  },
  {
    id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版',
    userPrompt: 'Livehouse 现场乐队伴奏版：76 BPM，进副歌与转调前留半拍气口，副歌强力八度 + 切分顶音弧线。',
    assistantSummary: '现场乐队伴奏版（76 BPM · Taipei Nocturne）：保留前奏/间奏/尾奏，第 28/59/68 小节留气口，副歌强力八度切分伴奏。',
    tags: ['bespoke', 'live-band', 'breath-rest'],
    snapshot: { bars: v10Bars, bpm: 76, theme: 'taipei-nocturne' },
  },
];

const finalSong = {
  id: 'really-fell-in-love-with-you-10v',
  title: '我是真的爱上你 (Really Fell in Love With You)',
  subtitle: '10-Version Bespoke Lab',
  artist: '王杰 Dave Wang',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: true,
  keyboardRange: ['C2', 'B5'],
  keySignature: {
    tonic: 'E',
    label: 'E Major (4♯) → F Major (Bar 69)',
    preferSharps: true,
    blackKeys: ['F#', 'C#', 'G#', 'D#'],
    scaleNotes: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
    colorShiftLabel: '✦ Key Shift → F Major (+1)',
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
