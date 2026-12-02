(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "how-have-you-been",
  "title": "How Have You Been?",
  "subtitle": "你好不好",
  "artist": "Eric Chou (周興哲)",
  "bpm": 72,
  "defaultJianpu": false,
  "keyboardRange": [
    "C2",
    "F5"
  ],
  "keySignature": {
    "tonic": "Bb",
    "preferSharps": false,
    "label": "B♭ Major · 2 Black Keys: B♭, E♭",
    "colorShiftLabel": "✦ Color Shift: Borrowed Flats (G♭, D♭, A♭)",
    "blackKeys": [
      "Bb",
      "Eb"
    ],
    "borrowedNotes": [
      "Gb",
      "Db",
      "Ab"
    ],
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
    "B♭": [
      "Bb",
      "D",
      "F"
    ],
    "F/A": [
      "F",
      "A",
      "C"
    ],
    "Gm": [
      "G",
      "Bb",
      "D"
    ],
    "Dm/F": [
      "D",
      "F",
      "A"
    ],
    "E♭": [
      "Eb",
      "G",
      "Bb"
    ],
    "B♭/D": [
      "Bb",
      "D",
      "F"
    ],
    "Cm": [
      "C",
      "Eb",
      "G"
    ],
    "F": [
      "F",
      "A",
      "C"
    ],
    "G♭": [
      "Gb",
      "Bb",
      "Db"
    ],
    "A♭": [
      "Ab",
      "C",
      "Eb"
    ]
  },
  "bars": [
    {
      "section": "Intro",
      "barNumber": 1,
      "chord": "B♭",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Iconic descending Canon opening",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "F3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "D4",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "F4",
          "beat": 1,
          "dur": 1,
          "motion": "•"
        },
        {
          "note": "F4",
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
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
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (B♭)"
    },
    {
      "section": "Intro",
      "barNumber": 2,
      "chord": "F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Bass steps down B♭ → A",
      "lh": [
        {
          "note": "A2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "F3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "C4",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 3,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 5,
          "dur": 3,
          "motion": "="
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (F/A)"
    },
    {
      "section": "Intro",
      "barNumber": 3,
      "chord": "Gm",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Warm minor color on G",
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
          "note": "F4",
          "beat": 1,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (Gm)"
    },
    {
      "section": "Intro",
      "barNumber": 4,
      "chord": "Dm/F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Gentle repeated F4 pulse",
      "lh": [
        {
          "note": "F2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "F4",
          "beat": 4,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "F4",
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (Dm/F)"
    },
    {
      "section": "Intro",
      "barNumber": 5,
      "chord": "E♭",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Watch for E♭ & B♭ black keys",
      "lh": [
        {
          "note": "Eb2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 1,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "G4",
          "beat": 5,
          "dur": 3,
          "motion": "↓"
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (E♭)"
    },
    {
      "section": "Intro",
      "barNumber": 6,
      "chord": "B♭/D",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Tender descent F4 → E♭4",
      "lh": [
        {
          "note": "D2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "F3",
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
          "note": "F4",
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "Eb4",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (B♭/D)"
    },
    {
      "section": "Intro",
      "barNumber": 7,
      "chord": "Cm",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Soft turnaround on Cm",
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
          "note": "Eb3",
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
          "note": "Eb4",
          "beat": 1,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "F4",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "D4",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (Cm)"
    },
    {
      "section": "Intro",
      "barNumber": 8,
      "chord": "F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "cue": "Resolve gently into Chorus",
      "lh": [
        {
          "note": "F2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "C4",
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 4,
          "dur": 4,
          "motion": "↑"
        }
      ],
      "lhLabel": "1–5–8–10 Ballad Spread (F)"
    },
    {
      "section": "Chorus",
      "barNumber": 9,
      "chord": "B♭",
      "dynamic": "f",
      "pedal": "clean-bar",
      "cue": "能不能繼續 對我哭 對我笑 對我好",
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
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 1,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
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
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        }
      ],
      "lhLabel": "Concert Octave + 10th Drive (B♭)"
    },
    {
      "section": "Chorus",
      "barNumber": 10,
      "chord": "F/A",
      "dynamic": "f",
      "pedal": "clean-bar",
      "cue": "Lean warm weight into C5 & A4",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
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
            "A3",
            "C4"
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
            "A3",
            "C4"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "lhLabel": "Concert Octave + 10th Drive (F/A)"
    },
    {
      "section": "Chorus",
      "barNumber": 11,
      "chord": "Gm",
      "dynamic": "f",
      "pedal": "clean-bar",
      "cue": "繼續讓我 為你想 為你瘋 陪你老",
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
          "note": "Bb4",
          "beat": 0,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 1,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "Bb4",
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
      ],
      "lhLabel": "Concert Octave + 10th Drive (Gm)"
    },
    {
      "section": "Chorus",
      "barNumber": 12,
      "chord": "Dm/F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "cue": "Expressive peak falling to F4",
      "lh": [
        {
          "notes": [
            "F2",
            "F3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "F3",
            "A3"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "C3",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "F3",
            "A3"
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
          "note": "F4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "D4",
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F4",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "lhLabel": "Concert Octave + 10th Drive (Dm/F)"
    },
    {
      "section": "Bridge",
      "barNumber": 13,
      "chord": "G♭",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "colorShift": true,
      "cue": "Color shift! Borrowed G♭ & D♭ black keys",
      "lh": [
        {
          "note": "Gb2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Db3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Gb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "Gb3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "Db3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Gb3",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "Db3",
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
          "note": "Gb4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Ab4",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "lhLabel": "Flowing 8th-Note Ripple (G♭)"
    },
    {
      "section": "Bridge",
      "barNumber": 14,
      "chord": "A♭",
      "dynamic": "f",
      "pedal": "clean-bar",
      "colorShift": true,
      "cue": "Dramatic lift on A♭ major (A♭, E♭)",
      "lh": [
        {
          "notes": [
            "Ab2",
            "Ab3"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Ab3",
            "C4"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "Eb3",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "Ab3",
            "C4"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "Ab4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "Bb4",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "lhLabel": "Concert Octave + 10th Drive (A♭)"
    },
    {
      "section": "Quiet Drop",
      "barNumber": 15,
      "chord": "B♭",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "isQuietDrop": true,
      "cue": "Whisper-soft: single sustained bass B♭2",
      "lh": [
        {
          "note": "Bb2",
          "beat": 0,
          "dur": 8
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 1,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 16,
      "chord": "B♭",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.56,
      "isRolledEnd": true,
      "cue": "rit. — Warm rolled B♭ major resolution",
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
          "motion": "•"
        },
        {
          "note": "F4",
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
      "userPrompt": "Create \"How Have You Been?\"",
      "assistantSummary": "Original arrangement (16 bars · 72 BPM).",
      "tags": [
        "original",
        "16 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Iconic descending Canon opening",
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
                "note": "F4",
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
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
            "section": "Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Bass steps down B♭ → A",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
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
                "note": "C5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Warm minor color on G",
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
                "note": "G3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "F4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "Dm/F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Gentle repeated F4 pulse",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 5,
            "chord": "E♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Watch for E♭ & B♭ black keys",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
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
            "section": "Intro",
            "barNumber": 6,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Tender descent F4 → E♭4",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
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
                "note": "F4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Eb4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 7,
            "chord": "Cm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Soft turnaround on Cm",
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
                "note": "C3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "Eb4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Resolve gently into Chorus",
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
                "note": "F3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "C4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "能不能繼續 對我哭 對我笑 對我好",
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
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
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
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "Lean warm weight into C5 & A4",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A3",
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
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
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
            "section": "Chorus",
            "barNumber": 11,
            "chord": "Gm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "繼續讓我 為你想 為你瘋 陪你老",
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
                "note": "G3",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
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
            "section": "Chorus",
            "barNumber": 12,
            "chord": "Dm/F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "Expressive peak falling to F4",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "F3",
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
                "note": "A4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Bridge",
            "barNumber": 13,
            "chord": "G♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "cue": "Color shift! Borrowed G♭ & D♭ black keys",
            "lh": [
              {
                "note": "Gb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Gb3",
                "beat": 4,
                "dur": 4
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
                "note": "Gb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "section": "Bridge",
            "barNumber": 14,
            "chord": "A♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "colorShift": true,
            "cue": "Dramatic lift on A♭ major (A♭, E♭)",
            "lh": [
              {
                "note": "Ab2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Ab4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Quiet Drop",
            "barNumber": 15,
            "chord": "B♭",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "isQuietDrop": true,
            "cue": "Whisper-soft: single sustained bass B♭2",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 16,
            "chord": "B♭",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.56,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭ major resolution",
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
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 72,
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
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Iconic descending Canon opening",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "F4",
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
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
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (B♭)"
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Bass steps down B♭ → A",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (F/A)"
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "Gm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Warm minor color on G",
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
                "note": "F4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (Gm)"
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "Dm/F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Gentle repeated F4 pulse",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (Dm/F)"
          },
          {
            "section": "Intro",
            "barNumber": 5,
            "chord": "E♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Watch for E♭ & B♭ black keys",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (E♭)"
          },
          {
            "section": "Intro",
            "barNumber": 6,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Tender descent F4 → E♭4",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "F3",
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
                "note": "F4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "Eb4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (B♭/D)"
          },
          {
            "section": "Intro",
            "barNumber": 7,
            "chord": "Cm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Soft turnaround on Cm",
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
                "note": "Eb3",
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
                "note": "Eb4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (Cm)"
          },
          {
            "section": "Intro",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "cue": "Resolve gently into Chorus",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "C4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "lhLabel": "1–5–8–10 Ballad Spread (F)"
          },
          {
            "section": "Chorus",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "能不能繼續 對我哭 對我笑 對我好",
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
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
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
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "lhLabel": "Concert Octave + 10th Drive (B♭)"
          },
          {
            "section": "Chorus",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "Lean warm weight into C5 & A4",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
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
                  "A3",
                  "C4"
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
                  "A3",
                  "C4"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "lhLabel": "Concert Octave + 10th Drive (F/A)"
          },
          {
            "section": "Chorus",
            "barNumber": 11,
            "chord": "Gm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "繼續讓我 為你想 為你瘋 陪你老",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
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
            ],
            "lhLabel": "Concert Octave + 10th Drive (Gm)"
          },
          {
            "section": "Chorus",
            "barNumber": 12,
            "chord": "Dm/F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "cue": "Expressive peak falling to F4",
            "lh": [
              {
                "notes": [
                  "F2",
                  "F3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "A3"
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
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "lhLabel": "Concert Octave + 10th Drive (Dm/F)"
          },
          {
            "section": "Bridge",
            "barNumber": 13,
            "chord": "G♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "cue": "Color shift! Borrowed G♭ & D♭ black keys",
            "lh": [
              {
                "note": "Gb2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Gb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Gb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Gb3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Db3",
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
                "note": "Gb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "lhLabel": "Flowing 8th-Note Ripple (G♭)"
          },
          {
            "section": "Bridge",
            "barNumber": 14,
            "chord": "A♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "colorShift": true,
            "cue": "Dramatic lift on A♭ major (A♭, E♭)",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Ab3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Ab3",
                  "C4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "Ab3",
                  "C4"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Ab4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "lhLabel": "Concert Octave + 10th Drive (A♭)"
          },
          {
            "section": "Quiet Drop",
            "barNumber": 15,
            "chord": "B♭",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "isQuietDrop": true,
            "cue": "Whisper-soft: single sustained bass B♭2",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 16,
            "chord": "B♭",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.56,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭ major resolution",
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
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 72,
        "theme": "studio-dark"
      }
    }
  ]
});
})(window);
