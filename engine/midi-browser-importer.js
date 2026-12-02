(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  const NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const NAMES_FLAT  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const MAJOR_INTERVALS = [0, 2, 4, 5, 7, 9, 11];
  const FLAT_KEYS = new Set([1, 3, 5, 6, 8, 10]); // Db, Eb, F, Gb, Ab, Bb

  const KEY_SPECS = [
    { tonic: 'C',  semi: 0,  sharps: true,  black: [] },
    { tonic: 'Db', semi: 1,  sharps: false, black: ['Db', 'Eb', 'Gb', 'Ab', 'Bb'] },
    { tonic: 'D',  semi: 2,  sharps: true,  black: ['F#', 'C#'] },
    { tonic: 'Eb', semi: 3,  sharps: false, black: ['Bb', 'Eb', 'Ab'] },
    { tonic: 'E',  semi: 4,  sharps: true,  black: ['F#', 'C#', 'G#', 'D#'] },
    { tonic: 'F',  semi: 5,  sharps: false, black: ['Bb'] },
    { tonic: 'Gb', semi: 6,  sharps: false, black: ['Bb', 'Eb', 'Ab', 'Db', 'Gb'] },
    { tonic: 'G',  semi: 7,  sharps: true,  black: ['F#'] },
    { tonic: 'Ab', semi: 8,  sharps: false, black: ['Bb', 'Eb', 'Ab', 'Db'] },
    { tonic: 'A',  semi: 9,  sharps: true,  black: ['F#', 'C#', 'G#'] },
    { tonic: 'Bb', semi: 10, sharps: false, black: ['Bb', 'Eb'] },
    { tonic: 'B',  semi: 11, sharps: true,  black: ['F#', 'C#', 'G#', 'D#', 'A#'] },
  ];

  function m2n(midi, preferSharps) {
    const names = preferSharps ? NAMES_SHARP : NAMES_FLAT;
    return names[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);
  }

  function pcName(semi, preferSharps) {
    return (preferSharps ? NAMES_SHARP : NAMES_FLAT)[((semi % 12) + 12) % 12];
  }

  function formatSym(s) {
    return s.replace(/b/g, '♭').replace(/#/g, '♯');
  }

  function parseMidiArrayBuffer(arrayBuffer) {
    const u8 = new Uint8Array(arrayBuffer);
    const dv = new DataView(arrayBuffer);
    let pos = 0;

    const readStr = (n) => {
      let s = '';
      for (let i = 0; i < n; i++) s += String.fromCharCode(u8[pos++]);
      return s;
    };
    const readU32 = () => { const v = dv.getUint32(pos, false); pos += 4; return v; };
    const readU16 = () => { const v = dv.getUint16(pos, false); pos += 2; return v; };
    const readVar = () => {
      let v = 0;
      while (pos < u8.length) {
        const b = u8[pos++];
        v = (v << 7) | (b & 0x7f);
        if (!(b & 0x80)) break;
      }
      return v;
    };

    if (readStr(4) !== 'MThd') throw new Error('Not a valid Standard MIDI file (.mid)');
    const headerLen = readU32();
    readU16(); // format
    const nTracks = readU16();
    const ppq = readU16();
    if (headerLen > 6) pos += headerLen - 6;

    let bpm = 80;
    const tracks = [];

    for (let ti = 0; ti < nTracks && pos < u8.length; ti++) {
      const id = readStr(4);
      const len = readU32();
      const end = pos + len;
      if (id !== 'MTrk') { pos = end; continue; }

      let tick = 0;
      let rs = 0;
      let name = '';
      const notes = [];
      const open = new Map();

      while (pos < end) {
        tick += readVar();
        let st = u8[pos];
        if (st < 0x80) st = rs;
        else { pos++; if (st < 0xf0) rs = st; }

        if (st === 0xff) {
          const mt = u8[pos++];
          const ml = readVar();
          if (mt === 0x03) {
            name = new TextDecoder('utf-8').decode(u8.subarray(pos, pos + ml));
          } else if (mt === 0x51 && ml === 3 && bpm === 80) {
            const uspq = (u8[pos] << 16) | (u8[pos + 1] << 8) | u8[pos + 2];
            if (uspq > 0) bpm = Math.round(60000000 / uspq);
          }
          pos += ml;
        } else if (st === 0xf0 || st === 0xf7) {
          pos += readVar();
        } else {
          const type = st & 0xf0;
          const ch = st & 0x0f;
          const d1 = u8[pos++];
          const d2 = (type === 0xc0 || type === 0xd0) ? 0 : u8[pos++];
          if (ch === 9) continue; // skip percussion channel
          if (type === 0x90 && d2 > 0) {
            open.set(`${ch}:${d1}`, { tick, midi: d1, vel: d2 });
          } else if (type === 0x80 || (type === 0x90 && d2 === 0)) {
            const o = open.get(`${ch}:${d1}`);
            if (o) {
              notes.push({
                beat: o.tick / ppq,
                dur: Math.max(0.25, (tick - o.tick) / ppq),
                midi: d1,
              });
              open.delete(`${ch}:${d1}`);
            }
          }
        }
      }
      if (notes.length > 0) tracks.push({ name, notes });
    }

    return { bpm: Math.max(52, Math.min(145, bpm)), tracks };
  }

  function detectMajorKey(allNotes) {
    const hist = Array(12).fill(0);
    allNotes.forEach(n => { hist[n.midi % 12] += n.dur; });
    let bestSpec = KEY_SPECS[0];
    let bestScore = -1;
    for (const spec of KEY_SPECS) {
      let score = 0;
      for (const iv of MAJOR_INTERVALS) {
        score += hist[(spec.semi + iv) % 12];
      }
      // Bonus for tonic & dominant weight
      score += hist[spec.semi] * 0.35 + hist[(spec.semi + 7) % 12] * 0.25;
      if (score > bestScore) {
        bestScore = score;
        bestSpec = spec;
      }
    }
    return bestSpec;
  }

  function buildDiatonicChordMap(keySpec) {
    const s = keySpec.semi;
    const sh = keySpec.sharps;
    const deg = (iv) => pcName(s + iv, sh);
    const I = formatSym(deg(0));
    const ii = formatSym(deg(2)) + 'm7';
    const iii = formatSym(deg(4)) + 'm7';
    const IV = formatSym(deg(5));
    const V = formatSym(deg(7));
    const vi = formatSym(deg(9)) + 'm7';
    const V_7 = `${V}/${formatSym(deg(11))}`;
    const I_3 = `${I}/${formatSym(deg(4))}`;
    const iii_5 = `${formatSym(deg(4))}m/${formatSym(deg(7))}`;
    const V7_vi = `${formatSym(deg(4))}7`;

    const tones = {
      [I]:       [deg(0), deg(4), deg(7)],
      [ii]:      [deg(2), deg(5), deg(9), deg(0)],
      [iii]:     [deg(4), deg(7), deg(11), deg(2)],
      [IV]:      [deg(5), deg(9), deg(0)],
      [V]:       [deg(7), deg(11), deg(2)],
      [vi]:      [deg(9), deg(0), deg(4), deg(7)],
      [V_7]:     [deg(7), deg(11), deg(2)],
      [I_3]:     [deg(0), deg(4), deg(7)],
      [iii_5]:   [deg(4), deg(7), deg(11)],
      [V7_vi]:   [deg(4), deg(8), deg(11), deg(2)],
    };

    const bassFor = (iv) => {
      let m = 36 + ((s + iv) % 12);
      if (m > 46) m -= 12;
      return m;
    };

    const bassMidi = {
      [I]: bassFor(0),
      [ii]: bassFor(2),
      [iii]: bassFor(4),
      [IV]: bassFor(5),
      [V]: bassFor(7),
      [vi]: bassFor(9),
      [V_7]: bassFor(11),
      [I_3]: bassFor(4),
      [iii_5]: bassFor(7),
      [V7_vi]: bassFor(4),
    };

    const roman = {
      [I]: 'I', [ii]: 'ii7', [iii]: 'iii7', [IV]: 'IV', [V]: 'V', [vi]: 'vi7',
      [V_7]: 'V/7', [I_3]: 'I/3', [iii_5]: 'iii/5', [V7_vi]: 'V7/vi',
    };

    return { I, ii, iii, IV, V, vi, V_7, I_3, iii_5, V7_vi, tones, bassMidi, roman };
  }

  function snapToScale(midi, allowedSemis) {
    const pc = ((midi % 12) + 12) % 12;
    if (allowedSemis.includes(pc)) return midi;
    for (let d = 1; d <= 3; d++) {
      if (allowedSemis.includes(((midi - d) % 12 + 12) % 12)) return midi - d;
      if (allowedSemis.includes(((midi + d) % 12 + 12) % 12)) return midi + d;
    }
    return midi;
  }

  function buildSongFromMidiBuffer(arrayBuffer, filename) {
    const { parseNote, pitchClassToSemitone, getItemNotes } = PianoStudio.theory;
    const { lhBallad, lhRipple, lhChorusDrive } = PianoStudio.helpers;

    const { bpm, tracks } = parseMidiArrayBuffer(arrayBuffer);
    const allNotes = tracks.flatMap(t => t.notes);
    if (allNotes.length === 0) throw new Error('No playable piano notes found in MIDI file.');

    const keySpec = detectMajorKey(allNotes);
    const sh = keySpec.sharps;
    const cm = buildDiatonicChordMap(keySpec);

    // Pick melody, bridge, piano tracks
    const melTrack = tracks.find(t => /mel|vocal|lead|right/i.test(t.name)) || tracks[0];
    const brTrack = tracks.find(t => /bridge|fill|arp/i.test(t.name) && t !== melTrack) || null;
    const pnoTrack = tracks.find(t => /piano|pno|acc|left/i.test(t.name) && t !== melTrack) || tracks[tracks.length - 1];

    // Align start to earliest note
    const minBeat = Math.min(...allNotes.map(n => n.beat));
    const maxBeat = Math.max(...allNotes.map(n => n.beat + n.dur));
    const totalBars = Math.min(96, Math.max(4, Math.ceil((maxBeat - minBeat) / 4)));

    const inferChordByBass = (bm) => {
      const rel = (((bm % 12) - keySpec.semi) + 12) % 12;
      if (rel === 0) return cm.I;
      if (rel === 2) return cm.ii;
      if (rel === 4) return cm.iii;
      if (rel === 5) return cm.IV;
      if (rel === 7) return cm.V;
      if (rel === 9) return cm.vi;
      if (rel === 11) return cm.V_7;
      return cm.I;
    };

    const sectionNameFor = (idx) => {
      const pct = idx / totalBars;
      if (idx < 4) return { section: 'Intro', dynamic: 'mp' };
      if (pct < 0.28) return { section: 'Verse 1', dynamic: 'mp' };
      if (pct < 0.48) return { section: 'Chorus 1', dynamic: 'f' };
      if (pct < 0.56) return { section: 'Interlude', dynamic: 'mf' };
      if (pct < 0.72) return { section: 'Verse 2', dynamic: 'mp' };
      if (pct < 0.92) return { section: 'Final Chorus', dynamic: 'f' };
      return { section: 'Outro', dynamic: idx >= totalBars - 2 ? 'pp' : 'p' };
    };

    // v1: High-Fidelity SOTA MIDI extraction (>= 90% note & accompaniment retention + auto downbeat alignment!)
    if (PianoStudio.midiParserSota) {
      const sotaParsed = PianoStudio.midiParserSota.parseMidiBinary(arrayBuffer);
      const { bars: sotaBars, stats } = PianoStudio.midiParserSota.extractHighFidelityBars(sotaParsed, {
        preferSharps: sh,
        alignDownbeat: true,
        maxBars: 140,
        keyForBar: () => ({ key: keySpec.tonic, preferSharps: sh }),
        sectionForBar: (barNum, tot) => {
          const pct = (barNum - 1) / Math.max(1, tot);
          if (barNum <= 4) return { section: 'Intro', dynamic: 'mp' };
          if (pct < 0.28) return { section: 'Verse 1', dynamic: 'mp' };
          if (pct < 0.48) return { section: 'Chorus 1', dynamic: 'f' };
          if (pct < 0.56) return { section: 'Interlude', dynamic: 'mf' };
          if (pct < 0.72) return { section: 'Verse 2', dynamic: 'mp' };
          if (pct < 0.92) return { section: 'Final Chorus', dynamic: 'f' };
          return { section: 'Outro', dynamic: barNum >= tot - 1 ? 'pp' : 'p' };
        },
        inferChordFn: (bassMidi) => ({ chord: inferChordByBass(bassMidi), roman: '' }),
      });
      if (sotaBars.length > 0) {
        sotaBars._sotaStats = stats;
        return { parsed, bpm: stats.bpm || bpm, keySpec, cm, totalBars: sotaBars.length, v1Bars: sotaBars };
      }
    }

    // Legacy fallback if midiParserSota is not loaded
    let prevMel = 60 + keySpec.semi;
    const v1Bars = [];
    for (let b = 0; b < totalBars; b++) {
      const b0 = minBeat + b * 4;
      const b1 = b0 + 4;
      const meta = sectionNameFor(b);

      const mBar = melTrack.notes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);
      const brBar = brTrack ? brTrack.notes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08) : [];
      const pBar = pnoTrack.notes.filter(n => n.beat >= b0 - 0.08 && n.beat < b1 - 0.08);

      const rhMap = new Map();
      const addRh = (n, overwrite) => {
        const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
        if (!overwrite && rhMap.has(slot)) return;
        const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
        let midi = n.midi;
        while (midi > 84) midi -= 12;
        while (midi < 55) midi += 12;
        if (!rhMap.has(slot)) rhMap.set(slot, { midis: [], dur });
        const c = rhMap.get(slot);
        if (!c.midis.includes(midi)) c.midis.push(midi);
        c.dur = Math.max(c.dur, dur);
      };

      mBar.forEach(n => addRh(n, true));
      brBar.forEach(n => addRh(n, false));
      if (rhMap.size === 0) pBar.filter(n => n.midi >= 60).forEach(n => addRh(n, false));

      const rh = Array.from(rhMap.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => {
        c.midis.sort((a, b) => a - b);
        const top = c.midis[c.midis.length - 1];
        const motion = top > prevMel ? '↑' : top < prevMel ? '↓' : '=';
        prevMel = top;
        const names = c.midis.slice(-2).map(m => m2n(m, sh));
        return names.length === 1 ? { note: names[0], beat, dur: c.dur, motion } : { notes: names, beat, dur: c.dur, motion };
      });

      const lhCands = pBar.filter(n => n.midi <= 64);
      const lhMap = new Map();
      (lhCands.length ? lhCands : allNotes.filter(n => n.beat >= b0 && n.beat < b1 && n.midi <= 64)).forEach(n => {
        const slot = Math.max(0, Math.min(7, Math.round((n.beat - b0) * 2)));
        const dur = Math.max(1, Math.min(8 - slot, Math.round(n.dur * 2)));
        let midi = n.midi;
        while (midi < 34) midi += 12;
        if (!lhMap.has(slot)) lhMap.set(slot, { midis: [], dur });
        const c = lhMap.get(slot);
        if (!c.midis.includes(midi)) c.midis.push(midi);
        c.dur = Math.max(c.dur, dur);
      });

      const lh = Array.from(lhMap.entries()).sort((a, b) => a[0] - b[0]).map(([beat, c]) => {
        c.midis.sort((a, b) => a - b);
        const picked = c.midis.length <= 2 ? c.midis : [c.midis[0], c.midis[c.midis.length - 1]];
        const names = picked.map(m => m2n(m, sh));
        return names.length === 1 ? { note: names[0], beat, dur: c.dur } : { notes: names, beat, dur: c.dur };
      });

      // Sub-bar harmonic rhythm detection: check first half (beats 1-2) vs second half (beats 3-4)
      const half1Cands = lhCands.filter(n => n.beat < b0 + 2 - 0.08);
      const half2Cands = lhCands.filter(n => n.beat >= b0 + 2 - 0.08);
      const bass1 = half1Cands.length ? Math.min(...half1Cands.map(n => n.midi)) : (lhCands.length ? Math.min(...lhCands.map(n => n.midi)) : cm.bassMidi[cm.I]);
      const bass2 = half2Cands.length ? Math.min(...half2Cands.map(n => n.midi)) : bass1;
      const chord1 = inferChordByBass(bass1);
      const chord2 = inferChordByBass(bass2);
      const isSubBar = half1Cands.length > 0 && half2Cands.length > 0 && chord1 !== chord2;
      const chordName = isSubBar ? `${chord1} | ${chord2}` : chord1;
      const romanStr = isSubBar
        ? `${cm.roman[chord1] || 'I'} | ${cm.roman[chord2] || 'I'}`
        : (cm.roman[chord1] || 'I');

      // Faithful v1: keep genuine musical rests untouched!
      const barObj = {
        section: meta.section,
        barNumber: b + 1,
        chord: chordName,
        roman: romanStr,
        dynamic: meta.dynamic,
        pedal: b === totalBars - 1 ? 'hold' : 'clean-bar',
        lhLabel: lh.length ? `MIDI Piano Track (${chordName})` : `MIDI Rest / Breath (${chordName})`,
        cue: `${meta.section} · Bar ${b + 1} (${chordName})`,
        lh,
        rh,
      };
      if (b >= totalBars - 3) barObj.ritFactor = b === totalBars - 1 ? 0.56 : 0.8;
      if (b === totalBars - 1) barObj.isRolledEnd = true;
      v1Bars.push(barObj);
    }

    // Shared variation builders (works in ANY detected key!)
    const rockPower = (bm) => {
      const r = m2n(bm, sh), f = m2n(bm + 7, sh), o = m2n(bm + 12, sh);
      return [
        { notes: [r, f, o], beat: 0, dur: 2 },
        { note: f, beat: 2, dur: 1 },
        { notes: [r, o], beat: 3, dur: 1 },
        { notes: [r, f, o], beat: 4, dur: 2 },
        { note: f, beat: 6, dur: 1 },
        { notes: [f, o], beat: 7, dur: 1 },
      ];
    };
    const fastChug = (bm) => {
      const r = m2n(bm, sh), f = m2n(bm + 7, sh), o = m2n(bm + 12, sh);
      return [
        { notes: [r, o], beat: 0, dur: 1 }, { note: f, beat: 1, dur: 1 },
        { note: o, beat: 2, dur: 1 }, { notes: [r, f], beat: 3, dur: 1 },
        { notes: [r, o], beat: 4, dur: 1 }, { note: f, beat: 5, dur: 1 },
        { note: o, beat: 6, dur: 1 }, { notes: [f, o], beat: 7, dur: 1 },
      ];
    };

    const enrichRh = (rh, chordName, isChorus, penta = false) => {
      const semis = (cm.tones[chordName] || cm.tones[cm.I]).map(pitchClassToSemitone);
      const ivs = penta ? [5, 7, 4, 3] : [3, 4, 5, 8, 9];
      return rh.map(it => {
        const ns = getItemNotes(it);
        if (!ns.length) return it;
        const top = parseNote(ns[ns.length - 1]).midi;
        if (!(isChorus ? (it.beat % 2 === 0 || it.dur >= 2) : (it.beat === 0 || it.dur >= 2))) return it;
        let low1 = null;
        for (const iv of ivs) { if (semis.includes((top - iv) % 12)) { low1 = top - iv; break; } }
        const low2 = isChorus && top - 12 >= 55 ? top - 12 : null;
        const uniq = Array.from(new Set([low2, low1, top].filter(x => x !== null && x >= 55))).sort((a, b) => a - b);
        return uniq.length > 1 ? { notes: uniq.map(m => m2n(m, sh)), beat: it.beat, dur: it.dur, motion: it.motion } : it;
      });
    };

    const makeVariation = (fn) => v1Bars.map((bar, idx) => fn(bar, idx));

    // v2: Concert Lyrical Rock & Octave
    const v2Bars = makeVariation((bar) => {
      const isChorus = /Chorus/.test(bar.section);
      const bm = cm.bassMidi[bar.chord] || cm.bassMidi[cm.I];
      const lh = bar.isRolledEnd ? bar.lh
        : (isChorus ? rockPower(bm) : lhRipple(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 16, sh)));
      return { ...bar, lh, lhLabel: isChorus ? `Rock Octave Drive (${bar.chord})` : `Flowing 8th Ripple (${bar.chord})`, rh: enrichRh(bar.rh, bar.chord, isChorus, false) };
    });

    // v3: Live Singing Accompaniment (自弹自唱伴奏版)
    const v3Bars = makeVariation((bar) => {
      const isChorus = /Chorus/.test(bar.section);
      const bm = cm.bassMidi[bar.chord] || cm.bassMidi[cm.I];
      const chordPcs = (cm.tones[bar.chord] || cm.tones[cm.I]).slice(0, 3);
      const padNotes = chordPcs.map((pc, i) => `${pc}${i === 0 ? 4 : 4}`);
      const rh = isChorus
        ? [
            { notes: padNotes, beat: 0, dur: 2, motion: '=' },
            { notes: padNotes, beat: 2, dur: 1, motion: '=' },
            { notes: padNotes, beat: 3, dur: 1, motion: '=' },
            { notes: padNotes, beat: 4, dur: 2, motion: '=' },
            { notes: padNotes, beat: 6, dur: 2, motion: '=' },
          ]
        : [
            { notes: padNotes, beat: 0, dur: 4, motion: '=' },
            { notes: padNotes, beat: 4, dur: 4, motion: '=' },
          ];
      const lh = lhBallad(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 12, sh));
      return { ...bar, lh, lhLabel: `Live Singing Comp (${bar.chord})`, cue: `🎤 Sing along over ${bar.chord} (${bar.section})`, rh };
    });

    // v4: Fast Rock Version (122 BPM)
    const v4Bars = makeVariation((bar) => {
      const bm = cm.bassMidi[bar.chord] || cm.bassMidi[cm.I];
      return { ...bar, lh: fastChug(bm), lhLabel: `⚡ Fast 122 BPM Rock Chug (${bar.chord})`, rh: enrichRh(bar.rh, bar.chord, true, false) };
    });

    // v5: Pop 1645 + 4536251
    const p1645 = [cm.I, cm.vi, cm.IV, cm.V];
    const p4536251 = [cm.IV, cm.V, cm.iii, cm.vi, cm.ii, cm.V, cm.I, cm.I];
    const v5Bars = makeVariation((bar, idx) => {
      const isChorus = /Chorus/.test(bar.section);
      const ch = bar.isRolledEnd ? cm.I : (isChorus ? p4536251[idx % 8] : p1645[idx % 4]);
      const bm = cm.bassMidi[ch] || cm.bassMidi[cm.I];
      const lh = isChorus ? lhChorusDrive(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 16, sh))
        : lhRipple(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 16, sh));
      return { ...bar, chord: ch, roman: cm.roman[ch] || 'I', lh, lhLabel: isChorus ? `4536251 (${ch})` : `1645 (${ch})`, rh: enrichRh(bar.rh, ch, isChorus, false) };
    });

    // v6: Pachelbel Canon Variant
    const canon8 = [cm.I, cm.V_7, cm.vi, cm.iii_5, cm.IV, cm.I_3, cm.ii, cm.V];
    const v6Bars = makeVariation((bar, idx) => {
      const isChorus = /Chorus/.test(bar.section);
      const ch = bar.isRolledEnd ? cm.I : canon8[idx % 8];
      const bm = cm.bassMidi[ch] || cm.bassMidi[cm.I];
      const lh = isChorus ? lhChorusDrive(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 16, sh))
        : lhBallad(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 16, sh));
      return { ...bar, chord: ch, roman: cm.roman[ch] || 'I', lh, lhLabel: `Canon 1→7→6→5 (${ch})`, rh: enrichRh(bar.rh, ch, isChorus, false) };
    });

    // v7: Chinese Major Pentatonic (宫调式)
    const majPenta = [0, 2, 4, 7, 9].map(iv => (keySpec.semi + iv) % 12);
    const chinaMaj = [cm.I, cm.vi, cm.IV, cm.V, cm.I, cm.iii, cm.ii, cm.V];
    const v7Bars = makeVariation((bar, idx) => {
      const isChorus = /Chorus/.test(bar.section);
      const ch = bar.isRolledEnd ? cm.I : chinaMaj[idx % 8];
      const bm = cm.bassMidi[ch] || cm.bassMidi[cm.I];
      const lh = isChorus ? rockPower(bm) : lhBallad(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 14, sh));
      const rh = bar.rh.map(it => {
        const ns = getItemNotes(it).map(n => m2n(snapToScale(parseNote(n).midi, majPenta), sh));
        return ns.length === 1 ? { ...it, note: ns[0], notes: undefined } : { ...it, notes: ns, note: undefined };
      });
      return { ...bar, chord: ch, roman: cm.roman[ch] || 'I', lh, lhLabel: `中国风宫调式 (${ch})`, rh: enrichRh(rh, ch, isChorus, true) };
    });

    // v8: Chinese Minor Pentatonic (羽调式)
    const minPenta = [9, 0, 2, 4, 7].map(iv => (keySpec.semi + iv) % 12);
    const chinaMin = [cm.vi, cm.IV, cm.V, cm.vi, cm.ii, cm.vi, cm.V7_vi, cm.vi];
    const v8Bars = makeVariation((bar, idx) => {
      const isChorus = /Chorus/.test(bar.section);
      const ch = bar.isRolledEnd ? cm.vi : chinaMin[idx % 8];
      const isDom = ch === cm.V7_vi;
      const bm = cm.bassMidi[ch] || cm.bassMidi[cm.vi];
      const lh = isChorus ? rockPower(bm) : lhBallad(m2n(bm, sh), m2n(bm + 7, sh), m2n(bm + 12, sh), m2n(bm + 15, sh));
      const rh = bar.rh.map(it => {
        const ns = getItemNotes(it).map(n => m2n(snapToScale(Math.max(55, parseNote(n).midi - 3), minPenta), sh));
        return ns.length === 1 ? { ...it, note: ns[0], notes: undefined } : { ...it, notes: ns, note: undefined };
      });
      return { ...bar, chord: ch, roman: cm.roman[ch] || 'vi', colorShift: isDom, lh, lhLabel: isDom ? `✦ 羽调式属七 (${ch})` : `中国风羽调式 (${ch})`, rh: enrichRh(rh, ch, isChorus, true) };
    });

    // v9: Stage Self-Accompaniment (基于 v6 卡农)
    const v9Bars = v6Bars.map((bar) => {
      if (/Intro|Outro/.test(bar.section)) return { ...bar, cue: `🎹 ${bar.section} — Pitch Lock` };
      const isCh = /Chorus/.test(bar.section);
      const pcs = (cm.tones[bar.chord] || cm.tones[cm.I]).slice(0, 3);
      const pad = pcs.map(pc => `${pc}4`);
      const rh = isCh
        ? [{ notes: pad, beat: 0, dur: 2 }, { notes: pad, beat: 2, dur: 1 }, { notes: pad, beat: 3, dur: 1 }, { notes: pad, beat: 4, dur: 2 }, { notes: pad, beat: 6, dur: 2 }]
        : [{ notes: pad, beat: 0, dur: 4 }, { notes: pad, beat: 4, dur: 4 }];
      return { ...bar, lhLabel: `舞台自弹自唱伴奏 (${bar.chord})`, cue: `🎤 Sing over ${bar.chord}`, rh };
    });

    // v10: Live Band Rock Backing (基于 v2 摇滚)
    const v10Bars = v2Bars.map((bar) => {
      if (/Intro|Interlude|Outro/.test(bar.section)) return { ...bar, cue: `🎸 ${bar.section} — Stage Interlude` };
      const isCh = /Chorus/.test(bar.section);
      const pcs = (cm.tones[bar.chord] || cm.tones[cm.I]).slice(0, 3);
      const midPad = pcs.map(pc => `${pc}4`);
      const hiStab = [...midPad, `${pcs[0]}5`];
      const rh = isCh
        ? [{ notes: hiStab, beat: 0, dur: 2 }, { notes: midPad, beat: 2, dur: 1 }, { notes: hiStab, beat: 3, dur: 1 }, { notes: hiStab, beat: 4, dur: 2 }, { notes: midPad, beat: 6, dur: 1 }, { notes: hiStab, beat: 7, dur: 1 }]
        : [{ notes: midPad, beat: 0, dur: 2 }, { notes: midPad, beat: 2, dur: 2 }, { notes: midPad, beat: 4, dur: 2 }, { notes: midPad, beat: 6, dur: 2 }];
      return { ...bar, lhLabel: `Live 乐队摇滚伴奏 (${bar.chord})`, cue: `🎤🔥 Live Backing (${bar.chord})`, rh };
    });

    const cleanName = filename.replace(/\.(mid|midi)$/i, '').replace(/^\d+_/, '').replace(/_/g, ' ');
    const id = 'midi-' + cleanName.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').slice(0, 24) + '-' + Date.now().toString(36).slice(-4);
    const scaleNotes = MAJOR_INTERVALS.map(iv => pcName(keySpec.semi + iv, sh));

    return {
      id,
      title: cleanName,
      subtitle: `MIDI 10-Variant Stage Lab (${formatSym(keySpec.tonic)} Major)`,
      artist: `Uploaded: ${filename} · ${totalBars} bars · ${bpm} BPM`,
      theme: 'studio-dark',
      bpm,
      defaultJianpu: true,
      keyboardRange: ['A1', 'Bb5'],
      keySignature: {
        tonic: keySpec.tonic,
        preferSharps: sh,
        label: `${formatSym(keySpec.tonic)} Major · ${keySpec.black.length} Black Keys (${keySpec.black.map(formatSym).join(', ') || 'None'})`,
        colorShiftLabel: `✦ Dominant / Borrowed Color Shift`,
        blackKeys: keySpec.black,
        borrowedNotes: [],
        scaleNotes,
      },
      chordTones: cm.tones,
      bars: v1Bars,
      history: [
        { id: 'v1', version: 1, timestamp: '1 · Original MIDI', userPrompt: `Upload & reproduce "${filename}"`, assistantSummary: `Auto-detected ${formatSym(keySpec.tonic)} Major (${bpm} BPM), extracted ${totalBars} bars faithfully preserving original MIDI rests.`, tags: ['original-midi', `${totalBars} bars`, `${bpm} BPM`], snapshot: { bars: v1Bars, bpm, theme: 'studio-dark' } },
        { id: 'v2', version: 2, timestamp: '2 · Lyrical Rock', userPrompt: 'Lyrical Rock & Octave Variation', assistantSummary: 'Upgraded LH to 8th-note ripples & Chorus power-5th/octave drives with fuller RH chords.', tags: ['lyrical-rock', 'octave-drive'], snapshot: { bars: v2Bars, bpm: Math.min(130, bpm + 3), theme: 'taipei-nocturne' } },
        { id: 'v3', version: 3, timestamp: '3 · Acoustic Pad', userPrompt: 'Warm Acoustic Ballad Comping', assistantSummary: 'Smooth mid-register chord comping + steady LH anchor.', tags: ['acoustic-ballad'], snapshot: { bars: v3Bars, bpm, theme: 'studio-dark' } },
        { id: 'v4', version: 4, timestamp: '4 · Fast Rock', userPrompt: 'Fast 122 BPM Rock Edition (疾风摇滚快版)', assistantSummary: 'Cranked to 122 BPM with relentless 8th-note LH rock octave/5th chugs.', tags: ['fast-rock', '122 BPM'], snapshot: { bars: v4Bars, bpm: 122, theme: 'taipei-nocturne' } },
        { id: 'v5', version: 5, timestamp: '5 · Pop 4536251', userPrompt: 'Pop Standard Reharmonization (1645 + 4536251)', assistantSummary: `Reharmonized Verse to 1645 (${p1645.join('→')}) and Chorus to 4536251.`, tags: ['4536251', '1645'], snapshot: { bars: v5Bars, bpm, theme: 'studio-dark' } },
        { id: 'v6', version: 6, timestamp: '6 · Canon Variant', userPrompt: 'Pachelbel Canon Descending Bass (1→7→6→5→4→3→2→5)', assistantSummary: `Reharmonized all ${totalBars} bars over a smooth stepwise Canon bassline.`, tags: ['canon', 'slash-bass'], snapshot: { bars: v6Bars, bpm: Math.max(66, bpm - 2), theme: 'studio-dark' } },
        { id: 'v7', version: 7, timestamp: '7 · 中国风大调', userPrompt: 'Chinese-Style Major Pentatonic (宫调式)', assistantSummary: `Quantized melody to ${formatSym(keySpec.tonic)} Major Pentatonic with Guzheng open spreads & 4th/5th chimes.`, tags: ['中国风大调', '宫调式'], snapshot: { bars: v7Bars, bpm: Math.max(68, bpm - 2), theme: 'taipei-nocturne' } },
        { id: 'v8', version: 8, timestamp: '8 · 中国风小调', userPrompt: 'Chinese-Style Minor Pentatonic (羽调式悲情版)', assistantSummary: `Shifted into relative Minor Pentatonic (${cm.vi}) with dramatic dominant V7/vi tension.`, tags: ['中国风小调', '羽调式'], snapshot: { bars: v8Bars, bpm: Math.max(66, bpm - 4), theme: 'taipei-nocturne' } },
        { id: 'v9', version: 9, timestamp: '9 · 舞台自弹自唱版', userPrompt: 'Stage Self-Accompaniment (基于 v6 卡农)', assistantSummary: 'Intro keeps pitch-lock hook; Verse & Chorus clear the vocal melody for smooth singer self-accompaniment.', tags: ['舞台自弹自唱', 'from-v6-canon'], snapshot: { bars: v9Bars, bpm: Math.max(66, bpm - 2), theme: 'studio-dark' } },
        { id: 'v10', version: 10, timestamp: '10 · 现场乐队伴奏版', userPrompt: 'Live Band Rock Backing (基于 v2 摇滚)', assistantSummary: 'Pure live stage backing without competing with vocals: rock power-5th LH + syncopated chorus chord stabs.', tags: ['现场乐队伴奏', 'from-v2-rock'], snapshot: { bars: v10Bars, bpm: Math.min(130, bpm + 3), theme: 'taipei-nocturne' } },
      ],
    };
  }

  function buildBaseV1FromMidiBuffer(arrayBuffer, filename) {
    const full = buildSongFromMidiBuffer(arrayBuffer, filename);
    return {
      ...full,
      subtitle: `MIDI · DeepSeek 10-Variant Lab`,
      history: [full.history[0]],
    };
  }

  PianoStudio.midiImporter = {
    parseMidiArrayBuffer,
    buildSongFromMidiBuffer,
    buildBaseV1FromMidiBuffer,
  };
})(window);
