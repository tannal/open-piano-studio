#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 14-Version Builder for Silence Wang & Eric Chou (汪苏泷 & 周兴哲) — "左转灯 (Left Turn Signal)"
 * Source MIDI: 汪蘇瀧_周興哲-左轉燈.mid (G Major -> Ab Major +1 modulation at Bar 75 · 120 BPM · 92 bars)
 * Uses SOTA MIDI Parser (~99% note retention) + 9 bespoke concert arrangements (v2-v10)
 * + 4 beginner-to-intermediate practice ladder tiers (v11-v14).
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

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1796458067871_d2613a61.mid';
const OUT_SONG = path.join(ROOT, 'songs/left-turn-signal-14v.js');

const noteMidi = (n) => { const p = parseNote(n); return p ? p.midi : null; };

// Key context per bar: G Major (B01-74) -> Ab Major (B75-92)
function keyCtx(barNum) {
  if (barNum >= 75) {
    return {
      key: 'Ab',
      preferSharps: false,
      scale: [8, 10, 0, 1, 3, 5, 7], // Ab, Bb, C, Db, Eb, F, G
      penta: [8, 10, 0, 3, 5],       // Ab, Bb, C, Eb, F (Ab宫 / F羽)
      fmt: (m) => midiToNote(m, false),
    };
  }
  return {
    key: 'G',
    preferSharps: true,
    scale: [7, 9, 11, 0, 2, 4, 6], // G, A, B, C, D, E, F#
    penta: [7, 9, 11, 2, 4],       // G, A, B, D, E (G宫 / E羽)
    fmt: (m) => midiToNote(m, true),
  };
}

function inferChordForKey(bassMidi, ctx) {
  const semi = ((bassMidi % 12) + 12) % 12;
  if (ctx.key === 'Ab') {
    const mapAb = {
      8:  { chord: 'Ab',    roman: 'Ab:I' },
      7:  { chord: 'Eb/G',  roman: 'Ab:V/7' },
      5:  { chord: 'Fm7',   roman: 'Ab:vi7' },
      3:  { chord: 'Eb',    roman: 'Ab:V' },
      1:  { chord: 'Db',    roman: 'Ab:IV' },
      0:  { chord: 'Cm7',   roman: 'Ab:iii7' },
      10: { chord: 'Bbm7',  roman: 'Ab:ii7' },
      6:  { chord: 'Gb',    roman: 'Ab:bVII' },
    };
    return mapAb[semi] || { chord: 'Ab', roman: 'Ab:I' };
  }
  const mapG = {
    7:  { chord: 'G',     roman: 'G:I' },
    6:  { chord: 'D/F#',  roman: 'G:V/7' },
    4:  { chord: 'Em7',   roman: 'G:vi7' },
    2:  { chord: 'D',     roman: 'G:V' },
    0:  { chord: 'C',     roman: 'G:IV' },
    11: { chord: 'Bm7',   roman: 'G:iii7' },
    9:  { chord: 'Am7',   roman: 'G:ii7' },
    5:  { chord: 'F',     roman: 'G:bVII' },
    3:  { chord: 'Eb',    roman: 'G:bVI' },
    1:  { chord: 'A7/C#', roman: 'G:V7/V' },
  };
  return mapG[semi] || { chord: 'G', roman: 'G:I' };
}

function sectionMeta(barNum) {
  if (barNum <= 7)  return { section: 'Intro',        dynamic: 'mp' };
  if (barNum <= 22) return { section: 'Verse 1',      dynamic: 'mp' };
  if (barNum <= 36) return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 50) return { section: 'Verse 2',      dynamic: 'mf' };
  if (barNum <= 59) return { section: 'Pre-Chorus 2', dynamic: 'mf' };
  if (barNum <= 74) return { section: 'Chorus 2',     dynamic: 'ff' };
  if (barNum <= 87) return { section: 'Final Chorus', dynamic: 'ff', colorShift: true };
  return { section: 'Outro', dynamic: 'p', colorShift: true };
}

