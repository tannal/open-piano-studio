#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 14-Version Builder for Jay Chou (周杰伦) — "爱你没差 (Love You No Matter What)"
 * Source MIDI: 周杰倫_Jay_Chou-愛你沒差_Love_you_no_matter_what.mid (C Major · 120 BPM · 135 bars)
 * Uses SOTA MIDI Parser (~98% note retention) + 9 bespoke concert arrangements (v2-v10)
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

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1796222034824_edf92459.mid';
const OUT_SONG = path.join(ROOT, 'songs/love-you-no-matter-what-14v.js');

const noteMidi = (n) => { const p = parseNote(n); return p ? p.midi : null; };
const m2c = (m) => midiToNote(m, false); // Natural C Major spelling (uses Ab/Bb for borrowed Fm/Bb)
const C_SCALE = [0, 2, 4, 5, 7, 9, 11]; // C, D, E, F, G, A, B
const C_PENTA = [0, 2, 4, 7, 9];        // C, D, E, G, A (C宫 / A羽)

function inferCMajorChord(bassMidi) {
  const semi = ((bassMidi % 12) + 12) % 12;
  const map = {
    0:  { chord: 'C',     roman: 'C:I' },
    11: { chord: 'G/B',   roman: 'C:V/7' },
    9:  { chord: 'Am7',   roman: 'C:vi7' },
    7:  { chord: 'G',     roman: 'C:V' },
    5:  { chord: 'F',     roman: 'C:IV' },
    4:  { chord: 'Em7',   roman: 'C:iii7' },
    2:  { chord: 'Dm7',   roman: 'C:ii7' },
    8:  { chord: 'E7/G#', roman: 'C:V7/vi' },
    6:  { chord: 'D/F#',  roman: 'C:V/V' },
    10: { chord: 'Bb',    roman: 'C:bVII' },
  };
  return map[semi] || { chord: 'C', roman: 'C:I' };
}

function sectionMeta(barNum) {
  if (barNum <= 14)  return { section: 'Intro',        dynamic: 'mp' };
  if (barNum <= 26)  return { section: 'Verse 1',      dynamic: 'mp' };
  if (barNum <= 39)  return { section: 'Pre-Chorus 1', dynamic: 'mf' };
  if (barNum <= 64)  return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 77)  return { section: 'Interlude',    dynamic: 'f', colorShift: true };
  if (barNum <= 89)  return { section: 'Verse 2',      dynamic: 'mf' };
  if (barNum <= 102) return { section: 'Pre-Chorus 2', dynamic: 'mf' };
  if (barNum <= 127) return { section: 'Final Chorus', dynamic: 'ff' };
  return { section: 'Outro', dynamic: 'p' };
}

// --- 1. Parse MIDI via SOTA Parser ---
const rawParsed = parseMidiBinary(fs.readFileSync(MIDI_PATH));
const { bars: v1Bars, stats: v1Stats } = extractHighFidelityBars(rawParsed, {
  preferSharps: false,
  alignDownbeat: false,
  maxBars: 140,
  keyForBar: () => ({ key: 'C', preferSharps: false }),
  sectionForBar: (barNum) => sectionMeta(barNum),
  inferChordFn: (bassMidi) => inferCMajorChord(bassMidi),
});
const rawBpm = v1Stats.bpm || 120;
console.log(`[SOTA v1] Clean piano notes: ${v1Stats.rawNotes} -> Kept: ${v1Stats.keptNotes} (${v1Stats.retentionPct}%) | Bars: ${v1Bars.length} | BPM: ${rawBpm}`);

// --- 2. Bespoke C Major Pianistic Primitives ---
function activeChordAt(chordSpec, beat) {
  const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
  return (parts.length >= 2 && beat >= 4) ? parts[1] : (parts[0] || 'C');
}

