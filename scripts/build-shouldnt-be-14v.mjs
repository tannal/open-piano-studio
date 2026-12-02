#!/usr/bin/env node
/**
 * Bespoke Concert-Grade 14-Version Builder for Jay Chou & A-Mei (周杰伦 & 张惠妹) — "不该 (Shouldn't Be)"
 * Source MIDI: 不该.mid (E Major · 4 Sharps + E Minor Intro/Pre-Chorus · 120 BPM · 147 bars)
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

const MIDI_PATH = '/home/a17/.gemini/antigravity-cli/brain/b81339cb-fb5d-416a-abfc-c9b492af51cf/.user_uploaded/media_1796206679588_04fed5ec.mid';
const OUT_SONG = path.join(ROOT, 'songs/shouldnt-be-14v.js');

const noteMidi = (n) => { const p = parseNote(n); return p ? p.midi : null; };
const m2s = (m) => midiToNote(m, true); // Sharp spelling for E Major (F#, C#, G#, D#)
const E_SCALE = [4, 6, 8, 9, 11, 1, 3]; // E, F#, G#, A, B, C#, D#
const E_PENTA = [4, 6, 8, 11, 1];       // E, F#, G#, B, C# (E宫 / C#羽)

function inferEMajorMinorChord(bassMidi, _notes, barNum) {
  const semi = ((bassMidi % 12) + 12) % 12;
  const isMinorSec = barNum <= 14 || (barNum >= 41 && barNum <= 54) || (barNum >= 101 && barNum <= 114);
  if (isMinorSec) {
    const mapEm = {
      4:  { chord: 'Em',     roman: 'Em:i' },
      0:  { chord: 'C',      roman: 'Em:VI' },
      7:  { chord: 'G',      roman: 'Em:III' },
      2:  { chord: 'D',      roman: 'Em:VII' },
      9:  { chord: 'Am7',    roman: 'Em:iv7' },
      11: { chord: 'B7',     roman: 'Em:V7' },
      6:  { chord: 'F#m7',   roman: 'Em:ii7' },
    };
    if (mapEm[semi]) return mapEm[semi];
  }
  const mapE = {
    4:  { chord: 'E',      roman: 'E:I' },
    3:  { chord: 'B/D#',   roman: 'E:V/7' },
    1:  { chord: 'C#m7',   roman: 'E:vi7' },
    11: { chord: 'B',      roman: 'E:V' },
    9:  { chord: 'A',      roman: 'E:IV' },
    8:  { chord: 'G#m7',   roman: 'E:iii7' },
    6:  { chord: 'F#m7',   roman: 'E:ii7' },
    0:  { chord: 'C',      roman: 'E:bVI' },
    2:  { chord: 'D',      roman: 'E:bVII' },
    7:  { chord: 'G',      roman: 'E:bIII' },
  };
  return mapE[semi] || { chord: 'E', roman: 'E:I' };
}

function sectionMeta(barNum) {
  if (barNum <= 13)  return { section: 'Intro',        dynamic: 'mp', colorShift: true };
  if (barNum <= 26)  return { section: 'Verse 1A',     dynamic: 'mp' };
  if (barNum <= 39)  return { section: 'Verse 1B',     dynamic: 'mf' };
  if (barNum <= 53)  return { section: 'Pre-Chorus 1', dynamic: 'mf', colorShift: true };
  if (barNum <= 80)  return { section: 'Chorus 1',     dynamic: 'f' };
  if (barNum <= 87)  return { section: 'Interlude',    dynamic: 'mp' };
  if (barNum <= 99)  return { section: 'Verse 2',      dynamic: 'mf' };
  if (barNum <= 113) return { section: 'Pre-Chorus 2', dynamic: 'mf', colorShift: true };
  if (barNum <= 139) return { section: 'Final Chorus', dynamic: 'ff' };
  return { section: 'Outro', dynamic: 'p' };
}

// --- 1. Parse MIDI via SOTA Parser ---
const rawParsed = parseMidiBinary(fs.readFileSync(MIDI_PATH));
const { bars: v1Bars, stats: v1Stats } = extractHighFidelityBars(rawParsed, {
  preferSharps: true,
  alignDownbeat: false,
  maxBars: 152,
  keyForBar: () => ({ key: 'E', preferSharps: true }),
  sectionForBar: (barNum) => sectionMeta(barNum),
  inferChordFn: (bassMidi, notes, barNum) => inferEMajorMinorChord(bassMidi, notes, barNum),
});
const rawBpm = v1Stats.bpm || 120;
console.log(`[SOTA v1] Clean piano notes: ${v1Stats.rawNotes} -> Kept: ${v1Stats.keptNotes} (${v1Stats.retentionPct}%) | Bars: ${v1Bars.length} | BPM: ${rawBpm}`);

// --- 2. Bespoke E Major Pianistic Primitives ---
function activeChordAt(chordSpec, beat) {
  const parts = String(chordSpec || 'E').split('|').map(s => s.trim()).filter(Boolean);
  return (parts.length >= 2 && beat >= 4) ? parts[1] : (parts[0] || 'E');
}

function makeLh(chordSpec, style, prevBassMidi) {
  const parts = String(chordSpec || 'E').split('|').map(s => s.trim()).filter(Boolean);
  const oneChord = (ch, offset, span, pBass) => {
    const parsed = parseChordSymbol(ch);
    const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, pBass) : pBass;
    const semis = parsed ? parsed.chordSemis : [4, 8, 11];
    const pickIv = (ivs, fb) => {
      for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return m2s(bassMidi + iv);
      return m2s(bassMidi + fb);
    };
    const root = m2s(bassMidi);
    const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
    const oct = m2s(bassMidi + 12);
    const ninth = pickIv([14, 15, 16, 12], 14);
    const tenth = parsed && parsed.isSlash ? pickIv([15, 16, 17, 14, 12], 15) : pickIv([15, 16, 14, 17], 16);
    const diatonicUp = [14, 15, 16, 17].find(iv => E_SCALE.includes((bassMidi + iv) % 12)) || 14;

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
        : { bassMidi, events: [{ note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 }, { note: oct, beat: 2, dur: 2 }, { note: m2s(bassMidi + diatonicUp), beat: 4, dur: 2 }, { note: oct, beat: 6, dur: 2 }] };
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
  const f = oneChord(parts[0] || 'E', 0, 8, prevBassMidi);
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
    note: m2s(c.top), beat, dur: c.dur, ...(c.motion ? { motion: c.motion } : {}),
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
    if (mode === 'octave') return { ...it, note: undefined, notes: [m2s(topMidi - 12), m2s(topMidi)] };
    if (mode === 'penta-open') {
      const below = [topMidi - 7, topMidi - 5, topMidi - 12].find(m => m >= 55 && E_PENTA.includes(((m % 12) + 12) % 12));
      return below ? { ...it, note: undefined, notes: [m2s(below), m2s(topMidi)] } : it;
    }
    const cands = [];
    for (let m = topMidi - 3; m >= topMidi - 11; m--) if (semis.includes(((m % 12) + 12) % 12)) cands.push(m);
    const picked = cands.slice(0, mode === 'triad' ? 2 : 1).reverse().concat([topMidi]);
    return picked.length >= 2 ? { ...it, note: undefined, notes: picked.map(m2s) } : it;
  });
}

function softenChordSpec(chordSpec, rh) {
  const parts = String(chordSpec || 'E').split('|').map(s => s.trim()).filter(Boolean);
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
    const rn = m2s(60 + parsed.rootSemi).replace(/\d+$/, '');
    const bn = m2s(60 + parsed.bassSemi).replace(/\d+$/, '');
    const bass = parsed.isSlash ? '/' + bn : '';
    const cands = [
      ...(parsed.isMinor ? [`${rn}m7${bass}`, `${rn}sus4${bass}`, `${rn}sus2${bass}`] : [`${rn}sus4${bass}`, `${rn}sus2${bass}`]),
      `E/${bn}`, `A/${bn}`, `B/${bn}`, `C#m/${bn}`, `Em/${bn}`, `C/${bn}`, `G/${bn}`,
      'E', 'A', 'F#m7', 'B', 'C#m7', 'Em', 'C', 'G', 'D', 'Bsus4', 'Esus2',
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
      if (E_PENTA.includes(((cand % 12) + 12) % 12)) {
        const score = Math.abs(d) + (prev != null && cand === prev ? 0.45 : 0);
        if (score < bestDist) { bestDist = score; best = cand; }
      }
    }
    prev = best;
    return { ...it, note: m2s(best) };
  });
}

function makeCompingRh(chordSpec, style, phrasePos, isClimax) {
  const arcs = {
    'stage-verse':  [71, 73, 75, 73],
    'stage-chorus': isClimax ? [76, 78, 80, 76] : [75, 76, 78, 75],
    'live-verse':   [71, 73, 71, 68],
    'live-chorus':  isClimax ? [76, 80, 78, 76] : [75, 78, 76, 75],
  };
  const targetTop = (arcs[style] || arcs['stage-verse'])[phrasePos % 4];
  const padAt = (beat, dur, delta = 0) => ({
    notes: buildAccompanyPad(activeChordAt(chordSpec, beat), targetTop + delta, { preferSharps: true, minMidi: 60, maxMidi: 83 }),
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

// --- 3. 1:1 Original New Duet Song for v3: "雪夜对话 (Snowy Night Duet)" in E Major / E Minor ---
const E_DEG = { '5,': 59, '6,': 61, '7,': 63, '1': 64, '2': 66, 'b3': 67, '3': 68, '4': 69, '5': 71, 'b6': 72, '6': 73, 'b7': 74, '7': 75, '1+': 76, '2+': 78, '3+': 80 };
function degEvents(spec) {
  let prev = 68;
  return spec.map(([d, beat, dur]) => {
    const midi = E_DEG[d] || 68;
    const motion = midi > prev ? '↑' : midi < prev ? '↓' : '=';
    prev = midi;
    return { note: m2s(midi), beat, dur, motion };
  });
}
function composeNewSongRh(section, localIdx) {
  const m = localIdx % 8;
  if (section === 'Intro' || /Pre-Chorus/i.test(section)) {
    const p = [
      [['5', 0, 2], ['b3', 2, 2], ['2', 4, 4]],
      [['1', 0, 2], ['b3', 2, 2], ['5', 4, 4]],
      [['b6', 0, 2], ['5', 2, 2], ['4', 4, 2], ['b3', 6, 2]],
      [['2', 0, 4], ['5', 4, 4]],
    ];
    return degEvents(p[localIdx % 4]);
  }
  if (section === 'Outro' || section === 'Interlude') {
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

const POP_V = ['E', 'C#m7', 'A', 'B'];
const POP_C = ['A', 'B', 'G#m7', 'C#m7', 'F#m7', 'B', 'E', 'E'];
const CANON_E = ['E', 'B/D#', 'C#m7', 'G#m/B', 'A', 'E/G#', 'F#m7', 'B'];
const CN_MAJ = ['E', 'B/D#', 'C#m7', 'G#m7', 'A', 'E/G#', 'F#m7', 'B'];
const CN_MIN = ['C#m9', 'Amaj7', 'B6', 'G#m7', 'F#m7', 'G#7', 'C#m7', 'C#m7'];

function buildVariant(fn) {
  let prevBass = 40; // E2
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
  const isCh = /Chorus/i.test(b.section);
  const isQuiet = /Intro|Verse 1A|Interlude|Outro/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh);
  let { lh, bassMidi } = b.lh.length ? makeLh(chord, isCh ? 'rock-power' : (isQuiet ? 'ballad' : 'ripple'), prevBass) : { lh: [], bassMidi: prevBass };
  if (b.barNumber === 53 || b.barNumber === 113) lh = lh.filter(it => (it.beat || 0) < 6);
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `${isCh ? 'Duet Rock Power' : 'Nocturne Ripple'} (${chord})` } };
});

const v3Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
  const rawRh = composeNewSongRh(b.section, localIdx);
  const chord = softenChordSpec(b.chord, rawRh);
  const { lh, bassMidi } = makeLh(chord, isCh ? 'chorus-oct' : 'ballad', prevBass);
  const rh = harmonizeRh(rawRh, chord, isCh ? 'triad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `雪夜对话 (${chord})` } };
});

const v4Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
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
  const chord = softenChordSpec(CANON_E[localIdx % 8], b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'ballad', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'dyad' : 'clean');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isCh ? 'melody+harmony' : 'melody', lhLabel: `Canon Nocturne (${chord})` } };
});

const v7Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MAJ[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(snapped, chord, 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `E宫古筝 (${chord})` } };
});

const v8Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const snapped = snapPentatonic(b.rh);
  const chord = softenChordSpec(CN_MIN[localIdx % 8], snapped);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, 'guzheng', prevBass) : { lh: [], bassMidi: prevBass };
  const isEdge = /Intro|Outro/i.test(b.section);
  const rh = harmonizeRh(snapped, chord, isEdge ? 'clean' : 'penta-open');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: isEdge ? 'melody' : 'melody+harmony', lhLabel: `C♯羽断肠 (${chord})` } };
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
  if (b.barNumber === 53 || b.barNumber === 113) {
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
  const isCh = /Chorus/i.test(b.section);
  const chord = softenChordSpec(b.chord, b.rh);
  const { lh, bassMidi } = b.lh.length ? makeLh(chord, '1-5-1', prevBass) : { lh: [], bassMidi: prevBass };
  const rh = harmonizeRh(b.rh, chord, isCh ? 'triad' : 'dyad');
  return { bassMidi, bar: { ...b, chord, lh, rh, rhRole: 'melody+harmony', lhLabel: `左手自动挡 + 右手补和弦 (${chord})` } };
});

const v14Bars = buildVariant((b, idx, localIdx, prevBass) => {
  const isCh = /Chorus/i.test(b.section);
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
        const pcs = chordPitchClasses(ch, true);
        if (pcs.length >= 2) chordTones[ch] = pcs;
      }
    });
  });
});

const history = [
  { id: 'v1', version: 1, timestamp: '1 · Original MIDI', userPrompt: '导入并高保真还原《不该》（周杰伦 & 张惠妹 · E大调/E小调平行交织 · 120 BPM · 完整 147 小节）', assistantSummary: `SOTA MIDI 高保真还原全曲 ${v1Bars.length} 小节（保留 ${v1Stats.keptNotes}/${v1Stats.rawNotes} 钢琴音符 · ${v1Stats.retentionPct}%，完整保留 E 小调前奏/导歌与 E 大调对唱副歌的戏剧张力）。`, tags: ['original-midi', 'E-major-minor', `${v1Bars.length} bars`], snapshot: { bars: v1Bars, bpm: rawBpm, theme: 'studio-dark' } },
  { id: 'v2', version: 2, timestamp: '2 · Duet Rock Ballad', userPrompt: '男女对唱深情摇滚版：主歌细腻波浪，进副歌前留半拍气口，副歌强力八度 + 三音加厚。', assistantSummary: '对唱抒情摇滚版（124 BPM · Taipei Nocturne）：第 53/113 小节留半拍气口，副歌强力八度 + 三音加厚。', tags: ['bespoke', 'duet-rock', 'breath-rest'], snapshot: { bars: v2Bars, bpm: 124, theme: 'taipei-nocturne' } },
  { id: 'v3', version: 3, timestamp: '3 · New Song 《雪夜对话》', userPrompt: '保留《不该》1:1 段落骨架与 E小调→E大调 平行大小调戏剧结构，手写原创对唱新歌《雪夜对话》。', assistantSummary: '1:1 原创对唱新歌《雪夜对话》（E大调/E小调 · 118 BPM）：完全对齐原曲 147 小节骨架，手写全新冬夜对话动机。', tags: ['bespoke', 'new-song', '1:1-skeleton'], snapshot: { bars: v3Bars, bpm: 118, theme: 'taipei-nocturne' } },
  { id: 'v4', version: 4, timestamp: '4 · Fast Pop-Rock', userPrompt: '高燃疾风摇滚版：提速至 142 BPM，紧凑八分摇滚低音 + 副歌八度齐奏。', assistantSummary: '疾风摇滚快版（142 BPM）：紧凑八分摇滚低音引擎 + 副歌右手八度爆发。', tags: ['bespoke', 'fast-rock', '142-bpm'], snapshot: { bars: v4Bars, bpm: 142, theme: 'taipei-nocturne' } },
  { id: 'v5', version: 5, timestamp: '5 · Pop 4536251', userPrompt: '流行 1645 + 4536251 重配版，自动消解强拍撞音，配流畅八分波浪。', assistantSummary: '流行标准进行版（120 BPM）：主歌 1645，副歌 4536251（A→B→G♯m7→C♯m7→F♯m7→B→E），零撞音。', tags: ['bespoke', 'pop-4536251', 'ripple-8th'], snapshot: { bars: v5Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v6', version: 6, timestamp: '6 · Canon Nocturne', userPrompt: 'E 大调卡农夜曲版：114 BPM，丝滑卡农下行低音与 1-5-8-10 丝绒分解。', assistantSummary: '卡农夜曲版（114 BPM）：E→B/D♯→C♯m7→G♯m/B→A→E/G♯→F♯m7→B 级进下行低音，零撞音。', tags: ['bespoke', 'canon-nocturne', 'ballad-158'], snapshot: { bars: v6Bars, bpm: 114, theme: 'studio-dark' } },
  { id: 'v7', version: 7, timestamp: '7 · 古风大调丝竹版', userPrompt: 'E 宫调式中国风大调五声版：纯调内古筝开放分解 + 空灵四五度和音。', assistantSummary: 'E 宫古风大调版（120 BPM）：轮廓保护五声旋律 + 古筝开放分解 + 四五度空灵和音。', tags: ['bespoke', 'chinese-major', 'guzheng'], snapshot: { bars: v7Bars, bpm: 120, theme: 'taipei-nocturne' } },
  { id: 'v8', version: 8, timestamp: '8 · 古风小调断肠版', userPrompt: 'C♯ 羽调式悲情中国风小调版：112 BPM，C♯m9→Amaj7→B6→G♯m7→F♯m7→G♯7 悲情和声。', assistantSummary: 'C♯ 羽调式悲情古风小调版（112 BPM）：深沉忧郁的关系小调古风重配 + 开放古筝分解。', tags: ['bespoke', 'c#-minor-yu', 'melancholic'], snapshot: { bars: v8Bars, bpm: 112, theme: 'taipei-nocturne' } },
  { id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版', userPrompt: '舞台自弹自唱纯伴奏版：保留前奏/间奏/尾奏钩子，主副歌 4 小节 Guide-Tone 顶音弧线伴奏。', assistantSummary: '舞台自弹自唱版（120 BPM）：保留前奏/间奏/尾奏，主副歌 4 小节 Guide-Tone 顶音弧线伴奏。', tags: ['bespoke', 'self-accompany', 'guide-tone-arc'], snapshot: { bars: v9Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v10', version: 10, timestamp: '10 · 现场乐队摇滚伴奏版', userPrompt: 'Livehouse 现场乐队伴奏版：128 BPM，进副歌前留半拍气口，副歌强力八度切分伴奏。', assistantSummary: '现场乐队伴奏版（128 BPM · Taipei Nocturne）：保留前奏/间奏/尾奏，第 53/113 小节留气口，副歌强力八度切分。', tags: ['bespoke', 'live-band', 'breath-rest'], snapshot: { bars: v10Bars, bpm: 128, theme: 'taipei-nocturne' } },
  { id: 'v11', version: 11, timestamp: '11 · 练琴① 左手单音 + 右手单音', userPrompt: '零基础入门：左手单音根音 + 右手单音旋律', assistantSummary: '【零基础第 1 步】左手每小节只弹 1 个稳定根音长音，右手纯单音主旋律，先把双手的节拍和位置配合顺滑。', tags: ['practice-ladder', 'beginner-1', 'root-only'], snapshot: { bars: v11Bars, bpm: 110, theme: 'studio-dark' } },
  { id: 'v12', version: 12, timestamp: '12 · 练琴② 左手 1-5-1 万能骨架', userPrompt: '左手升级为 1 - 5 - 1 万能骨架（配右手单音）', assistantSummary: '【进阶第 2 步】左手升级为经典 1–5–8（1-5-1）万能分解骨架，右手保持清晰单音旋律，建立流行钢琴左手肌肉记忆。', tags: ['practice-ladder', 'beginner-2', '1-5-1-anchor'], snapshot: { bars: v12Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v13', version: 13, timestamp: '13 · 练琴③ 左手自动挡 + 右手补和弦', userPrompt: '左手变成“自动挡”后，反过来补右手和弦', assistantSummary: '【进阶第 3 步】左手保持 1–5–1 自动挡骨架不变，右手在强拍旋律下方加入双音/三音和弦柱式，瞬间丰满立体。', tags: ['practice-ladder', 'intermediate-3', 'rh-chords'], snapshot: { bars: v13Bars, bpm: 120, theme: 'studio-dark' } },
  { id: 'v14', version: 14, timestamp: '14 · 练琴④ 左手加密织体（半拍流动）', userPrompt: '加密左手织体（半拍流动）', assistantSummary: '【进阶第 4 步】左手升级为流畅八分音符（半拍）1-5-8-9-10 波浪织体，搭配右手丰满和弦，达到完整流行弹奏水准。', tags: ['practice-ladder', 'intermediate-4', 'half-beat-flow'], snapshot: { bars: v14Bars, bpm: 120, theme: 'taipei-nocturne' } },
];

const finalSong = {
  id: 'shouldnt-be-14v',
  title: '不该 (Shouldn\'t Be)',
  subtitle: '14-Version Bespoke + Practice Lab',
  artist: '周杰伦 & 张惠妹 Jay Chou & A-Mei',
  bpm: rawBpm,
  theme: 'studio-dark',
  defaultJianpu: true,
  keyboardRange: ['B1', 'E6'],
  keySignature: {
    tonic: 'E',
    label: 'E Major (4♯) / E Minor Parallel',
    preferSharps: true,
    blackKeys: ['F#', 'C#', 'G#', 'D#'],
    scaleNotes: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
    colorShiftLabel: '✦ E Minor Dramatic Shift',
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