// --- 1. Parse MIDI via SOTA Parser (filter sub-A1 < MIDI 33 cleanly) ---
const rawParsed = parseMidiBinary(fs.readFileSync(MIDI_PATH));
rawParsed.tracks.forEach(t => {
  t.notes = t.notes.filter(n => n.midi >= 33 && n.midi <= 96);
});
const { bars: v1Bars, stats: v1Stats } = extractHighFidelityBars(rawParsed, {
  preferSharps: true,
  alignDownbeat: true,
  maxBars: 100,
  keyForBar: (barNum) => {
    const c = keyCtx(barNum);
    return { key: c.key, preferSharps: c.preferSharps };
  },
  sectionForBar: (barNum) => sectionMeta(barNum),
  inferChordFn: (bassMidi, _notes, barNum) => inferChordForKey(bassMidi, keyCtx(barNum)),
});
const rawBpm = v1Stats.bpm || 120;
console.log(`[SOTA v1] Clean piano notes: ${v1Stats.rawNotes} -> Kept: ${v1Stats.keptNotes} (${v1Stats.retentionPct}%) | Phase: +${v1Stats.phaseOffset}b | Bars: ${v1Bars.length}`);

// --- 2. Key-Aware Bespoke Pianistic Primitives ---
function activeChordAt(chordSpec, beat) {
  const parts = String(chordSpec || 'G').split('|').map(s => s.trim()).filter(Boolean);
  return (parts.length >= 2 && beat >= 4) ? parts[1] : (parts[0] || 'G');
}

function makeLh(chordSpec, style, prevBassMidi, ctx) {
  const parts = String(chordSpec || ctx.key).split('|').map(s => s.trim()).filter(Boolean);
  const oneChord = (ch, offset, span, pBass) => {
    const parsed = parseChordSymbol(ch);
    const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, pBass) : pBass;
    const semis = parsed ? parsed.chordSemis : [7, 11, 2];
    const pickIv = (ivs, fb) => {
      for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return ctx.fmt(bassMidi + iv);
      return ctx.fmt(bassMidi + fb);
    };
    const root = ctx.fmt(bassMidi);
    const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
    const oct = ctx.fmt(bassMidi + 12);
    const ninth = pickIv([14, 15, 16, 12], 14);
    const tenth = parsed && parsed.isSlash ? pickIv([15, 16, 17, 14, 12], 15) : pickIv([15, 16, 14, 17], 16);
    const diatonicUp = [14, 15, 16, 17].find(iv => ctx.scale.includes((bassMidi + iv) % 12)) || 14;

    if (style === 'root-only') return { bassMidi, events: [{ note: root, beat: offset, dur: span }] };
    if (style === '1-5-1') {
      return span <= 4
        ? { bassMidi, events: [{ note: root, beat: offset, dur: 1 }, { note: fifth, beat: offset + 1, dur: 1 }, { note: oct, beat: offset + 2, dur: 2 }] }
        : { bassMidi, events: [{ note: root, beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 2 }, { note: oct, beat: offset + 4, dur: 4 }] };
    }
    if (style === 'rock-chug') {
      const half = (o) => [{ notes: [root, fifth], beat: o, dur: 1 }, { note: fifth, beat: o + 1, dur: 1 }, { note: oct, beat: o + 2, dur: 1 }, { note: fifth, beat: o + 3, dur: 1 }];
      return { bassMidi, events: span <= 4 ? half(offset) : [...half(0), ...half(4)] };
    }
    if (style === 'rock-power') {
      return span <= 4
        ? { bassMidi, events: [{ notes: [root, oct], beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 1 }, { note: oct, beat: offset + 3, dur: 1 }] }
        : { bassMidi, events: [{ notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 1 }, { note: oct, beat: 3, dur: 1 }, { notes: [root, fifth], beat: 4, dur: 2 }, { note: oct, beat: 6, dur: 1 }, { note: fifth, beat: 7, dur: 1 }] };
    }
    if (style === 'chorus-oct') {
      return span <= 4
        ? { bassMidi, events: [{ notes: [root, oct], beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 1 }, { note: oct, beat: offset + 3, dur: 1 }] }
        : { bassMidi, events: [{ notes: [root, oct], beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 }, { note: oct, beat: 4, dur: 2 }, { note: tenth, beat: 6, dur: 2 }] };
    }
    if (style === 'guzheng') {
      return span <= 4
        ? { bassMidi, events: [{ note: root, beat: offset, dur: 1 }, { note: fifth, beat: offset + 1, dur: 1 }, { note: oct, beat: offset + 2, dur: 2 }] }
        : { bassMidi, events: [{ note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 }, { note: oct, beat: 2, dur: 2 }, { note: ctx.fmt(bassMidi + diatonicUp), beat: 4, dur: 2 }, { note: oct, beat: 6, dur: 2 }] };
    }
    if (style === 'ripple') {
      return span <= 4
        ? { bassMidi, events: [{ note: root, beat: offset, dur: 1 }, { note: fifth, beat: offset + 1, dur: 1 }, { note: oct, beat: offset + 2, dur: 1 }, { note: fifth, beat: offset + 3, dur: 1 }] }
        : { bassMidi, events: [{ note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 }, { note: oct, beat: 2, dur: 1 }, { note: ninth, beat: 3, dur: 1 }, { note: tenth, beat: 4, dur: 1 }, { note: oct, beat: 5, dur: 1 }, { note: fifth, beat: 6, dur: 1 }, { note: oct, beat: 7, dur: 1 }] };
    }
    return span <= 4
      ? { bassMidi, events: [{ note: root, beat: offset, dur: 2 }, { note: fifth, beat: offset + 2, dur: 1 }, { note: oct, beat: offset + 3, dur: 1 }] }
      : { bassMidi, events: [{ note: root, beat: 0, dur: 2 }, { note: fifth, beat: 2, dur: 2 }, { note: oct, beat: 4, dur: 2 }, { note: tenth, beat: 6, dur: 2 }] };
  };
  if (parts.length >= 2) {
    const h1 = oneChord(parts[0], 0, 4, prevBassMidi);
    const h2 = oneChord(parts[1], 4, 4, h1.bassMidi);
    return { bassMidi: h2.bassMidi, lh: [...h1.events, ...h2.events] };
  }
  const f = oneChord(parts[0] || ctx.key, 0, 8, prevBassMidi);
  return { bassMidi: f.bassMidi, lh: f.events };
}

