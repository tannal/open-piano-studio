#!/usr/bin/env node
/**
 * Appends 4 Beginner-to-Intermediate Piano Practice Variants to EVERY song in `songs/*.js`:
 *   1. 练琴① 左手单音根音 + 右手单音旋律
 *   2. 练琴② 左手 1-5-1 万能骨架 + 右手单音
 *   3. 练琴③ 左手自动挡 + 右手补和弦
 *   4. 练琴④ 左手加密织体（半拍流动）
 * Idempotent: safely replaces prior practice variants if re-run.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

global.window = global;
eval(fs.readFileSync(path.join(ROOT, 'engine/music-theory.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'engine/music-linter.js'), 'utf8'));

const {
  midiToNote, parseNote, parseChordSymbol, pickBassMidi,
  getChordSemitones, getItemNotes,
} = global.PianoStudio.theory;
const { lintBars } = global.PianoStudio.linter;

const noteMidi = (n) => { const p = parseNote(n); return p ? p.midi : null; };

function activeChordAt(chordSpec, beat) {
  const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
  return (parts.length >= 2 && beat >= 4) ? parts[1] : (parts[0] || 'C');
}

function cleanSingleRh(rh, preferSharps) {
  // Collapse to clean single-note top melody (1 note per 8th slot) for beginner sight-reading
  const bySlot = new Map();
  (rh || []).forEach(it => {
    const slot = Math.max(0, Math.min(7, Math.floor(it.beat || 0)));
    const midis = getItemNotes(it).map(noteMidi).filter(m => m != null);
    if (!midis.length) return;
    const top = Math.max(...midis);
    const prev = bySlot.get(slot);
    if (!prev || top > prev.top) {
      bySlot.set(slot, { top, dur: Math.max(1, Math.round(it.dur || 1)), motion: it.motion || '' });
    }
  });
  return Array.from(bySlot.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => ({
    note: midiToNote(c.top, preferSharps),
    beat,
    dur: c.dur,
    ...(c.motion ? { motion: c.motion } : {}),
  }));
}

function enrichRhChords(singleRh, chordSpec, isChorus, preferSharps) {
  return singleRh.map((it, idx) => {
    const top = noteMidi(it.note);
    if (top == null) return it;
    const isStrong = (it.beat === 0 || it.beat === 4) || idx === 0;
    if (!isStrong) return it;
    const semis = getChordSemitones(activeChordAt(chordSpec, it.beat));
    const cands = [];
    for (let m = top - 3; m >= top - 11; m--) {
      if (semis.includes(((m % 12) + 12) % 12)) cands.push(m);
    }
    const wantExtra = isChorus ? 2 : 1;
    const picked = cands.slice(0, wantExtra).reverse().concat([top]);
    if (picked.length < 2) return it;
    return {
      notes: picked.map(m => midiToNote(m, preferSharps)),
      beat: it.beat,
      dur: it.dur,
      ...(it.motion ? { motion: it.motion } : {}),
    };
  });
}

function buildPracticeLh(chordSpec, mode, prevBass, preferSharps) {
  const fmt = (m) => midiToNote(m, preferSharps);
  const parts = String(chordSpec || 'C').split('|').map(s => s.trim()).filter(Boolean);
  const isSub = parts.length >= 2;

  const oneChord = (ch, offset, span, pBass) => {
    const parsed = parseChordSymbol(ch);
    const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, pBass) : pBass;
    const semis = parsed ? parsed.chordSemis : [0, 4, 7];
    const pickIv = (ivs, fb) => {
      for (const iv of ivs) if (semis.includes((bassMidi + iv) % 12)) return fmt(bassMidi + iv);
      return fmt(bassMidi + fb);
    };
    const root = fmt(bassMidi);
    const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
    const oct = fmt(bassMidi + 12);
    const ninth = pickIv([14, 15, 16, 12], 14);
    const tenth = parsed && parsed.isSlash ? pickIv([15, 16, 17, 14, 12], 15) : pickIv([15, 16, 14, 17], 16);

    if (mode === 'root-only') {
      return { bassMidi, events: [{ note: root, beat: offset, dur: span }] };
    }
    if (mode === '1-5-1') {
      if (span <= 4) {
        return {
          bassMidi,
          events: [
            { note: root, beat: offset, dur: 1 },
            { note: fifth, beat: offset + 1, dur: 1 },
            { note: oct, beat: offset + 2, dur: 2 },
          ],
        };
      }
      return {
        bassMidi,
        events: [
          { note: root, beat: offset, dur: 2 },
          { note: fifth, beat: offset + 2, dur: 2 },
          { note: oct, beat: offset + 4, dur: 4 },
        ],
      };
    }
    // half-beat flowing 8th-note ripple
    if (span <= 4) {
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
        { note: root, beat: 0, dur: 1 }, { note: fifth, beat: 1, dur: 1 },
        { note: oct, beat: 2, dur: 1 }, { note: ninth, beat: 3, dur: 1 },
        { note: tenth, beat: 4, dur: 1 }, { note: oct, beat: 5, dur: 1 },
        { note: fifth, beat: 6, dur: 1 }, { note: oct, beat: 7, dur: 1 },
      ],
    };
  };

  if (isSub) {
    const h1 = oneChord(parts[0], 0, 4, prevBass);
    const h2 = oneChord(parts[1], 4, 4, h1.bassMidi);
    return { bassMidi: h2.bassMidi, lh: [...h1.events, ...h2.events] };
  }
  const f = oneChord(parts[0] || 'C', 0, 8, prevBass);
  return { bassMidi: f.bassMidi, lh: f.events };
}

const songsDir = path.join(ROOT, 'songs');
const files = fs.readdirSync(songsDir).filter(f => f.endsWith('.js') && !f.startsWith('_'));

let updatedCount = 0;
for (const file of files) {
  const fullPath = path.join(songsDir, file);
  let song = null;
  global.PianoStudio.registerSong = (s) => { song = s; };
  eval(fs.readFileSync(fullPath, 'utf8'));
  if (!song || !Array.isArray(song.bars) || !song.bars.length) continue;

  // Ensure history exists with v1
  if (!Array.isArray(song.history) || !song.history.length) {
    song.history = [{
      id: 'v1',
      version: 1,
      timestamp: '1 · Original',
      userPrompt: `Load ${song.title}`,
      assistantSummary: `Original ${song.bars.length}-bar score.`,
      tags: ['original'],
      snapshot: { bars: song.bars, bpm: song.bpm || 72, theme: song.theme || 'studio-dark' },
    }];
  }

  // Strip any previously generated practice ladder turns so script is 100% idempotent
  const baseHistory = song.history.filter(t => !(Array.isArray(t.tags) && t.tags.includes('practice-ladder')));
  const v1Bars = (baseHistory[0] && baseHistory[0].snapshot && baseHistory[0].snapshot.bars) || song.bars;
  const preferSharps = !!(song.keySignature && song.keySignature.preferSharps);
  const baseBpm = song.bpm || 72;

  const makeTier = (lhMode, rhMode, labelPrefix) => {
    let prevBass = 43;
    return v1Bars.map(bar => {
      const hasLh = Array.isArray(bar.lh) && bar.lh.length > 0;
      const singleRh = cleanSingleRh(bar.rh, preferSharps);
      const isCh = /Chorus|Bridge|Final/i.test(bar.section || '');
      const rh = rhMode === 'chord' ? enrichRhChords(singleRh, bar.chord, isCh, preferSharps) : singleRh;
      let lh = [];
      if (hasLh) {
        const res = buildPracticeLh(bar.chord, lhMode, prevBass, preferSharps);
        lh = res.lh;
        prevBass = res.bassMidi;
      }
      const out = {
        ...bar,
        lh,
        rh,
        rhRole: rhMode === 'chord' ? 'melody+harmony' : 'melody',
        lhLabel: `${labelPrefix} (${bar.chord})`,
      };
      delete out.extras; // Keep beginner practice tiers pure, distraction-free solo piano
      return out;
    });
  };

  const p1Bars = makeTier('root-only', 'single', '左手单音根音');
  const p2Bars = makeTier('1-5-1', 'single', '左手 1-5-1 骨架');
  const p3Bars = makeTier('1-5-1', 'chord', '左手自动挡 + 右手补和弦');
  const p4Bars = makeTier('half-beat', 'chord', '左手半拍流动织体');

  const startVer = baseHistory.length + 1;
  const practiceTurns = [
    {
      id: `v${startVer}`,
      version: startVer,
      timestamp: `${startVer} · 练琴① 左手单音 + 右手单音`,
      userPrompt: '零基础入门：左手单音根音 + 右手单音旋律',
      assistantSummary: '【零基础第 1 步】左手每小节只弹 1 个稳定根音长音，右手纯单音主旋律，先把双手的节拍和位置配合顺滑。',
      tags: ['practice-ladder', 'beginner-1', 'root-only'],
      snapshot: { bars: p1Bars, bpm: Math.max(52, Math.round(baseBpm * 0.92)), theme: 'studio-dark' },
    },
    {
      id: `v${startVer + 1}`,
      version: startVer + 1,
      timestamp: `${startVer + 1} · 练琴② 左手 1-5-1 万能骨架`,
      userPrompt: '左手升级为 1 - 5 - 1 万能骨架（配右手单音）',
      assistantSummary: '【进阶第 2 步】左手升级为经典 1–5–8（1-5-1）万能分解骨架，右手保持清晰单音旋律，建立流行钢琴左手肌肉记忆。',
      tags: ['practice-ladder', 'beginner-2', '1-5-1-anchor'],
      snapshot: { bars: p2Bars, bpm: baseBpm, theme: 'studio-dark' },
    },
    {
      id: `v${startVer + 2}`,
      version: startVer + 2,
      timestamp: `${startVer + 2} · 练琴③ 左手自动挡 + 右手补和弦`,
      userPrompt: '左手变成“自动挡”后，反过来补右手和弦',
      assistantSummary: '【进阶第 3 步】左手保持 1–5–1 自动挡骨架不变，右手在强拍旋律下方加入双音/三音和弦柱式，瞬间丰满立体。',
      tags: ['practice-ladder', 'intermediate-3', 'rh-chords'],
      snapshot: { bars: p3Bars, bpm: baseBpm, theme: 'studio-dark' },
    },
    {
      id: `v${startVer + 3}`,
      version: startVer + 3,
      timestamp: `${startVer + 3} · 练琴④ 左手加密织体（半拍流动）`,
      userPrompt: '加密左手织体（半拍流动）',
      assistantSummary: '【进阶第 4 步】左手升级为流畅八分音符（半拍）1-5-8-9-10 波浪织体，搭配右手丰满和弦，达到完整流行弹奏水准。',
      tags: ['practice-ladder', 'intermediate-4', 'half-beat-flow'],
      snapshot: { bars: p4Bars, bpm: baseBpm, theme: 'taipei-nocturne' },
    },
  ];

  song.history = [...baseHistory, ...practiceTurns];
  const outJs = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(song, null, 2)});\n})(window);\n`;
  fs.writeFileSync(fullPath, outJs, 'utf8');
  updatedCount++;
  const p4Lint = lintBars(p4Bars, song);
  console.log(`✓ ${file.padEnd(36)} -> ${song.history.length} versions (P4 grade: ${p4Lint.grade} ${p4Lint.healthScore}, Bass ${p4Lint.bassMatchRate}%)`);
}

console.log(`Updated ${updatedCount} songs with 4 beginner-to-intermediate practice variants.`);