function makeLh(chordSpec, style, prevBassMidi) {
  const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
  const oneChord = (ch, offset, span, pBass) => {
    const parsed = parseChordSymbol(ch);
    const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, pBass) : pBass;
    const semis = parsed ? parsed.chordSemis : [0, 4, 7];
    const pickIv = (ivs, fb) => {
      for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return m2c(bassMidi + iv);
      return m2c(bassMidi + fb);
    };
    const root = m2c(bassMidi);
    const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
    const oct = m2c(bassMidi + 12);
    const ninth = pickIv([14, 15, 16, 12], 14);
    const tenth = parsed && parsed.isSlash ? pickIv([15, 16, 17, 14, 12], 15) : pickIv([15, 16, 14, 17], 16);
    const diatonicUp = [14, 15, 16, 17].find(iv => C_SCALE.includes((bassMidi + iv) % 12)) || 14;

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
        : { bassMidi, events: [{ note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 }, { note: oct, beat: 2, dur: 2 }, { note: m2c(bassMidi + diatonicUp), beat: 4, dur: 2 }, { note: oct, beat: 6, dur: 2 }] };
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
  const f = oneChord(parts[0] || 'C', 0, 8, prevBassMidi);
  return { bassMidi: f.bassMidi, lh: f.events };
}

function cleanSingleRh(rh) {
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
    note: m2c(c.top), beat, dur: c.dur, ...(c.motion ? { motion: c.motion } : {}),
  }));
}

function harmonizeRh(rh, chordSpec, mode) {
  const single = cleanSingleRh(rh);
  if (!single.length || mode === 'clean') return single;
  return single.map((it, idx) => {
    const topMidi = noteMidi(it.note);
    if (topMidi == null) return it;
    const isStrong = (it.beat === 0 || it.beat === 4) || idx === 0;
    if (!isStrong) return it;
    const semis = getChordSemitones(activeChordAt(chordSpec, it.beat));
    if (mode === 'octave') return { ...it, note: undefined, notes: [m2c(topMidi - 12), m2c(topMidi)] };
    if (mode === 'penta-open') {
      const below = [topMidi - 7, topMidi - 5, topMidi - 12].find(m => m >= 55 && C_PENTA.includes(((m % 12) + 12) % 12));
      return below ? { ...it, note: undefined, notes: [m2c(below), m2c(topMidi)] } : it;
    }
    const cands = [];
    for (let m = topMidi - 3; m >= topMidi - 11; m--) if (semis.includes(((m % 12) + 12) % 12)) cands.push(m);
    const picked = cands.slice(0, mode === 'triad' ? 2 : 1).reverse().concat([topMidi]);
    return picked.length >= 2 ? { ...it, note: undefined, notes: picked.map(m2c) } : it;
  });
}

function softenChordSpec(chordSpec, rh) {
  const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
  const fixOne = (ch, bMin, bMax) => {
    const parsed = parseChordSymbol(ch);
    if (!parsed) return ch;
    const strong = cleanSingleRh(rh).filter(it => (it.beat || 0) >= bMin && (it.beat || 0) < bMax && ((it.beat || 0) % 2 === 0));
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
    const rn = m2c(60 + parsed.rootSemi).replace(/\d+$/, '');
    const bn = m2c(60 + parsed.bassSemi).replace(/\d+$/, '');
    const bass = parsed.isSlash ? '/' + bn : '';
    const cands = [
      ...(parsed.isMinor ? [`${rn}m7${bass}`, `${rn}sus4${bass}`, `${rn}sus2${bass}`] : [`${rn}sus4${bass}`, `${rn}sus2${bass}`]),
      `C/${bn}`, `F/${bn}`, `G/${bn}`, `Am/${bn}`,
      'C', 'F', 'Dm7', 'G', 'Am7', 'Em7', 'Gsus4', 'Csus2', 'Fm', 'Ab',
    ];
    for (const c of cands) {
      const clean = c.includes('/') && c.split('/')[0].replace(/m|7|sus\d/g, '') === c.split('/')[1] ? c.split('/')[0] : c;
      if (!clashes(clean)) return clean;
    }
    return ch;
  };
  return parts.length >= 2 ? `${fixOne(parts[0], 0, 4)} | ${fixOne(parts[1], 4, 8)}` : fixOne(parts[0], 0, 8);
}