function cleanSingleRh(rh, ctx) {
  const bySlot = new Map();
  (rh || []).forEach(it => {
    const slot = Math.max(0, Math.min(7, Math.floor(it.beat || 0)));
    const midis = getItemNotes(it).map(noteMidi).filter(m => m != null);
    if (!midis.length) return;
    const top = Math.max(...midis);
    const prev = bySlot.get(slot);
    if (!prev || top > prev.top) bySlot.set(slot, { top, dur: Math.max(1, Math.round(it.dur || 1)), motion: it.motion || '' });
  });
  return Array.from(bySlot.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => ({
    note: ctx.fmt(c.top), beat, dur: c.dur, ...(c.motion ? { motion: c.motion } : {}),
  }));
}

function harmonizeRh(rh, chordSpec, mode, ctx) {
  const single = cleanSingleRh(rh, ctx);
  if (!single.length || mode === 'clean') return single;
  return single.map((it, idx) => {
    const topMidi = noteMidi(it.note);
    if (topMidi == null) return it;
    const isStrong = (it.beat === 0 || it.beat === 4) || idx === 0;
    if (!isStrong) return it;
    const semis = getChordSemitones(activeChordAt(chordSpec, it.beat));
    if (mode === 'octave') return { ...it, note: undefined, notes: [ctx.fmt(topMidi - 12), ctx.fmt(topMidi)] };
    if (mode === 'penta-open') {
      const below = [topMidi - 7, topMidi - 5, topMidi - 12].find(m => m >= 55 && ctx.penta.includes(((m % 12) + 12) % 12));
      return below ? { ...it, note: undefined, notes: [ctx.fmt(below), ctx.fmt(topMidi)] } : it;
    }
    const cands = [];
    for (let m = topMidi - 3; m >= topMidi - 11; m--) if (semis.includes(((m % 12) + 12) % 12)) cands.push(m);
    const picked = cands.slice(0, mode === 'triad' ? 2 : 1).reverse().concat([topMidi]);
    return picked.length >= 2 ? { ...it, note: undefined, notes: picked.map(ctx.fmt) } : it;
  });
}

