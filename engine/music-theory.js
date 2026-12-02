(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  const NOTE_TO_SEMITONE = {
    'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4,
    'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9,
    'A#': 10, 'Bb': 10, 'B': 11,
  };

  const SEMITONE_TO_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const SEMITONE_TO_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const BLACK_SEMITONES = new Set([1, 3, 6, 8, 10]);

  // Major scale semitone intervals -> Jianpu numbers 1..7
  const MAJOR_INTERVALS = [0, 2, 4, 5, 7, 9, 11];

  function parseNote(noteStr) {
    const clean = String(noteStr || 'C4').replace(/♭/g, 'b').replace(/♯/g, '#').trim();
    const match = /^([A-G][b#]?)(-?\d)$/.exec(clean);
    if (!match) return { pitchClass: 'C', octave: 4, semitone: 0, midi: 60 };
    const pitchClass = match[1];
    const octave = parseInt(match[2], 10);
    const semitone = NOTE_TO_SEMITONE[pitchClass];
    const midi = (octave + 1) * 12 + semitone;
    return { pitchClass, octave, semitone, midi };
  }

  function midiToNote(midi, preferSharps = false) {
    const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;
    const semitone = ((midi % 12) + 12) % 12;
    const octave = Math.floor(midi / 12) - 1;
    return `${names[semitone]}${octave}`;
  }

  function noteToFreq(noteStr) {
    const { midi } = parseNote(noteStr);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function formatDisplayNote(noteStr) {
    return String(noteStr || '').replace(/b/g, '♭').replace(/#/g, '♯');
  }

  function isBlackKey(noteStr) {
    const { semitone } = parseNote(noteStr);
    return BLACK_SEMITONES.has(semitone);
  }

  function pitchClassToSemitone(pc) {
    const clean = String(pc || '').replace(/♭/g, 'b').replace(/♯/g, '#').trim();
    return NOTE_TO_SEMITONE[clean];
  }

  /**
   * Universal Pop/Jazz/Slash Chord Symbol Parser.
   * Handles C, Cm, Am7, Am9, Fmaj7, G6, Dm7, E7, G/B, C/E, D/F#, Bm7b5, D7sus4, Cadd9, etc.
   */
  function parseChordSymbol(chordStr) {
    const raw = String(chordStr || '').replace(/♭/g, 'b').replace(/♯/g, '#').trim();
    if (!raw) return null;
    const slashParts = raw.split('/');
    const mainPart = slashParts[0].trim();
    const bassPart = slashParts[1] ? slashParts[1].trim() : '';

    const rootMatch = /^([A-G][b#]?)(.*)$/.exec(mainPart);
    if (!rootMatch) return null;
    const root = rootMatch[1];
    const qual = (rootMatch[2] || '').trim();
    const rootSemi = NOTE_TO_SEMITONE[root];
    if (rootSemi === undefined) return null;

    let bass = root;
    let bassSemi = rootSemi;
    if (bassPart) {
      const bm = /^([A-G][b#]?)/.exec(bassPart);
      if (bm && NOTE_TO_SEMITONE[bm[1]] !== undefined) {
        bass = bm[1];
        bassSemi = NOTE_TO_SEMITONE[bm[1]];
      }
    }

    const qLow = qual.toLowerCase();
    const isDim = qLow.includes('dim') || qLow.includes('°');
    const isAug = qLow.includes('aug') || qLow.includes('+');
    const isSus2 = qLow.includes('sus2');
    const isSus4 = qLow.includes('sus4') || (qLow.includes('sus') && !isSus2);
    const isMinor = !isDim && !isAug && !isSus2 && !isSus4 && /^m(?!aj)/i.test(qual);
    const isMaj7 = /maj7|maj9|Δ/i.test(qual);
    const has7 = !isMaj7 && /(?:^|[^0-9])7|9|11|13/.test(qual) && !/add9|add2|add11|6/i.test(qual);
    const has6 = /(?:^|[^0-9])6/.test(qual);
    const has9 = /9|add2/i.test(qual);
    const isFlat5 = /b5|dim/i.test(qual);

    const intervals = [0];
    if (isDim) {
      intervals.push(3, 6);
      if (qLow.includes('7')) intervals.push(9);
    } else if (isAug) {
      intervals.push(4, 8);
    } else if (isSus2) {
      intervals.push(2, 7);
    } else if (isSus4) {
      intervals.push(5, 7);
    } else if (isMinor) {
      intervals.push(3, isFlat5 ? 6 : 7);
    } else {
      intervals.push(4, isFlat5 ? 6 : 7);
    }

    if (isMaj7) intervals.push(11);
    else if (has7) intervals.push(10);
    if (has6) intervals.push(9);
    if (has9) intervals.push(2);

    const chordSemis = Array.from(new Set(intervals.map(iv => (rootSemi + iv) % 12)));
    return {
      raw: chordStr,
      root,
      rootSemi,
      bass,
      bassSemi,
      isSlash: bassSemi !== rootSemi,
      isMinor,
      isDim,
      isAug,
      isSus: isSus2 || isSus4,
      intervals,
      chordSemis,
    };
  }

  function transposeChordSymbol(chordStr, deltaSemis, preferSharps = false) {
    const parsed = parseChordSymbol(chordStr);
    if (!parsed || !deltaSemis) return chordStr;
    const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;
    const raw = String(chordStr).replace(/♭/g, 'b').replace(/♯/g, '#').trim();
    const slashParts = raw.split('/');
    const mainRest = slashParts[0].slice(parsed.root.length);
    const newRoot = names[((parsed.rootSemi + deltaSemis) % 12 + 12) % 12];
    if (slashParts[1]) {
      const newBass = names[((parsed.bassSemi + deltaSemis) % 12 + 12) % 12];
      return `${newRoot}${mainRest}/${newBass}`;
    }
    return `${newRoot}${mainRest}`;
  }

  function getChordSemitones(chordName, song) {
    const parsed = parseChordSymbol(chordName);
    if (parsed && parsed.chordSemis.length >= 2) return parsed.chordSemis;
    const chordMap = (song && song.chordTones) || {};
    const tones = chordMap[chordName] || [];
    return tones.map(pitchClassToSemitone).filter(s => s !== undefined);
  }

  function chordPitchClasses(chordName, preferSharps = false) {
    const parsed = parseChordSymbol(chordName);
    if (!parsed) return [];
    const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;
    return parsed.chordSemis.map(s => names[s]);
  }

  function getJianpuDegree(midi, tonicPitchClass) {
    const tonicSemi = pitchClassToSemitone(tonicPitchClass);
    if (tonicSemi === undefined) return '';
    const rel = (((midi % 12) - tonicSemi) + 12) % 12;
    const idx = MAJOR_INTERVALS.indexOf(rel);
    return idx >= 0 ? String(idx + 1) : '';
  }

  // Chromatic degree spelling relative to major tonic (0..11)
  const CHROMATIC_JIANPU_FLAT  = ['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7'];
  const CHROMATIC_JIANPU_SHARP = ['1', '♯1', '2', '♯2', '3', '4', '♯4', '5', '♯5', '6', '♯6', '7'];

  /**
   * Format a physical note (e.g. "F#5", "Db4") into movable-do 1-7 numbered notation
   * relative to the song's tonic (e.g. "7", "1⁺", "5₋", "♭6").
   */
  function formatJianpuNote(noteStr, tonicPitchClass, preferSharps = false) {
    const parsed = parseNote(noteStr);
    const tonicSemi = pitchClassToSemitone(tonicPitchClass);
    if (!parsed || tonicSemi === undefined) return formatDisplayNote(noteStr);
    // Anchor middle octave (no +/- mark) around the tonic nearest C4..B4 (MIDI 57..68)
    let refTonicMidi = 60 + tonicSemi;
    if (refTonicMidi > 68) refTonicMidi -= 12;
    const diff = parsed.midi - refTonicMidi;
    const octShift = Math.floor(diff / 12);
    const rel = ((diff % 12) + 12) % 12;
    const deg = (preferSharps ? CHROMATIC_JIANPU_SHARP : CHROMATIC_JIANPU_FLAT)[rel];
    if (octShift === 0) return deg;
    if (octShift > 0) return deg + '⁺'.repeat(Math.min(2, octShift));
    return deg + '₋'.repeat(Math.min(2, -octShift));
  }

  /**
   * Format a chord symbol or sub-bar chord spec (e.g. "Em7 | D/F#") into
   * numbered Nashville/Jianpu chord notation relative to tonic (e.g. "6m7 | 5/7").
   */
  function formatJianpuChord(chordSpec, tonicPitchClass) {
    if (!chordSpec) return '';
    const tonicSemi = pitchClassToSemitone(tonicPitchClass);
    if (tonicSemi === undefined) return chordSpec;
    const semiToDeg = (s) => CHROMATIC_JIANPU_FLAT[((s - tonicSemi) % 12 + 12) % 12];

    const fmtOne = (raw) => {
      const parsed = parseChordSymbol(raw);
      if (!parsed) return raw;
      const rootDeg = semiToDeg(parsed.rootSemi);
      const clean = String(raw).replace(/♭/g, 'b').replace(/♯/g, '#').trim();
      const mainPart = clean.split('/')[0];
      let qual = mainPart.slice(parsed.root.length);
      // Avoid "37" looking like thirty-seven; render dominant 7 as "3(7)"
      if (/^7$/.test(qual)) qual = '(7)';
      const slash = parsed.isSlash ? '/' + semiToDeg(parsed.bassSemi) : '';
      return `${rootDeg}${qual}${slash}`;
    };

    return String(chordSpec).split('|').map(s => fmtOne(s.trim())).join(' | ');
  }

  function getNoteRole(noteStr, chordName, song) {
    const { semitone } = parseNote(noteStr);
    const chordSemitones = getChordSemitones(chordName, song);
    if (chordSemitones.includes(semitone)) return 'Chord Tone (Safe Anchor)';

    const scaleNotes = (song && song.keySignature && song.keySignature.scaleNotes) || [];
    const scaleSemitones = scaleNotes.map(pitchClassToSemitone);
    if (scaleSemitones.includes(semitone)) return 'Scale Passing Tone';

    return 'Expressive Borrowed Color Tone';
  }

  function getItemNotes(item) {
    if (!item) return [];
    if (Array.isArray(item.notes)) return item.notes;
    if (item.note) return [item.note];
    return [];
  }

  /**
   * Picks an ergonomic piano bass MIDI note (E2..E3 / MIDI 40..52, or C2..E3 / 36..52)
   * with smooth voice-leading from the previous bar's bass note.
   */
  function pickBassMidi(bassSemi, prevBassMidi = 43) {
    const candidates = [];
    for (let oct = 1; oct <= 3; oct++) {
      const m = (oct + 1) * 12 + bassSemi;
      if (m >= 36 && m <= 52) candidates.push(m);
    }
    if (!candidates.length) return 36 + bassSemi;
    candidates.sort((a, b) => Math.abs(a - prevBassMidi) - Math.abs(b - prevBassMidi));
    return candidates[0];
  }

  /**
   * Builds a strictly ascending, close-position, voice-led 3-note accompaniment pad
   * in the warm mid-register pocket (B3..D5 / MIDI 59..74).
   */
  function buildAccompanyPad(chordName, prevTopMidi = 69, preferSharps = false) {
    const parsed = parseChordSymbol(chordName);
    if (!parsed) return ['C4', 'E4', 'G4'];
    // Core triad pitch classes (root, 3rd/sus, 5th)
    const triadSemis = parsed.chordSemis.slice(0, 3);
    if (triadSemis.length < 3) return triadSemis.map(s => midiToNote(60 + s, preferSharps));

    // Generate all close-position voicings in MIDI 57..79 (A3..G5) for expressive Guide-Tone arcs
    const voicings = [];
    for (let inv = 0; inv < 3; inv++) {
      const order = [triadSemis[inv], triadSemis[(inv + 1) % 3], triadSemis[(inv + 2) % 3]];
      for (let baseOct = 3; baseOct <= 5; baseOct++) {
        const m0 = (baseOct + 1) * 12 + order[0];
        let m1 = (baseOct + 1) * 12 + order[1];
        if (m1 <= m0) m1 += 12;
        let m2 = Math.floor(m1 / 12) * 12 + order[2];
        if (m2 <= m1) m2 += 12;
        if (m0 >= 57 && m2 <= 79) {
          voicings.push([m0, m1, m2]);
        }
      }
    }
    if (!voicings.length) {
      const m0 = 60 + triadSemis[0];
      let m1 = 60 + triadSemis[1]; if (m1 <= m0) m1 += 12;
      let m2 = 60 + triadSemis[2]; if (m2 <= m1) m2 += 12;
      return [m0, m1, m2].map(m => midiToNote(m, preferSharps));
    }

    voicings.sort((a, b) => {
      const distA = Math.abs(a[2] - prevTopMidi);
      const distB = Math.abs(b[2] - prevTopMidi);
      return distA - distB;
    });
    return voicings[0].map(m => midiToNote(m, preferSharps));
  }

  // Reusable song-authoring helpers for quick forking/deriving
  const helpers = {
    arp3: (n1, n2, n3) => [
      { note: n1, beat: 0, dur: 2 },
      { note: n2, beat: 2, dur: 2 },
      { note: n3, beat: 4, dur: 4 },
    ],
    arp4: (n1, n2, n3) => [
      { note: n1, beat: 0, dur: 2 },
      { note: n2, beat: 2, dur: 2 },
      { note: n3, beat: 4, dur: 2 },
      { note: n2, beat: 6, dur: 2 },
    ],
    bassHold: (n1) => [{ note: n1, beat: 0, dur: 8 }],
    oct: (lowNote, beat, dur = 2, motion) => {
      const { midi } = parseNote(lowNote);
      const preferSharps = lowNote.includes('#');
      const highNote = midiToNote(midi + 12, preferSharps);
      const entry = { notes: [lowNote, highNote], beat, dur };
      if (motion) entry.motion = motion;
      return entry;
    },
    chord: (notes, beat, dur = 2, motion) => {
      const entry = { notes, beat, dur };
      if (motion) entry.motion = motion;
      return entry;
    },
    note: (noteStr, beat, dur = 1, motion) => {
      const entry = { note: noteStr, beat, dur };
      if (motion) entry.motion = motion;
      return entry;
    },
    // Pianist-grade Left-Hand patterns for Mandopop & Nocturne ballads
    lhBallad: (root, fifth, octNote, colorNote) => [
      { note: root, beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { note: octNote, beat: 3, dur: 2 },
      { note: colorNote || fifth, beat: 5, dur: 1 },
      { note: octNote, beat: 6, dur: 2 },
    ],
    lhRipple: (root, fifth, octNote, topNote) => [
      { note: root, beat: 0, dur: 1 },
      { note: fifth, beat: 1, dur: 1 },
      { note: octNote, beat: 2, dur: 1 },
      { note: topNote || fifth, beat: 3, dur: 1 },
      { note: octNote, beat: 4, dur: 1 },
      { note: fifth, beat: 5, dur: 1 },
      { note: octNote, beat: 6, dur: 1 },
      { note: fifth, beat: 7, dur: 1 },
    ],
    lhChorusDrive: (root, fifth, octNote, third) => {
      const { midi } = parseNote(root);
      const preferSharps = root.includes('#');
      const hiRoot = midiToNote(midi + 12, preferSharps);
      return [
        { notes: [root, hiRoot], beat: 0, dur: 2 },
        { note: fifth, beat: 2, dur: 1 },
        { notes: third ? [octNote, third] : [fifth, octNote], beat: 3, dur: 2 },
        { note: fifth, beat: 5, dur: 1 },
        { notes: third ? [octNote, third] : [fifth, octNote], beat: 6, dur: 2 },
      ];
    },
    lhRockPower: (root, fifth, octNote, third) => [
      { notes: [root, octNote], beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { note: octNote, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 2 },
      { notes: third ? [octNote, third] : [fifth, octNote], beat: 6, dur: 2 },
    ],
    lhRockChug: (root, fifth, octNote) => [
      { notes: [root, fifth], beat: 0, dur: 1 },
      { note: fifth, beat: 1, dur: 1 },
      { note: octNote, beat: 2, dur: 1 },
      { note: fifth, beat: 3, dur: 1 },
      { notes: [root, fifth], beat: 4, dur: 1 },
      { note: fifth, beat: 5, dur: 1 },
      { note: octNote, beat: 6, dur: 1 },
      { note: fifth, beat: 7, dur: 1 },
    ],
    lhGuzhengOpen: (root, fifth, octNote, ninth) => [
      { note: root, beat: 0, dur: 2 },
      { note: fifth, beat: 2, dur: 1 },
      { note: octNote, beat: 3, dur: 1 },
      { note: ninth || fifth, beat: 4, dur: 2 },
      { note: fifth, beat: 6, dur: 1 },
      { note: octNote, beat: 7, dur: 1 },
    ],
  };

  // Runtime Left-Hand style transformer for live conversation-style editing.
  // ALWAYS derives the true bass note & chord tones from bar.chord so reharmonization stays 100% in key!
  function transformBarLh(bar, song, styleId, prevBassMidi = 43) {
    if (bar.isRolledEnd) return { lh: bar.lh, bassMidi: prevBassMidi };
    const preferSharps = !!(song && song.keySignature && song.keySignature.preferSharps);
    const parsed = parseChordSymbol(bar.chord);

    let bassMidi;
    let chordSemis;
    if (parsed) {
      bassMidi = pickBassMidi(parsed.bassSemi, prevBassMidi);
      chordSemis = parsed.chordSemis;
    } else {
      const firstItem = (bar.lh && bar.lh[0]) || { note: 'C2' };
      const firstNotes = getItemNotes(firstItem);
      bassMidi = parseNote(firstNotes[0] || 'C2').midi;
      chordSemis = getChordSemitones(bar.chord, song);
    }

    const bassStr = midiToNote(bassMidi, preferSharps);
    const pickByPriority = (intervals, fallbackInterval) => {
      for (const iv of intervals) {
        const m = bassMidi + iv;
        if (chordSemis.includes(m % 12)) return midiToNote(m, preferSharps);
      }
      return midiToNote(bassMidi + fallbackInterval, preferSharps);
    };

    const fifth = parsed && parsed.isSlash
      ? pickByPriority([8, 7, 9, 5, 4, 3], 7)
      : pickByPriority([7, 6, 8], 7);
    const octNote = midiToNote(bassMidi + 12, preferSharps);

    // Strictly respect minor vs major vs sus 3rd so minor chords NEVER get a Major 10th clash!
    let colorPriority;
    let colorFallback;
    if (parsed && parsed.isSlash) {
      colorPriority = [15, 16, 14, 17, 19];
      colorFallback = 14;
    } else if (parsed && (parsed.isMinor || parsed.isDim)) {
      colorPriority = [15, 14, 19];
      colorFallback = 15;
    } else if (parsed && parsed.isSus) {
      colorPriority = [17, 14, 19];
      colorFallback = 14;
    } else {
      colorPriority = [16, 14, 19];
      colorFallback = 16;
    }
    const thirdOrTen = pickByPriority(colorPriority, colorFallback);
    // Keep Guzheng open upper tone strictly diatonic to the song's key (avoid out-of-key F#3 on Em7 in C Major!)
    const scaleNotes = (song && song.keySignature && song.keySignature.scaleNotes) || [];
    const scaleSemis = scaleNotes.map(pitchClassToSemitone).filter(s => s !== undefined);
    let ninthOrFifth = midiToNote(bassMidi + 19, preferSharps); // safe 12th fallback
    for (const iv of [14, 15, 16, 17, 19]) {
      const m = bassMidi + iv;
      if (scaleSemis.length === 0 || scaleSemis.includes(m % 12)) {
        ninthOrFifth = midiToNote(m, preferSharps);
        break;
      }
    }

    let lh = bar.lh;
    if (styleId === 'ballad-158') {
      lh = helpers.lhBallad(bassStr, fifth, octNote, thirdOrTen);
    } else if (styleId === 'ripple-8th') {
      lh = helpers.lhRipple(bassStr, fifth, octNote, thirdOrTen);
    } else if (styleId === 'chorus-octave') {
      lh = helpers.lhChorusDrive(bassStr, fifth, octNote, thirdOrTen);
    } else if (styleId === 'rock-power') {
      lh = helpers.lhRockPower(bassStr, fifth, octNote, thirdOrTen);
    } else if (styleId === 'rock-chug') {
      lh = helpers.lhRockChug(bassStr, fifth, octNote);
    } else if (styleId === 'guzheng-open') {
      lh = helpers.lhGuzhengOpen(bassStr, fifth, octNote, ninthOrFifth);
    } else if (styleId === 'simple-arp3') {
      lh = helpers.arp3(bassStr, fifth, octNote);
    }
    return { lh, bassMidi };
  }

  PianoStudio.lhTransforms = {
    styles: [
      { id: 'ballad-158', label: 'LH: 1–5–8–10 Ballad', desc: 'Flowing Mandopop 1–5–8–10 spread with natural breath' },
      { id: 'ripple-8th', label: 'LH: 8th-Note Ripple', desc: 'Continuous Chopin / Jay Chou 8th-note arpeggio wave' },
      { id: 'chorus-octave', label: 'LH: Octave + Chord Drive', desc: 'Full concert bass octaves + mid-register chord pulse' },
      { id: 'rock-power', label: 'LH: Rock Power Drive', desc: 'Punchy arena rock bass octaves + power fifths' },
      { id: 'rock-chug', label: 'LH: Fast Rock 8th Chug', desc: 'Tight driving 8th-note rock bass engine' },
      { id: 'guzheng-open', label: 'LH: Guzheng Open 1–5–8–9', desc: 'Airy Chinese-wind pentatonic open fifth/ninth arpeggio' },
      { id: 'simple-arp3', label: 'LH: Clean 1–5–8 Anchor', desc: 'Minimal 3-note anchor for easy live singing / practice' },
    ],
    applyToBars(bars, song, styleId) {
      let prevBassMidi = 43;
      const styleMeta = PianoStudio.lhTransforms.styles.find(s => s.id === styleId);
      const labelPrefix = (styleMeta && styleMeta.label) || 'Custom LH';
      return bars.map(bar => {
        const res = transformBarLh(bar, song, styleId, prevBassMidi);
        prevBassMidi = res.bassMidi;
        return {
          ...bar,
          lh: res.lh,
          lhLabel: `${labelPrefix} (${bar.chord})`,
        };
      });
    },
  };

  PianoStudio.theory = {
    NOTE_TO_SEMITONE,
    SEMITONE_TO_FLAT,
    SEMITONE_TO_SHARP,
    BLACK_SEMITONES,
    parseNote,
    midiToNote,
    noteToFreq,
    formatDisplayNote,
    isBlackKey,
    pitchClassToSemitone,
    parseChordSymbol,
    transposeChordSymbol,
    getChordSemitones,
    chordPitchClasses,
    pickBassMidi,
    buildAccompanyPad,
    getJianpuDegree,
    formatJianpuNote,
    formatJianpuChord,
    getNoteRole,
    getItemNotes,
  };

  PianoStudio.helpers = helpers;
})(window);