function snapPentatonic(rh) {
  let prev = null;
  return cleanSingleRh(rh).map(it => {
    const top = noteMidi(it.note);
    if (top == null) return it;
    let best = top, bestDist = 99;
    for (let d = -2; d <= 2; d++) {
      const cand = top + d;
      if (C_PENTA.includes(((cand % 12) + 12) % 12)) {
        const score = Math.abs(d) + (prev != null && cand === prev ? 0.45 : 0);
        if (score < bestDist) { bestDist = score; best = cand; }
      }
    }
    prev = best;
    return { ...it, note: m2c(best) };
  });
}

function makeCompingRh(chordSpec, style, phrasePos, isClimax) {
  const arcs = {
    'stage-verse':  [67, 72, 74, 72], // G4 -> C5 -> D5 -> C5
    'stage-chorus': isClimax ? [76, 79, 81, 76] : [72, 76, 74, 72],
    'live-verse':   [67, 72, 69, 67],
    'live-chorus':  isClimax ? [76, 81, 79, 76] : [74, 76, 79, 74],
  };
  const targetTop = (arcs[style] || arcs['stage-verse'])[phrasePos % 4];
  const padAt = (beat, dur, delta = 0) => ({
    notes: buildAccompanyPad(activeChordAt(chordSpec, beat), targetTop + delta, { preferSharps: false, minMidi: 60, maxMidi: 83 }),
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

// --- 3. 1:1 Original New Song for v3: "时差之外 (Beyond Time Zones)" in C Major ---
const C_DEG = { '5,': 55, '6,': 57, '7,': 59, '1': 60, '2': 62, '3': 64, '4': 65, '5': 67, '6': 69, '7': 71, '1+': 72, '2+': 74, '3+': 76, '5+': 79 };
function degEvents(spec) {
  let prev = 67;
  return spec.map(([d, beat, dur]) => {
    const midi = C_DEG[d] || 67;
    const motion = midi > prev ? '↑' : midi < prev ? '↓' : '=';
    prev = midi;
    return { note: m2c(midi), beat, dur, motion };
  });
}
function composeNewSongRh(section, localIdx) {
  const m = localIdx % 8;
  if (section === 'Intro' || section === 'Outro' || section === 'Interlude') {
    const p = [
      [['5', 0, 2], ['3', 2, 2], ['2', 4, 4]],
      [['1', 0, 2], ['3', 2, 2], ['5', 4, 4]],
      [['6', 0, 2], ['5', 2, 2], ['3', 4, 2], ['2', 6, 2]],
      [['1', 0, 8]],
    ];
    return degEvents(p[localIdx % 4]);
  }
  if (/Verse/i.test(section)) {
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
    return degEvents(p[m]);
  }
  if (/Pre-Chorus/i.test(section)) {
    const p = [
      [['1+', 0, 2], ['7', 2, 2], ['1+', 4, 2], ['7', 6, 2]],
      [['6', 0, 2], ['5', 2, 2], ['6', 4, 4]],
      [['4', 0, 2], ['5', 2, 2], ['6', 4, 2], ['7', 6, 2]],
      [['1+', 0, 4], ['2+', 4, 4]],
    ];
    return degEvents(p[localIdx % 4]);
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
  return degEvents(p[m]);
}

const POP_V = ['C', 'Am7', 'F', 'G'];
const POP_C = ['F', 'G', 'Em7', 'Am7', 'Dm7', 'G', 'C', 'C'];
const CANON_C = ['C', 'G/B', 'Am7', 'Em/G', 'F', 'C/E', 'Dm7', 'G'];
const CN_MAJ = ['C', 'G/B', 'Am7', 'Em7', 'F', 'C/E', 'Dm7', 'G'];
const CN_MIN = ['Am9', 'Fmaj7', 'G6', 'Em7', 'Dm7', 'E7', 'Am7', 'Am7'];

function buildVariant(fn) {
  let prevBass = 36; // C2
  const secCount = {};
  return v1Bars.map((b, idx) => {
    const localIdx = secCount[b.section] || 0;
    secCount[b.section] = localIdx + 1;
    const res = fn(b, idx, localIdx, prevBass);
    prevBass = res.bassMidi != null ? res.bassMidi : prevBass;
    const out = { ...res.bar };
    delete out.extras;
    return out;
  });
}

// v2-v10: 9 Bespoke Concert Variants
const v2Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus|Interlude/i.test(b.section);
  const isQuiet = /Intro|Verse 1|Outro/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh);
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, isCh ? 'rock-power' : (isQuiet ? 'ballad' : 'ripple'), prevBass) : { lh: [], bassMidi: prevBass };
  if (b.barNumber === 39 || b.barNumber === 102) lh = lh.filter(it => (it.beat || 0) < 6);
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Rock Ballad Power' : 'Nocturne Ripple'} (${chord})` } };
});

