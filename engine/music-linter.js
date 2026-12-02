(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  function laneToCompactStr(items) {
    const { getItemNotes } = PianoStudio.theory;
    const sorted = [...(items || [])].sort((a, b) => (a.beat || 0) - (b.beat || 0));
    if (!sorted.length) return '-';
    return sorted.map(it => {
      const ns = getItemNotes(it);
      if (!ns.length) return '';
      return `${it.beat || 0}:${ns.join('+')}/${it.dur || 1}`;
    }).filter(Boolean).join(' ');
  }

  function renderCompactScore(bars) {
    const lines = [];
    lines.push('BAR  SECTION        CHORD          ROLE     LH EVENTS                         RH EVENTS');
    lines.push('---  -------------  -------------  -------  --------------------------------  --------------------------------');
    (bars || []).forEach((b, idx) => {
      const num = String(b.barNumber || idx + 1).padStart(3, ' ');
      const sec = String(b.section || '').slice(0, 13).padEnd(13, ' ');
      const ch = String(b.chord || '').slice(0, 13).padEnd(13, ' ');
      const role = String(b.rhRole || 'melody').slice(0, 7).padEnd(7, ' ');
      const lh = laneToCompactStr(b.lh).padEnd(32, ' ');
      const rh = laneToCompactStr(b.rh);
      lines.push(`${num}  ${sec}  ${ch}  ${role}  ${lh}  ${rh}`);
    });
    return lines.join('\n');
  }

  /**
   * Deterministic Role-Aware Music Linter & Observability Engine.
   * Supports sub-bar chords ("C | G") and skips false-positive monotone checks on comping pads.
   */
  function lintBars(bars, song) {
    const { parseNote, parseChordSymbol, getChordSemitones, getItemNotes } = PianoStudio.theory;
    const list = Array.isArray(bars) ? bars : [];

    let lhChecked = 0;
    let bassMatched = 0;
    const bassMismatchBars = [];
    const minorClashBars = [];
    const melodyClashBars = [];
    const handSpanBars = [];
    const monotoneCollapseBars = [];

    let prevRhTop = null;
    let jumpSum = 0;
    let jumpCount = 0;

    list.forEach((bar, idx) => {
      const barNum = bar.barNumber || (idx + 1);
      const chordParts = String(bar.chord || '').split('|').map(s => s.trim()).filter(Boolean);
      const primaryChord = chordParts[0] || bar.chord;
      const secondaryChord = chordParts[1] || primaryChord;
      const parsed1 = parseChordSymbol(primaryChord);
      const parsed2 = parseChordSymbol(secondaryChord);
      const lh = Array.isArray(bar.lh) ? bar.lh : [];
      const rh = Array.isArray(bar.rh) ? bar.rh : [];
      const isComping = bar.rhRole === 'comping';

      // 1. Bass-to-Chord Match (beat 0 against primary chord; if sub-bar, beat 4 against secondary chord)
      if (parsed1 && lh.length > 0 && !bar.isRolledEnd) {
        lhChecked++;
        const firstLh = [...lh].sort((a, b) => (a.beat || 0) - (b.beat || 0))[0];
        const firstNotes = getItemNotes(firstLh);
        if (firstNotes.length > 0) {
          const midis = firstNotes.map(n => parseNote(n).midi).sort((a, b) => a - b);
          const lowestSemi = ((midis[0] % 12) + 12) % 12;
          if (lowestSemi === parsed1.bassSemi) {
            bassMatched++;
          } else {
            bassMismatchBars.push({
              bar: barNum,
              chord: primaryChord,
              got: firstNotes[0],
              expected: parsed1.bass,
            });
          }
        }
      }

      // 2. Minor Chord Major-3rd Clash in LH
      const checkMinorHalf = (parsed, bStart, bEnd, chName) => {
        if (!parsed || !parsed.isMinor || parsed.isSlash) return false;
        const maj3 = (parsed.rootSemi + 4) % 12;
        for (const it of lh) {
          const b = it.beat || 0;
          if (b < bStart || b >= bEnd) continue;
          for (const n of getItemNotes(it)) {
            if (((parseNote(n).semitone % 12) + 12) % 12 === maj3) {
              minorClashBars.push({ bar: barNum, chord: chName, note: n });
              return true;
            }
          }
        }
        return false;
      };
      if (chordParts.length >= 2) {
        checkMinorHalf(parsed1, 0, 4, primaryChord);
        checkMinorHalf(parsed2, 4, 8, secondaryChord);
      } else {
        checkMinorHalf(parsed1, 0, 8, primaryChord);
      }

      // 3. Hand-Span Ergonomics (> 16 semitones / major 10th simultaneously in one hand)
      const checkSpan = (lane, handLabel) => {
        for (const it of lane) {
          const ns = getItemNotes(it);
          if (ns.length >= 2) {
            const ms = ns.map(n => parseNote(n).midi).sort((a, b) => a - b);
            const span = ms[ms.length - 1] - ms[0];
            if (span > 16) {
              handSpanBars.push({ bar: barNum, hand: handLabel, notes: ns.join('+'), span });
              break;
            }
          }
        }
      };
      checkSpan(lh, 'LH');
      checkSpan(rh, 'RH');

      // 4. Melody-to-Chord Strong-Beat Harsh Clash (minor 2nd against active chord core triad)
      if (!isComping && rh.length > 0) {
        let barClash = null;
        for (const it of rh) {
          const b = it.beat || 0;
          const isStrongOrHeld = (b % 2 === 0) && ((it.dur || 1) >= 2);
          if (!isStrongOrHeld) continue;
          const activeChord = (chordParts.length >= 2 && b >= 4) ? secondaryChord : primaryChord;
          const chordSemis = getChordSemitones(activeChord, song);
          if (chordSemis.length < 3) continue;
          const coreTriad = chordSemis.slice(0, 3);
          const ns = getItemNotes(it);
          if (!ns.length) continue;
          const topNote = ns[ns.length - 1];
          const topSemi = parseNote(topNote).semitone;
          if (chordSemis.includes(topSemi)) continue;
          const clashesCore = coreTriad.some(cs => ((topSemi - cs + 12) % 12) === 1);
          if (clashesCore) {
            barClash = { bar: barNum, chord: activeChord, note: topNote, beat: b };
            break;
          }
        }
        if (barClash) melodyClashBars.push(barClash);
      }

      // 5. Voice-Leading Smoothness & 6. Monotone Collapse (melody role only!)
      if (rh.length > 0) {
        const sortedRh = [...rh].sort((a, b) => (a.beat || 0) - (b.beat || 0));
        const topMidis = sortedRh
          .map(it => getItemNotes(it))
          .filter(ns => ns.length > 0)
          .map(ns => parseNote(ns[ns.length - 1]).midi);

        if (topMidis.length > 0) {
          if (prevRhTop !== null) {
            jumpSum += Math.abs(topMidis[0] - prevRhTop);
            jumpCount++;
          }
          prevRhTop = topMidis[topMidis.length - 1];

          if (!isComping && topMidis.length >= 6) {
            let maxRun = 1;
            let curRun = 1;
            for (let k = 1; k < topMidis.length; k++) {
              if (topMidis[k] === topMidis[k - 1]) {
                curRun++;
                if (curRun > maxRun) maxRun = curRun;
              } else {
                curRun = 1;
              }
            }
            if (maxRun >= 6) {
              monotoneCollapseBars.push({ bar: barNum, repeatCount: maxRun });
            }
          }
        }
      }
    });

    const bassMatchRate = lhChecked > 0 ? Math.round((bassMatched / lhChecked) * 100) : 100;
    const avgVoiceLeadingJump = jumpCount > 0 ? Number((jumpSum / jumpCount).toFixed(1)) : 0;

    let score = 100;
    score -= Math.min(40, Math.round((100 - bassMatchRate) * 0.6));
    score -= Math.min(25, minorClashBars.length * 8);
    score -= Math.min(20, melodyClashBars.length * 2.5);
    score -= Math.min(15, handSpanBars.length * 4);
    score -= Math.min(10, monotoneCollapseBars.length * 2);
    score = Math.max(0, Math.min(100, Math.round(score)));

    const grade = score >= 95 ? 'S' : score >= 85 ? 'A' : score >= 70 ? 'B' : 'C';

    return {
      totalBars: list.length,
      bassMatchRate,
      bassMismatchCount: bassMismatchBars.length,
      bassMismatchBars: bassMismatchBars.slice(0, 12),
      minorClashCount: minorClashBars.length,
      minorClashBars: minorClashBars.slice(0, 12),
      melodyClashCount: melodyClashBars.length,
      melodyClashBars: melodyClashBars.slice(0, 12),
      handSpanViolations: handSpanBars.length,
      handSpanBars: handSpanBars.slice(0, 12),
      monotoneCollapseCount: monotoneCollapseBars.length,
      monotoneCollapseBars: monotoneCollapseBars.slice(0, 12),
      avgVoiceLeadingJump,
      healthScore: score,
      grade,
    };
  }

  function buildSongObservabilityReport(song, turns) {
    const versions = (turns || []).map((t, idx) => {
      const bars = (t.snapshot && t.snapshot.bars) || (song && song.bars) || [];
      const lint = lintBars(bars, song);
      const trace = t.trace || null;
      return {
        index: idx,
        id: t.id || `v${idx + 1}`,
        label: t.timestamp || t.id || `v${idx + 1}`,
        bpm: (t.snapshot && t.snapshot.bpm) || (song && song.bpm) || 72,
        tags: t.tags || [],
        source: trace ? (trace.model || 'deepseek') : (idx === 0 ? 'original-midi' : 'authored/local'),
        latencyMs: trace ? trace.latencyMs : null,
        repaired: trace ? !!trace.repaired : false,
        rawPatch: trace ? trace.rawPatch : null,
        renderedScore: renderCompactScore(bars),
        lint,
      };
    });

    const avgScore = versions.length
      ? Math.round(versions.reduce((s, v) => s + v.lint.healthScore, 0) / versions.length)
      : 0;

    return {
      generatedAt: new Date().toISOString(),
      songId: song && song.id,
      songTitle: song && song.title,
      keySignature: song && song.keySignature && song.keySignature.label,
      totalBars: song && song.bars ? song.bars.length : 0,
      avgHealthScore: avgScore,
      versions,
    };
  }

  function formatReportAsMarkdown(report) {
    const lines = [];
    lines.push(`# Music Compiler Observability Report — ${report.songTitle}`);
    lines.push(`- Key: ${report.keySignature || 'Unknown'} | Bars: ${report.totalBars} | Avg Health Score: **${report.avgHealthScore}/100**`);
    lines.push(`- Generated: ${report.generatedAt}`);
    lines.push('');
    lines.push('| Ver | Label | Source | BPM | Score | Bass Match | Minor Clash | Melody Clash | Span Viol | VL Jump |');
    lines.push('|---|---|---|---|---:|---:|---:|---:|---:|---:|');
    for (const v of report.versions) {
      const l = v.lint;
      const lat = v.latencyMs != null ? ` (${(v.latencyMs / 1000).toFixed(1)}s)` : '';
      lines.push(`| ${v.id} | ${v.label} | ${v.source}${lat} | ${v.bpm} | **${l.grade} (${l.healthScore})** | ${l.bassMatchRate}% | ${l.minorClashCount} | ${l.melodyClashCount} | ${l.handSpanViolations} | ${l.avgVoiceLeadingJump} |`);
    }
    lines.push('');
    lines.push('## Diagnostics, Raw MusicIR/Ops Trace & Full Rendered Bars');
    for (const v of report.versions) {
      const l = v.lint;
      lines.push(`### ${v.id} · ${v.label} (${l.grade} ${l.healthScore} · ${v.bpm} BPM)`);
      if (l.bassMismatchCount) lines.push(`- Bass Mismatches (${l.bassMismatchCount}): ${l.bassMismatchBars.map(x => `B${x.bar}[${x.chord}: got ${x.got}, exp ${x.expected}]`).join(', ')}`);
      if (l.minorClashCount) lines.push(`- Minor 3rd Clashes (${l.minorClashCount}): ${l.minorClashBars.map(x => `B${x.bar}[${x.chord}: ${x.note}]`).join(', ')}`);
      if (l.melodyClashCount) lines.push(`- Strong-Beat Melody Clashes (${l.melodyClashCount}): ${l.melodyClashBars.map(x => `B${x.bar}[${x.chord}: ${x.note}@${x.beat}]`).join(', ')}`);
      if (l.handSpanViolations) lines.push(`- Hand Span > 10th (${l.handSpanViolations}): ${l.handSpanBars.map(x => `B${x.bar}[${x.hand}:${x.notes}=${x.span}st]`).join(', ')}`);
      if (l.monotoneCollapseCount) lines.push(`- Monotone Collapse (${l.monotoneCollapseCount}): ${l.monotoneCollapseBars.map(x => `B${x.bar}(x${x.repeatCount})`).join(', ')}`);
      if (v.rawPatch) {
        const payload = v.rawPatch.ir ? { ir: v.rawPatch.ir } : { ops: v.rawPatch.ops };
        lines.push('```json');
        lines.push(JSON.stringify(payload, null, 2));
        lines.push('```');
      }
      lines.push('```text');
      lines.push(v.renderedScore);
      lines.push('```');
      lines.push('');
    }
    return lines.join('\n');
  }

  PianoStudio.linter = {
    renderCompactScore,
    lintBars,
    buildSongObservabilityReport,
    formatReportAsMarkdown,
  };
})(window);
