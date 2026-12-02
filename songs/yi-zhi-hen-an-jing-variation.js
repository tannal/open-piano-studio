(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "yi-zhi-hen-an-jing-variation",
  "title": "Always Quiet — Full Harmony Nocturne",
  "subtitle": "一直很安靜 · 豐滿和聲夜曲變奏",
  "artist": "Full Concert Harmony Variation · Taipei Nocturne Theme",
  "theme": "taipei-nocturne",
  "bpm": 74,
  "defaultJianpu": true,
  "keyboardRange": [
    "Eb2",
    "Bb5"
  ],
  "keySignature": {
    "tonic": "Bb",
    "preferSharps": false,
    "label": "B♭ Major · 2 Black Keys: B♭ (1), E♭ (4)",
    "colorShiftLabel": "✦ Rich Color Shift: D7 (F♯) & Borrowed Minor-4 E♭m6 (G♭)",
    "blackKeys": [
      "Bb",
      "Eb"
    ],
    "borrowedNotes": [
      "Gb",
      "F#"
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
    "B♭add9": [
      "Bb",
      "C",
      "D",
      "F"
    ],
    "F/A": [
      "F",
      "A",
      "C"
    ],
    "Gm9": [
      "G",
      "Bb",
      "D",
      "F",
      "A"
    ],
    "E♭maj9": [
      "Eb",
      "G",
      "Bb",
      "D",
      "F"
    ],
    "B♭ → F/A": [
      "Bb",
      "D",
      "F",
      "A",
      "C"
    ],
    "Gm7": [
      "G",
      "Bb",
      "D",
      "F"
    ],
    "E♭maj7": [
      "Eb",
      "G",
      "Bb",
      "D"
    ],
    "F13": [
      "F",
      "A",
      "C",
      "Eb",
      "G",
      "D"
    ],
    "D7": [
      "D",
      "F#",
      "A",
      "C"
    ],
    "F9": [
      "F",
      "A",
      "C",
      "Eb",
      "G"
    ],
    "E♭ → F": [
      "Eb",
      "G",
      "Bb",
      "F",
      "A",
      "C"
    ],
    "B♭": [
      "Bb",
      "D",
      "F"
    ],
    "E♭m6": [
      "Eb",
      "Gb",
      "Bb",
      "C"
    ],
    "B♭/D": [
      "Bb",
      "D",
      "F"
    ],
    "Cm9": [
      "C",
      "Eb",
      "G",
      "Bb",
      "D"
    ],
    "E♭m": [
      "Eb",
      "Gb",
      "Bb"
    ]
  },
  "bars": [
    {
      "section": "Nocturne Intro",
      "barNumber": 1,
      "chord": "B♭add9",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (B♭add9)",
      "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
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
          "notes": [
            "D4",
            "F4"
          ],
          "beat": 1,
          "dur": 1,
          "motion": "•"
        },
        {
          "notes": [
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "C5"
          ],
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Nocturne Intro",
      "barNumber": 2,
      "chord": "F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (F/A)",
      "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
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
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "C5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 5,
          "dur": 3,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Nocturne Intro",
      "barNumber": 3,
      "chord": "Gm9",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (Gm9)",
      "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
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
          "notes": [
            "D4",
            "G4"
          ],
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "G4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Nocturne Intro",
      "barNumber": 4,
      "chord": "E♭maj9",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (E♭maj9)",
      "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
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
          "notes": [
            "G4",
            "Bb4",
            "D5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 3,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "Bb4",
            "D5"
          ],
          "beat": 5,
          "dur": 3,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "R&B Verse",
      "barNumber": 5,
      "chord": "B♭ → F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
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
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 0,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "F5",
          "beat": 1,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "Bb4",
            "G5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "A4",
            "D5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "R&B Verse",
      "barNumber": 6,
      "chord": "Gm7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
      "cue": "想找個人放感情 — warm Gm7 inner harmony",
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
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "C5"
          ],
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "Bb4"
          ],
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "R&B Verse",
      "barNumber": 7,
      "chord": "E♭maj7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (E♭maj7)",
      "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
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
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "F4",
          "beat": 3,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Eb4",
            "G4"
          ],
          "beat": 5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "Bb4",
            "Eb5"
          ],
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "R&B Verse",
      "barNumber": 8,
      "chord": "F13",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (F13)",
      "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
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
          "notes": [
            "G4",
            "A4",
            "D5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 3,
          "dur": 3,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "G4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "R&B Verse",
      "barNumber": 9,
      "chord": "D7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "colorShift": true,
      "lhLabel": "Flowing 8th-Note Ripple (D7)",
      "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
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
          "note": "Gb3",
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
          "notes": [
            "F#4",
            "A4",
            "D5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "Eb5",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "C5",
            "F#5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Bb4",
            "D5",
            "G5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "R&B Verse",
      "barNumber": 10,
      "chord": "F9",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (F9)",
      "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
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
          "notes": [
            "G4",
            "A4",
            "C5",
            "F5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D5",
            "Bb5"
          ],
          "beat": 6,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "A5"
          ],
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 11,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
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
          "notes": [
            "Bb4",
            "D5",
            "G5",
            "Bb5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "Bb4",
            "D5",
            "G5"
          ],
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "A4",
            "D5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 12,
      "chord": "Gm7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm7)",
      "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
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
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "G4",
            "Bb4",
            "Eb5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 13,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "Full orchestral swell on F5 → C5 → D5",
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
          "notes": [
            "D4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 3,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "A4",
            "C5"
          ],
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 14,
      "chord": "B♭add9",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (B♭add9)",
      "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
          "notes": [
            "F4",
            "Bb4",
            "C5",
            "D5"
          ],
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
          "notes": [
            "D5",
            "Bb5"
          ],
          "beat": 6,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "A5"
          ],
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Octave Chorus",
      "barNumber": 15,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "明明是三個人的電影 — grand 4-note climax!",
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
          "notes": [
            "Bb4",
            "D5",
            "G5",
            "Bb5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "Bb4",
            "D5",
            "G5"
          ],
          "beat": 3,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "C5",
            "F5"
          ],
          "beat": 5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "A4",
            "D5"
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
      "chord": "Gm7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm7)",
      "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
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
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "G4",
            "Bb4",
            "Eb5"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "Bb4",
            "D5"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 17,
      "chord": "E♭m6",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "colorShift": true,
      "lhLabel": "Flowing 8th-Note Ripple (E♭m6)",
      "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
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
          "note": "Gb3",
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
          "notes": [
            "Eb4",
            "Gb4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "Ab4",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "Eb4",
            "Gb4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 18,
      "chord": "B♭/D",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (B♭/D)",
      "cue": "G♭ resolves warmly into lush B♭/D harmony",
      "lh": [
        {
          "note": "D2",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F3",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "D3",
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
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "="
        },
        {
          "notes": [
            "F4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 19,
      "chord": "Cm9",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Cm9)",
      "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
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
          "note": "Eb3",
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
            "Eb4",
            "G4",
            "D5"
          ],
          "beat": 1,
          "dur": 3,
          "motion": "↑"
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Minor-4 Bridge",
      "barNumber": 20,
      "chord": "E♭m",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "colorShift": true,
      "ritFactor": 0.76,
      "lhLabel": "Flowing 8th-Note Ripple (E♭m)",
      "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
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
          "note": "Gb3",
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
          "notes": [
            "Eb4",
            "Gb4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "Eb4",
            "F4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Quiet Outro",
      "barNumber": 21,
      "chord": "B♭add9",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.52,
      "isRolledEnd": true,
      "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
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
          "note": "C4",
          "beat": 3,
          "dur": 5,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "C5",
            "Bb5"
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
      "userPrompt": "Create \"Always Quiet — Full Harmony Nocturne\"",
      "assistantSummary": "Original arrangement (21 bars · 74 BPM).",
      "tags": [
        "original",
        "21 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Nocturne Intro",
            "barNumber": 1,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Rolling 8ths: B♭2→F3→B♭3→C4→D4→F3",
            "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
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
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Canon Descent: A2→F3→A3→C4→F3",
            "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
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
                "dur": 1
              },
              {
                "note": "C4",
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
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 3,
            "chord": "Gm9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Gm9 Spread: G2→D3→G3→A3→B♭3",
            "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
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
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 4,
            "chord": "E♭maj9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "E♭maj9 Roll: E♭2→B♭2→E♭3→G3→B♭3→D4",
            "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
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
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 2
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
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Continuous 8ths: B♭2→F3→B♭3→D4 | A2→F3→A3→C4",
            "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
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
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Gm7 Roll: G2→D3→G3→B♭3→F3→D3",
            "cue": "想找個人放感情 — warm Gm7 inner harmony",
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
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "F3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "Bb4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "E♭maj7 Roll: E♭2→B♭2→E♭3→G3→B♭3→D4",
            "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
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
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 2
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 8,
            "chord": "F13",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "F13 Spread: F2→C3→E♭3→G3→A3",
            "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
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
                "note": "Eb3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "G3",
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
                  "G4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 9,
            "chord": "D7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "✦ V7/vi Roll: D2→A2→D3→F♯3→C4",
            "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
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
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 4,
                "dur": 2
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "C5",
                  "F#5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 10,
            "chord": "F9",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Chorus Swell: F2+F3 → C3 → E♭3+G3+A3",
            "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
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
                "dur": 2
              },
              {
                "notes": [
                  "Eb3",
                  "G3",
                  "A3"
                ],
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "Bb5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves + Chords: E♭2+E♭3→B♭2+G3 | F2+F3→C3+A3",
            "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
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
                "notes": [
                  "Bb2",
                  "Eb3",
                  "G3"
                ],
                "beat": 2,
                "dur": 2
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
                "notes": [
                  "C3",
                  "F3",
                  "A3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5",
                  "Bb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 12,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves + Chords: G2+G3→D3+B♭3→F3+D4",
            "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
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
                "notes": [
                  "D3",
                  "G3",
                  "Bb3"
                ],
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "F3",
                  "Bb3",
                  "D4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves + Chords: E♭2+E♭3→B♭2+G3 | F2+F3→C3+A3",
            "cue": "Full orchestral swell on F5 → C5 → D5",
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
                "notes": [
                  "Bb2",
                  "Eb3",
                  "G3"
                ],
                "beat": 2,
                "dur": 2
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
                "notes": [
                  "C3",
                  "F3",
                  "A3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4",
                  "C5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "B♭add9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves + Spread: B♭2+B♭3→F3+C4→D4",
            "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
                "notes": [
                  "F3",
                  "Bb3",
                  "C4"
                ],
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "F3",
                  "D4"
                ],
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "C5",
                  "D5"
                ],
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
                "notes": [
                  "D5",
                  "Bb5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves + Chords: E♭2+E♭3→B♭2+G3 | F2+F3→C3+A3",
            "cue": "明明是三個人的電影 — grand 4-note climax!",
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
                "notes": [
                  "Bb2",
                  "Eb3",
                  "G3"
                ],
                "beat": 2,
                "dur": 2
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
                "notes": [
                  "C3",
                  "F3",
                  "A3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5",
                  "Bb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "D5"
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
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves + Chords: G2+G3→D3+B♭3→F3+D4",
            "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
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
                "notes": [
                  "D3",
                  "G3",
                  "Bb3"
                ],
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "F3",
                  "Bb3",
                  "D4"
                ],
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "E♭m6",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "✦ Borrowed E♭m6: E♭2→B♭2→E♭3→G♭3→C4",
            "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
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
                "dur": 2
              },
              {
                "note": "Gb3",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "Bb3",
                  "C4"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "Gb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Tender Release: D2→B♭2→D3→F3→B♭3",
            "cue": "G♭ resolves warmly into lush B♭/D harmony",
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
                "note": "F3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Cm9",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Soft Cm9 Roll: C2→G2→B♭2→D3→E♭3",
            "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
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
                "note": "Bb2",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "Eb3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "D5"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "E♭m",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "Final Minor-4 Sigh: E♭2→B♭2→G♭3→B♭3",
            "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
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
                "note": "Gb3",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "Eb4",
                  "F4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Quiet Outro",
            "barNumber": 21,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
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
                "note": "C4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "C5",
                  "Bb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 74,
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
            "section": "Nocturne Intro",
            "barNumber": 1,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (B♭add9)",
            "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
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
                "notes": [
                  "D4",
                  "F4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (F/A)",
            "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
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
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 3,
            "chord": "Gm9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (Gm9)",
            "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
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
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 4,
            "chord": "E♭maj9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (E♭maj9)",
            "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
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
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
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
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
            "cue": "想找個人放感情 — warm Gm7 inner harmony",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "Bb4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (E♭maj7)",
            "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 8,
            "chord": "F13",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (F13)",
            "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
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
                "notes": [
                  "G4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 9,
            "chord": "D7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "Flowing 8th-Note Ripple (D7)",
            "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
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
                "note": "Gb3",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "C5",
                  "F#5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "R&B Verse",
            "barNumber": 10,
            "chord": "F9",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (F9)",
            "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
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
                "notes": [
                  "G4",
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "Bb5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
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
                "notes": [
                  "Bb4",
                  "D5",
                  "G5",
                  "Bb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 12,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm7)",
            "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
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
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "Full orchestral swell on F5 → C5 → D5",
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
                "notes": [
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4",
                  "C5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "B♭add9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (B♭add9)",
            "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
                "notes": [
                  "F4",
                  "Bb4",
                  "C5",
                  "D5"
                ],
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
                "notes": [
                  "D5",
                  "Bb5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "明明是三個人的電影 — grand 4-note climax!",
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
                "notes": [
                  "Bb4",
                  "D5",
                  "G5",
                  "Bb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "D5"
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
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm7)",
            "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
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
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "E♭m6",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "Flowing 8th-Note Ripple (E♭m6)",
            "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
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
                "note": "Gb3",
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
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "Gb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (B♭/D)",
            "cue": "G♭ resolves warmly into lush B♭/D harmony",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Cm9",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Cm9)",
            "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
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
                "note": "Eb3",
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
                  "Eb4",
                  "G4",
                  "D5"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "E♭m",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "Flowing 8th-Note Ripple (E♭m)",
            "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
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
                "note": "Gb3",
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
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "Eb4",
                  "F4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Quiet Outro",
            "barNumber": 21,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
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
                "note": "C4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "C5",
                  "Bb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 74,
        "theme": "taipei-nocturne"
      }
    },
    {
      "id": "v3",
      "version": 3,
      "timestamp": "3 · 练琴① 左手单音 + 右手单音",
      "userPrompt": "零基础入门：左手单音根音 + 右手单音旋律",
      "assistantSummary": "【零基础第 1 步】左手每小节只弹 1 个稳定根音长音，右手纯单音主旋律，先把双手的节拍和位置配合顺滑。",
      "tags": [
        "practice-ladder",
        "beginner-1",
        "root-only"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Nocturne Intro",
            "barNumber": 1,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭add9)",
            "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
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
                "note": "Bb4",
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
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F/A)",
            "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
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
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 3,
            "chord": "Gm9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm9)",
            "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 4,
            "chord": "E♭maj9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭maj9)",
            "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 3,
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
                "dur": 3,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭ → F/A)",
            "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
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
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "想找個人放感情 — warm Gm7 inner harmony",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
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
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭maj7)",
            "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 8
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 8,
            "chord": "F13",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F13)",
            "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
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
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 9,
            "chord": "D7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手单音根音 (D7)",
            "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Gb5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 10,
            "chord": "F9",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F9)",
            "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "F5",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 8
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 12,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "Full orchestral swell on F5 → C5 → D5",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 8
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "B♭add9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭add9)",
            "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "明明是三個人的電影 — grand 4-note climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 8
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 16,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "E♭m6",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手单音根音 (E♭m6)",
            "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 8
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
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Gb4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭/D)",
            "cue": "G♭ resolves warmly into lush B♭/D harmony",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "="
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
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Cm9",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Cm9)",
            "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
            "lh": [
              {
                "note": "C2",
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
                "note": "Bb4",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "E♭m",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "左手单音根音 (E♭m)",
            "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
            "lh": [
              {
                "note": "Eb2",
                "beat": 0,
                "dur": 8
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
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Quiet Outro",
            "barNumber": 21,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "note": "Bb5",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody",
            "lhLabel": "左手单音根音 (B♭add9)"
          }
        ],
        "bpm": 68,
        "theme": "studio-dark"
      }
    },
    {
      "id": "v4",
      "version": 4,
      "timestamp": "4 · 练琴② 左手 1-5-1 万能骨架",
      "userPrompt": "左手升级为 1 - 5 - 1 万能骨架（配右手单音）",
      "assistantSummary": "【进阶第 2 步】左手升级为经典 1–5–8（1-5-1）万能分解骨架，右手保持清晰单音旋律，建立流行钢琴左手肌肉记忆。",
      "tags": [
        "practice-ladder",
        "beginner-2",
        "1-5-1-anchor"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Nocturne Intro",
            "barNumber": 1,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭add9)",
            "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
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
                "note": "Bb4",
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
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F/A)",
            "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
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
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 3,
            "chord": "Gm9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm9)",
            "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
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
                "note": "G4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 4,
            "chord": "E♭maj9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭maj9)",
            "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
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
                "note": "D5",
                "beat": 0,
                "dur": 3,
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
                "dur": 3,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭ → F/A)",
            "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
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
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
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
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "想找個人放感情 — warm Gm7 inner harmony",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭maj7)",
            "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 8,
            "chord": "F13",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F13)",
            "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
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
                "note": "D5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 9,
            "chord": "D7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手 1-5-1 骨架 (D7)",
            "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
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
                "note": "D3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Gb5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "R&B Verse",
            "barNumber": 10,
            "chord": "F9",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F9)",
            "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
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
                "note": "F5",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 12,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "Full orchestral swell on F5 → C5 → D5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "B♭add9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭add9)",
            "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "明明是三個人的電影 — grand 4-note climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Eb4",
                "beat": 4,
                "dur": 4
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 16,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "E♭m6",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手 1-5-1 骨架 (E♭m6)",
            "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Gb4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭/D)",
            "cue": "G♭ resolves warmly into lush B♭/D harmony",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "="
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
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Cm9",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Cm9)",
            "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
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
                "note": "D5",
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Bb4",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "E♭m",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "左手 1-5-1 骨架 (E♭m)",
            "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Quiet Outro",
            "barNumber": 21,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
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
                "note": "C4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "note": "Bb5",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody",
            "lhLabel": "左手 1-5-1 骨架 (B♭add9)"
          }
        ],
        "bpm": 74,
        "theme": "studio-dark"
      }
    },
    {
      "id": "v5",
      "version": 5,
      "timestamp": "5 · 练琴③ 左手自动挡 + 右手补和弦",
      "userPrompt": "左手变成“自动挡”后，反过来补右手和弦",
      "assistantSummary": "【进阶第 3 步】左手保持 1–5–1 自动挡骨架不变，右手在强拍旋律下方加入双音/三音和弦柱式，瞬间丰满立体。",
      "tags": [
        "practice-ladder",
        "intermediate-3",
        "rh-chords"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Nocturne Intro",
            "barNumber": 1,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭add9)",
            "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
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
                "notes": [
                  "D4",
                  "F4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "Bb4",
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
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F/A)",
            "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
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
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 3,
            "chord": "Gm9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm9)",
            "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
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
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 4,
            "chord": "E♭maj9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭maj9)",
            "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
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
                "notes": [
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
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
                "dur": 3,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭ → F/A)",
            "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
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
                "notes": [
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "想找個人放感情 — warm Gm7 inner harmony",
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
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭maj7)",
            "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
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
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 8,
            "chord": "F13",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F13)",
            "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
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
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 9,
            "chord": "D7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手自动挡 + 右手补和弦 (D7)",
            "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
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
                "note": "D3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "Gb5"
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 10,
            "chord": "F9",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F9)",
            "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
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
                "notes": [
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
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
                "notes": [
                  "Eb5",
                  "G5",
                  "Bb5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 12,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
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
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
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
                "notes": [
                  "F4",
                  "G4",
                  "C5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "Full orchestral swell on F5 → C5 → D5",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "B♭add9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭add9)",
            "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "明明是三個人的電影 — grand 4-note climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Eb4",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb5",
                  "G5",
                  "Bb5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 16,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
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
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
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
                "notes": [
                  "F4",
                  "G4",
                  "C5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "E♭m6",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭m6)",
            "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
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
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "Eb4",
                  "Gb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭/D)",
            "cue": "G♭ resolves warmly into lush B♭/D harmony",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Cm9",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Cm9)",
            "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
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
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "E♭m",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭m)",
            "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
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
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "Gb3",
                  "Bb3",
                  "F4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Quiet Outro",
            "barNumber": 21,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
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
                "notes": [
                  "F3",
                  "C4"
                ],
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "F5",
                  "Bb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭add9)"
          }
        ],
        "bpm": 74,
        "theme": "studio-dark"
      }
    },
    {
      "id": "v6",
      "version": 6,
      "timestamp": "6 · 练琴④ 左手加密织体（半拍流动）",
      "userPrompt": "加密左手织体（半拍流动）",
      "assistantSummary": "【进阶第 4 步】左手升级为流畅八分音符（半拍）1-5-8-9-10 波浪织体，搭配右手丰满和弦，达到完整流行弹奏水准。",
      "tags": [
        "practice-ladder",
        "intermediate-4",
        "half-beat-flow"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Nocturne Intro",
            "barNumber": 1,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭add9)",
            "cue": "Warm add9 shimmer — inner 3rds support the bell motif",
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
                "note": "C4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "Bb4",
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
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 2,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F/A)",
            "cue": "Bass steps B♭2 → A2 with lush F major triads in RH",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "A3",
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
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 3,
            "chord": "Gm9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm9)",
            "cue": "Lush Gm9 color — A3+B♭3 warmth under the intro echo",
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
                "note": "A3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Nocturne Intro",
            "barNumber": 4,
            "chord": "E♭maj9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭maj9)",
            "cue": "Floating E♭maj9 bloom leading seamlessly into Verse",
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
                "note": "F3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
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
                "dur": 3,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭ → F/A)",
            "cue": "空蕩的街景 — full triad cushion beneath syncopated melody",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "A3",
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
                "notes": [
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "想找個人放感情 — warm Gm7 inner harmony",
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
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭maj7)",
            "cue": "做這種決定 — lush E♭maj7 chords climbing to E♭5",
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
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 3,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 8,
            "chord": "F13",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F13)",
            "cue": "是寂寞與我為鄰 — rich jazz-ballad F13 color",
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
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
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
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 9,
            "chord": "D7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手半拍流动织体 (D7)",
            "cue": "✦ Secondary dominant D7 (F♯!) with rich 3-note tension",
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
                "note": "Gb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Gb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A2",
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
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "Gb5"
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "R&B Verse",
            "barNumber": 10,
            "chord": "F9",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F9)",
            "cue": "Swell into the iconic chorus pickup: D5 → F5 → B♭5 → A5!",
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
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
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
                "notes": [
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "給你的愛一直很安靜 — full 4-note octave chords!",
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
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb5",
                  "G5",
                  "Bb5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 12,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "來交換你偶爾給的關心 — rich 3-note cascading chords",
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
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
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
                "notes": [
                  "F4",
                  "G4",
                  "C5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 13,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "Full orchestral swell on F5 → C5 → D5",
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
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 14,
            "chord": "B♭add9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭add9)",
            "cue": "Resonant B♭add9 sustain into Line 2 pickup!",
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
                "note": "C4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "D5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "明明是三個人的電影 — grand 4-note climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Eb4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb5",
                  "G5",
                  "Bb5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Octave Chorus",
            "barNumber": 16,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "我卻始終不能有姓名 — pull back into Minor-4 E♭m6",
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
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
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
                "notes": [
                  "F4",
                  "G4",
                  "C5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 17,
            "chord": "E♭m6",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "colorShift": true,
            "lhLabel": "左手半拍流动织体 (E♭m6)",
            "cue": "✦ Heartbreak E♭m6 (G♭ black key!) with warm C4 6th",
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
                "note": "Gb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Gb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "Eb4",
                  "Gb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 18,
            "chord": "B♭/D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭/D)",
            "cue": "G♭ resolves warmly into lush B♭/D harmony",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 19,
            "chord": "Cm9",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Cm9)",
            "cue": "Velvety Cm9 hush — delicate 9th tension D3/D4",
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
                "note": "D3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "G2",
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
                "notes": [
                  "G4",
                  "Bb4",
                  "D5"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Minor-4 Bridge",
            "barNumber": 20,
            "chord": "E♭m",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "左手半拍流动织体 (E♭m)",
            "cue": "rit. — One last velvet E♭m (G♭) sigh before home...",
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
                "note": "Gb3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Gb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "Gb3",
                  "Bb3",
                  "F4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Quiet Outro",
            "barNumber": 21,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "cue": "rit. — Lush 7-note rolled B♭add9 (\"一直很安靜\") resolution",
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
                "note": "C4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F3",
                  "C4"
                ],
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "F5",
                  "Bb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony",
            "lhLabel": "左手半拍流动织体 (B♭add9)"
          }
        ],
        "bpm": 74,
        "theme": "taipei-nocturne"
      }
    }
  ]
});
})(window);
