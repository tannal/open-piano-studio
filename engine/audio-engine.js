(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});

  class GrandPianoEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.convolver = null;
      this.dryGain = null;
      this.wetGain = null;
      this.activeVoices = [];
      this.sustainEnabled = true;
      this.stemEnabled = { piano: true, strings: true, guitar: true, bass: true, drums: true };
      this.stemGains = {};
      this._noiseBuf = null;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        return;
      }
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master bus with gentle compression to prevent clipping on rich chords
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.2;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.78;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.84;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.22;

      // Algorithmic warm studio reverb impulse response
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this._createReverbImpulse(2.1, 2.8);

      this.dryGain.connect(compressor);
      this.wetGain.connect(this.convolver);
      this.convolver.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Independent per-instrument mixer buses (simultaneous & independently mutable)
      const defaults = { piano: 1.0, strings: 0.42, guitar: 0.62, bass: 0.72, drums: 0.58 };
      Object.entries(defaults).forEach(([stem, vol]) => {
        const g = this.ctx.createGain();
        g.gain.value = this.stemEnabled[stem] ? vol : 0;
        g.connect(this.dryGain);
        if (stem !== 'bass' && stem !== 'drums') g.connect(this.wetGain);
        this.stemGains[stem] = { node: g, defaultVol: vol };
      });
    }

    setStemEnabled(stem, enabled) {
      this.stemEnabled[stem] = !!enabled;
      const entry = this.stemGains[stem];
      if (entry && this.ctx) {
        entry.node.gain.setTargetAtTime(enabled ? entry.defaultVol : 0, this.ctx.currentTime, 0.02);
      }
    }

    _getNoiseBuffer() {
      if (this._noiseBuf) return this._noiseBuf;
      const rate = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, Math.floor(rate * 0.5), rate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this._noiseBuf = buf;
      return buf;
    }

    _createReverbImpulse(duration, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          data[i] = (Math.random() * 2 - 1) * env * 0.55;
        }
      }
      return impulse;
    }

    liftPedal() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.activeVoices.forEach(v => {
        if (v.sustained) {
          try {
            v.gainNode.gain.cancelScheduledValues(now);
            v.gainNode.gain.setValueAtTime(Math.max(v.gainNode.gain.value, 0.0001), now);
            v.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
            v.oscNodes.forEach(o => o.stop(now + 0.18));
          } catch (e) {}
          v.sustained = false;
        }
      });
      this.activeVoices = this.activeVoices.filter(v => v.endTime > now);
    }

    stopAll() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.activeVoices.forEach(v => {
        try {
          v.gainNode.gain.cancelScheduledValues(now);
          v.gainNode.gain.setValueAtTime(Math.max(v.gainNode.gain.value, 0.0001), now);
          v.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
          v.oscNodes.forEach(o => o.stop(now + 0.1));
        } catch (e) {}
      });
      this.activeVoices = [];
    }

    playNotes(noteList, opts = {}) {
      const list = Array.isArray(noteList) ? noteList : [noteList];
      if (list.length === 0) return;
      const scale = 1 / Math.pow(list.length, 0.42);
      const baseVel = opts.velocity !== undefined ? opts.velocity : 0.65;
      const naturalRoll = opts.rollSec !== undefined ? opts.rollSec : (list.length >= 3 ? 0.009 : 0);
      list.forEach((n, idx) => {
        this.playNote(n, {
          ...opts,
          velocity: baseVel * scale,
          delaySec: (opts.delaySec || 0) + idx * naturalRoll,
        });
      });
    }

    playNote(noteStr, { velocity = 0.65, durationSec = 1.1, isLH = false, delaySec = 0 } = {}) {
      this.init();
      const { parseNote, noteToFreq } = PianoStudio.theory;
      const now = this.ctx.currentTime + delaySec;
      const freq = noteToFreq(noteStr);
      const { midi } = parseNote(noteStr);

      // Stereo pan: bass slightly left (-0.35), treble slightly right (+0.35)
      const panValue = Math.max(-0.35, Math.min(0.35, ((midi - 60) / 24) * 0.32));
      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      if (panner) panner.pan.setValueAtTime(panValue, now);

      // Velocity-sensitive warm lowpass filter
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      const peakCutoff = Math.min(7200, freq * (2.6 + velocity * 4.5));
      const restCutoff = Math.min(2600, freq * (1.4 + velocity * 1.4));
      filter.frequency.setValueAtTime(peakCutoff, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(240, restCutoff), now + 0.45);
      filter.Q.value = 0.7;

      const envGain = this.ctx.createGain();
      const peakGain = (isLH ? 0.22 : 0.27) * velocity;
      const holdTime = this.sustainEnabled ? Math.max(durationSec, 2.2) : Math.max(durationSec, 0.35);

      envGain.gain.setValueAtTime(0.0001, now);
      envGain.gain.linearRampToValueAtTime(peakGain, now + 0.009);
      envGain.gain.exponentialRampToValueAtTime(peakGain * 0.48, now + 0.28);
      envGain.gain.exponentialRampToValueAtTime(0.0008, now + holdTime);

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const osc3 = this.ctx.createOscillator();
      const osc4 = this.ctx.createOscillator();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq, now);

      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 2, now);

      osc4.type = 'sine';
      osc4.frequency.setValueAtTime(freq * 3, now);

      const g1 = this.ctx.createGain(); g1.gain.value = 0.62;
      const g2 = this.ctx.createGain(); g2.gain.value = 0.24;
      const g3 = this.ctx.createGain(); g3.gain.value = 0.12;
      const g4 = this.ctx.createGain(); g4.gain.value = 0.04;

      osc1.connect(g1).connect(filter);
      osc2.connect(g2).connect(filter);
      osc3.connect(g3).connect(filter);
      osc4.connect(g4).connect(filter);

      const pianoOut = (this.stemGains.piano && this.stemGains.piano.node) || this.dryGain;
      filter.connect(envGain);
      if (panner) {
        envGain.connect(panner);
        panner.connect(pianoOut);
      } else {
        envGain.connect(pianoOut);
      }

      const stopTime = now + holdTime + 0.05;
      [osc1, osc2, osc3, osc4].forEach(o => {
        o.start(now);
        o.stop(stopTime);
      });

      this.activeVoices.push({
        oscNodes: [osc1, osc2, osc3, osc4],
        gainNode: envGain,
        sustained: this.sustainEnabled,
        endTime: stopTime,
      });

      if (this.activeVoices.length > 64) {
        this.activeVoices = this.activeVoices.filter(v => v.endTime > this.ctx.currentTime);
      }
    }

    /**
     * Independent Multi-Instrument Router: routes 'strings' | 'guitar' | 'bass' | 'piano'
     * into its own dedicated synthesizer & mixer bus simultaneously.
     */
    playInstrumentNotes(inst, noteList, opts = {}) {
      if (!this.stemEnabled[inst]) return;
      if (inst === 'piano') { this.playNotes(noteList, opts); return; }
      const list = Array.isArray(noteList) ? noteList : [noteList];
      if (!list.length) return;
      const scale = 1 / Math.pow(list.length, 0.45);
      const vel = (opts.velocity !== undefined ? opts.velocity : 0.6) * scale;
      list.forEach((n, idx) => {
        const o = { ...opts, velocity: vel, delaySec: (opts.delaySec || 0) + (inst === 'guitar' ? idx * 0.012 : 0) };
        if (inst === 'strings') this.playStringsNote(n, o);
        else if (inst === 'guitar') this.playGuitarNote(n, o);
        else if (inst === 'bass') this.playBassNote(n, o);
      });
    }

    playStringsNote(noteStr, { velocity = 0.5, durationSec = 1.2, delaySec = 0 } = {}) {
      this.init();
      const freq = PianoStudio.theory.noteToFreq(noteStr);
      const now = this.ctx.currentTime + delaySec;
      const out = (this.stemGains.strings && this.stemGains.strings.node) || this.dryGain;

      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      oscA.type = 'sawtooth'; oscA.frequency.setValueAtTime(freq, now); oscA.detune.value = -5;
      oscB.type = 'sawtooth'; oscB.frequency.setValueAtTime(freq, now); oscB.detune.value = 5;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(3400, freq * 3.2), now);
      filter.Q.value = 0.6;

      const env = this.ctx.createGain();
      const peak = 0.11 * velocity;
      const dur = Math.max(0.35, durationSec);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + Math.min(0.14, dur * 0.35));
      env.gain.exponentialRampToValueAtTime(0.0006, now + dur + 0.35);

      oscA.connect(filter); oscB.connect(filter);
      filter.connect(env).connect(out);
      const stopT = now + dur + 0.4;
      oscA.start(now); oscB.start(now);
      oscA.stop(stopT); oscB.stop(stopT);
    }

    playGuitarNote(noteStr, { velocity = 0.6, durationSec = 0.8, delaySec = 0 } = {}) {
      this.init();
      const freq = PianoStudio.theory.noteToFreq(noteStr);
      const now = this.ctx.currentTime + delaySec;
      const out = (this.stemGains.guitar && this.stemGains.guitar.node) || this.dryGain;

      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, now);
      harm.type = 'sawtooth'; harm.frequency.setValueAtTime(freq * 2, now);

      const hGain = this.ctx.createGain(); hGain.gain.value = 0.22;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(5200, freq * 5.5), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.6), now + 0.25);

      const env = this.ctx.createGain();
      const peak = 0.20 * velocity;
      const dur = Math.max(0.28, durationSec);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0008, now + dur + 0.25);

      osc.connect(filter); harm.connect(hGain).connect(filter);
      filter.connect(env).connect(out);
      const stopT = now + dur + 0.3;
      osc.start(now); harm.start(now);
      osc.stop(stopT); harm.stop(stopT);
    }

    playBassNote(noteStr, { velocity = 0.7, durationSec = 0.7, delaySec = 0 } = {}) {
      this.init();
      const freq = PianoStudio.theory.noteToFreq(noteStr);
      const now = this.ctx.currentTime + delaySec;
      const out = (this.stemGains.bass && this.stemGains.bass.node) || this.dryGain;

      const sub = this.ctx.createOscillator();
      const body = this.ctx.createOscillator();
      sub.type = 'sine'; sub.frequency.setValueAtTime(freq, now);
      body.type = 'triangle'; body.frequency.setValueAtTime(freq, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(900, freq * 4.2), now);

      const env = this.ctx.createGain();
      const peak = 0.28 * velocity;
      const dur = Math.max(0.25, durationSec);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0008, now + dur + 0.15);

      sub.connect(filter); body.connect(filter);
      filter.connect(env).connect(out);
      const stopT = now + dur + 0.2;
      sub.start(now); body.start(now);
      sub.stop(stopT); body.stop(stopT);
    }

    playDrumHits(drumMidis, velocity = 0.65) {
      if (!this.stemEnabled.drums) return;
      this.init();
      const now = this.ctx.currentTime;
      const out = (this.stemGains.drums && this.stemGains.drums.node) || this.dryGain;

      (drumMidis || []).forEach(midi => {
        if (midi === 35 || midi === 36) {
          // Kick drum
          const osc = this.ctx.createOscillator();
          const env = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(145, now);
          osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
          env.gain.setValueAtTime(0.42 * velocity, now);
          env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          osc.connect(env).connect(out);
          osc.start(now); osc.stop(now + 0.24);
        } else if (midi === 38 || midi === 40 || midi === 37) {
          // Snare drum
          const src = this.ctx.createBufferSource();
          src.buffer = this._getNoiseBuffer();
          const bp = this.ctx.createBiquadFilter();
          bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 0.8;
          const env = this.ctx.createGain();
          env.gain.setValueAtTime(0.24 * velocity, now);
          env.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          src.connect(bp).connect(env).connect(out);
          src.start(now); src.stop(now + 0.16);
        } else {
          // Hi-Hat / Cymbal / Percussion
          const isOpen = midi === 46 || midi === 49 || midi === 51 || midi === 57;
          const src = this.ctx.createBufferSource();
          src.buffer = this._getNoiseBuffer();
          const hp = this.ctx.createBiquadFilter();
          hp.type = 'highpass'; hp.frequency.value = isOpen ? 5500 : 7500;
          const env = this.ctx.createGain();
          env.gain.setValueAtTime((isOpen ? 0.12 : 0.09) * velocity, now);
          env.gain.exponentialRampToValueAtTime(0.001, now + (isOpen ? 0.26 : 0.06));
          src.connect(hp).connect(env).connect(out);
          src.start(now); src.stop(now + (isOpen ? 0.28 : 0.08));
        }
      });
    }
  }

  PianoStudio.GrandPianoEngine = GrandPianoEngine;
})(window);
