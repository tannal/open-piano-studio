#!/usr/bin/env node
/**
 * Upgrades the Left Hand of every song in songs/ with section-aware,
 * pianist-grade voicings (preserving split-bar chords, quiet drops, and rolled ends)
 * AND records v1 (original) -> v2 (upgraded LH) in each song's conversation history.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Load music-theory.js into a sandbox to evaluate each song cleanly
const theoryCode = fs.readFileSync(path.join(rootDir, 'engine', 'music-theory.js'), 'utf8');
const sandbox = { window: {} };
sandbox.window = sandbox;
vm.runInNewContext(theoryCode, sandbox);
const { parseNote, midiToNote, pitchClassToSemitone, getItemNotes } = sandbox.PianoStudio.theory;

function pickByPriority(bassMidi, chordSemis, intervals, fallbackInt, preferSharps) {
  for (const iv of intervals) {
    const m = bassMidi + iv;
    if (chordSemis.includes(m % 12)) return midiToNote(m, preferSharps);
  }
  return midiToNote(bassMidi + fallbackInt, preferSharps);
}

function buildHalfBarLh(bassNoteStr, startBeat, chordSemis, preferSharps, isChorus) {
  const bassMidi = parseNote(bassNoteStr).midi;
  const fifth = pickByPriority(bassMidi, chordSemis, [7, 8, 6], 7, preferSharps);
  const octNote = midiToNote(bassMidi + 12, preferSharps);
  const thirdOrTen = pickByPriority(bassMidi, chordSemis, [16, 15, 14, 19], 16, preferSharps);

  if (isChorus) {
    return [
      { notes: [bassNoteStr, octNote], beat: startBeat, dur: 2 },
      { note: fifth, beat: startBeat + 2, dur: 1 },
      { notes: [octNote, thirdOrTen], beat: startBeat + 3, dur: 1 },
    ];
  }
  return [
    { note: bassNoteStr, beat: startBeat, dur: 1 },
    { note: fifth, beat: startBeat + 1, dur: 1 },
    { note: octNote, beat: startBeat + 2, dur: 1 },
    { note: thirdOrTen, beat: startBeat + 3, dur: 1 },
  ];
}

function upgradeBarLh(bar, song) {
  if (bar.isRolledEnd || bar.isQuietDrop) return bar;

  const preferSharps = !!(song.keySignature && song.keySignature.preferSharps);
  const chordPcs = (song.chordTones && song.chordTones[bar.chord]) || [];
  const chordSemis = chordPcs.map(pitchClassToSemitone).filter(s => s !== undefined);
  const isChorus = /chorus|climax|motif [bc]/i.test(bar.section || '') || bar.dynamic === 'f';
  const isIntroOrOutro = /intro|outro|cadence|tag/i.test(bar.section || '');
  const isSplitChord = (bar.chord || '').includes('→');

  const lhItems = bar.lh || [];
  if (lhItems.length === 0) return bar;

  const bass1 = getItemNotes(lhItems[0])[0];
  if (!bass1) return bar;

  // Detect split-bar chord (e.g. "B♭ → F/A" or "E♭ → F"): find bass at beat 4
  if (isSplitChord) {
    const secondHalfItem = lhItems.find(it => it.beat >= 4) || lhItems[lhItems.length - 1];
    const bass2 = getItemNotes(secondHalfItem)[0] || bass1;
    const newLh = [
      ...buildHalfBarLh(bass1, 0, chordSemis, preferSharps, isChorus),
      ...buildHalfBarLh(bass2, 4, chordSemis, preferSharps, isChorus),
    ];
    return {
      ...bar,
      lh: newLh,
      lhLabel: isChorus
        ? `Split Octave Drive: ${bar.chord}`
        : `Flowing 8th Split Arpeggio: ${bar.chord}`,
    };
  }

  const bassMidi = parseNote(bass1).midi;
  const fifth = pickByPriority(bassMidi, chordSemis, [7, 8, 6], 7, preferSharps);
  const octNote = midiToNote(bassMidi + 12, preferSharps);
  const thirdOrTen = pickByPriority(bassMidi, chordSemis, [16, 15, 14, 19], 16, preferSharps);

  if (isChorus) {
    return {
      ...bar,
      lh: [
        { notes: [bass1, octNote], beat: 0, dur: 2 },
        { note: fifth, beat: 2, dur: 1 },
        { notes: [octNote, thirdOrTen], beat: 3, dur: 2 },
        { note: fifth, beat: 5, dur: 1 },
        { notes: [octNote, thirdOrTen], beat: 6, dur: 2 },
      ],
      lhLabel: `Concert Octave + 10th Drive (${bar.chord})`,
    };
  }

  if (isIntroOrOutro) {
    return {
      ...bar,
      lh: [
        { note: bass1, beat: 0, dur: 2 },
        { note: fifth, beat: 2, dur: 1 },
        { note: octNote, beat: 3, dur: 2 },
        { note: thirdOrTen, beat: 5, dur: 1 },
        { note: octNote, beat: 6, dur: 2 },
      ],
      lhLabel: `1–5–8–10 Ballad Spread (${bar.chord})`,
    };
  }

  // Verse / Bridge / Pre-Chorus: flowing 8th-note ripple
  return {
    ...bar,
    lh: [
      { note: bass1, beat: 0, dur: 1 },
      { note: fifth, beat: 1, dur: 1 },
      { note: octNote, beat: 2, dur: 1 },
      { note: thirdOrTen, beat: 3, dur: 1 },
      { note: octNote, beat: 4, dur: 1 },
      { note: fifth, beat: 5, dur: 1 },
      { note: octNote, beat: 6, dur: 1 },
      { note: fifth, beat: 7, dur: 1 },
    ],
    lhLabel: `Flowing 8th-Note Ripple (${bar.chord})`,
  };
}

const songsDir = path.join(rootDir, 'songs');
const files = fs.readdirSync(songsDir).filter(f => f.endsWith('.js') && !f.startsWith('_'));

for (const file of files) {
  const fullPath = path.join(songsDir, file);
  const code = fs.readFileSync(fullPath, 'utf8');
  let captured = null;
  sandbox.PianoStudio.registerSong = (s) => { captured = s; };
  vm.runInNewContext(code, sandbox);
  if (!captured) continue;

  // Always compute from v1 original bars so re-running stays clean & idempotent
  const baseBars = (Array.isArray(captured.history) && captured.history[0] && captured.history[0].snapshot)
    ? JSON.parse(JSON.stringify(captured.history[0].snapshot.bars))
    : JSON.parse(JSON.stringify(captured.bars));
  const upgradedBars = baseBars.map(b => upgradeBarLh(b, captured));

  const existingHistory = Array.isArray(captured.history) && captured.history.length > 0
    ? captured.history.filter(t => !(t.tags || []).includes('lh-upgrade'))
    : [{
        id: 'v1',
        version: 1,
        timestamp: 'Initial',
        userPrompt: `Create "${captured.title}"`,
        assistantSummary: `Original arrangement (${baseBars.length} bars · ${captured.bpm} BPM).`,
        tags: ['original', `${baseBars.length} bars`],
        snapshot: {
          bars: baseBars,
          bpm: captured.bpm,
          theme: captured.theme || 'studio-dark',
        },
      }];

  const nextV = existingHistory.length + 1;
  existingHistory.push({
    id: `v${nextV}`,
    version: nextV,
    timestamp: 'LH Upgrade',
    userPrompt: 'Make all song left hand better',
    assistantSummary: 'Upgraded LH with section-aware 1–5–8–10 ballad spreads, continuous 8th-note verse ripples, and octave + 10th chorus drives (preserving split-bar chords & quiet drops).',
    tags: ['lh-upgrade', '1-5-8-10', 'octave-drive'],
    snapshot: {
      bars: upgradedBars,
      bpm: captured.bpm,
      theme: captured.theme || 'studio-dark',
    },
  });

  const updatedSong = {
    ...captured,
    bars: upgradedBars,
    history: existingHistory,
  };

  const outCode = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(updatedSong, null, 2)});\n})(window);\n`;
  fs.writeFileSync(fullPath, outCode, 'utf8');
  console.log(`Upgraded LH & conversation history (${existingHistory.length} turns): songs/${file}`);
}