function softenChordSpec(chordSpec, rh, ctx) {
  const parts = String(chordSpec || ctx.key).split('|').map(s => s.trim()).filter(Boolean);
  const isAb = ctx.key === 'Ab';
  const I = isAb ? 'Ab' : 'G', IV = isAb ? 'Db' : 'C', V = isAb ? 'Eb' : 'D', vi = isAb ? 'Fm' : 'Em';
  const pillars = isAb ? ['Ab', 'Db', 'Bbm7', 'Eb', 'Fm7', 'Cm7', 'Ebsus4', 'Absus2'] : ['G', 'C', 'Am7', 'D', 'Em7', 'Bm7', 'Dsus4', 'Gsus2', 'F'];

  const fixOne = (ch, bMin, bMax) => {
    const parsed = parseChordSymbol(ch);
    if (!parsed) return ch;
    const strong = cleanSingleRh(rh, ctx).filter(it => (it.beat || 0) >= bMin && (it.beat || 0) < bMax && ((it.beat || 0) % 2 === 0));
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
  return cleanSingleRh(rh, ctx).map(it => {
    const top = noteMidi(it.note);
    if (top == null) return it;
    let best = top, bestDist = 99;
    for (let d = -2; d <= 2; d++) {
      const cand = top + d;
      if (ctx.penta.includes(((cand % 12) + 12) % 12)) {
        const score = Math.abs(d) + (prev != null && cand === prev ? 0.45 : 0);
        if (score < bestDist) { bestDist = score; best = cand; }
      }
    }
    prev = best;
    return { ...it, note: ctx.fmt(best) };
  });
}

function makeCompingRh(chordSpec, style, phrasePos, isClimax, ctx) {
  const shift = ctx.key === 'Ab' ? 1 : 0;
  const arcs = {
    'stage-verse':  [71, 74, 76, 74],
    'stage-chorus': isClimax ? [79, 81, 83, 79] : [76, 79, 78, 76],
    'live-verse':   [71, 74, 72, 71],
    'live-chorus':  isClimax ? [79, 83, 81, 79] : [76, 79, 81, 78],
  };
  const targetTop = (arcs[style] || arcs['stage-verse'])[phrasePos % 4] + shift;
  const padAt = (beat, dur, delta = 0) => ({
    notes: buildAccompanyPad(activeChordAt(chordSpec, beat), targetTop + delta, { preferSharps: ctx.preferSharps, minMidi: 60, maxMidi: 83 }),
    beat, dur,
  });
  if (style === 'stage-verse') {
    const evs = [padAt(0, 4), padAt(4, 4, 0)];
    if (phrasePos === 3) {
      const fill = padAt(6, 2, 2).notes;
      evs[1] = padAt(4, 2, 0);
      evs.push({ note: fill[fill.length - 1], beat: 6, dur: 2 });
    }
    return evs;
  }
  if (style === 'stage-chorus') return [padAt(0, 2), padAt(2, 2, 2), padAt(4, 2, 0), padAt(6, 2, phrasePos === 3 ? 3 : -2)];
  if (style === 'live-verse') return [padAt(0, 3), padAt(3, 1, 2), padAt(4, 2, 0), padAt(6, 2, phrasePos === 3 ? 2 : -1)];
  return [padAt(0, 2), padAt(2, 1, 2), padAt(3, 1, 0), padAt(4, 2, 2), padAt(6, 1, 3), padAt(7, 1, 0)];
}

// --- 3. 1:1 Original Duet Song for v3: "路口微光 (Crossroad Glow)" (G Major -> Ab Major!) ---
function degEvents(spec, ctx) {
  const base = ctx.key === 'Ab' ? 68 : 67; // Ab4 or G4
  const DEG = { '5,': base - 5, '6,': base - 3, '7,': base - 1, '1': base, '2': base + 2, '3': base + 4, '4': base + 5, '5': base + 7, '6': base + 9, '7': base + 11, '1+': base + 12, '2+': base + 14, '3+': base + 16 };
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
    const p = [
      [['5', 0, 2], ['3', 2, 2], ['2', 4, 4]],
      [['1', 0, 2], ['3', 2, 2], ['5', 4, 4]],
      [['6', 0, 2], ['5', 2, 2], ['3', 4, 2], ['2', 6, 2]],
      [['1', 0, 8]],
    ];
    return degEvents(p[localIdx % 4], ctx);
  }
  if (/Verse|Pre-Chorus/i.test(section)) {
    const p = [
      [['3', 0, 2], ['5', 2, 2], ['5', 4, 4]],
      [['6', 0, 2], ['5', 2, 2], ['3', 4, 4]],
      [['2', 0, 2], ['3', 2, 2], ['5', 4, 2], ['3', 6, 2]],
      [['2', 0, 4], ['1', 4, 4]],
      [['5', 0, 2], ['6', 2, 2], ['1+', 4, 2], ['6', 6, 2]],
      [['5', 0, 2], ['3', 2, 2], ['2', 4, 4]],
      [['3', 0, 2], ['5', 2, 2], ['6', 4, 2], ['5', 6, 2]],
      [['3', 0, 4], ['2', 4, 4]],
    ];
    return degEvents(p[m], ctx);
  }
  const isFinal = /Final/i.test(section);
  const p = [
    [['5', 0, 2], ['1+', 2, 2], ['1+', 4, 2], ['7', 6, 2]],
    [['6', 0, 2], ['5', 2, 2], ['6', 4, 4]],
    [['4', 0, 2], ['5', 2, 2], ['6', 4, 2], ['1+', 6, 2]],
    [['7', 0, 2], ['6', 2, 2], ['5', 4, 4]],
    [['5', 0, 2], ['1+', 2, 2], ['2+', 4, 2], [isFinal ? '3+' : '1+', 6, 2]],
    [['2+', 0, 2], ['1+', 2, 2], ['7', 4, 2], ['6', 6, 2]],
    [['6', 0, 2], ['5', 2, 2], ['4', 4, 2], ['3', 6, 2]],
    [['2', 0, 4], ['1', 4, 4]],
  ];
  return degEvents(p[m], ctx);
}

