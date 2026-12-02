(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  const MAJOR_SCALE_OFFSETS = [0, 2, 4, 5, 7, 9, 11];
  const ROMAN_MAP = {
    'I': 0, 'II': 2, 'III': 4, 'IV': 5, 'V': 7, 'VI': 9, 'VII': 11,
  };

  function matchSectionPattern(sectionName, pattern) {
    if (!pattern || pattern === '*') return true;
    const s = String(sectionName || '').toLowerCase();
    const p = String(pattern || '').toLowerCase().trim();
    if (p.endsWith('*')) return s.startsWith(p.slice(0, -1)) || s.includes(p.slice(0, -1));
    return s === p || s.includes(p);
  }

  function findSectionRule(sectionName, mapObj) {
    if (!mapObj || typeof mapObj !== 'object') return null;
    const keys = Object.keys(mapObj);
    // Exact match first, then wildcard/substring match
    for (const k of keys) {
      if (String(sectionName || '').toLowerCase() === k.toLowerCase()) return mapObj[k];
    }
    for (const k of keys) {
      if (k !== '*' && matchSectionPattern(sectionName, k)) return mapObj[k];
    }
    return mapObj['*'] || null;
  }

  /**
   * Resolves a Roman numeral chord symbol (e.g. "Iadd9", "V/7", "vi7", "iii/5", "IVmaj7", "bVII", "III7")
   * OR an absolute chord symbol (e.g. "Cadd9", "G/B") into an absolute chord name in the given key.
   */
  function resolveChordToken(token, tonicSemi, preferSharps) {
    const { SEMITONE_TO_FLAT, SEMITONE_TO_SHARP, parseChordSymbol } = PianoStudio.theory;
    const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;
    const raw = String(token || '').replace(/♭/g, 'b').replace(/♯/g, '#').trim();
    if (!raw) return 'C';

    // Check if it's a Roman numeral (starts with optional b/# then I/V/i/v)
    const rm = /^([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(.*)$/.exec(raw);
    if (!rm) {
      // Already an absolute chord symbol
      return parseChordSymbol(raw) ? raw : 'C';
    }

    const acc = rm[1] === 'b' ? -1 : rm[1] === '#' ? 1 : 0;
    const numStr = rm[2];
    const restAll = rm[3] || '';
    const isLower = numStr === numStr.toLowerCase();
    const baseOffset = ROMAN_MAP[numStr.toUpperCase()];
    if (baseOffset === undefined) return raw;

    const rootSemi = ((tonicSemi + baseOffset + acc) % 12 + 12) % 12;
    const rootName = names[rootSemi];

    // Split optional slash bass (can be scale degree "/7", "/3", "/5" or note "/B")
    const slashIdx = restAll.indexOf('/');
    const qualPart = slashIdx >= 0 ? restAll.slice(0, slashIdx) : restAll;
    const bassPart = slashIdx >= 0 ? restAll.slice(slashIdx + 1).trim() : '';

    // Add 'm' for lowercase Roman numerals unless already specifying dim/m
    const minorPrefix = (isLower && !/^m(?!aj)|^dim|^°/i.test(qualPart)) ? 'm' : '';
    let chordStr = `${rootName}${minorPrefix}${qualPart}`;

    if (bassPart) {
      const degMatch = /^([b#]?)([1-7])$/.exec(bassPart);
      if (degMatch) {
        const bAcc = degMatch[1] === 'b' ? -1 : degMatch[1] === '#' ? 1 : 0;
        const degIdx = parseInt(degMatch[2], 10) - 1;
        const bassSemi = ((tonicSemi + MAJOR_SCALE_OFFSETS[degIdx] + bAcc) % 12 + 12) % 12;
        chordStr += `/${names[bassSemi]}`;
      } else {
        chordStr += `/${bassPart}`;
      }
    }
    return chordStr;
  }

  /**
   * Splits a bar chord spec (e.g. "I | V/7" or "C | G" or "Am7") into 1 or 2 resolved chords.
   */
  function resolveBarChordSpec(spec, tonicSemi, preferSharps) {
    const parts = String(spec || 'C').split('|').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const c1 = resolveChordToken(parts[0], tonicSemi, preferSharps);
      const c2 = resolveChordToken(parts[1], tonicSemi, preferSharps);
      return { display: `${c1} | ${c2}`, chords: [c1, c2] };
    }
    const c1 = resolveChordToken(parts[0] || 'C', tonicSemi, preferSharps);
    return { display: c1, chords: [c1] };
  }

  /**
   * Pass 2: Parses a relative scale-degree motif string into 8-slot MIDI/null events.
   * Syntax: "3 - 5 6 5 - 3 ."  |  "^1" = +1 octave, "_6" = -1 octave, "b3"/"#4" accidentals, "." rest, "-" sustain.
   */
  function parseRelativeMotifBar(motifStr, tonicSemi, registerCfg, modifier) {
    const { parseNote } = PianoStudio.theory;
    const minMidi = parseNote((registerCfg && registerCfg.min) || 'G4').midi;
    const maxMidi = parseNote((registerCfg && registerCfg.max) || 'E6').midi;
    const centerMidi = parseNote((registerCfg && registerCfg.center) || 'C5').midi;
    const baseOctMidi = Math.floor(centerMidi / 12) * 12 + tonicSemi;

    // Parse modifier: @sequence(+1), @octaveUp, @octaveDown, @cadence(half|authentic), @vary(tail)
    let seqSteps = 0;
    let octShift = 0;
    let cadence = null;
    let varyTail = false;
    if (modifier) {
      const seqM = /sequence\(([+-]?\d+)\)/i.exec(modifier);
      if (seqM) seqSteps = parseInt(seqM[1], 10);
      if (/octaveUp/i.test(modifier)) octShift += 12;
      if (/octaveDown/i.test(modifier)) octShift -= 12;
      const cadM = /cadence\((half|authentic)\)/i.exec(modifier);
      if (cadM) cadence = cadM[1].toLowerCase();
      if (/vary/i.test(modifier)) varyTail = true;
    }

    const tokens = String(motifStr || '').trim().split(/[\s,]+/).slice(0, 8);
    while (tokens.length < 8) tokens.push('.');

    const degreeToMidi = (tok) => {
      const m = /^(\^*|_*)([b#]?)([1-7])(\^*|_*)$/.exec(tok);
      if (!m) return null;
      const upCount = (m[1].match(/\^/g) || []).length + (m[4].match(/\^/g) || []).length;
      const dnCount = (m[1].match(/_/g) || []).length + (m[4].match(/_/g) || []).length;
      const acc = m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0;
      let degIdx = parseInt(m[3], 10) - 1 + seqSteps;
      let extraOct = 0;
      while (degIdx >= 7) { degIdx -= 7; extraOct++; }
      while (degIdx < 0) { degIdx += 7; extraOct--; }
      let midi = baseOctMidi + MAJOR_SCALE_OFFSETS[degIdx] + acc + (upCount - dnCount + extraOct) * 12 + octShift;
      while (midi > maxMidi) midi -= 12;
      while (midi < minMidi) midi += 12;
      return midi;
    };

    const events = [];
    let current = null;
    for (let slot = 0; slot < 8; slot++) {
      const tok = tokens[slot];
      if (tok === '.' || tok === 'r' || tok === '') {
        current = null;
      } else if (tok === '-') {
        if (current) current.dur = Math.min(8 - current.beat, current.dur + 1);
      } else {
        let midi = degreeToMidi(tok);
        if (midi !== null) {
          if (varyTail && slot >= 5) {
            // Diatonic +1 scale step (never chromatic +2st out-of-key like E5 -> F#5!)
            const rel = ((midi - tonicSemi) % 12 + 12) % 12;
            const scaleIdx = MAJOR_SCALE_OFFSETS.indexOf(rel);
            const stepUp = scaleIdx >= 0
              ? ((MAJOR_SCALE_OFFSETS[(scaleIdx + 1) % 7] - rel + 12) % 12) || 2
              : 1;
            midi = Math.min(maxMidi, midi + stepUp);
          }
          current = { midi, beat: slot, dur: 1 };
          events.push(current);
        } else {
          current = null;
        }
      }
    }

    if (cadence && events.length > 0) {
      const last = events[events.length - 1];
      const targetDeg = cadence === 'authentic' ? 0 : 4; // 1 (tonic) or 5 (dominant)
      let targetMidi = baseOctMidi + MAJOR_SCALE_OFFSETS[targetDeg] + octShift;
      while (Math.abs(targetMidi - last.midi) > 6) {
        targetMidi += targetMidi < last.midi ? 12 : -12;
      }
      last.midi = Math.max(minMidi, Math.min(maxMidi, targetMidi));
      last.dur = Math.max(last.dur, 8 - last.beat);
    }

    return events;
  }

  /**
   * Pass 3: Melody-Harmony Clash Resolver.
   * Detects strong-beat sustained RH melody notes that clash by minor 2nd (+1st) against a chord's core triad,
   * and softly adjusts the chord (e.g. C with F5 -> F/C; G with C5 -> Gsus4; Em7 with C5 -> Cmaj7/E).
   */
  function softenClashingChord(chordName, rhEvents, beatStart, beatEnd, preferSharps) {
    const { parseNote, parseChordSymbol, getItemNotes, SEMITONE_TO_FLAT, SEMITONE_TO_SHARP } = PianoStudio.theory;
    const parsed = parseChordSymbol(chordName);
    if (!parsed || parsed.chordSemis.length < 3) return chordName;
    const coreTriad = parsed.chordSemis.slice(0, 3);
    const names = preferSharps ? SEMITONE_TO_SHARP : SEMITONE_TO_FLAT;

    let clashSemi = null;
    for (const it of (rhEvents || [])) {
      const b = it.beat || 0;
      if (b < beatStart || b >= beatEnd) continue;
      const isStrongOrHeld = (b % 2 === 0) && ((it.dur || 1) >= 2);
      if (!isStrongOrHeld) continue;
      const ns = getItemNotes(it);
      if (!ns.length) continue;
      const topSemi = parseNote(ns[ns.length - 1]).semitone;
      if (parsed.chordSemis.includes(topSemi)) continue;
      if (coreTriad.some(cs => ((topSemi - cs + 12) % 12) === 1)) {
        clashSemi = topSemi;
        break;
      }
    }

    if (clashSemi === null) return chordName;

    // 1. If melody is the 4th above root (+5st, e.g. F over C, C over G), convert to sus4!
    const relFromRoot = (clashSemi - parsed.rootSemi + 12) % 12;
    if (relFromRoot === 5 && !parsed.isMinor) {
      return parsed.isSlash ? `${parsed.root}sus4/${parsed.bass}` : `${parsed.root}sus4`;
    }
    // 2. Otherwise build a warm slash chord whose triad contains the melody note over the SAME bass note!
    const melRoot = names[clashSemi];
    if (clashSemi === parsed.bassSemi) return `${melRoot}add9`;
    return `${melRoot}/${parsed.bass}`;
  }

  /**
   * Builds LH for a bar supporting BOTH single-chord bars and sub-bar ("C | G") bars.
   */
  function buildLhForBar(bar, chords, song, styleId, prevBassMidi) {
    const { parseChordSymbol, pickBassMidi, midiToNote } = PianoStudio.theory;
    const preferSharps = !!(song && song.keySignature && song.keySignature.preferSharps);

    if (chords.length >= 2 && !bar.isRolledEnd) {
      // Sub-bar harmonic rhythm: 4 eighths for chord 1, 4 eighths for chord 2
      const buildHalf = (chName, offset, pBass) => {
        const parsed = parseChordSymbol(chName);
        const bassMidi = parsed ? pickBassMidi(parsed.bassSemi, pBass) : pBass;
        const semis = parsed ? parsed.chordSemis : [0, 4, 7];
        const pickIv = (ivs, fb) => {
          for (const iv of ivs) {
            if (semis.includes((bassMidi + iv) % 12)) return midiToNote(bassMidi + iv, preferSharps);
          }
          return midiToNote(bassMidi + fb, preferSharps);
        };
        const root = midiToNote(bassMidi, preferSharps);
        const fifth = parsed && parsed.isSlash ? pickIv([8, 7, 9, 5, 4, 3], 7) : pickIv([7, 6, 8], 7);
        const oct = midiToNote(bassMidi + 12, preferSharps);

        if (styleId === 'rock-chug') {
          return {
            bassMidi,
            events: [
              { notes: [root, fifth], beat: offset, dur: 1 },
              { note: fifth, beat: offset + 1, dur: 1 },
              { note: oct, beat: offset + 2, dur: 1 },
              { note: fifth, beat: offset + 3, dur: 1 },
            ],
          };
        }
        if (styleId === 'rock-power' || styleId === 'chorus-octave') {
          return {
            bassMidi,
            events: [
              { notes: [root, oct], beat: offset, dur: 2 },
              { note: fifth, beat: offset + 2, dur: 1 },
              { note: oct, beat: offset + 3, dur: 1 },
            ],
          };
        }
        if (styleId === 'ripple-8th') {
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
            { note: root, beat: offset, dur: 2 },
            { note: fifth, beat: offset + 2, dur: 1 },
            { note: oct, beat: offset + 3, dur: 1 },
          ],
        };
      };

      const h1 = buildHalf(chords[0], 0, prevBassMidi);
      const h2 = buildHalf(chords[1], 4, h1.bassMidi);
      return { lh: [...h1.events, ...h2.events], bassMidi: h2.bassMidi };
    }

    // Single-chord bar delegates to PianoStudio.lhTransforms
    const tempBar = { ...bar, chord: chords[0] };
    const applied = PianoStudio.lhTransforms.applyToBars([tempBar], song, styleId || 'ballad-158')[0];
    const parsed = parseChordSymbol(chords[0]);
    const nextBass = parsed ? pickBassMidi(parsed.bassSemi, prevBassMidi) : prevBassMidi;
    return { lh: applied.lh, bassMidi: nextBass };
  }

  /**
   * Builds RH for a bar based on Texture dialect (role: melody | melody+harmony | comping).
   * Comping is 4-bar Phrase-Aware (phrasePos 0..3) with natural breathing, sparkle, and Bar-4 turnaround fills!
   */
  function buildRhForBar(bar, chords, song, rhSpec, prevTopMidi, phrasePos = 0, isFinal = false) {
    const { parseNote, midiToNote, getItemNotes, getChordSemitones, buildAccompanyPad } = PianoStudio.theory;
    const preferSharps = !!(song && song.keySignature && song.keySignature.preferSharps);
    const role = (rhSpec && rhSpec.role) || 'melody';
    const pattern = (rhSpec && rhSpec.pattern) || '';
    const density = (rhSpec && rhSpec.density) || 'clean';

    if (role === 'comping') {
      // Guide-Tone Top Voice Arc across each 4-bar phrase so comping NEVER gets trapped on A4<->G4!
      const isChorusPattern = pattern === 'live-syncopated' || pattern === 'live-band-pad' || pattern === 'chorus-comp';
      const arcTargets = isFinal
        ? [72, 76, 79, 76] // Final Chorus: C5 -> E5 -> G5 -> E5 (soaring climax)
        : isChorusPattern
          ? [69, 72, 76, 74] // Chorus 1: A4 -> C5 -> E5 -> D5 (opening up!)
          : [67, 71, 72, 69]; // Verse: G4 -> B4 -> C5 -> A4 (gentle breathing arc)
      const target1 = arcTargets[phrasePos % 4];
      const target2 = chords.length >= 2 ? target1 + (phrasePos === 2 ? 2 : -1) : target1;

      const pad1 = buildAccompanyPad(chords[0], target1, preferSharps);
      const top1 = parseNote(pad1[pad1.length - 1]).midi;
      const pad2 = chords.length >= 2 ? buildAccompanyPad(chords[1], target2, preferSharps) : pad1;
      const top2 = parseNote(pad2[pad2.length - 1]).midi;

      const low1 = pad1[0], mid1 = pad1[1] || pad1[0], hi1 = pad1[pad1.length - 1];
      const low2 = pad2[0], mid2 = pad2[1] || pad2[0], hi2 = pad2[pad2.length - 1];

      if (pattern === 'live-syncopated' || pattern === 'live-band-pad') {
        if (phrasePos === 3) {
          // Bar 4 turnaround fill: energetic rising band push into next 4-bar phrase
          return {
            rh: [
              { notes: pad1, beat: 0, dur: 2 },
              { notes: pad1, beat: 2, dur: 2 },
              { notes: pad2, beat: 4, dur: 1 },
              { note: mid2, beat: 5, dur: 1 },
              { note: hi2, beat: 6, dur: 1 },
              { notes: [mid2, hi2], beat: 7, dur: 1 },
            ],
            topMidi: top2,
            rhRole: 'comping',
          };
        }
        if (phrasePos === 2) {
          // Bar 3: syncopated breath with top-voice sparkle
          return {
            rh: [
              { notes: pad1, beat: 0, dur: 2 },
              { note: hi1, beat: 2, dur: 1 },
              { notes: pad1, beat: 3, dur: 1 },
              { notes: pad2, beat: 4, dur: 2 },
              { notes: pad2, beat: 6, dur: 1 },
              { note: hi2, beat: 7, dur: 1 },
            ],
            topMidi: top2,
            rhRole: 'comping',
          };
        }
        if (phrasePos === 1) {
          return {
            rh: [
              { notes: pad1, beat: 0, dur: 2 },
              { notes: pad1, beat: 2, dur: 1 },
              { notes: pad1, beat: 3, dur: 1 },
              { notes: pad2, beat: 4, dur: 2 },
              { notes: pad2, beat: 6, dur: 1 },
              { notes: pad2, beat: 7, dur: 1 },
            ],
            topMidi: top2,
            rhRole: 'comping',
          };
        }
        return {
          rh: [
            { notes: pad1, beat: 0, dur: 2 },
            { notes: pad1, beat: 2, dur: 1 },
            { notes: pad1, beat: 3, dur: 1 },
            { notes: pad2, beat: 4, dur: 2 },
            { notes: pad2, beat: 6, dur: 2 },
          ],
          topMidi: top2,
          rhRole: 'comping',
        };
      }

      if (pattern === 'quarter-drive') {
        if (phrasePos === 3) {
          // Bar 4 turnaround arpeggio fill
          return {
            rh: [
              { notes: pad1, beat: 0, dur: 2 },
              { notes: pad1, beat: 2, dur: 2 },
              { notes: pad2, beat: 4, dur: 1 },
              { note: low2, beat: 5, dur: 1 },
              { note: mid2, beat: 6, dur: 1 },
              { note: hi2, beat: 7, dur: 1 },
            ],
            topMidi: top2,
            rhRole: 'comping',
          };
        }
        if (phrasePos === 1) {
          return {
            rh: [
              { notes: pad1, beat: 0, dur: 2 },
              { notes: pad1, beat: 2, dur: 1 },
              { note: hi1, beat: 3, dur: 1 },
              { notes: pad2, beat: 4, dur: 2 },
              { notes: pad2, beat: 6, dur: 2 },
            ],
            topMidi: top2,
            rhRole: 'comping',
          };
        }
        return {
          rh: [
            { notes: pad1, beat: 0, dur: 2 },
            { notes: pad1, beat: 2, dur: 2 },
            { notes: pad2, beat: 4, dur: 3 },
            { notes: pad2, beat: 7, dur: 1 },
          ],
          topMidi: top2,
          rhRole: 'comping',
        };
      }

      if (pattern === 'chorus-comp') {
        if (phrasePos === 3) {
          return {
            rh: [
              { notes: pad1, beat: 0, dur: 2 },
              { notes: pad1, beat: 2, dur: 2 },
              { notes: pad2, beat: 4, dur: 2 },
              { note: mid2, beat: 6, dur: 1 },
              { note: hi2, beat: 7, dur: 1 },
            ],
            topMidi: top2,
            rhRole: 'comping',
          };
        }
        return {
          rh: [
            { notes: pad1, beat: 0, dur: 2 },
            { notes: pad1, beat: 2, dur: 1 },
            { notes: pad1, beat: 3, dur: 1 },
            { notes: pad2, beat: 4, dur: 2 },
            { notes: pad2, beat: 6, dur: 2 },
          ],
          topMidi: top2,
          rhRole: 'comping',
        };
      }

      // Default half-pad (Stage Self-Accompany Verse): warm breathing + Bar 4 gentle turnaround
      if (phrasePos === 3) {
        return {
          rh: [
            { notes: pad1, beat: 0, dur: 4 },
            { notes: pad2, beat: 4, dur: 2 },
            { note: mid2, beat: 6, dur: 1 },
            { note: hi2, beat: 7, dur: 1 },
          ],
          topMidi: top2,
          rhRole: 'comping',
        };
      }
      if (phrasePos === 1) {
        return {
          rh: [
            { notes: pad1, beat: 0, dur: 4 },
            { notes: pad2, beat: 4, dur: 3 },
            { note: hi2, beat: 7, dur: 1 },
          ],
          topMidi: top2,
          rhRole: 'comping',
        };
      }
      return {
        rh: [
          { notes: pad1, beat: 0, dur: 4 },
          { notes: pad2, beat: 4, dur: 4 },
        ],
        topMidi: top2,
        rhRole: 'comping',
      };
    }

    // Melody or Melody+Harmony
    if (density === 'clean' || role === 'melody') {
      return { rh: bar.rh, topMidi: prevTopMidi, rhRole: 'melody' };
    }

    const rhOut = (bar.rh || []).map(it => {
      const ns = getItemNotes(it);
      if (!ns.length) return it;
      const isStrongOrHeld = ((it.beat || 0) % 2 === 0) || ((it.dur || 1) >= 2);
      if (!isStrongOrHeld) return it;

      const activeChord = (chords.length >= 2 && (it.beat || 0) >= 4) ? chords[1] : chords[0];
      const chordSemis = getChordSemitones(activeChord, song);
      const top = parseNote(ns[ns.length - 1]).midi;
      const add = [top];

      if (density === 'pentatonic-open') {
        if (top - 5 >= 55) add.unshift(top - 5);
        else if (top - 7 >= 53) add.unshift(top - 7);
      } else {
        if (density === 'octave' && top - 12 >= 55) add.unshift(top - 12);
        const targetLen = density === 'triad' ? 3 : 2;
        for (const iv of [3, 4, 5, 7, 8, 9]) {
          if (add.length >= targetLen) break;
          if (chordSemis.includes(((top - iv) % 12 + 12) % 12) && top - iv >= 52 && (top - (top - iv)) <= 12) {
            add.unshift(top - iv);
          }
        }
      }
      const uniq = Array.from(new Set(add)).sort((a, b) => a - b).map(m => midiToNote(m, preferSharps));
      return uniq.length > 1 ? { ...it, notes: uniq, note: undefined } : it;
    });

    return { rh: rhOut, topMidi: prevTopMidi, rhRole: 'melody+harmony' };
  }

  /**
   * Main MusicIR v0.1 Progressive Lowering Compiler.
   * Compiles a declarative 5-dialect MusicIR object into playable Low-Level NoteEvent[] bars.
   */
  function compile(baseSong, ir) {
    const { pitchClassToSemitone, midiToNote, parseNote, getItemNotes, chordPitchClasses } = PianoStudio.theory;
    const preferSharps = !!(baseSong.keySignature && baseSong.keySignature.preferSharps);
    const baseTonic = (baseSong.keySignature && baseSong.keySignature.tonic) || 'C';
    const baseTonicSemi = pitchClassToSemitone(baseTonic) || 0;

    let bars = JSON.parse(JSON.stringify(baseSong.bars));
    let bpm = baseSong.bpm || 72;
    let theme = baseSong.theme || 'studio-dark';
    const workingChordTones = { ...(baseSong.chordTones || {}) };
    const workingSong = { ...baseSong, chordTones: workingChordTones };

    const registerChord = (ch) => {
      if (!ch || workingChordTones[ch]) return;
      const pcs = chordPitchClasses(ch, preferSharps);
      if (pcs.length >= 2) workingChordTones[ch] = pcs;
    };

    // --- PASS 1: Form & Meta ---
    if (ir && ir.form) {
      if (typeof ir.form.bpm === 'number' && !Number.isNaN(ir.form.bpm)) {
        bpm = Math.max(45, Math.min(160, Math.round(ir.form.bpm)));
      } else if (typeof ir.form.bpmScale === 'number' && !Number.isNaN(ir.form.bpmScale)) {
        bpm = Math.max(48, Math.min(145, Math.round(bpm * ir.form.bpmScale)));
      }
      if (ir.form.theme === 'studio-dark' || ir.form.theme === 'taipei-nocturne') {
        theme = ir.form.theme;
      }
    }

    // --- PASS 2: Motif Instantiation / Scale Snap (Melody Dialect) ---
    const mel = ir && ir.melody;
    if (mel && mel.source === 'compose-from-motifs' && mel.motifs && Array.isArray(mel.plan)) {
      const registerCfg = mel.register || { min: 'G4', max: 'E6', center: 'C5' };
      const sectionBarMap = new Map();
      bars.forEach((b, idx) => {
        const sec = b.section || 'Section';
        if (!sectionBarMap.has(sec)) sectionBarMap.set(sec, []);
        sectionBarMap.get(sec).push(idx);
      });

      for (const planItem of mel.plan) {
        if (!planItem || !Array.isArray(planItem.seq) || !planItem.seq.length) continue;
        // Expand sequence of motif refs into bar-level relative strings + modifiers
        const expandedBars = [];
        for (const ref of planItem.seq) {
          const [motifId, ...modParts] = String(ref || '').split('@');
          const modStr = modParts.join('@');
          const motifLines = mel.motifs[motifId];
          if (Array.isArray(motifLines) && motifLines.length > 0) {
            motifLines.forEach((line, li) => {
              // Apply cadence modifier only to the final bar of the motif
              const effectiveMod = (/cadence/i.test(modStr) && li < motifLines.length - 1)
                ? modStr.replace(/cadence\([^)]*\)/gi, '')
                : modStr;
              expandedBars.push({ line, mod: effectiveMod });
            });
          }
        }
        if (!expandedBars.length) continue;

        for (const [secName, indices] of sectionBarMap.entries()) {
          if (!matchSectionPattern(secName, planItem.section)) continue;
          indices.forEach((barIdx, localIdx) => {
            const spec = expandedBars[localIdx % expandedBars.length];
            const barKey = bars[barIdx].key || baseTonic;
            const tSemi = pitchClassToSemitone(barKey) ?? baseTonicSemi;
            const rawEvs = parseRelativeMotifBar(spec.line, tSemi, registerCfg, spec.mod);
            bars[barIdx].rh = rawEvs.map(e => ({
              note: midiToNote(e.midi, preferSharps),
              beat: e.beat,
              dur: e.dur,
            }));
          });
        }
      }
    } else if (mel && mel.scaleSnap) {
      // Contour-preserving pentatonic snapping
      const allowed = [0, 2, 4, 7, 9].map(iv => (baseTonicSemi + iv) % 12);
      const nearest = (m, dir) => {
        if (allowed.includes(((m % 12) + 12) % 12)) return m;
        for (let d = 1; d <= 3; d++) {
          const up = m + d, dn = m - d;
          if (dir > 0 && allowed.includes(((up % 12) + 12) % 12)) return up;
          if (dir <= 0 && allowed.includes(((dn % 12) + 12) % 12)) return dn;
          if (dir > 0 && allowed.includes(((dn % 12) + 12) % 12)) return dn;
          if (dir <= 0 && allowed.includes(((up % 12) + 12) % 12)) return up;
        }
        return m;
      };
      const step = (m, dir) => {
        for (let d = 1; d <= 4; d++) {
          const c = m + dir * d;
          if (c >= 55 && c <= 86 && allowed.includes(((c % 12) + 12) % 12)) return c;
        }
        return m;
      };
      bars = bars.map(b => {
        let prevOrig = null, prevSnap = null;
        return {
          ...b,
          rh: (b.rh || []).map(it => {
            const orig = getItemNotes(it).map(n => parseNote(n).midi);
            if (!orig.length) return it;
            const top = orig[orig.length - 1];
            let sTop = nearest(top, prevOrig !== null && top > prevOrig ? 1 : -1);
            if (prevOrig !== null && top !== prevOrig && sTop === prevSnap) {
              sTop = step(sTop, top > prevOrig ? 1 : -1);
            }
            prevOrig = top;
            prevSnap = sTop;
            const delta = sTop - top;
            const out = Array.from(new Set(orig.map((m, i) => i === orig.length - 1 ? sTop : nearest(m + delta, -1))))
              .sort((a, b) => a - b)
              .map(m => midiToNote(m, preferSharps));
            return out.length === 1 ? { ...it, note: out[0], notes: undefined } : { ...it, notes: out, note: undefined };
          }),
        };
      });
    }

    // --- PASS 3: Harmony Resolution + Clash Policy ---
    const harm = ir && ir.harmony;
    const clashPolicy = (harm && harm.clashPolicy) || 'soften-chord';
    const sectionCounters = new Map();
    const resolvedBarChords = bars.map((b, idx) => {
      const barKey = b.key || baseTonic;
      const tSemi = pitchClassToSemitone(barKey) ?? baseTonicSemi;
      const sec = b.section || 'Section';
      const localIdx = sectionCounters.get(sec) || 0;
      sectionCounters.set(sec, localIdx + 1);

      let spec = b.chord;
      if (harm && harm.barOverrides && harm.barOverrides[String(idx + 1)]) {
        spec = harm.barOverrides[String(idx + 1)];
      } else if (harm && harm.bySection) {
        const prog = findSectionRule(sec, harm.bySection);
        if (Array.isArray(prog) && prog.length > 0) {
          spec = prog[localIdx % prog.length];
        }
      }

      const resolved = resolveBarChordSpec(spec, tSemi, preferSharps);

      // Apply clashPolicy: soften strong-beat minor-2nd melody clashes deterministically!
      if (clashPolicy === 'soften-chord' && harm) {
        if (resolved.chords.length >= 2) {
          resolved.chords[0] = softenClashingChord(resolved.chords[0], b.rh, 0, 4, preferSharps);
          resolved.chords[1] = softenClashingChord(resolved.chords[1], b.rh, 4, 8, preferSharps);
          resolved.display = `${resolved.chords[0]} | ${resolved.chords[1]}`;
        } else {
          resolved.chords[0] = softenClashingChord(resolved.chords[0], b.rh, 0, 8, preferSharps);
          resolved.display = resolved.chords[0];
        }
      }

      resolved.chords.forEach(registerChord);
      return resolved;
    });

    // --- PASS 4: Texture & Voice-Leading Lowering ---
    const tex = ir && ir.texture;
    let prevBassMidi = 43;
    let prevTopMidi = 69;
    const phraseCounters = new Map();

    bars = bars.map((b, idx) => {
      const sec = b.section || 'Section';
      const secBarIdx = phraseCounters.get(sec) || 0;
      phraseCounters.set(sec, secBarIdx + 1);
      const phrasePos = secBarIdx % 4;
      const isFinal = /final|climax/i.test(sec);
      const chInfo = resolvedBarChords[idx];
      const texRule = (tex && tex.bySection) ? findSectionRule(sec, tex.bySection) : null;

      let nextLh = b.lh;
      let lhRole = b.lhRole || 'bass-arp';
      if (texRule && texRule.lh) {
        lhRole = texRule.lh.role || 'bass-arp';
        if (lhRole === 'rest') {
          nextLh = [];
        } else if (b.lh.length > 0 || harm || (mel && mel.source === 'compose-from-motifs')) {
          const lhRes = buildLhForBar(b, chInfo.chords, workingSong, texRule.lh.pattern || 'ballad-158', prevBassMidi);
          nextLh = lhRes.lh;
          prevBassMidi = lhRes.bassMidi;
        }
      } else if (harm && b.lh.length > 0) {
        const lhRes = buildLhForBar(b, chInfo.chords, workingSong, 'ballad-158', prevBassMidi);
        nextLh = lhRes.lh;
        prevBassMidi = lhRes.bassMidi;
      }

      let nextRh = b.rh;
      let rhRole = b.rhRole || 'melody';
      if (texRule && texRule.rh) {
        const rhRes = buildRhForBar(b, chInfo.chords, workingSong, texRule.rh, prevTopMidi, phrasePos, isFinal);
        nextRh = rhRes.rh;
        prevTopMidi = rhRes.topMidi;
        rhRole = rhRes.rhRole;
      }

      return {
        ...b,
        chord: chInfo.display,
        lh: nextLh,
        rh: nextRh,
        lhRole,
        rhRole,
        lhLabel: texRule && texRule.lh && texRule.lh.pattern
          ? `${texRule.lh.pattern} (${chInfo.display})`
          : b.lhLabel,
      };
    });

    // --- PASS 5: Sparse Human Overrides ---
    if (Array.isArray(ir && ir.overrides)) {
      for (const ov of ir.overrides) {
        const idx = (ov.bar || 1) - 1;
        if (idx < 0 || idx >= bars.length) continue;
        if (ov.action === 'breath-rest') {
          const cutBeat = typeof ov.beat === 'number' ? ov.beat : 6;
          if (!ov.hands || ov.hands.includes('lh')) {
            bars[idx].lh = bars[idx].lh.filter(it => (it.beat || 0) < cutBeat);
          }
          if (!ov.hands || ov.hands.includes('rh')) {
            bars[idx].rh = bars[idx].rh.filter(it => (it.beat || 0) < cutBeat);
          }
        }
        if (ov.action === 'rolled-end') {
          bars[idx].isRolledEnd = true;
          bars[idx].ritFactor = ov.ritFactor || 1.3;
        }
      }
    }

    return { bars, bpm, theme, chordTones: workingChordTones };
  }

  PianoStudio.musicIR = {
    version: '0.1',
    resolveChordToken,
    resolveBarChordSpec,
    parseRelativeMotifBar,
    softenClashingChord,
    compile,
  };
})(window);
