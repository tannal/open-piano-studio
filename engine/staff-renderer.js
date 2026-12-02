(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  // Diatonic letter index: C=0, D=1, E=2, F=3, G=4, A=5, B=6
  const LETTER_IDX = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

  // Standard circle-of-fifths key signatures (number of sharps > 0, flats < 0)
  const TONIC_FIFTHS = {
    C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'Gb': -6,
    F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5,
  };

  // Standard order of sharps & flats + their diatonic staff positions
  // Treble bottom line E4 = step 30 (4*7 + 2); top line F5 = step 38 (5*7 + 3)
  // Bass   bottom line G2 = step 18 (2*7 + 4); top line A3 = step 26 (3*7 + 5)
  const SHARP_ORDER = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
  const FLAT_ORDER  = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];

  const TREBLE_SHARP_STEPS = [38, 35, 39, 36, 33, 37, 34]; // F5, C5, G5, D5, A4, E5, B4
  const BASS_SHARP_STEPS   = [24, 21, 25, 22, 19, 23, 20]; // F3, C3, G3, D3, A2, E3, B2
  const TREBLE_FLAT_STEPS  = [34, 37, 33, 36, 32, 35, 31]; // B4, E5, A4, D5, G4, C5, F4
  const BASS_FLAT_STEPS    = [20, 23, 19, 22, 18, 21, 17]; // B2, E3, A2, D3, G2, C3, F2

  // Parse note string ("F#5", "Bb3", "C4") -> { letter, acc ('#'|'b'|''), octave, step }
  function parseSpelledNote(noteStr, preferSharps) {
    const clean = String(noteStr || '').replace(/♯/g, '#').replace(/♭/g, 'b').trim();
    const m = /^([A-G])([#b]?)(-?\d+)$/.exec(clean);
    if (!m) return null;
    const letter = m[1];
    const acc = m[2] || '';
    const octave = parseInt(m[3], 10);
    return {
      letter,
      acc,
      octave,
      step: octave * 7 + LETTER_IDX[letter],
    };
  }

  // Get key signature accidental map for each letter C..B -> '' | '#' | 'b'
  function getKeyAccMap(fifths) {
    const map = { C: '', D: '', E: '', F: '', G: '', A: '', B: '' };
    if (fifths > 0) {
      for (let i = 0; i < Math.min(7, fifths); i++) map[SHARP_ORDER[i]] = '#';
    } else if (fifths < 0) {
      for (let i = 0; i < Math.min(7, -fifths); i++) map[FLAT_ORDER[i]] = 'b';
    }
    return map;
  }

  function svgEl(tag, attrs = {}, text = null) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    if (text !== null) el.textContent = text;
    return el;
  }

  /**
   * Render a complete standard Piano Grand Staff (Treble + Bass) SVG score
   * into `containerEl`.
   */
  function renderGrandStaffScore(containerEl, song, options = {}) {
    if (!containerEl || !song || !Array.isArray(song.bars)) return;

    const {
      activeBarIdx = 0,
      showJianpu = false,
      barsPerSystem = 4,
      onBarClick = null,
      formatChord = (c) => c,
    } = options;

    const { getItemNotes } = PianoStudio.theory;
    const tonic = (song.keySignature && song.keySignature.tonic) || 'C';
    const preferSharps = !!(song.keySignature && song.keySignature.preferSharps);
    const fifths = TONIC_FIFTHS[tonic] !== undefined ? TONIC_FIFTHS[tonic] : 0;
    const keyAccMap = getKeyAccMap(fifths);

    containerEl.innerHTML = '';

    // Layout constants (in SVG user units)
    const STEP_Y = 4.5;          // half-space (9px per staff space)
    const STAFF_H = STEP_Y * 8;  // 36px for 5 lines
    const TREBLE_TOP_Y = 44;     // F5 (step 38)
    const BASS_TOP_Y = 128;      // A3 (step 26)
    const SYSTEM_H = 196;
    const LEFT_PAD = 18;
    const CLEF_W = 30;
    const KEYSIG_W = Math.abs(fifths) * 9 + (fifths !== 0 ? 8 : 0);
    const TIMESIG_W = 20;
    const SYSTEM_W = 960;

    const stepToTrebleY = (step) => TREBLE_TOP_Y + (38 - step) * STEP_Y;
    const stepToBassY   = (step) => BASS_TOP_Y + (26 - step) * STEP_Y;

    const bars = song.bars;
    const totalSystems = Math.ceil(bars.length / barsPerSystem);

    for (let sysIdx = 0; sysIdx < totalSystems; sysIdx++) {
      const startBar = sysIdx * barsPerSystem;
      const sysBars = bars.slice(startBar, startBar + barsPerSystem);
      const isFirstSys = sysIdx === 0;
      const headerW = LEFT_PAD + CLEF_W + KEYSIG_W + (isFirstSys ? TIMESIG_W : 6);
      const availW = SYSTEM_W - headerW - 14;
      const barW = availW / barsPerSystem;

      const svg = svgEl('svg', {
        viewBox: `0 0 ${SYSTEM_W} ${SYSTEM_H}`,
        class: 'w-full h-auto block select-none staff-system-svg',
      });

      const ink = 'var(--staff-ink, currentColor)';
      const lineInk = 'var(--staff-line, rgba(148,163,184,0.45))';
      const chordInk = 'var(--accent-primary, #1a73e8)';

      // 1. Draw 5 staff lines for Treble & Bass across the actual number of bars in this system
      const endX = headerW + sysBars.length * barW;
      for (let i = 0; i < 5; i++) {
        const ty = TREBLE_TOP_Y + i * STEP_Y * 2;
        const by = BASS_TOP_Y + i * STEP_Y * 2;
        svg.appendChild(svgEl('line', { x1: LEFT_PAD, y1: ty, x2: endX, y2: ty, stroke: lineInk, 'stroke-width': 1 }));
        svg.appendChild(svgEl('line', { x1: LEFT_PAD, y1: by, x2: endX, y2: by, stroke: lineInk, 'stroke-width': 1 }));
      }

      // 2. Left system barline + Grand Staff brace
      svg.appendChild(svgEl('line', {
        x1: LEFT_PAD, y1: TREBLE_TOP_Y,
        x2: LEFT_PAD, y2: BASS_TOP_Y + STAFF_H,
        stroke: ink, 'stroke-width': 1.6,
      }));
      // Elegant SVG curly brace path
      const braceMidY = (TREBLE_TOP_Y + BASS_TOP_Y + STAFF_H) / 2;
      svg.appendChild(svgEl('path', {
        d: `M ${LEFT_PAD - 3} ${TREBLE_TOP_Y} C ${LEFT_PAD - 13} ${TREBLE_TOP_Y + 18}, ${LEFT_PAD - 4} ${braceMidY - 12}, ${LEFT_PAD - 12} ${braceMidY} C ${LEFT_PAD - 4} ${braceMidY + 12}, ${LEFT_PAD - 13} ${BASS_TOP_Y + STAFF_H - 18}, ${LEFT_PAD - 3} ${BASS_TOP_Y + STAFF_H}`,
        fill: 'none', stroke: ink, 'stroke-width': 1.8, 'stroke-linecap': 'round',
      }));

      // 3. Treble & Bass Clef glyphs
      svg.appendChild(svgEl('text', {
        x: LEFT_PAD + 4, y: TREBLE_TOP_Y + 31,
        'font-size': 44, fill: ink, 'font-family': 'serif',
      }, '𝄞'));
      svg.appendChild(svgEl('text', {
        x: LEFT_PAD + 5, y: BASS_TOP_Y + 29,
        'font-size': 33, fill: ink, 'font-family': 'serif',
      }, '𝄢'));

      // 4. Key Signature sharps/flats on both staves
      if (fifths !== 0) {
        const isSharp = fifths > 0;
        const count = Math.abs(fifths);
        const sym = isSharp ? '♯' : '♭';
        const tSteps = isSharp ? TREBLE_SHARP_STEPS : TREBLE_FLAT_STEPS;
        const bSteps = isSharp ? BASS_SHARP_STEPS : BASS_FLAT_STEPS;
        for (let k = 0; k < count; k++) {
          const kx = LEFT_PAD + CLEF_W + k * 9;
          svg.appendChild(svgEl('text', {
            x: kx, y: stepToTrebleY(tSteps[k]) + 4.5,
            'font-size': 15, fill: ink, 'font-family': 'serif',
          }, sym));
          svg.appendChild(svgEl('text', {
            x: kx, y: stepToBassY(bSteps[k]) + 4.5,
            'font-size': 15, fill: ink, 'font-family': 'serif',
          }, sym));
        }
      }

      // 5. Time signature (4/4) on first system
      if (isFirstSys) {
        const tx = LEFT_PAD + CLEF_W + KEYSIG_W + 4;
        for (const topY of [TREBLE_TOP_Y, BASS_TOP_Y]) {
          svg.appendChild(svgEl('text', { x: tx, y: topY + 15, 'font-size': 17, 'font-weight': '700', fill: ink, 'font-family': 'Georgia, serif' }, '4'));
          svg.appendChild(svgEl('text', { x: tx, y: topY + 32, 'font-size': 17, 'font-weight': '700', fill: ink, 'font-family': 'Georgia, serif' }, '4'));
        }
      }

      // 6. Render each measure in this system
      sysBars.forEach((bar, localIdx) => {
        const globalIdx = startBar + localIdx;
        const x0 = headerW + localIdx * barW;
        const isActive = globalIdx === activeBarIdx;
        const isLastBar = globalIdx === bars.length - 1;

        // Interactive measure hitbox & active highlight
        const barGroup = svgEl('g', { class: 'staff-measure-group', style: 'cursor:pointer;' });
        const hitRect = svgEl('rect', {
          x: x0 + 1, y: 14, width: barW - 2, height: SYSTEM_H - 22, rx: 6,
          fill: isActive ? 'var(--accent-soft, rgba(26,115,232,0.10))' : 'transparent',
          stroke: isActive ? 'var(--accent-primary, #1a73e8)' : 'none',
          'stroke-width': isActive ? 1.2 : 0,
        });
        barGroup.appendChild(hitRect);
        if (onBarClick) {
          barGroup.addEventListener('click', () => onBarClick(globalIdx));
        }

        // Section label on first bar of a new section
        const prevBar = globalIdx > 0 ? bars[globalIdx - 1] : null;
        if (!prevBar || prevBar.section !== bar.section) {
          barGroup.appendChild(svgEl('text', {
            x: x0 + 6, y: 12,
            'font-size': 10, 'font-weight': '700', fill: 'var(--text-muted, #71717a)',
            'font-family': 'Inter, system-ui, sans-serif',
          }, bar.section || ''));
        }

        // Measure number + Chord symbol above Treble staff
        barGroup.appendChild(svgEl('text', {
          x: x0 + 6, y: 26,
          'font-size': 9.5, fill: 'var(--text-muted, #71717a)', 'font-family': 'JetBrains Mono, monospace',
        }, String(bar.barNumber || globalIdx + 1)));

        const chordText = formatChord(bar.chord || '');
        if (chordText) {
          barGroup.appendChild(svgEl('text', {
            x: x0 + 26, y: 26,
            'font-size': 11.5, 'font-weight': '700', fill: chordInk,
            'font-family': 'JetBrains Mono, monospace',
          }, chordText));
        }

        // Helper to draw a hand's events (RH on Treble, LH on Bass)
        const drawHand = (events, isTreble) => {
          const stepToY = isTreble ? stepToTrebleY : stepToBassY;
          const minLineStep = isTreble ? 30 : 18;
          const maxLineStep = isTreble ? 38 : 26;
          const midStep = isTreble ? 34 : 22;
          const handColor = isTreble ? 'var(--staff-rh, currentColor)' : 'var(--staff-lh, currentColor)';

          // Track active accidentals within the measure
          const barAcc = { ...keyAccMap };

          if (!events || events.length === 0) {
            // Whole-bar rest hanging from 4th line
            const restY = isTreble ? TREBLE_TOP_Y + STEP_Y * 2 : BASS_TOP_Y + STEP_Y * 2;
            barGroup.appendChild(svgEl('rect', {
              x: x0 + barW * 0.46, y: restY, width: 11, height: 4.5, fill: ink, opacity: 0.7,
            }));
            return;
          }

          const innerPad = 14;
          const usableW = barW - innerPad * 2;

          events.forEach(ev => {
            const notes = getItemNotes(ev);
            const spelled = notes
              .map(n => parseSpelledNote(n, preferSharps))
              .filter(Boolean)
              .sort((a, b) => a.step - b.step);
            if (!spelled.length) return;

            const beat = Math.max(0, Math.min(7, ev.beat || 0));
            const dur = Math.max(1, Math.min(8, ev.dur || 1));
            const cx = x0 + innerPad + (beat / 8) * usableW + 8;

            const isHollow = dur >= 4;
            const hasStem = dur < 8;
            const isDotted = dur === 3 || dur === 6;
            const hasFlag = dur === 1;

            // Stem direction: average step >= midStep -> stem down, else stem up
            const avgStep = spelled.reduce((a, s) => a + s.step, 0) / spelled.length;
            const stemUp = avgStep < midStep;

            // Draw ledger lines for extreme notes
            const lowStep = spelled[0].step;
            const highStep = spelled[spelled.length - 1].step;
            for (let s = minLineStep - 2; s >= lowStep; s -= 2) {
              const ly = stepToY(s);
              barGroup.appendChild(svgEl('line', {
                x1: cx - 7.5, y1: ly, x2: cx + 7.5, y2: ly, stroke: lineInk, 'stroke-width': 1,
              }));
            }
            for (let s = maxLineStep + 2; s <= highStep; s += 2) {
              const ly = stepToY(s);
              barGroup.appendChild(svgEl('line', {
                x1: cx - 7.5, y1: ly, x2: cx + 7.5, y2: ly, stroke: lineInk, 'stroke-width': 1,
              }));
            }

            // Draw noteheads (offset by +7px if adjacent 2nd interval)
            let prevStep = -999;
            spelled.forEach((sp, nIdx) => {
              const ny = stepToY(sp.step);
              const isSecond = (sp.step - prevStep) === 1;
              const nx = isSecond ? cx + (stemUp ? 7.5 : -7.5) : cx;
              prevStep = sp.step;

              // Accidental glyph if different from active measure/key signature
              const keyKey = `${sp.letter}${sp.octave}`;
              const expected = barAcc[keyKey] !== undefined ? barAcc[keyKey] : barAcc[sp.letter];
              if (sp.acc !== expected) {
                const glyph = sp.acc === '#' ? '♯' : sp.acc === 'b' ? '♭' : '♮';
                barGroup.appendChild(svgEl('text', {
                  x: nx - 13.5, y: ny + 4,
                  'font-size': 13, fill: handColor, 'font-family': 'serif',
                }, glyph));
                barAcc[keyKey] = sp.acc;
              }

              // Slightly tilted oval notehead
              barGroup.appendChild(svgEl('ellipse', {
                cx: nx, cy: ny, rx: 4.7, ry: 3.4,
                transform: `rotate(-18 ${nx} ${ny})`,
                fill: isHollow ? 'var(--bg-surface, #ffffff)' : handColor,
                stroke: handColor,
                'stroke-width': isHollow ? 1.5 : 0.6,
              }));

              if (isDotted) {
                barGroup.appendChild(svgEl('circle', {
                  cx: nx + 8, cy: ny - (sp.step % 2 === 0 ? 1.5 : 0), r: 1.5, fill: handColor,
                }));
              }
            });

            // Draw stem & eighth-note flag
            if (hasStem) {
              const topY = stepToY(highStep);
              const botY = stepToY(lowStep);
              const stemX = stemUp ? cx + 4.2 : cx - 4.2;
              const stemY1 = stemUp ? botY : topY;
              const stemY2 = stemUp ? topY - 24 : botY + 24;

              barGroup.appendChild(svgEl('line', {
                x1: stemX, y1: stemY1, x2: stemX, y2: stemY2,
                stroke: handColor, 'stroke-width': 1.25,
              }));

              if (hasFlag) {
                const flagPath = stemUp
                  ? `M ${stemX} ${stemY2} C ${stemX + 6} ${stemY2 + 4}, ${stemX + 8} ${stemY2 + 10}, ${stemX + 3} ${stemY2 + 15}`
                  : `M ${stemX} ${stemY2} C ${stemX + 6} ${stemY2 - 4}, ${stemX + 8} ${stemY2 - 10}, ${stemX + 3} ${stemY2 - 15}`;
                barGroup.appendChild(svgEl('path', {
                  d: flagPath, fill: 'none', stroke: handColor, 'stroke-width': 1.4, 'stroke-linecap': 'round',
                }));
              }
            }
          });
        };

        drawHand(bar.rh, true);
        drawHand(bar.lh, false);

        // Right barline (double final barline on last measure of song)
        const rx = x0 + barW;
        if (isLastBar) {
          barGroup.appendChild(svgEl('line', { x1: rx - 4, y1: TREBLE_TOP_Y, x2: rx - 4, y2: BASS_TOP_Y + STAFF_H, stroke: ink, 'stroke-width': 1 }));
          barGroup.appendChild(svgEl('line', { x1: rx, y1: TREBLE_TOP_Y, x2: rx, y2: BASS_TOP_Y + STAFF_H, stroke: ink, 'stroke-width': 3 }));
        } else {
          barGroup.appendChild(svgEl('line', { x1: rx, y1: TREBLE_TOP_Y, x2: rx, y2: BASS_TOP_Y + STAFF_H, stroke: lineInk, 'stroke-width': 1.1 }));
        }

        svg.appendChild(barGroup);
      });

      const sysCard = document.createElement('div');
      sysCard.className = 'ws-card rounded-xl px-2 py-1 overflow-x-auto';
      sysCard.appendChild(svg);
      containerEl.appendChild(sysCard);
    }
  }

  PianoStudio.staffRenderer = {
    renderGrandStaffScore,
  };
})(window);
