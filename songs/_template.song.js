(function (global) {
  'use strict';

  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  const { arp3, arp4, bassHold, oct, chord } = PianoStudio.helpers;

  /**
   * STARTER TEMPLATE — Fork/derive a new piano roll in < 2 minutes!
   * Or run: node scripts/new-song.mjs my-song-id "My Song Title"
   *
   * Beat grid per bar: 8 eighth-note slots (0 = Beat 1, 1 = 1&, 2 = 2, ..., 7 = 4&).
   * Single note:  { note: 'G4', beat: 0, dur: 2, motion: '↑' }
   * Chord/Octave: { notes: ['D5', 'F5'], beat: 0, dur: 2, motion: '↑' }
   *               or oct('B4', 0, 2, '↑') / chord(['D5', 'F5'], 0, 2, '↑')
   */
  PianoStudio.registerSong({
    id: '__SONG_ID__',
    title: '__SONG_TITLE__',
    subtitle: '',
    artist: 'My Practice Arrangement',
    bpm: 76,
    defaultJianpu: false,
    keyboardRange: ['C2', 'C6'],
    keySignature: {
      tonic: 'C',
      preferSharps: false,
      label: 'C Major · All White Keys',
      colorShiftLabel: '✦ Color Shift',
      blackKeys: [],
      borrowedNotes: [],
      scaleNotes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    },
    chordTones: {
      'C':  ['C', 'E', 'G'],
      'G':  ['G', 'B', 'D'],
      'Am': ['A', 'C', 'E'],
      'F':  ['F', 'A', 'C'],
    },
    bars: [
      {
        section: 'Intro',
        barNumber: 1,
        chord: 'C',
        dynamic: 'mp',
        pedal: 'clean-bar',
        cue: 'Bar 1 — Steady left-hand arpeggio',
        lh: arp3('C2', 'G2', 'C3'),
        rh: [
          { note: 'E4', beat: 0, dur: 2, motion: '•' },
          { note: 'G4', beat: 2, dur: 2, motion: '↑' },
          { note: 'C5', beat: 4, dur: 4, motion: '↑' },
        ],
      },
      {
        section: 'Intro',
        barNumber: 2,
        chord: 'G',
        dynamic: 'mp',
        pedal: 'clean-bar',
        cue: 'Bar 2 — Step down to G',
        lh: arp3('G2', 'D3', 'G3'),
        rh: [
          { note: 'B4', beat: 0, dur: 2, motion: '↓' },
          { note: 'A4', beat: 2, dur: 2, motion: '↓' },
          { note: 'G4', beat: 4, dur: 4, motion: '↓' },
        ],
      },
      {
        section: 'Chorus',
        barNumber: 3,
        chord: 'Am',
        dynamic: 'mf',
        pedal: 'clean-bar',
        cue: 'Bar 3 — Try octaves or dyads with oct() / chord()',
        lh: arp4('A2', 'E3', 'A3'),
        rh: [
          oct('C5', 0, 4, '↑'),
          chord(['E5', 'C6'], 4, 4, '↑'),
        ],
      },
      {
        section: 'Chorus',
        barNumber: 4,
        chord: 'F',
        dynamic: 'p',
        pedal: 'hold',
        ritFactor: 0.7,
        isRolledEnd: true,
        cue: 'Bar 4 — Gentle resolution',
        lh: bassHold('F2'),
        rh: [
          chord(['A4', 'C5', 'F5'], 0, 8, '↓'),
        ],
      },
    ],
  });
})(window);
