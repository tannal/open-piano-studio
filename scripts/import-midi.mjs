#!/usr/bin/env node
/**
 * Zero-dependency Standard MIDI (.mid) -> PianoStudio song module converter.
 * Usage:
 *   node scripts/import-midi.mjs <path/to/song.mid> <song-id> [Title] [--offset-beats=0] [--max-bars=32]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const flags = {};
const positional = [];
for (const a of args) {
  if (a.startsWith('--')) {
    const [k, v] = a.slice(2).split('=');
    flags[k] = v === undefined ? true : v;
  } else {
    positional.push(a);
  }
}

const [midiPath, rawId, ...titleParts] = positional;
if (!midiPath || !rawId) {
  console.error('Usage: node scripts/import-midi.mjs <file.mid> <song-id> [Title] [--offset-beats=0] [--max-bars=32]');
  process.exit(1);
}

const songId = rawId.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
const songTitle = titleParts.length ? titleParts.join(' ') : songId.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
const offsetBeats = parseFloat(flags['offset-beats'] || '0');
const maxBars = parseInt(flags['max-bars'] || '32', 10);

const NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const midiToName = (m) => NAMES_FLAT[m % 12] + (Math.floor(m / 12) - 1);

function parseMidi(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 0;
  const readStr = (n) => { const s = buf.toString('ascii', pos, pos + n); pos += n; return s; };
  const readU32 = () => { const v = buf.readUInt32BE(pos); pos += 4; return v; };
  const readU16 = () => { const v = buf.readUInt16BE(pos); pos += 2; return v; };
  const readVar = () => {
    let v = 0;
    while (true) {
      const b = buf[pos++];
      v = (v << 7) | (b & 0x7f);
      if (!(b & 0x80)) break;
    }
    return v;
  };

  if (readStr(4) !== 'MThd') throw new Error('Invalid MIDI file');
  readU32();
  readU16();
  readU16();
  const ppq = readU16();

  let bpm = 80;
  const allNotes = [];

  while (pos < buf.length) {
    const id = readStr(4);
    const len = readU32();
    const end = pos + len;
    if (id !== 'MTrk') { pos = end; continue; }

    let tick = 0;
    let runningStatus = 0;
    let trackName = '';
    const open = new Map();

    while (pos < end) {
      tick += readVar();
      let status = buf[pos];
      if (status < 0x80) status = runningStatus;
      else { pos++; if (status < 0xf0) runningStatus = status; }

      if (status === 0xff) {
        const metaType = buf[pos++];
        const mlen = readVar();
        const data = buf.subarray(pos, pos + mlen);
        pos += mlen;
        if (metaType === 0x03) trackName = data.toString('utf8');
        if (metaType === 0x51 && mlen === 3) {
          const uspq = (data[0] << 16) | (data[1] << 8) | data[2];
          bpm = Math.round(60000000 / uspq);
        }
      } else if (status === 0xf0 || status === 0xf7) {
        pos += readVar();
      } else {
        const type = status & 0xf0;
        const ch = status & 0x0f;
        const d1 = buf[pos++];
        const d2 = (type === 0xc0 || type === 0xd0) ? 0 : buf[pos++];
        if (type === 0x90 && d2 > 0) {
          open.set(`${ch}:${d1}`, { tick, midi: d1, vel: d2 });
        } else if (type === 0x80 || (type === 0x90 && d2 === 0)) {
          const st = open.get(`${ch}:${d1}`);
          if (st) {
            allNotes.push({
              track: trackName,
              beat: st.tick / ppq,
              dur: Math.max(0.25, (tick - st.tick) / ppq),
              midi: d1,
            });
            open.delete(`${ch}:${d1}`);
          }
        }
      }
    }
  }

  return { bpm, notes: allNotes };
}

const { bpm, notes } = parseMidi(midiPath);
const minMidi = Math.max(36, Math.min(...notes.map(n => n.midi)));
const maxMidi = Math.min(84, Math.max(...notes.map(n => n.midi)));

// Quantize into 8 eighth-note slots per bar
const bars = [];
const totalBars = Math.min(maxBars, Math.ceil((Math.max(...notes.map(n => n.beat)) - offsetBeats) / 4));

for (let b = 0; b < totalBars; b++) {
  const bStart = offsetBeats + b * 4;
  const bEnd = bStart + 4;
  const barNotes = notes.filter(n => n.beat >= bStart - 0.05 && n.beat < bEnd - 0.05);
  if (barNotes.length === 0) continue;

  const lhMap = new Map();
  const rhMap = new Map();

  for (const n of barNotes) {
    const slot = Math.max(0, Math.min(7, Math.round((n.beat - bStart) * 2)));
    const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
    const isRH = n.track.toUpperCase().includes('MELODY') || n.midi >= 60;
    const target = isRH ? rhMap : lhMap;
    if (!target.has(slot)) target.set(slot, { notes: [], dur });
    const cell = target.get(slot);
    const name = midiToName(n.midi);
    if (!cell.notes.includes(name)) cell.notes.push(name);
    cell.dur = Math.max(cell.dur, dur);
  }

  const toList = (map) => Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([beat, c]) => (c.notes.length === 1 ? { note: c.notes[0], beat, dur: c.dur } : { notes: c.notes, beat, dur: c.dur }));

  bars.push({
    section: `Part ${Math.floor(bars.length / 8) + 1}`,
    barNumber: bars.length + 1,
    chord: 'Auto',
    dynamic: 'mf',
    pedal: 'clean-bar',
    cue: `Imported bar ${b + 1}`,
    lh: toList(lhMap),
    rh: toList(rhMap),
  });
}

const outObj = {
  id: songId,
  title: songTitle,
  subtitle: 'MIDI Import',
  artist: path.basename(midiPath),
  bpm: Math.min(120, Math.max(60, bpm)),
  defaultJianpu: false,
  keyboardRange: [midiToName(minMidi), midiToName(maxMidi)],
  keySignature: {
    tonic: 'C',
    preferSharps: false,
    label: 'Imported MIDI',
    blackKeys: [],
    borrowedNotes: [],
    scaleNotes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  },
  chordTones: {},
  bars,
};

const outCode = `(function (global) {\n  'use strict';\n  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});\n  PianoStudio.registerSong(${JSON.stringify(outObj, null, 2)});\n})(window);\n`;
const outPath = path.join(rootDir, 'songs', `${songId}.js`);
fs.writeFileSync(outPath, outCode, 'utf8');
console.log(`Imported ${bars.length} bars from ${path.basename(midiPath)} -> songs/${songId}.js`);