const TEMPLATES = {
  G: {
    popV: ['G', 'Em7', 'C', 'D'],
    popC: ['C', 'D', 'Bm7', 'Em7', 'Am7', 'D', 'G', 'G'],
    canon: ['G', 'D/F#', 'Em7', 'Bm/D', 'C', 'G/B', 'Am7', 'D'],
    cnMaj: ['G', 'D/F#', 'Em7', 'Bm7', 'C', 'G/B', 'Am7', 'D'],
    cnMin: ['Em9', 'Cmaj7', 'D6', 'Bm7', 'Am7', 'B7', 'Em7', 'Em7'],
  },
  Ab: {
    popV: ['Ab', 'Fm7', 'Db', 'Eb'],
    popC: ['Db', 'Eb', 'Cm7', 'Fm7', 'Bbm7', 'Eb', 'Ab', 'Ab'],
    canon: ['Ab', 'Eb/G', 'Fm7', 'Cm/Eb', 'Db', 'Ab/C', 'Bbm7', 'Eb'],
    cnMaj: ['Ab', 'Eb/G', 'Fm7', 'Cm7', 'Db', 'Ab/C', 'Bbm7', 'Eb'],
    cnMin: ['Fm9', 'Dbmaj7', 'Eb6', 'Cm7', 'Bbm7', 'C7', 'Fm7', 'Fm7'],
  },
};

function buildVariant(fn) {
  let prevBass = 43; // G2
  const secCount = {};
  return v1Bars.map((b, idx) => {
    const localIdx = secCount[b.section] || 0;
    secCount[b.section] = localIdx + 1;
    const ctx = keyCtx(b.barNumber);
    const res = fn(b, idx, localIdx, prevBass, ctx);
    prevBass = res.bassMidi != null ? res.bassMidi : prevBass;
    const out = { ...res.bar };
    delete out.extras;
    return out;
  });
}

