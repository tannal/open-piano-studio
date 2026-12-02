#!/usr/bin/env node
/**
 * Batch SOTA MIDI v1 Upgrader for all 11 MIDI-backed songs in Open Piano Studio.
 * Upgrades every song's `v1` (Original MIDI) using `engine/midi-parser-sota.js`:
 *   - 92%–98% raw note & accompaniment retention (preserves PIANO > C4 + BRIDGE + full polyphony)
 *   - Automatic downbeat / pickup phase alignment
 *   - Independent simultaneous instrument stems (`bar.extras.strings`, `guitar`, `bass`, `drums`)
 *   - Preserves each song's exact section labels, key signature, and bespoke `v2..v10` arrangements.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

global.window = global;
eval(fs.readFileSync(path.join(ROOT, 'engine/music-theory.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/music-linter.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/midi-parser-sota.js'), 'utf8'));

const { parseMidiBinary, extractHighFidelityBars } = global.PianoStudio.midiParserSota;
const { pitchClassToSemitone, chordPitchClasses, SEMITONE_TO_SHARP, SEMITONE_TO_FLAT } = global.PianoStudio.theory;
const { lintBars } = global.PianoStudio.linter;

const JOBS = [
  { script: 'build-dont-leave-you-alone-10v.mjs', song: 'songs/dont-leave-you-alone-10v.js' },
  { script: 'build-illusionary-hearing-10v.mjs',  song: 'songs/illusionary-hearing-10v.js' },
  { script: 'build-anhe-bridge-10v.mjs',          song: 'songs/anhe-bridge-10v.js' },
  { script: 'build-hair-like-snow-10v.mjs',       song: 'songs/hair-like-snow-10v.js' },
  { script: 'build-longest-movie-10v.mjs',        song: 'songs/longest-movie-10v.js' },
  { script: 'build-once-a-youth-10v.mjs',         song: 'songs/once-a-youth-10v.js' },
  { script: 'build-leehom-8v.mjs',                song: 'songs/things-you-never-knew-8v.js' },
  { script: 'build-aching-stone-8v.mjs',          song: 'songs/aching-stone-8v.js' },
  { script: 'build-dongfengpo-full.mjs',          song: 'songs/dong-feng-po-evolution.js' },
  { script: 'build-secret-full.mjs',              song: 'songs/secret-evolution.js' },
];

function countNotesInBars(bars) {
  let c = 0;
  for (const b of bars || []) {
    for (const e of b.rh || []) c += e.notes ? e.notes.length : 1;
    for (const e of b.lh || []) c += e.notes ? e.notes.length : 1;
    if (b.extras) {
      for (const list of Object.values(b.extras)) {
        for (const e of list || []) c += e.drums ? e.drums.length : (e.notes ? e.notes.length : 1);
      }
    }
  }
  return c;
}

function makeDiatonicChordInferrer(tonic, preferSharps) {
  const tSemi = pitchClassToSemitone(tonic) || 0;
  const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;
  const deg = (iv) => names[(tSemi + iv) % 12];
  const map = {
    0:  { chord: deg(0),                     roman: `${tonic}:I` },
    2:  { chord: `${deg(2)}m7`,              roman: `${tonic}:ii7` },
    4:  { chord: `${deg(4)}m7`,              roman: `${tonic}:iii7` },
    5:  { chord: deg(5),                     roman: `${tonic}:IV` },
    7:  { chord: deg(7),                     roman: `${tonic}:V` },
    9:  { chord: `${deg(9)}m7`,              roman: `${tonic}:vi7` },
    11: { chord: `${deg(7)}/${deg(11)}`,     roman: `${tonic}:V/7` },
    3:  { chord: deg(3),                     roman: `${tonic}:bIII` },
    8:  { chord: deg(8),                     roman: `${tonic}:bVI` },
    10: { chord: deg(10),                    roman: `${tonic}:bVII` },
  };
  return (bassMidi) => {
    const rel = (((bassMidi % 12) - tSemi) + 12) % 12;
    return map[rel] || map[0];
  };
}

console.log('| Song | Raw Notes | Old v1 | **New SOTA v1** | Phase | Stems |');
console.log('|---|---:|---:|---:|---:|---|');

for (const job of JOBS) {
  const scriptSrc = fs.readFileSync(path.join(ROOT, 'scripts', job.script), 'utf8');
  const m = scriptSrc.match(/['"](\/home\/[^'"]+\.mid)['"]/);
  if (!m || !fs.existsSync(m[1])) {
    console.warn(`Skipping ${job.song}: MIDI not found`);
    continue;
  }
  const midiPath = m[1];
  const songPath = path.join(ROOT, job.song);

  let song = null;
  global.PianoStudio.registerSong = (s) => { song = s; };
  eval(fs.readFileSync(songPath, 'utf8'));
  if (!song || !Array.isArray(song.history) || !song.history.length) continue;

  const oldV1Bars = song.history[0].snapshot.bars || song.bars;
  const oldKept = countNotesInBars(oldV1Bars);

  const tonic = (song.keySignature && song.keySignature.tonic) || 'C';
  const preferSharps = !!(song.keySignature && song.keySignature.preferSharps);
  const inferChord = makeDiatonicChordInferrer(tonic, preferSharps);

  const parsed = parseMidiBinary(fs.readFileSync(midiPath));
  const { bars: newV1Bars, stats } = extractHighFidelityBars(parsed, {
    preferSharps,
    alignDownbeat: true,
    maxBars: Math.max(oldV1Bars.length + 4, 145),
    keyForBar: (barNum) => {
      const ref = oldV1Bars[barNum - 1] || oldV1Bars[oldV1Bars.length - 1];
      return { key: (ref && ref.key) || tonic, preferSharps };
    },
    sectionForBar: (barNum) => {
      const ref = oldV1Bars[barNum - 1] || oldV1Bars[oldV1Bars.length - 1];
      return {
        section: (ref && ref.section) || 'Main',
        dynamic: (ref && ref.dynamic) || 'mf',
        colorShift: !!(ref && ref.colorShift),
      };
    },
    inferChordFn: (bassMidi) => inferChord(bassMidi),
  });

  // Ensure chordTones cover all new chords
  song.chordTones = song.chordTones || {};
  newV1Bars.forEach(b => {
    String(b.chord || '').split('|').map(s => s.trim()).filter(Boolean).forEach(ch => {
      if (!song.chordTones[ch]) {
        const pcs = chordPitchClasses(ch, preferSharps);
        if (pcs.length >= 2) song.chordTones[ch] = pcs;
      }
    });
  });

  const stemSet = new Set();
  newV1Bars.forEach(b => { if (b.extras) Object.keys(b.extras).forEach(k => stemSet.add(k)); });

  song.bars = newV1Bars;
  song.history[0].snapshot.bars = newV1Bars;
  song.history[0].assistantSummary =
    `SOTA MIDI 高保真还原全曲 ${newV1Bars.length} 小节（保留 ${stats.keptNotes}/${stats.rawNotes} 音符 · ${stats.retentionPct}%${stemSet.size ? ` · 独立声部: ${[...stemSet].join(', ')}` : ''}）。`;

  const outJs = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(song, null, 2)});\n})(window);\n`;
  fs.writeFileSync(songPath, outJs, 'utf8');

  const oldPct = ((oldKept / Math.max(1, stats.rawNotes)) * 100).toFixed(1);
  console.log(`| ${song.title} | ${stats.rawNotes} | ${oldKept} (${oldPct}%) | **${stats.keptNotes} (${stats.retentionPct}%)** | +${stats.phaseOffset}b | ${stemSet.size ? [...stemSet].join(', ') : 'piano'} |`);
}