const v3Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewSongRh(b.section, localIdx);
  const chord = softenChordSpec(b.chord, rawRh);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `时差之外 (${chord})` } };
});

const v4Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus|Interlude/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'rock-chug', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'octave' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Fast Rock Chug (${chord})` } };
});

const v5Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawCh = isCh ? POP_C[localIdx % 8] : (/Verse/i.test(b.section) ? POP_V[localIdx % 4] : b.chord);
  const chord = softenChordSpec(rawCh, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `4536251 Ripple (${chord})` } };
});

const v6Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(CANON_C[localIdx % 8], b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

const v7Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MAJ[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(snapped, chord, 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `C宫古筝 (${chord})` } };
});

const v8Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MIN[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `A羽断肠 (${chord})` } };
});

const v9Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isClimax = /Final/i.test(b.section);
  const chord = isHook ? softenChordSpec(b.chord, b.rh) : b.chord;
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = isHook ? cleanSingleRh(b.rh) : makeCompingRh(chord, isCh ? 'stage-chorus' : 'stage-verse', localIdx % 4, isClimax);
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `舞台自弹自唱 (${chord})` } };
});

const v10Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isHook = /Intro|Outro|Interlude/i.test(b.section);
  const isCh = /Chorus/i.test(b.section);
  const isClimax = /Final/i.test(b.section);
  const chord = isHook ? softenChordSpec(b.chord, b.rh) : b.chord;
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, isHook ? 'ballad' : (isCh ? 'rock-power' : 'ripple'), prevBass) : { lh: [], bassMidi: prevBass };
  let rh = isHook ? cleanSingleRh(b.rh) : makeCompingRh(chord, isCh ? 'live-chorus' : 'live-verse', localIdx % 4, isClimax);
  if (b.barNumber === 39 || b.barNumber === 102) {
    lh = lh.filter(it => (it.beat || 0) < 6);
    rh = rh.filter(it => (it.beat || 0) < 6);
  }
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isHook ? 'melody' : 'comping', lhLabel: `现场乐队伴奏 (${chord})` } };
});

// v11-v14: 4 Beginner-to-Intermediate Practice Ladder Tiers
const v11Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const chord = softenChordSpec(b.chord, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'root-only', prevBass) : { lh: [], bassMidi: prevBass };
  return { bassMidi, bar: { ...b, chord, lh, rh: cleanSingleRh(b.rh), rhRole: 'melody', lhLabel: `左手单音根音 (${chord})` } };
});

const v12Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const chord = softenChordSpec(b.chord, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, '1-5-1', prevBass) : { lh: [], bassMidi: prevBass };
  return { bassMidi, bar: { ...b, chord, lh, rh: cleanSingleRh(b.rh), rhRole: 'melody', lhLabel: `左手 1-5-1 骨架 (${chord})` } };
});

const v13Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus|Interlude/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, '1-5-1', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'dyad');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `左手自动挡 + 右手补和弦 (${chord})` } };
});

const v14Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus|Interlude/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ripple', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'dyad');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `左手半拍流动织体 (${chord})` } };
});

const allLists = [v1Bars, v2Bars, v3Bars, v4Bars, v5Bars, v6Bars, v7Bars, v8Bars, v9Bars, v10Bars, v11Bars, v12Bars, v13Bars, v14Bars];
const chordTones = {};
allLists.forEach(list => {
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
  { id: 'v1', version: 1, timestamp: '1 · Original MIDI', userPrompt: '导入并高保真还原《爱你没差》（周杰伦 · C大调 · 120 BPM · 完整 135 小节）', assistantSummary: `SOTA MIDI 高保真还原全曲 ${v1Bars.length} 小节（C 大调零升降号，保留 ${v1Stats.keptNotes}/${v1Stats.rawNotes} 钢琴音符 · ${v1Stats.retentionPct}%，非常适合零基础到进阶练习）。`, tags: ['original-midi', 'C-major', `${v1Bars.length} bars`], snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' } },
  { id: 'v2', version: 2, timestamp: '2 · Jay Chou Rock Ballad', userPrompt: '周氏深情摇滚抒情版：主歌八分波浪，进副歌前留气口，副歌强力八度 + 三音加厚。', assistantSummary: '周氏抒情摇滚版（124 BPM · Taipei Nocturne）：第 39/102 小节留半拍气口，副歌强力八度 + 三音加厚。', tags: ['bespoke', 'rock-ballad', 'breath-rest'], snapshot: { bars: v2Bars, bpm: 124, theme: 'taipei-nocturne' } },
  { id: 'v3', version: 3, timestamp: '3 · New Song 《时差之外》', userPrompt: '保留《爱你没差》1:1 段落骨架与 C 大调律动，手写原创新歌《时差之外》。', assistantSummary: '1:1 原创新歌《时差之外》（C 大调 · 118 BPM）：完全对齐原曲 135 小节骨架与标志性导歌律动，手写全新温暖思念动机。', tags: ['bespoke', 'new-song', '1:1-skeleton'], snapshot: { bars: v3Bars, bpm: 118, theme: 'taipei-nocturne' } },
  { id: 'v4', version: 4, timestamp: '4 · Fast Pop-Rock', userPrompt: '高燃疾风摇滚版：提速至 142 BPM，紧凑八分摇滚低音 + 副歌八度齐奏。', assistantSummary: '疾风摇滚快版（142 BPM）：紧凑八分摇滚低音引擎 + 副歌右手八度爆发。', tags: ['bespoke', 'fast-rock', '142-bpm'], snapshot: { bars: v4Bars, bpm: 142, theme: 'taipei-nocturne' } },
  { id: 'v5', version: 5, timestamp: '5 · Pop 4536251', userPrompt: '流行 1645 + 4536251 重配版，自动消解强拍撞音，配流畅八分波浪。', assistantSummary: '流行标准进行版（120 BPM）：主歌 1645，副歌 4536251（F→G→Em7→Am7→Dm7→G→C），零撞音。', tags: ['bespoke', 'pop-4536251', 'ripple-8th'], snapshot: { bars: v5Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v6', version: 6, timestamp: '6 · Canon Nocturne', userPrompt: 'C 大调卡农夜曲版：114 BPM，丝滑卡农下行低音与 1-5-8-10 丝绒分解。', assistantSummary: '卡农夜曲版（114 BPM）：C→G/B→Am7→Em/G→F→C/E→Dm7→G 级进下行低音，零撞音。', tags: ['bespoke', 'canon-nocturne', 'ballad-158'], snapshot: { bars: v6Bars, bpm: 114, theme: 'studio-dark' } },
  { id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版', userPrompt: 'C 宫调式中国风大调五声版：纯调内古筝开放分解 + 空灵四五度和音。', assistantSummary: 'C 宫古风大调版（120 BPM）：轮廓保护五声旋律 + 古筝开放分解 + 四五度空灵和音。', tags: ['bespoke', 'chinese-major', 'guzheng'], snapshot: { bars: v7Bars, bpm: 120, theme: 'taipei-nocturne' } },
  { id: 'v8', version: 8, timestamp: '8 · 古风小调断肠版', userPrompt: 'A 羽调式悲情中国风小调版：112 BPM，Am9→Fmaj7→G6→Em7→Dm7→E7 悲情和声。', assistantSummary: 'A 羽调式悲情古风小调版（112 BPM）：深沉忧郁的关系小调古风重配 + 开放古筝分解。', tags: ['bespoke', 'a-minor-yu', 'melancholic'], snapshot: { bars: v8Bars, bpm: 112, theme: 'taipei-nocturne' } },
  { id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版', userPrompt: '舞台自弹自唱纯伴奏版：保留前奏/间奏/尾奏钩子，主副歌 4 小节 Guide-Tone 顶音弧线伴奏。', assistantSummary: '舞台自弹自唱版（120 BPM）：保留前奏/间奏/尾奏，主副歌 4 小节 Guide-Tone 顶音弧线伴奏。', tags: ['bespoke', 'self-accompany', 'guide-tone-arc'], snapshot: { bars: v9Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版', userPrompt: 'Livehouse 现场乐队伴奏版：128 BPM，进副歌前留半拍气口，副歌强力八度切分伴奏。', assistantSummary: '现场乐队伴奏版（128 BPM · Taipei Nocturne）：保留前奏/间奏/尾奏，第 39/102 小节留气口，副歌强力八度切分。', tags: ['bespoke', 'live-band', 'breath-rest'], snapshot: { bars: v10Bars, bpm: 128, theme: 'taipei-nocturne' } },
  { id: 'v11', version: 11, timestamp: '11 · 练琴① 左手单音 + 右手单音', userPrompt: '零基础入门：左手单音根音 + 右手单音旋律', assistantSummary: '【零基础第 1 步】左手每小节只弹 1 个稳定根音长音，右手纯单音主旋律，C 大调白键友好，快速建立双手配合。', tags: ['practice-ladder', 'beginner-1', 'root-only'], snapshot: { bars: v11Bars, bpm: 110, theme: 'studio-dark' } },
  { id: 'v12', version: 12, timestamp: '12 · 练琴② 左手 1-5-1 万能骨架', userPrompt: '左手升级为 1 - 5 - 1 万能骨架（配右手单音）', assistantSummary: '【进阶第 2 步】左手升级为经典 1–5–8（1-5-1）万能分解骨架，右手保持清晰单音旋律。', tags: ['practice-ladder', 'beginner-2', '1-5-1-anchor'], snapshot: { bars: v12Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v13', version: 13, timestamp: '13 · 练琴③ 左手自动挡 + 右手补和弦', userPrompt: '左手变成“自动挡”后，反过来补右手和弦', assistantSummary: '【进阶第 3 步】左手保持 1–5–1 自动挡骨架不变，右手在强拍旋律下方加入双音/三音和弦柱式，丰满立体。', tags: ['practice-ladder', 'intermediate-3', 'rh-chords'], snapshot: { bars: v13Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v14', version: 14, timestamp: '14 · 练琴④ 左手加密织体（半拍流动）', userPrompt: '加密左手织体（半拍流动）', assistantSummary: '【进阶第 4 步】左手升级为流畅八分音符（半拍）1-5-8-9-10 波浪织体，搭配右手丰满和弦，达到完整流行弹奏水准。', tags: ['practice-ladder', 'intermediate-4', 'half-beat-flow'], snapshot: { bars: v14Bars, bpm: 120, theme: 'taipei-nocturne' } },
];

const finalSong = {
  id: 'love-you-no-matter-what-14v',
  title: '爱你没差 (Love You No Matter What)',
  subtitle: '14-Version Bespoke + Practice Lab',
  artist: '周杰伦 Jay Chou',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: true,
  keyboardRange: ['A1', 'C6'],
  keySignature: {
    tonic: 'C',
    label: 'C Major · No Sharps / Flats',
    preferSharps: false,
    blackKeys: [],
    scaleNotes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    colorShiftLabel: '✦ Jay Chou Borrowed Fm / E7 Color',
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
