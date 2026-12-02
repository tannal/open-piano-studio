(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "yi-zhi-hen-an-jing",
  "title": "Always Quiet (Original MIDI)",
  "subtitle": "一直很安靜 · 阿桑",
  "artist": "Reproduced from 029_阿桑_一直很安静.mid",
  "theme": "studio-dark",
  "bpm": 78,
  "defaultJianpu": true,
  "keyboardRange": [
    "Eb2",
    "Bb5"
  ],
  "keySignature": {
    "tonic": "Bb",
    "preferSharps": false,
    "label": "B♭ Major · 2 Black Keys: B♭ (1), E♭ (4)",
    "colorShiftLabel": "✦ Expressive Passing Harmony",
    "blackKeys": [
      "Bb",
      "Eb"
    ],
    "borrowedNotes": [],
    "scaleNotes": [
      "Bb",
      "C",
      "D",
      "Eb",
      "F",
      "G",
      "A"
    ]
  },
  "chordTones": {
    "E♭ → F": [
      "Eb",
      "G",
      "Bb",
      "F",
      "A",
      "C"
    ],
    "Gm": [
      "G",
      "Bb",
      "D"
    ],
    "B♭ → F/A": [
      "Bb",
      "D",
      "F",
      "A",
      "C"
    ],
    "E♭": [
      "Eb",
      "G",
      "Bb"
    ],
    "F": [
      "F",
      "A",
      "C"
    ],
    "B♭": [
      "Bb",
      "D",
      "F"
    ]
  },
  "bars": [
    {
      "section": "Intro",
      "barNumber": 1,
      "chord": "E♭ → F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "Iconic quiet opening motif (B♭4 → D4 → F4 → B♭4)",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 1,
          "motion": "•"
        },
        {
          "note": "D4",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Intro",
      "barNumber": 2,
      "chord": "Gm",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (Gm)",
      "cue": "Gentle G minor breath before repeating motif",
      "lh": [
        {
          "note": "G2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "Bb3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 4,
          "dur": 4,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Intro",
      "barNumber": 3,
      "chord": "E♭ → F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "Second pass — rising gently toward E♭5",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Intro",
      "barNumber": 4,
      "chord": "E♭ → F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "Climbs C5 → D5 → E♭5 → D5 → C5 into Verse 1",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 1,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Eb5",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 5,
      "chord": "B♭ → F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "空蕩的街景 (D5 → F5 → C5)",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 6,
      "chord": "Gm",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm)",
      "cue": "想找個人放感情 (B♭4 → A4)",
      "lh": [
        {
          "note": "G2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 5,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 7,
      "chord": "E♭",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (E♭)",
      "cue": "做這種決定 (B♭4 → F4 → E♭5)",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "F4",
          "beat": 3,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "Eb5",
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 8,
      "chord": "F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (F)",
      "cue": "是寂寞與我為鄰 (D5 → C5)",
      "lh": [
        {
          "note": "F2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 5,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 9,
      "chord": "B♭ → F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "我們的愛情 (D5 → F5 → C5 → D5)",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 10,
      "chord": "Gm",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm)",
      "cue": "像你路過的風景 (B♭4 → F4 → B♭4 → C5)",
      "lh": [
        {
          "note": "G2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 11,
      "chord": "E♭ → F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "一直在進行 (B♭4 → B♭4 → A4)",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 3,
          "dur": 3,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 1",
      "barNumber": 12,
      "chord": "B♭",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (B♭)",
      "cue": "腳步卻從來不會為我而停 (Hold B♭4)",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 8,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 2",
      "barNumber": 13,
      "chord": "B♭ → F/A",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "Higher lift: D5 → F5 → C5 → F5",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 2",
      "barNumber": 14,
      "chord": "Gm",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm)",
      "cue": "Soaring leap up to G5 on beat 4!",
      "lh": [
        {
          "note": "G2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 4,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "G5",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 2",
      "barNumber": 15,
      "chord": "E♭ → F",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "G5 → G5 → F5 → D5 expressive descent",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G5",
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "G5",
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "F5",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 2",
      "barNumber": 16,
      "chord": "B♭ → F/A",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "D5 → F5 → C5 → D5 → B♭4",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 2",
      "barNumber": 17,
      "chord": "E♭ → F",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "Running 8ths: E♭5 → D5 → C5 → F4 → G4 → B♭4 → A4",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Eb5",
          "beat": 0,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 2",
      "barNumber": 18,
      "chord": "B♭",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (B♭)",
      "cue": "Pickup into Chorus: D5 → F5 → B♭5 → A5!",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb5",
          "beat": 6,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 19,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "給你的愛一直很安靜 (B♭5 → F5 → G5 → F5 → D5)",
      "lh": [
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Eb3",
            "G3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "F2",
            "F3"
          ],
          "beat": 4,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "F3",
            "A3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 20,
      "chord": "Gm",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm)",
      "cue": "來交換你偶爾給的關心 (D5 → E♭5 → D5 → C5 → B♭4)",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "Bb3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "Bb3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "Eb5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 21,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "B♭4 → F5 → F5 → C5 → D5",
      "lh": [
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Eb3",
            "G3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "F2",
            "F3"
          ],
          "beat": 4,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "F3",
            "A3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 3,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 22,
      "chord": "B♭",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (B♭)",
      "cue": "Pickup: D5 → F5 → B♭5 → A5!",
      "lh": [
        {
          "notes": [
            "Bb2",
            "Bb3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "F3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Bb3",
            "D4"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "F3",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "Bb3",
            "D4"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 4,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb5",
          "beat": 6,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 23,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "明明是三個人的電影 (B♭5 → F5 → G5 → F5 → D5)",
      "lh": [
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Eb3",
            "G3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "F2",
            "F3"
          ],
          "beat": 4,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "F3",
            "A3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 24,
      "chord": "Gm",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm)",
      "cue": "我卻始終不能有姓名 (D5 → E♭5 → D5 → C5 → B♭4)",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "Bb3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "Bb3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "Eb5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus",
      "barNumber": 25,
      "chord": "E♭ → F",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "ritFactor": 0.85,
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "rit. — Resolve tenderly B♭4 → A4 → B♭4",
      "lh": [
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Eb3",
            "G3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "F2",
            "F3"
          ],
          "beat": 4,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "F3",
            "A3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 0,
          "dur": 3,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 3,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 26,
      "chord": "B♭",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.58,
      "isRolledEnd": true,
      "cue": "rit. — Quiet rolled B♭ Major resolution",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 8
        },
        {
          "note": "F3",
          "beat": 1,
          "dur": 7
        },
        {
          "note": "Bb3",
          "beat": 2,
          "dur": 6
        }
      ],
      "rh": [
        {
          "note": "D4",
          "beat": 3,
          "dur": 5,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↑"
        }
      ]
    }
  ],
  "history": [
    {
      "id": "v1",
      "version": 1,
      "timestamp": "Initial",
      "userPrompt": "Create \"Always Quiet (Original MIDI)\"",
      "assistantSummary": "Original arrangement (26 bars · 78 BPM).",
      "tags": [
        "original",
        "26 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Intro: E♭2→B♭2→E♭3→G3 | F2→C3→F3→A3",
            "cue": "Iconic quiet opening motif (B♭4 → D4 → F4 → B♭4)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "D4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Intro: G3 → B♭3 → G3",
            "cue": "Gentle G minor breath before repeating motif",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 3
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Intro: E♭2→B♭2→E♭3→G3 | F2→C3→F3→A3",
            "cue": "Second pass — rising gently toward E♭5",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Intro Lead-In: E♭2 → B♭2 → F2 → C3",
            "cue": "Climbs C5 → D5 → E♭5 → D5 → C5 into Verse 1",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "B♭2→F3→B♭3 | A2→C3→F3",
            "cue": "空蕩的街景 (D5 → F5 → C5)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 6,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Gm: G2 → D3 → B♭3",
            "cue": "想找個人放感情 (B♭4 → A4)",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 5,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 7,
            "chord": "E♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "E♭: E♭2 → B♭2 → E♭3 → G3",
            "cue": "做這種決定 (B♭4 → F4 → E♭5)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "F: F2 → C3 → F3 → A3",
            "cue": "是寂寞與我為鄰 (D5 → C5)",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "B♭2→F3 | A2→C3→F3",
            "cue": "我們的愛情 (D5 → F5 → C5 → D5)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 10,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Gm: G2 → D3 → B♭3",
            "cue": "像你路過的風景 (B♭4 → F4 → B♭4 → C5)",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "E♭2→B♭2 | F2→C3→F3",
            "cue": "一直在進行 (B♭4 → B♭4 → A4)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 12,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "B♭: B♭2 → F3 → B♭3",
            "cue": "腳步卻從來不會為我而停 (Hold B♭4)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 8,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "B♭2→F3 | A2→C3→F3",
            "cue": "Higher lift: D5 → F5 → C5 → F5",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 14,
            "chord": "Gm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Gm: G2 → D3 → B♭3",
            "cue": "Soaring leap up to G5 on beat 4!",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "E♭2→G3 | F2→C3→A3",
            "cue": "G5 → G5 → F5 → D5 expressive descent",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "B♭2→F3 | A2→C3→G2",
            "cue": "D5 → F5 → C5 → D5 → B♭4",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "E♭2→B♭2 | F2→C3→A3",
            "cue": "Running 8ths: E♭5 → D5 → C5 → F4 → G4 → B♭4 → A4",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 18,
            "chord": "B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "B♭: B♭2 → F3 → B♭3 (Chorus Pickup!)",
            "cue": "Pickup into Chorus: D5 → F5 → B♭5 → A5!",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "E♭2→B♭2→E♭3 | F2→C3→F3→A3",
            "cue": "給你的愛一直很安靜 (B♭5 → F5 → G5 → F5 → D5)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Bb5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 20,
            "chord": "Gm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Gm: G2 → D3 → B♭3 → G3",
            "cue": "來交換你偶爾給的關心 (D5 → E♭5 → D5 → C5 → B♭4)",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "E♭2→G3 | F2→C3→F3",
            "cue": "B♭4 → F5 → F5 → C5 → D5",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "B♭: B♭2 → F3 → B♭3 (Pickup to Line 2)",
            "cue": "Pickup: D5 → F5 → B♭5 → A5!",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "E♭2→B♭2 | F2→C3→F3→A3",
            "cue": "明明是三個人的電影 (B♭5 → F5 → G5 → F5 → D5)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Bb5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 24,
            "chord": "Gm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Gm: G2 → D3 → B♭3 → G3",
            "cue": "我卻始終不能有姓名 (D5 → E♭5 → D5 → C5 → B♭4)",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 25,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "ritFactor": 0.85,
            "lhLabel": "E♭2→B♭2 | F2→C3→A3",
            "cue": "rit. — Resolve tenderly B♭4 → A4 → B♭4",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 26,
            "chord": "B♭",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.58,
            "isRolledEnd": true,
            "cue": "rit. — Quiet rolled B♭ Major resolution",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 78,
        "theme": "studio-dark"
      }
    },
    {
      "id": "v2",
      "version": 2,
      "timestamp": "LH Upgrade",
      "userPrompt": "Make all song left hand better",
      "assistantSummary": "Upgraded LH with section-aware 1–5–8–10 ballad spreads, continuous 8th-note verse ripples, and octave + 10th chorus drives (preserving split-bar chords & quiet drops).",
      "tags": [
        "lh-upgrade",
        "1-5-8-10",
        "octave-drive"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "Iconic quiet opening motif (B♭4 → D4 → F4 → B♭4)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "D4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (Gm)",
            "cue": "Gentle G minor breath before repeating motif",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "Second pass — rising gently toward E♭5",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "Climbs C5 → D5 → E♭5 → D5 → C5 into Verse 1",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "空蕩的街景 (D5 → F5 → C5)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 6,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm)",
            "cue": "想找個人放感情 (B♭4 → A4)",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 5,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 7,
            "chord": "E♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (E♭)",
            "cue": "做這種決定 (B♭4 → F4 → E♭5)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (F)",
            "cue": "是寂寞與我為鄰 (D5 → C5)",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "我們的愛情 (D5 → F5 → C5 → D5)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 10,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm)",
            "cue": "像你路過的風景 (B♭4 → F4 → B♭4 → C5)",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "一直在進行 (B♭4 → B♭4 → A4)",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 12,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (B♭)",
            "cue": "腳步卻從來不會為我而停 (Hold B♭4)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 8,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "Higher lift: D5 → F5 → C5 → F5",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 14,
            "chord": "Gm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm)",
            "cue": "Soaring leap up to G5 on beat 4!",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "G5 → G5 → F5 → D5 expressive descent",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "D5 → F5 → C5 → D5 → B♭4",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "Running 8ths: E♭5 → D5 → C5 → F4 → G4 → B♭4 → A4",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 18,
            "chord": "B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (B♭)",
            "cue": "Pickup into Chorus: D5 → F5 → B♭5 → A5!",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "給你的愛一直很安靜 (B♭5 → F5 → G5 → F5 → D5)",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "F3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 20,
            "chord": "Gm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm)",
            "cue": "來交換你偶爾給的關心 (D5 → E♭5 → D5 → C5 → B♭4)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Bb3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Bb3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "B♭4 → F5 → F5 → C5 → D5",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "F3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (B♭)",
            "cue": "Pickup: D5 → F5 → B♭5 → A5!",
            "lh": [
              {
                "notes": [
                  "Bb2",
                  "Bb3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Bb3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "Bb3",
                  "D4"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "明明是三個人的電影 (B♭5 → F5 → G5 → F5 → D5)",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "F3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 24,
            "chord": "Gm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm)",
            "cue": "我卻始終不能有姓名 (D5 → E♭5 → D5 → C5 → B♭4)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Bb3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Bb3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 25,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "ritFactor": 0.85,
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "rit. — Resolve tenderly B♭4 → A4 → B♭4",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "F3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 26,
            "chord": "B♭",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.58,
            "isRolledEnd": true,
            "cue": "rit. — Quiet rolled B♭ Major resolution",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 78,
        "theme": "studio-dark"
      }
    }
  ]
});
})(window);