// v2-v10: 9 Bespoke Concert Variants
const v2Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus/i.test(b.section);
  const isQuiet = /Intro|Verse 1|Outro/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, isCh ? 'rock-power' : (isQuiet ? 'ballad' : 'ripple'), prevBass, ctx) : { lh: [], bassMidi: prevBass };
  if (b.barNumber === 22 || b.barNumber === 59 || b.barNumber === 74) lh = lh.filter(it => (it.beat || 0) < 6);
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Duet Concert Power' : 'Nocturne Ripple'} (${chord})` } };
});

const v3Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewSongRh(b.section, localIdx, ctx);
  const chord = softenChordSpec(b.chord, rawRh, ctx);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass, ctx);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `路口微光 (${chord})` } };
});

const v4Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'rock-chug', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'octave' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Fast Rock Chug (${chord})` } };
});

const v5Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const isCh = /Chorus/i.test(b.section);
  const rawCh = isCh ? tpl.popC[localIdx % 8] : (/Verse/i.test(b.section) ? tpl.popV[localIdx % 4] : b.chord);
  const chord = softenChordSpec(rawCh, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `4536251 Ripple (${chord})` } };
});

const v6Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(tpl.canon[localIdx % 8], b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

const v7Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const snapped = snapPentatonic(b.rh, ctx);
  const chord = softenChordSpec(tpl.cnMaj[localIdx % 8], snapped, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(snapped, chord, 'penta-open', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `宫调古筝 (${chord})` } };
});

const v8Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const tpl = TEMPLATES[ctx.key];
  const snapped = snapPentatonic(b.rh, ctx);
  const chord = softenChordSpec(tpl.cnMin[localIdx % 8], snapped, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `羽调断肠 (${chord})` } };
});

const v9Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isHook = /Intro|Outro/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isClimax = /Final/i.test(b.section);
  const chord = isHook ? softenChordSpec(b.chord, b.rh, ctx) : b.chord;
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = isHook ? cleanSingleRh(b.rh, ctx) : makeCompingRh(chord, isCh ? 'stage-chorus' : 'stage-verse', localIdx % 4, isClimax, ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `舞台自弹自唱 (${chord})` } };
});

const v10Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isHook = /Intro|Outro/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isClimax = /Final/i.test(b.section);
  const chord = isHook ? softenChordSpec(b.chord, b.rh, ctx) : b.chord;
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, isHook ? 'ballad' : (isCh ? 'rock-power' : 'ripple'), prevBass, ctx) : { lh: [], bassMidi: prevBass };
  let rh = isHook ? cleanSingleRh(b.rh, ctx) : makeCompingRh(chord, isCh ? 'live-chorus' : 'live-verse', localIdx % 4, isClimax, ctx);
  if (b.barNumber === 22 || b.barNumber === 59 || b.barNumber === 74) {
    lh = lh.filter(it => (it.beat || 0) < 6);
    rh = rh.filter(it => (it.beat || 0) < 6);
  }
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `现场乐队伴奏 (${chord})` } };
});

// v11-v14: 4 Beginner-to-Intermediate Practice Ladder Tiers
const v11Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'root-only', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  return { bassMidi, bar: { ...b, chord, lh, rh: cleanSingleRh(b.rh, ctx), rhRole: 'melody', lhLabel: `左手单音根音 (${chord})` } };
});

const v12Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, '1-5-1', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  return { bassMidi, bar: { ...b, chord, lh, rh: cleanSingleRh(b.rh, ctx), rhRole: 'melody', lhLabel: `左手 1-5-1 骨架 (${chord})` } };
});

const v13Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, '1-5-1', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'dyad', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `左手自动挡 + 右手补和弦 (${chord})` } };
});

const v14Bars = buildVariant((b, idx, localIdx, prevBass, ctx) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh, ctx);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass, ctx) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'dyad', ctx);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `左手半拍流动织体 (${chord})` } };
});

const allLists = [v1Bars, v2Bars, v3Bars, v4Bars, v5Bars, v6Bars, v7Bars, v8Bars, v9Bars, v10Bars, v11Bars, v12Bars, v13Bars, v14Bars];
const chordTones = {};
allLists.forEach(list => {
  list.forEach(b => {
    const preferSharps = b.key !== 'Ab';
    String(b.chord || '').split('|').map(s => s.trim()).filter(Boolean).forEach(ch => {
      if (!chordTones[ch]) {
        const pcs = chordPitchClasses(ch, preferSharps);
        if (pcs.length >= 2) chordTones[ch] = pcs;
      }
    });
  });
});

const history = [
  { id: 'v1', version: 1, timestamp: '1 · Original MIDI', userPrompt: '导入并高保真还原《左转灯》（汪苏泷 & 周兴哲 · G大调→第75小节升半音转A♭大调 · 120 BPM · 完整 92 小节）', assistantSummary: `SOTA MIDI 高保真还原全曲 ${v1Bars.length} 小节（G 大调，第 75 小节经典升半音转 A♭ 大调，保留 ${v1Stats.keptNotes}/${v1Stats.rawNotes} 钢琴音符 · ${v1Stats.retentionPct}%）。`, tags: ['original-midi', 'G->Ab-shift', `${v1Bars.length} bars`], snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' } },
  { id: 'v2', version: 2, timestamp: '2 · Duet Concert Ballad', userPrompt: '深情对唱抒情摇滚版：主歌八分波浪，进副歌与转调前留半拍气口，副歌强力八度 + 三音加厚。', assistantSummary: '对唱抒情摇滚版（124 BPM · Taipei Nocturne）：第 22/59/74 小节留半拍气口，副歌与 A♭ 大调转调强力八度爆发。', tags: ['bespoke', 'duet-ballad', 'breath-rest'], snapshot: { bars: v2Bars, bpm: 124, theme: 'taipei-nocturne' } },
  { id: 'v3', version: 3, timestamp: '3 · New Song 《路口微光》', userPrompt: '保留《左转灯》1:1 段落骨架与 G→A♭ 升半音转调结构，手写原创对唱新歌《路口微光》。', assistantSummary: '1:1 原创对唱新歌《路口微光》（G→A♭ 大调 · 118 BPM）：完全对齐原曲 92 小节与第 75 小节升调高潮，手写全新城市夜色动机。', tags: ['bespoke', 'new-song', 'G->Ab-shift'], snapshot: { bars: v3Bars, bpm: 118, theme: 'taipei-nocturne' } },
  { id: 'v4', version: 4, timestamp: '4 · Fast Pop-Rock', userPrompt: '高燃疾风摇滚版：提速至 142 BPM，紧凑八分摇滚低音 + 副歌八度齐奏。', assistantSummary: '疾风摇滚快版（142 BPM）：紧凑八分摇滚低音引擎 + 副歌与转调段落右手八度齐奏。', tags: ['bespoke', 'fast-rock', '142-bpm'], snapshot: { bars: v4Bars, bpm: 142, theme: 'taipei-nocturne' } },
  { id: 'v5', version: 5, timestamp: '5 · Pop 4536251', userPrompt: '流行 1645 + 4536251 重配版（自动跟随第 75 小节 G→A♭ 转调），零撞音。', assistantSummary: '流行标准进行版（120 BPM）：主歌 1645，副歌 4536251，第 75 小节无缝转 A♭ 大调 4536251。', tags: ['bespoke', 'pop-4536251', 'ripple-8th'], snapshot: { bars: v5Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v6', version: 6, timestamp: '6 · Canon Nocturne', userPrompt: '双调卡农夜曲版：114 BPM，G大调卡农下行低音并在第 75 小节丝滑转入 A♭大调卡农。', assistantSummary: '卡农夜曲版（114 BPM）：G→D/F♯→Em7→Bm/D→C→G/B→Am7→D，第 75 小节无缝切入 A♭ 大调卡农。', tags: ['bespoke', 'canon-nocturne', 'ballad-158'], snapshot: { bars: v6Bars, bpm: 114, theme: 'studio-dark' } },
  { id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版', userPrompt: 'G宫→A♭宫 中国风大调五声版：纯调内古筝开放分解 + 空灵四五度和音。', assistantSummary: 'G宫→A♭宫 古风大调版（120 BPM）：轮廓保护五声旋律 + 古筝开放分解 + 四五度空灵和音。', tags: ['bespoke', 'chinese-major', 'guzheng'], snapshot: { bars: v7Bars, bpm: 120, theme: 'taipei-nocturne' } },
  { id: 'v8', version: 8, timestamp: '8 · 古风小调断肠版', userPrompt: 'E羽→F羽 悲情中国风小调版：112 BPM，深沉悲情和声 + 开放古筝分解。', assistantSummary: 'E羽→F羽 悲情古风小调版（112 BPM）：深沉忧郁的关系小调古风重配 + 开放古筝分解。', tags: ['bespoke', 'minor-yu', 'melancholic'], snapshot: { bars: v8Bars, bpm: 112, theme: 'taipei-nocturne' } },
  { id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版', userPrompt: '舞台自弹自唱纯伴奏版：保留前奏/尾奏钩子，主副歌与转调终副歌 4 小节 Guide-Tone 顶音弧线伴奏。', assistantSummary: '舞台自弹自唱版（120 BPM）：保留前奏/尾奏，主副歌与 A♭ 大调终副歌 4 小节 Guide-Tone 顶音弧线伴奏。', tags: ['bespoke', 'self-accompany', 'guide-tone-arc'], snapshot: { bars: v9Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版', userPrompt: 'Livehouse 现场乐队伴奏版：128 BPM，进副歌与转调前留半拍气口，副歌强力八度切分伴奏。', assistantSummary: '现场乐队伴奏版（128 BPM · Taipei Nocturne）：保留前奏/尾奏，第 22/59/74 小节留气口，副歌强力八度切分。', tags: ['bespoke', 'live-band', 'breath-rest'], snapshot: { bars: v10Bars, bpm: 128, theme: 'taipei-nocturne' } },
  { id: 'v11', version: 11, timestamp: '11 · 练琴① 左手单音 + 右手单音', userPrompt: '零基础入门：左手单音根音 + 右手单音旋律', assistantSummary: '【零基础第 1 步】左手每小节只弹 1 个稳定根音长音，右手纯单音主旋律，先把双手的节拍和位置配合顺滑。', tags: ['practice-ladder', 'beginner-1', 'root-only'], snapshot: { bars: v11Bars, bpm: 110, theme: 'studio-dark' } },
  { id: 'v12', version: 12, timestamp: '12 · 练琴② 左手 1-5-1 万能骨架', userPrompt: '左手升级为 1 - 5 - 1 万能骨架（配右手单音）', assistantSummary: '【进阶第 2 步】左手升级为经典 1–5–8（1-5-1）万能分解骨架，右手保持清晰单音旋律。', tags: ['practice-ladder', 'beginner-2', '1-5-1-anchor'], snapshot: { bars: v12Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v13', version: 13, timestamp: '13 · 练琴③ 左手自动挡 + 右手补和弦', userPrompt: '左手变成“自动挡”后，反过来补右手和弦', assistantSummary: '【进阶第 3 步】左手保持 1–5–1 自动挡骨架不变，右手在强拍旋律下方加入双音/三音和弦柱式，丰满立体。', tags: ['practice-ladder', 'intermediate-3', 'rh-chords'], snapshot: { bars: v13Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v14', version: 14, timestamp: '14 · 练琴④ 左手加密织体（半拍流动）', userPrompt: '加密左手织体（半拍流动）', assistantSummary: '【进阶第 4 步】左手升级为流畅八分音符（半拍）1-5-8-9-10 波浪织体，搭配右手丰满和弦，达到完整流行弹奏水准。', tags: ['practice-ladder', 'intermediate-4', 'half-beat-flow'], snapshot: { bars: v14Bars, bpm: 120, theme: 'taipei-nocturne' } },
];

const finalSong = {
  id: 'left-turn-signal-14v',
  title: '左转灯 (Left Turn Signal)',
  subtitle: '14-Version Bespoke + Practice Lab',
  artist: '汪苏泷 & 周兴哲 Silence Wang & Eric Chou',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: true,
  keyboardRange: ['A1', 'A5'],
  keySignature: {
    tonic: 'G',
    label: 'G Major (1♯) → A♭ Major (Bar 75)',
    preferSharps: true,
    blackKeys: ['F#'],
    scaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
    colorShiftLabel: '✦ Key Shift → A♭ Major (+1)',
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
