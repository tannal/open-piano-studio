(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "jay-chou-style-nocturne",
  "title": "Rain on the Piano Bench",
  "subtitle": "琴鍵雨夜 · Jay Chou Style",
  "artist": "4536251 + Borrowed iv Nocturne · Taipei Nocturne Theme",
  "theme": "taipei-nocturne",
  "bpm": 76,
  "defaultJianpu": true,
  "keyboardRange": [
    "G1",
    "C6"
  ],
  "keySignature": {
    "tonic": "G",
    "preferSharps": true,
    "label": "G Major · 1 Black Key: F♯ (7)",
    "colorShiftLabel": "✦ Jay Chou Color Shift: Secondary B7 (D♯) & Borrowed iv Cm (E♭)",
    "blackKeys": [
      "F#"
    ],
    "borrowedNotes": [
      "D#",
      "Eb"
    ],
    "scaleNotes": [
      "G",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F#"
    ]
  },
  "chordTones": {
    "G": [
      "G",
      "B",
      "D"
    ],
    "D/F♯": [
      "D",
      "F#",
      "A"
    ],
    "Em": [
      "E",
      "G",
      "B"
    ],
    "Bm/D": [
      "B",
      "D",
      "F#"
    ],
    "C": [
      "C",
      "E",
      "G"
    ],
    "D": [
      "D",
      "F#",
      "A"
    ],
    "D/C": [
      "D",
      "F#",
      "A",
      "C"
    ],
    "Bm": [
      "B",
      "D",
      "F#"
    ],
    "Am7": [
      "A",
      "C",
      "E",
      "G"
    ],
    "B7": [
      "B",
      "D#",
      "F#",
      "A"
    ],
    "Cm": [
      "C",
      "Eb",
      "G"
    ],
    "G/B": [
      "G",
      "B",
      "D"
    ],
    "D7sus4": [
      "D",
      "G",
      "A",
      "C"
    ],
    "Gadd9": [
      "G",
      "A",
      "B",
      "D"
    ]
  },
  "bars": [
    {
      "section": "Music-Box Intro",
      "barNumber": 1,
      "chord": "G",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (G)",
      "cue": "Delicate music-box opening — pentatonic sigh G5→E5→D5",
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
          "note": "B3",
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
          "note": "B4",
          "beat": 1,
          "dur": 1,
          "motion": "•"
        },
        {
          "note": "D5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E5",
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
      "section": "Music-Box Intro",
      "barNumber": 2,
      "chord": "D/F♯",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (D/F♯)",
      "cue": "Stepwise bass descent G2 → F♯2 (black key landmark)",
      "lh": [
        {
          "note": "F#2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E5",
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
      "section": "Music-Box Intro",
      "barNumber": 3,
      "chord": "Em",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (Em)",
      "cue": "Nostalgic E minor — hold B4 warmly",
      "lh": [
        {
          "note": "E2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "B2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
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
      "section": "Music-Box Intro",
      "barNumber": 4,
      "chord": "Bm/D",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (Bm/D)",
      "cue": "Breathe gently before the syncopated R&B verse",
      "lh": [
        {
          "note": "D2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "A2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "F#3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "B4",
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 3,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5,
          "dur": 3,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "R&B Verse (4536)",
      "barNumber": 5,
      "chord": "C",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (C)",
      "cue": "Off-beat Jay Chou vocal phrasing — enter on 1&!",
      "lh": [
        {
          "note": "C2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 1,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "G4",
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 6,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "R&B Verse (4536)",
      "barNumber": 6,
      "chord": "D",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (D)",
      "cue": "Syncopated bounce up to D5 over D major",
      "lh": [
        {
          "note": "D2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "R&B Verse (4536)",
      "barNumber": 7,
      "chord": "Bm",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Bm)",
      "cue": "Bittersweet iii chord — gentle pentatonic turn",
      "lh": [
        {
          "note": "B1",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F#2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F#2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "F#2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 5,
          "dur": 1,
          "motion": "↓"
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
      "section": "R&B Verse (4536)",
      "barNumber": 8,
      "chord": "Em",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Em)",
      "cue": "Classic Jay Chou conversational landing on G4",
      "lh": [
        {
          "note": "E2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "E4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Pre-Chorus",
      "barNumber": 9,
      "chord": "Am7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Am7)",
      "cue": "Warm Am7 swell — climb into C5",
      "lh": [
        {
          "notes": [
            "A1",
            "A2"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "E2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "C3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "E2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "C3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "B4",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Pre-Chorus",
      "barNumber": 10,
      "chord": "D",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (D)",
      "cue": "Lean into F♯4 → A4 → D5",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "A2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "F#3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "A2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "F#3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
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
      "section": "Pre-Chorus",
      "barNumber": 11,
      "chord": "G",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (G)",
      "cue": "Brief home arrival before dramatic B7 turn",
      "lh": [
        {
          "notes": [
            "G1",
            "G2"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "D2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "B2"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "D2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "B2"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "B4",
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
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
      "section": "Pre-Chorus",
      "barNumber": 12,
      "chord": "B7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "colorShift": true,
      "lhLabel": "Concert Octave + 10th Drive (B7)",
      "cue": "✦ Secondary dominant B7 (D♯!) pulls into soaring Chorus",
      "lh": [
        {
          "notes": [
            "B1",
            "B2"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "F#2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "D#3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "F#2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "D#3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "F#4",
            "D#5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "F#5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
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
      "section": "Octave Chorus",
      "barNumber": 13,
      "chord": "C",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (C)",
      "cue": "Soaring Mandopop chorus — RH 6ths & octaves!",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "G2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "C3",
            "E3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "G2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "C3",
            "E3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "G4",
            "E5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "E5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "A4",
            "F#5"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "B4",
            "G5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "F#5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 14,
      "chord": "D/C",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (D/C)",
      "cue": "Signature Jay Chou D/C slash-chord emotional swell",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "F#2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "C3",
            "D3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "F#2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "C3",
            "D3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "A4",
            "F#5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "F#4",
            "D5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "A4",
            "D5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 15,
      "chord": "Bm",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Bm)",
      "cue": "Expressive 6th cascade D5+B5 → C5+A5 → B4+G5",
      "lh": [
        {
          "notes": [
            "B1",
            "B2"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "F#2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "D3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "F#2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "D3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "B5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "A5"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "G5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "A4",
            "F#5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 16,
      "chord": "Em",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Em)",
      "cue": "Warm landing on E minor — prepare for borrowed Cm!",
      "lh": [
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "B2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "B2",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "G4",
            "E5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "D5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "E5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 17,
      "chord": "Cm",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "colorShift": true,
      "lhLabel": "Flowing 8th-Note Ripple (Cm)",
      "cue": "✦ Classic Jay Chou heartbreak chord: Minor-4 Cm (E♭!)",
      "lh": [
        {
          "note": "C2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D#3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "G4",
            "Eb5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↓"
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
          "note": "G4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 18,
      "chord": "G/B",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (G/B)",
      "cue": "Tender release as E♭ resolves into G/B",
      "lh": [
        {
          "note": "B1",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "B2",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "B4",
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 19,
      "chord": "Am7",
      "dynamic": "p",
      "pedal": "clean-bar",
      "isQuietDrop": true,
      "cue": "Quiet Drop — single sustained A1 bass, fragile touch",
      "lh": [
        {
          "note": "A1",
          "beat": 0,
          "dur": 8
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 1,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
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
      "section": "Minor-4 Bridge",
      "barNumber": 20,
      "chord": "D7sus4",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "isQuietDrop": true,
      "cue": "Suspended D7sus4 — let the rain settle before Outro",
      "lh": [
        {
          "note": "D2",
          "beat": 0,
          "dur": 8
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
          "note": "F#4",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Rainy Outro",
      "barNumber": 21,
      "chord": "G",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (G)",
      "cue": "Gentle echo of the opening pentatonic motif",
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
          "note": "B3",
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
          "note": "B4",
          "beat": 1,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E5",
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
      "section": "Rainy Outro",
      "barNumber": 22,
      "chord": "D/F♯",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (D/F♯)",
      "cue": "Soft descending bass F♯2",
      "lh": [
        {
          "note": "F#2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Rainy Outro",
      "barNumber": 23,
      "chord": "Cm",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "colorShift": true,
      "ritFactor": 0.76,
      "lhLabel": "1–5–8–10 Ballad Spread (Cm)",
      "cue": "rit. — One last bittersweet Cm (E♭) sigh...",
      "lh": [
        {
          "note": "C2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "G2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "D#3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "C3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "Eb5",
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Rainy Outro",
      "barNumber": 24,
      "chord": "Gadd9",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.54,
      "isRolledEnd": true,
      "cue": "rit. — Warm rolled Gadd9 resolution",
      "lh": [
        {
          "note": "G2",
          "beat": 0,
          "dur": 8
        },
        {
          "note": "D3",
          "beat": 1,
          "dur": 7
        },
        {
          "note": "G3",
          "beat": 2,
          "dur": 6
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 3,
          "dur": 5,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "D5"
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
      "userPrompt": "Create \"Rain on the Piano Bench\"",
      "assistantSummary": "Original arrangement (24 bars · 76 BPM).",
      "tags": [
        "original",
        "24 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Music-Box Intro",
            "barNumber": 1,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Chopin-style Spread: G2 → D3 → B3",
            "cue": "Delicate music-box opening — pentatonic sigh G5→E5→D5",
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
                "note": "B3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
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
            "section": "Music-Box Intro",
            "barNumber": 2,
            "chord": "D/F♯",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Canon Bass Step: F♯2 → D3 → A3",
            "cue": "Stepwise bass descent G2 → F♯2 (black key landmark)",
            "lh": [
              {
                "note": "F#2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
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
            "section": "Music-Box Intro",
            "barNumber": 3,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Warm Minor Spread: E2 → B2 → G3",
            "cue": "Nostalgic E minor — hold B4 warmly",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Music-Box Intro",
            "barNumber": 4,
            "chord": "Bm/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Canon Bass Step: D2 → B2 → F♯3",
            "cue": "Breathe gently before the syncopated R&B verse",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse (4536)",
            "barNumber": 5,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "4536 (IV): C2 → G2 → E3 → G2",
            "cue": "Off-beat Jay Chou vocal phrasing — enter on 1&!",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E3",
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
                "note": "G4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse (4536)",
            "barNumber": 6,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "4536 (V): D2 → A2 → F♯3 → A2",
            "cue": "Syncopated bounce up to D5 over D major",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse (4536)",
            "barNumber": 7,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "4536 (iii): B1 → F♯2 → D3 → F♯2",
            "cue": "Bittersweet iii chord — gentle pentatonic turn",
            "lh": [
              {
                "note": "B1",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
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
            "section": "R&B Verse (4536)",
            "barNumber": 8,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "4536 (vi): E2 → B2 → G3 → B2",
            "cue": "Classic Jay Chou conversational landing on G4",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "E4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Pre-Chorus",
            "barNumber": 9,
            "chord": "Am7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "251 Prep (ii7): A1 → E2 → C3 → G3",
            "cue": "Warm Am7 swell — climb into C5",
            "lh": [
              {
                "note": "A1",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "E2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C3",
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
                "note": "B4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Pre-Chorus",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Dominant Lift: D2 → A2 → F♯3 → A2",
            "cue": "Lean into F♯4 → A4 → D5",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Pre-Chorus",
            "barNumber": 11,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Tonic Pause: G1 → D2 → B2 → D2",
            "cue": "Brief home arrival before dramatic B7 turn",
            "lh": [
              {
                "note": "G1",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Pre-Chorus",
            "barNumber": 12,
            "chord": "B7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "Color Shift V7/vi: B1 → F♯2 → D♯3 → A3",
            "cue": "✦ Secondary dominant B7 (D♯!) pulls into soaring Chorus",
            "lh": [
              {
                "note": "B1",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "D#3",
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
                "notes": [
                  "F#4",
                  "D#5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "F#5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full LH Octaves: C2+C3 → G2 → E3+C4",
            "cue": "Soaring Mandopop chorus — RH 6ths & octaves!",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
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
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "D/C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Pedal-Bass Tension: C2+C3 → A2 → F♯3+D4",
            "cue": "Signature Jay Chou D/C slash-chord emotional swell",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full LH Octaves: B1+B2 → F♯2 → D3+B3",
            "cue": "Expressive 6th cascade D5+B5 → C5+A5 → B4+G5",
            "lh": [
              {
                "notes": [
                  "B1",
                  "B2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "B3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 16,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full LH Octaves: E2+E3 → B2 → G3+E4",
            "cue": "Warm landing on E minor — prepare for borrowed Cm!",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "E4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "Cm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "Borrowed iv: C2 → G2 → E♭3 → G2",
            "cue": "✦ Classic Jay Chou heartbreak chord: Minor-4 Cm (E♭!)",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Eb3",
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
                "notes": [
                  "G4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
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
                "note": "G4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "G/B",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Stepwise Bass: B1 → G2 → D3",
            "cue": "Tender release as E♭ resolves into G/B",
            "lh": [
              {
                "note": "B1",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Am7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "isQuietDrop": true,
            "cue": "Quiet Drop — single sustained A1 bass, fragile touch",
            "lh": [
              {
                "note": "A1",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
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
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "D7sus4",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "isQuietDrop": true,
            "cue": "Suspended D7sus4 — let the rain settle before Outro",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 8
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
                "note": "F#4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Rainy Outro",
            "barNumber": 21,
            "chord": "G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Music-Box Echo: G2 → D3 → B3",
            "cue": "Gentle echo of the opening pentatonic motif",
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
                "note": "B3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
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
            "section": "Rainy Outro",
            "barNumber": 22,
            "chord": "D/F♯",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Canon Bass Step: F♯2 → D3 → A3",
            "cue": "Soft descending bass F♯2",
            "lh": [
              {
                "note": "F#2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Rainy Outro",
            "barNumber": 23,
            "chord": "Cm",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "Final Minor-4 Sigh: C2 → G2 → E♭3",
            "cue": "rit. — One last bittersweet Cm (E♭) sigh...",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Rainy Outro",
            "barNumber": 24,
            "chord": "Gadd9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled Gadd9 resolution",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "D3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 76,
        "theme": "taipei-nocturne"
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
            "section": "Music-Box Intro",
            "barNumber": 1,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (G)",
            "cue": "Delicate music-box opening — pentatonic sigh G5→E5→D5",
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
                "note": "B3",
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
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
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
            "section": "Music-Box Intro",
            "barNumber": 2,
            "chord": "D/F♯",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (D/F♯)",
            "cue": "Stepwise bass descent G2 → F♯2 (black key landmark)",
            "lh": [
              {
                "note": "F#2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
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
            "section": "Music-Box Intro",
            "barNumber": 3,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (Em)",
            "cue": "Nostalgic E minor — hold B4 warmly",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Music-Box Intro",
            "barNumber": 4,
            "chord": "Bm/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (Bm/D)",
            "cue": "Breathe gently before the syncopated R&B verse",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse (4536)",
            "barNumber": 5,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Off-beat Jay Chou vocal phrasing — enter on 1&!",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse (4536)",
            "barNumber": 6,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Syncopated bounce up to D5 over D major",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse (4536)",
            "barNumber": 7,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Bm)",
            "cue": "Bittersweet iii chord — gentle pentatonic turn",
            "lh": [
              {
                "note": "B1",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F#2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F#2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "F#2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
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
            "section": "R&B Verse (4536)",
            "barNumber": 8,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Classic Jay Chou conversational landing on G4",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "E4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Pre-Chorus",
            "barNumber": 9,
            "chord": "Am7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am7)",
            "cue": "Warm Am7 swell — climb into C5",
            "lh": [
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "E2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "C3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "E2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "C3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Pre-Chorus",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D)",
            "cue": "Lean into F♯4 → A4 → D5",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "F#3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "F#3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Pre-Chorus",
            "barNumber": 11,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "Brief home arrival before dramatic B7 turn",
            "lh": [
              {
                "notes": [
                  "G1",
                  "G2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "B2"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "B2"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Pre-Chorus",
            "barNumber": 12,
            "chord": "B7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "Concert Octave + 10th Drive (B7)",
            "cue": "✦ Secondary dominant B7 (D♯!) pulls into soaring Chorus",
            "lh": [
              {
                "notes": [
                  "B1",
                  "B2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D#3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D#3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#4",
                  "D#5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "F#5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "Soaring Mandopop chorus — RH 6ths & octaves!",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "D/C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D/C)",
            "cue": "Signature Jay Chou D/C slash-chord emotional swell",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "D3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "D3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Bm)",
            "cue": "Expressive 6th cascade D5+B5 → C5+A5 → B4+G5",
            "lh": [
              {
                "notes": [
                  "B1",
                  "B2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 16,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "Warm landing on E minor — prepare for borrowed Cm!",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "Cm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "Flowing 8th-Note Ripple (Cm)",
            "cue": "✦ Classic Jay Chou heartbreak chord: Minor-4 Cm (E♭!)",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D#3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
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
                "note": "G4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "G/B",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G/B)",
            "cue": "Tender release as E♭ resolves into G/B",
            "lh": [
              {
                "note": "B1",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Am7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "isQuietDrop": true,
            "cue": "Quiet Drop — single sustained A1 bass, fragile touch",
            "lh": [
              {
                "note": "A1",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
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
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "D7sus4",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "isQuietDrop": true,
            "cue": "Suspended D7sus4 — let the rain settle before Outro",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 8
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
                "note": "F#4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Rainy Outro",
            "barNumber": 21,
            "chord": "G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (G)",
            "cue": "Gentle echo of the opening pentatonic motif",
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
                "note": "B3",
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
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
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
            "section": "Rainy Outro",
            "barNumber": 22,
            "chord": "D/F♯",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (D/F♯)",
            "cue": "Soft descending bass F♯2",
            "lh": [
              {
                "note": "F#2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Rainy Outro",
            "barNumber": 23,
            "chord": "Cm",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "1–5–8–10 Ballad Spread (Cm)",
            "cue": "rit. — One last bittersweet Cm (E♭) sigh...",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D#3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Rainy Outro",
            "barNumber": 24,
            "chord": "Gadd9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled Gadd9 resolution",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "D3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 76,
        "theme": "taipei-nocturne"
      }
    }
  ]
});
})(window);
