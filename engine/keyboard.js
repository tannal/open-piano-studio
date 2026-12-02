(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  class PianoKeyboardView {
    constructor(containerEl, onKeyDown) {
      this.container = containerEl;
      this.onKeyDown = onKeyDown;
      this.keyElements = new Map(); // midi -> { el, noteStr, pitchClass, octave, isBlack, midi }
      this.song = null;
      this.showJianpu = false;
    }

    build(song, showJianpu = false) {
      const {
        parseNote,
        midiToNote,
        formatDisplayNote,
        BLACK_SEMITONES,
        pitchClassToSemitone,
        getJianpuDegree,
      } = PianoStudio.theory;

      this.song = song;
      this.showJianpu = showJianpu;
      this.container.innerHTML = '';
      this.keyElements.clear();

      const range = (song && song.keyboardRange) || ['C2', 'F5'];
      const minMidi = parseNote(range[0]).midi;
      const maxMidi = parseNote(range[1]).midi;
      const preferSharps = !!(song && song.keySignature && song.keySignature.preferSharps);

      const keySigBlackSemis = new Set(
        ((song && song.keySignature && song.keySignature.blackKeys) || []).map(pitchClassToSemitone)
      );
      const borrowedSemis = new Set(
        ((song && song.keySignature && song.keySignature.borrowedNotes) || []).map(pitchClassToSemitone)
      );
      const tonic = (song && song.keySignature && song.keySignature.tonic) || 'C';

      const whiteSpecs = [];
      const blackSpecs = [];

      let whiteIndex = 0;
      for (let midi = minMidi; midi <= maxMidi; midi++) {
        const noteStr = midiToNote(midi, preferSharps);
        const { pitchClass, octave, semitone } = parseNote(noteStr);
        const isBlack = BLACK_SEMITONES.has(semitone);
        if (!isBlack) {
          whiteSpecs.push({ midi, noteStr, pitchClass, octave, semitone, whiteIndex });
          whiteIndex++;
        } else {
          blackSpecs.push({ midi, noteStr, pitchClass, octave, semitone, afterWhiteIndex: whiteIndex - 1 });
        }
      }

      const totalWhites = Math.max(1, whiteSpecs.length);
      const whiteWidthPct = 100 / totalWhites;

      // Render white keys
      whiteSpecs.forEach(spec => {
        const el = document.createElement('button');
        el.type = 'button';
        el.dataset.note = spec.noteStr;
        el.dataset.midi = String(spec.midi);
        el.className = 'piano-white-key absolute top-0 bottom-0 flex flex-col items-center justify-end pb-1.5 cursor-pointer focus:outline-none';
        el.style.left = `${spec.whiteIndex * whiteWidthPct}%`;
        el.style.width = `${whiteWidthPct}%`;

        const jianpuDeg = getJianpuDegree(spec.midi, tonic);
        if (this.showJianpu && jianpuDeg) {
          const jEl = document.createElement('span');
          jEl.className = 'jianpu-label text-[10px] font-mono font-bold text-slate-500/90 pointer-events-none leading-none mb-0.5';
          jEl.textContent = jianpuDeg;
          el.appendChild(jEl);
        }

        const label = document.createElement('span');
        label.className = 'key-label text-[10px] font-mono font-bold pointer-events-none transition-colors ' +
          (spec.pitchClass === 'C' ? 'text-slate-500' : 'text-slate-400/70');
        label.textContent = spec.pitchClass === 'C' ? `C${spec.octave}` : '';
        el.appendChild(label);

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (this.onKeyDown) this.onKeyDown(spec.noteStr);
        });

        this.container.appendChild(el);
        this.keyElements.set(spec.midi, { el, ...spec, isBlack: false, keySigBlackSemis, tonic });
      });

      // Render black keys
      const blackWidthPct = whiteWidthPct * 0.64;
      blackSpecs.forEach(spec => {
        if (spec.afterWhiteIndex < 0) return;
        const el = document.createElement('button');
        el.type = 'button';
        el.dataset.note = spec.noteStr;
        el.dataset.midi = String(spec.midi);
        el.className = 'piano-black-key absolute top-0 h-[62%] z-20 flex flex-col items-center justify-end pb-1.5 cursor-pointer focus:outline-none';
        el.style.left = `${(spec.afterWhiteIndex + 1) * whiteWidthPct - blackWidthPct / 2}%`;
        el.style.width = `${blackWidthPct}%`;

        if (keySigBlackSemis.has(spec.semitone)) {
          const dot = document.createElement('span');
          dot.className = 'landmark-dot w-2 h-2 rounded-full bg-violet-400/90 ring-2 ring-violet-400/30 mb-1 pointer-events-none';
          el.appendChild(dot);
        } else if (borrowedSemis.has(spec.semitone)) {
          const dot = document.createElement('span');
          dot.className = 'borrowed-dot hidden w-2 h-2 rounded-full bg-fuchsia-400 ring-2 ring-fuchsia-400/40 mb-1 pointer-events-none';
          el.appendChild(dot);
        }

        const jianpuDeg = getJianpuDegree(spec.midi, tonic);
        const label = document.createElement('span');
        label.className = 'key-label text-[9px] font-mono font-bold text-slate-300/80 pointer-events-none';
        label.textContent = this.showJianpu && jianpuDeg
          ? jianpuDeg
          : (keySigBlackSemis.has(spec.semitone) ? formatDisplayNote(spec.pitchClass) : '');
        el.appendChild(label);

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (this.onKeyDown) this.onKeyDown(spec.noteStr);
        });

        this.container.appendChild(el);
        this.keyElements.set(spec.midi, { el, ...spec, isBlack: true, keySigBlackSemis, tonic });
      });
    }

    flashNote(noteStr, activeLhMidis, activeRhMidis) {
      const { parseNote } = PianoStudio.theory;
      const { midi } = parseNote(noteStr);
      const entry = this.keyElements.get(midi);
      if (!entry) return;
      entry.el.classList.add('active-rh');
      setTimeout(() => {
        if (!activeRhMidis.has(midi) && !activeLhMidis.has(midi)) {
          entry.el.classList.remove('active-rh');
        }
      }, 280);
    }

    updateHighlights(activeLhMidis, activeRhMidis, isColorShift = false, strikeMidis = null) {
      const { formatDisplayNote, getJianpuDegree } = PianoStudio.theory;

      this.container.querySelectorAll('.borrowed-dot').forEach(dot => {
        dot.classList.toggle('hidden', !isColorShift);
      });

      this.keyElements.forEach((spec, midi) => {
        const lhOn = activeLhMidis.has(midi);
        const rhOn = activeRhMidis.has(midi);
        const isFreshStrike = !!(strikeMidis && strikeMidis.has(midi));
        const el = spec.el;
        el.classList.remove('active-lh', 'active-rh', 'active-both', 'key-strike');

        if (isFreshStrike && (lhOn || rhOn)) {
          void el.offsetWidth; // force reflow so repeated identical chords visibly lift & re-press!
          el.classList.add('key-strike');
        }

        const label = el.querySelector('.key-label');
        if (lhOn && rhOn) {
          el.classList.add('active-both');
          if (label) {
            label.textContent = formatDisplayNote(spec.noteStr);
            label.className = 'key-label text-[9px] font-mono font-extrabold text-slate-950 pointer-events-none';
          }
        } else if (lhOn) {
          el.classList.add('active-lh');
          if (label) {
            label.textContent = formatDisplayNote(spec.noteStr);
            label.className = 'key-label text-[9px] font-mono font-extrabold text-slate-950 pointer-events-none';
          }
        } else if (rhOn) {
          el.classList.add('active-rh');
          if (label) {
            label.textContent = formatDisplayNote(spec.noteStr);
            label.className = 'key-label text-[9px] font-mono font-extrabold text-slate-950 pointer-events-none';
          }
        } else if (label) {
          if (spec.isBlack) {
            const jianpuDeg = getJianpuDegree(midi, spec.tonic);
            label.textContent = this.showJianpu && jianpuDeg
              ? jianpuDeg
              : (spec.keySigBlackSemis.has(spec.semitone) ? formatDisplayNote(spec.pitchClass) : '');
            label.className = 'key-label text-[9px] font-mono font-bold text-slate-300/80 pointer-events-none';
          } else {
            label.textContent = spec.pitchClass === 'C' ? `C${spec.octave}` : '';
            label.className = 'key-label text-[10px] font-mono font-bold pointer-events-none ' +
              (spec.pitchClass === 'C' ? 'text-slate-500' : 'text-slate-400/70');
          }
        }
      });
    }
  }

  PianoStudio.PianoKeyboardView = PianoKeyboardView;
})(window);
