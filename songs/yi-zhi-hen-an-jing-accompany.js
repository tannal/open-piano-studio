(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "yi-zhi-hen-an-jing-accompany",
  "title": "Always Quiet — Live Singing Accompaniment",
  "subtitle": "一直很安靜 · 自彈自唱伴奏版",
  "artist": "Piano Comping for Live Vocals · Smooth Voice-Leading",
  "theme": "studio-dark",
  "bpm": 74,
  "defaultJianpu": true,
  "keyboardRange": [
    "Eb2",
    "F5"
  ],
  "keySignature": {
    "tonic": "Bb",
    "preferSharps": false,
    "label": "B♭ Major · Vocal Key · 2 Black Keys: B♭ (1), E♭ (4)",
    "colorShiftLabel": "✦ Emotional Lift: Borrowed Minor-4 E♭m (G♭)",
    "blackKeys": [
      "Bb",
      "Eb"
    ],
    "borrowedNotes": [
      "Gb"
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
    "E♭ → F": [
      "Eb",
      "G",
      "Bb",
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
    "B♭add9": [
      "Bb",
      "C",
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
    "E♭maj7": [
      "Eb",
      "G",
      "Bb",
      "D"
    ],
    "F": [
      "F",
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
    "B♭": [
      "Bb",
      "D",
      "F"
    ],
    "E♭m": [
      "Eb",
      "Gb",
      "Bb"
    ]
  },
  "bars": [
    {
      "section": "Intro (Pitch Lock)",
      "barNumber": 1,
      "chord": "E♭ → F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
          "notes": [
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "•"
        },
        {
          "note": "F4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "A4"
          ],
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
      "section": "Intro (Pitch Lock)",
      "barNumber": 2,
      "chord": "Gm7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (Gm7)",
      "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
            "A4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Intro (Pitch Lock)",
      "barNumber": 3,
      "chord": "E♭maj7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (E♭maj7)",
      "cue": "Instrumental Intro — take a breath before Verse 1",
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
            "D4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "G4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Intro (Pitch Lock)",
      "barNumber": 4,
      "chord": "F9",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (F9)",
      "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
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
          "notes": [
            "Eb4",
            "G4",
            "A4",
            "C5"
          ],
          "beat": 0,
          "dur": 4,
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
      "section": "Verse 1 (Block Pads)",
      "barNumber": 5,
      "chord": "B♭ → F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "🎤 空蕩的街景",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "•"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 6,
      "chord": "Gm7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
      "cue": "🎤 想找個人放感情",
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
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 7,
      "chord": "E♭maj7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (E♭maj7)",
      "cue": "🎤 做這種決定",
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
            "D4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 8,
      "chord": "F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (F)",
      "cue": "🎤 是寂寞與我為鄰",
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
            "C4",
            "F4",
            "A4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 9,
      "chord": "B♭ → F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "🎤 我們的愛情",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 10,
      "chord": "Gm7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
      "cue": "🎤 像你路過的風景",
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
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 11,
      "chord": "E♭ → F",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "🎤 一直在進行",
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
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 1 (Block Pads)",
      "barNumber": 12,
      "chord": "B♭add9",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (B♭add9)",
      "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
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
          "notes": [
            "C4",
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 2 (Flow Build)",
      "barNumber": 13,
      "chord": "B♭ → F/A",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 2 (Flow Build)",
      "barNumber": 14,
      "chord": "Gm7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
      "cue": "🎤 除了淚在我的臉上任性",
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
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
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
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 2 (Flow Build)",
      "barNumber": 15,
      "chord": "E♭ → F",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "🎤 原來緣份是用來說明",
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
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 2 (Flow Build)",
      "barNumber": 16,
      "chord": "B♭ → F/A",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
      "cue": "🎤 你突然不愛我這件事情",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Verse 2 (Flow Build)",
      "barNumber": 17,
      "chord": "E♭ → F",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
      "cue": "Build energy — steady 8th push on F!",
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
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "A4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Verse 2 (Flow Build)",
      "barNumber": 18,
      "chord": "F9",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (F9)",
      "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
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
          "notes": [
            "Eb4",
            "G4",
            "A4",
            "C5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "A4",
            "C5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "A4",
            "C5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus (Live Comp)",
      "barNumber": 19,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus (Live Comp)",
      "barNumber": 20,
      "chord": "Gm7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm7)",
      "cue": "🎤 來交換你偶爾給的關心",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 3,
          "dur": 1,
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
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus (Live Comp)",
      "barNumber": 21,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus (Live Comp)",
      "barNumber": 22,
      "chord": "B♭",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (B♭)",
      "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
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
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus (Live Comp)",
      "barNumber": 23,
      "chord": "E♭ → F",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: E♭ → F",
      "cue": "🎤 明明是三個人的電影",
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
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "G4",
            "Bb4"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "F4",
            "A4",
            "C5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus (Live Comp)",
      "barNumber": 24,
      "chord": "Gm7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm7)",
      "cue": "🎤 我卻始終不能有姓名",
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
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 2,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 3,
          "dur": 1,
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
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F4",
            "Bb4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Live Tag & Outro",
      "barNumber": 25,
      "chord": "E♭m",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "colorShift": true,
      "ritFactor": 0.84,
      "lhLabel": "1–5–8–10 Ballad Spread (E♭m)",
      "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
          "note": "Gb3",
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
            "Eb4",
            "Gb4",
            "Bb4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Live Tag & Outro",
      "barNumber": 26,
      "chord": "F",
      "dynamic": "p",
      "pedal": "clean-bar",
      "ritFactor": 0.72,
      "lhLabel": "1–5–8–10 Ballad Spread (F)",
      "cue": "🎤 rit. · Whispered final line — let piano breathe",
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
          "notes": [
            "C4",
            "F4",
            "A4"
          ],
          "beat": 0,
          "dur": 8,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Live Tag & Outro",
      "barNumber": 27,
      "chord": "B♭add9",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.54,
      "isRolledEnd": true,
      "cue": "rit. — Warm rolled B♭add9 ending chord",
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
          "motion": "="
        },
        {
          "notes": [
            "D4",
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
      "userPrompt": "Create \"Always Quiet — Live Singing Accompaniment\"",
      "assistantSummary": "Original arrangement (27 bars · 74 BPM).",
      "tags": [
        "original",
        "27 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: E♭2→B♭2 | F2→C3 (Lock in B♭ key)",
            "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 2,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: G2 → D3 → B♭3",
            "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 3,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: E♭2 → B♭2 → G3",
            "cue": "Instrumental Intro — take a breath before Verse 1",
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
                "note": "G3",
                "beat": 4,
                "dur": 4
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
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 4,
            "chord": "F9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: F2 → C3 → F3 (Cue: Sing on next bar!)",
            "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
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
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 4,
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
            "section": "Verse 1 (Block Pads)",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: B♭2→F3 | A2→F3 (Simple 2-beat bass)",
            "cue": "🎤 空蕩的街景",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "•"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: G2 → D3 → B♭3",
            "cue": "🎤 想找個人放感情",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: E♭2 → B♭2 → G3",
            "cue": "🎤 做這種決定",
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
                "note": "G3",
                "beat": 4,
                "dur": 4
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
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: F2 → C3 → F3",
            "cue": "🎤 是寂寞與我為鄰",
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
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: B♭2→F3 | A2→F3",
            "cue": "🎤 我們的愛情",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 10,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: G2 → D3 → B♭3",
            "cue": "🎤 像你路過的風景",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: E♭2→B♭2 | F2→C3",
            "cue": "🎤 一直在進行",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 12,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH: B♭2 → F3 → B♭3",
            "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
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
                  "C4",
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing Comp: B♭2→F3 | A2→F3",
            "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 14,
            "chord": "Gm7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH: G2 → D3 → B♭3 → D3",
            "cue": "🎤 除了淚在我的臉上任性",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH: E♭2→B♭2 | F2→C3",
            "cue": "🎤 原來緣份是用來說明",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH: B♭2→F3 | A2→F3",
            "cue": "🎤 你突然不愛我這件事情",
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH: E♭2→B♭2 | F2→C3",
            "cue": "Build energy — steady 8th push on F!",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 18,
            "chord": "F9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Chorus Lift: F2+F3 → C3 → F3 (Breathe!)",
            "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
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
                "note": "F3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Pop Ballad Pulse: E♭2+E♭3→B♭2 | F2+F3→C3",
            "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
                "note": "C3",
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 20,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Pop Ballad Pulse: G2+G3 → D3 → G2+G3 → D3",
            "cue": "🎤 來交換你偶爾給的關心",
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
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Pop Ballad Pulse: E♭2+E♭3→B♭2 | F2+F3→C3",
            "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
                "note": "C3",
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH: B♭2+B♭3 → F3 → B♭3 (Pickup to Line 2)",
            "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Pop Ballad Pulse: E♭2+E♭3→B♭2 | F2+F3→C3",
            "cue": "🎤 明明是三個人的電影",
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
                "note": "C3",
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 24,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Pop Ballad Pulse: G2+G3 → D3 → G2+G3 → D3",
            "cue": "🎤 我卻始終不能有姓名",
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
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 25,
            "chord": "E♭m",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.84,
            "lhLabel": "✦ Emotional Pull-Back: E♭2 → B♭2 → G♭3",
            "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 26,
            "chord": "F",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.72,
            "lhLabel": "Hold Soft Pad: F2 → C3 → F3",
            "cue": "🎤 rit. · Whispered final line — let piano breathe",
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
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 8,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 27,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭add9 ending chord",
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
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
        "bpm": 74,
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 2,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (Gm7)",
            "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 3,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (E♭maj7)",
            "cue": "Instrumental Intro — take a breath before Verse 1",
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
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 4,
            "chord": "F9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (F9)",
            "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 4,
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
            "section": "Verse 1 (Block Pads)",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "🎤 空蕩的街景",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "•"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
            "cue": "🎤 想找個人放感情",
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
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (E♭maj7)",
            "cue": "🎤 做這種決定",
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
                  "D4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (F)",
            "cue": "🎤 是寂寞與我為鄰",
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
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "🎤 我們的愛情",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 10,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
            "cue": "🎤 像你路過的風景",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "🎤 一直在進行",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 12,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (B♭add9)",
            "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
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
                "notes": [
                  "C4",
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 14,
            "chord": "Gm7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm7)",
            "cue": "🎤 除了淚在我的臉上任性",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "🎤 原來緣份是用來說明",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: B♭ → F/A",
            "cue": "🎤 你突然不愛我這件事情",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: E♭ → F",
            "cue": "Build energy — steady 8th push on F!",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 18,
            "chord": "F9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (F9)",
            "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 20,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm7)",
            "cue": "🎤 來交換你偶爾給的關心",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (B♭)",
            "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: E♭ → F",
            "cue": "🎤 明明是三個人的電影",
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
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 24,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm7)",
            "cue": "🎤 我卻始終不能有姓名",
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
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 3,
                "dur": 1,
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 25,
            "chord": "E♭m",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.84,
            "lhLabel": "1–5–8–10 Ballad Spread (E♭m)",
            "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
                "note": "Gb3",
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
                  "Eb4",
                  "Gb4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 26,
            "chord": "F",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.72,
            "lhLabel": "1–5–8–10 Ballad Spread (F)",
            "cue": "🎤 rit. · Whispered final line — let piano breathe",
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
                "notes": [
                  "C4",
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 8,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 27,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭add9 ending chord",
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
                "motion": "="
              },
              {
                "notes": [
                  "D4",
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
        "bpm": 74,
        "theme": "studio-dark"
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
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
            "rhRole": "melody"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 2,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 3,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭maj7)",
            "cue": "Instrumental Intro — take a breath before Verse 1",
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
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 4,
            "chord": "F9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F9)",
            "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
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
            "section": "Verse 1 (Block Pads)",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭ → F/A)",
            "cue": "🎤 空蕩的街景",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "•"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "🎤 想找個人放感情",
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
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭maj7)",
            "cue": "🎤 做這種決定",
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
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F)",
            "cue": "🎤 是寂寞與我為鄰",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭ → F/A)",
            "cue": "🎤 我們的愛情",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 10,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "🎤 像你路過的風景",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "🎤 一直在進行",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 12,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭add9)",
            "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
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
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭ → F/A)",
            "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
            "lh": [
              {
                "note": "A2",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 14,
            "chord": "Gm7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "🎤 除了淚在我的臉上任性",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "🎤 原來緣份是用來說明",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭ → F/A)",
            "cue": "🎤 你突然不愛我這件事情",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "Build energy — steady 8th push on F!",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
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
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 18,
            "chord": "F9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F9)",
            "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 20,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "🎤 來交換你偶爾給的關心",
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭)",
            "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (E♭ → F)",
            "cue": "🎤 明明是三個人的電影",
            "lh": [
              {
                "note": "Eb3",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 24,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "🎤 我卻始終不能有姓名",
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 25,
            "chord": "E♭m",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.84,
            "lhLabel": "左手单音根音 (E♭m)",
            "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 26,
            "chord": "F",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.72,
            "lhLabel": "左手单音根音 (F)",
            "cue": "🎤 rit. · Whispered final line — let piano breathe",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 8,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 27,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭add9 ending chord",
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
                "motion": "="
              },
              {
                "note": "Bb4",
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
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
            "rhRole": "melody"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 2,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 3,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭maj7)",
            "cue": "Instrumental Intro — take a breath before Verse 1",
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
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 4,
            "chord": "F9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F9)",
            "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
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
                "note": "C5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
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
            "section": "Verse 1 (Block Pads)",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭ → F/A)",
            "cue": "🎤 空蕩的街景",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 4,
                "motion": "•"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "🎤 想找個人放感情",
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
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭maj7)",
            "cue": "🎤 做這種決定",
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
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F)",
            "cue": "🎤 是寂寞與我為鄰",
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
                "note": "A4",
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭ → F/A)",
            "cue": "🎤 我們的愛情",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 10,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "🎤 像你路過的風景",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "🎤 一直在進行",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 12,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭add9)",
            "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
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
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭ → F/A)",
            "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 14,
            "chord": "Gm7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "🎤 除了淚在我的臉上任性",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "🎤 原來緣份是用來說明",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭ → F/A)",
            "cue": "🎤 你突然不愛我這件事情",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "Build energy — steady 8th push on F!",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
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
            "rhRole": "melody"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 18,
            "chord": "F9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F9)",
            "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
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
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 20,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "🎤 來交換你偶爾給的關心",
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭)",
            "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (E♭ → F)",
            "cue": "🎤 明明是三個人的電影",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 24,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "🎤 我卻始終不能有姓名",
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 25,
            "chord": "E♭m",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.84,
            "lhLabel": "左手 1-5-1 骨架 (E♭m)",
            "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
                "note": "Bb4",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 26,
            "chord": "F",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.72,
            "lhLabel": "左手 1-5-1 骨架 (F)",
            "cue": "🎤 rit. · Whispered final line — let piano breathe",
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
                "note": "A4",
                "beat": 0,
                "dur": 8,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 27,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭add9 ending chord",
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
                "motion": "="
              },
              {
                "note": "Bb4",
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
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
            "rhRole": "melody+harmony"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 2,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 3,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭maj7)",
            "cue": "Instrumental Intro — take a breath before Verse 1",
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
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 4,
            "chord": "F9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F9)",
            "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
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
                  "C5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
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
            "section": "Verse 1 (Block Pads)",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭ → F/A)",
            "cue": "🎤 空蕩的街景",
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
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "•"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "🎤 想找個人放感情",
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
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭maj7)",
            "cue": "🎤 做這種決定",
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
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F)",
            "cue": "🎤 是寂寞與我為鄰",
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
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭ → F/A)",
            "cue": "🎤 我們的愛情",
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
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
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
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 10,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "🎤 像你路過的風景",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "🎤 一直在進行",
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 12,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭add9)",
            "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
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
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭ → F/A)",
            "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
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
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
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
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 14,
            "chord": "Gm7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "🎤 除了淚在我的臉上任性",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "🎤 原來緣份是用來說明",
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭ → F/A)",
            "cue": "🎤 你突然不愛我這件事情",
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
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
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
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "Build energy — steady 8th push on F!",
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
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
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 18,
            "chord": "F9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F9)",
            "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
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
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 20,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "🎤 來交換你偶爾給的關心",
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
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭)",
            "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭ → F)",
            "cue": "🎤 明明是三個人的電影",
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
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 24,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "🎤 我卻始終不能有姓名",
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
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 25,
            "chord": "E♭m",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.84,
            "lhLabel": "左手自动挡 + 右手补和弦 (E♭m)",
            "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "Gb4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 26,
            "chord": "F",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.72,
            "lhLabel": "左手自动挡 + 右手补和弦 (F)",
            "cue": "🎤 rit. · Whispered final line — let piano breathe",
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
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 8,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 27,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭add9 ending chord",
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
                "motion": "="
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
            "section": "Intro (Pitch Lock)",
            "barNumber": 1,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "Instrumental Intro — hear B♭4 to lock your vocal pitch",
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
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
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
            "rhRole": "melody+harmony"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 2,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "Instrumental Intro — settle into the 74 BPM groove",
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
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 3,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭maj7)",
            "cue": "Instrumental Intro — take a breath before Verse 1",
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
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Intro (Pitch Lock)",
            "barNumber": 4,
            "chord": "F9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F9)",
            "cue": "Breathe in! Next beat 1: 「空蕩的街景」 (Start on D5)",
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
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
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
            "section": "Verse 1 (Block Pads)",
            "barNumber": 5,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭ → F/A)",
            "cue": "🎤 空蕩的街景",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "•"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 6,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "🎤 想找個人放感情",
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
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 7,
            "chord": "E♭maj7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭maj7)",
            "cue": "🎤 做這種決定",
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
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 8,
            "chord": "F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F)",
            "cue": "🎤 是寂寞與我為鄰",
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
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 9,
            "chord": "B♭ → F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭ → F/A)",
            "cue": "🎤 我們的愛情",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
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
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 10,
            "chord": "Gm7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "🎤 像你路過的風景",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 11,
            "chord": "E♭ → F",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "🎤 一直在進行",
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 1 (Block Pads)",
            "barNumber": 12,
            "chord": "B♭add9",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭add9)",
            "cue": "🎤 腳步卻從來不會為我而停 (Let voice ring!)",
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
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 13,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭ → F/A)",
            "cue": "🎤 給你的愛一直很安靜 (Verse 2 build — steady quarter pulse)",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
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
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 14,
            "chord": "Gm7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "🎤 除了淚在我的臉上任性",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 15,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "🎤 原來緣份是用來說明",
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 16,
            "chord": "B♭ → F/A",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭ → F/A)",
            "cue": "🎤 你突然不愛我這件事情",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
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
                "note": "A4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 17,
            "chord": "E♭ → F",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "Build energy — steady 8th push on F!",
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
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "A4"
                ],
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
            "rhRole": "melody+harmony"
          },
          {
            "section": "Verse 2 (Flow Build)",
            "barNumber": 18,
            "chord": "F9",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F9)",
            "cue": "🎤 Beat 3 pickup: 「給你的愛一直...」 → Chorus!",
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
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 19,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "🎤 給你的愛一直很安靜 (Syncopated 1 · 2 · 2& · 3 · 4)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 20,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "🎤 來交換你偶爾給的關心",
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
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 21,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "🎤 (Hold vocal phrase over E♭ → F swell)",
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
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 22,
            "chord": "B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭)",
            "cue": "🎤 Breathe → Beat 3 pickup: 「明明是三個人的...」",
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
                  "F4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 23,
            "chord": "E♭ → F",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (E♭ → F)",
            "cue": "🎤 明明是三個人的電影",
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
                  "Eb4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus (Live Comp)",
            "barNumber": 24,
            "chord": "Gm7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "🎤 我卻始終不能有姓名",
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
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "G4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 25,
            "chord": "E♭m",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "colorShift": true,
            "ritFactor": 0.84,
            "lhLabel": "左手半拍流动织体 (E♭m)",
            "cue": "✦ rit. · Borrowed E♭m (G♭!) — soften voice tenderly",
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
                  "Gb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "Gb4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 26,
            "chord": "F",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.72,
            "lhLabel": "左手半拍流动织体 (F)",
            "cue": "🎤 rit. · Whispered final line — let piano breathe",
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
                  "F4",
                  "A4"
                ],
                "beat": 0,
                "dur": 8,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Live Tag & Outro",
            "barNumber": 27,
            "chord": "B♭add9",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.54,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled B♭add9 ending chord",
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
                "motion": "="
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
