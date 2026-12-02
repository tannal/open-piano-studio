(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "secret-evolution",
  "title": "Secret → Unspoken Time",
  "subtitle": "不能說的秘密 · 完整版 → 變奏 → 原創",
  "artist": "Full 88-Bar MIDI Reproduction · Variation · 40-Bar New Song",
  "theme": "studio-dark",
  "bpm": 72,
  "defaultJianpu": true,
  "keyboardRange": [
    "A1",
    "A5"
  ],
  "keySignature": {
    "tonic": "G",
    "preferSharps": true,
    "label": "G Major · 1 Black Key: F♯ (7)",
    "colorShiftLabel": "✦ Borrowed Minor-4 Cm6 (E♭)",
    "blackKeys": [
      "F#"
    ],
    "borrowedNotes": [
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
    "Gadd9": [
      "G",
      "A",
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
    "Em7": [
      "E",
      "G",
      "B",
      "D"
    ],
    "Em9": [
      "E",
      "G",
      "B",
      "D",
      "F#"
    ],
    "C": [
      "C",
      "E",
      "G"
    ],
    "Cmaj9": [
      "C",
      "E",
      "G",
      "B",
      "D"
    ],
    "G/B": [
      "G",
      "B",
      "D"
    ],
    "Bm": [
      "B",
      "D",
      "F#"
    ],
    "Bm7": [
      "B",
      "D",
      "F#",
      "A"
    ],
    "Am7": [
      "A",
      "C",
      "E",
      "G"
    ],
    "D": [
      "D",
      "F#",
      "A"
    ],
    "D9": [
      "D",
      "F#",
      "A",
      "C",
      "E"
    ],
    "Cm": [
      "C",
      "Eb",
      "G"
    ],
    "Cm6": [
      "C",
      "Eb",
      "G",
      "A"
    ]
  },
  "bars": [
    {
      "section": "Intro",
      "barNumber": 1,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Intro · Bar 1",
      "lh": [
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 0,
          "dur": 8
        }
      ],
      "rh": [],
      "extras": {
        "strings": [
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 0,
            "dur": 8
          }
        ]
      }
    },
    {
      "section": "Intro",
      "barNumber": 2,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Breath (G)",
      "cue": "Intro · Bar 2",
      "lh": [],
      "rh": []
    },
    {
      "section": "Intro",
      "barNumber": 3,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Breath (G)",
      "cue": "Intro · Bar 3",
      "lh": [],
      "rh": []
    },
    {
      "section": "Intro",
      "barNumber": 4,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Breath (G)",
      "cue": "Intro · Bar 4",
      "lh": [],
      "rh": []
    },
    {
      "section": "Verse 1",
      "barNumber": 5,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Breath (G)",
      "cue": "Verse 1 · Bar 5",
      "lh": [],
      "rh": []
    },
    {
      "section": "Verse 1",
      "barNumber": 6,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Breath (G)",
      "cue": "Verse 1 · Bar 6",
      "lh": [],
      "rh": []
    },
    {
      "section": "Verse 1",
      "barNumber": 7,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 7",
      "lh": [
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": []
    },
    {
      "section": "Verse 1",
      "barNumber": 8,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 8",
      "lh": [
        {
          "note": "G3",
          "beat": 0.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 1.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "note": "F#3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 6.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 9,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 9",
      "lh": [
        {
          "note": "G3",
          "beat": 0.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 1.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A3",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A3",
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A3",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 10,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 10",
      "lh": [
        {
          "note": "G3",
          "beat": 0.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 1.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "note": "F#3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 6.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 11,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 11",
      "lh": [
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D4",
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 12,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 12",
      "lh": [
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 13,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Verse 1 · Bar 13",
      "lh": [
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 7.5,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 14,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Verse 1 · Bar 14",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 15,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Verse 1 · Bar 15",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "E4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 16,
      "key": "G",
      "chord": "C",
      "roman": "G:IV",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C)",
      "cue": "Verse 1 · Bar 16",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 4,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 17,
      "key": "G",
      "chord": "C | D",
      "roman": "G:IV | G:V",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | D)",
      "cue": "Verse 1 · Bar 17",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 7,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 18,
      "key": "G",
      "chord": "D",
      "roman": "G:V",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D)",
      "cue": "Verse 1 · Bar 18",
      "lh": [
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 0,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 0.5,
          "dur": 4,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 19,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Verse 1 · Bar 19",
      "lh": [
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 1",
      "barNumber": 20,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 1 · Bar 20",
      "lh": [
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 21,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Chorus 1 · Bar 21",
      "lh": [
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 7,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 22,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Chorus 1 · Bar 22",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "B2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 0,
          "dur": 5,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 23,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Chorus 1 · Bar 23",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "E4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 24,
      "key": "G",
      "chord": "C",
      "roman": "G:IV",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C)",
      "cue": "Chorus 1 · Bar 24",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "E5",
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 25,
      "key": "G",
      "chord": "C | D",
      "roman": "G:IV | G:V",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | D)",
      "cue": "Chorus 1 · Bar 25",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 3,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 7,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 26,
      "key": "G",
      "chord": "D",
      "roman": "G:V",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D)",
      "cue": "Chorus 1 · Bar 26",
      "lh": [
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 0,
          "dur": 7,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 27,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Chorus 1 · Bar 27",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "G3",
              "B3",
              "E4"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G3",
              "B3",
              "E4"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "G3",
              "B3",
              "E4"
            ],
            "beat": 2.5,
            "dur": 4
          }
        ]
      }
    },
    {
      "section": "Chorus 1",
      "barNumber": 28,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Chorus 1 · Bar 28",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 29,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Chorus 1 · Bar 29",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "B4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 30,
      "key": "G",
      "chord": "Bm7 | Em7",
      "roman": "G:iii7 | G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Bm7 | Em7)",
      "cue": "Chorus 1 · Bar 30",
      "lh": [
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 6
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "C5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "C5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "C5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "E4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 31,
      "key": "G",
      "chord": "Bm7 | C",
      "roman": "G:iii7 | G:IV",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Bm7 | C)",
      "cue": "Chorus 1 · Bar 31",
      "lh": [
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 5
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "B3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "note": "B3",
          "beat": 5.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "B4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "G5"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "G5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 32,
      "key": "G",
      "chord": "C | Bm7",
      "roman": "G:IV | G:iii7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | Bm7)",
      "cue": "Chorus 1 · Bar 32",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "G3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "B1",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 33,
      "key": "G",
      "chord": "Em7 | Am7",
      "roman": "G:vi7 | G:ii7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | Am7)",
      "cue": "Chorus 1 · Bar 33",
      "lh": [
        {
          "note": "F#2",
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "B3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G#3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "A1",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "C4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 34,
      "key": "G",
      "chord": "Em7 | D",
      "roman": "G:vi7 | G:V",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | D)",
      "cue": "Chorus 1 · Bar 34",
      "lh": [
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "E3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 6
        },
        {
          "note": "E3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "E3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "C4",
            "C5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "C5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "C5"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 35,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Chorus 1 · Bar 35",
      "lh": [
        {
          "notes": [
            "D3",
            "F#3",
            "A3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "D3",
            "F#3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "F#3",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "A2",
            "F#3",
            "A3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "G5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "G5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus 1",
      "barNumber": 36,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Chorus 1 · Bar 36",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 37,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Interlude · Bar 37",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "B4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 38,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Interlude · Bar 38",
      "lh": [
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 39,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Interlude · Bar 39",
      "lh": [
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G5",
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 40,
      "key": "G",
      "chord": "C | Bm7",
      "roman": "G:IV | G:iii7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | Bm7)",
      "cue": "Interlude · Bar 40",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 0.5,
          "dur": 3
        },
        {
          "notes": [
            "C3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 4.5,
          "dur": 3
        },
        {
          "notes": [
            "C3",
            "G3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "B1",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 41,
      "key": "G",
      "chord": "Em7 | Am7",
      "roman": "G:vi7 | G:ii7",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | Am7)",
      "cue": "Interlude · Bar 41",
      "lh": [
        {
          "note": "F#2",
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "B2",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "B3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 42,
      "key": "G",
      "chord": "Am7 | D",
      "roman": "G:ii7 | G:V",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Am7 | D)",
      "cue": "Interlude · Bar 42",
      "lh": [
        {
          "note": "A3",
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "A3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "C4",
            "E4",
            "C5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4",
            "C5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "E4",
            "B4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4",
            "C5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4",
            "D5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4",
            "D5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Interlude",
      "barNumber": 43,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Interlude · Bar 43",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 5
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4",
            "B4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4",
            "B4"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 6.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Interlude",
      "barNumber": 44,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Interlude · Bar 44",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "G4"
          ],
          "beat": 0.5,
          "dur": 7,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D4",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 4.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 45,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Verse 2 · Bar 45",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 46,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Verse 2 · Bar 46",
      "lh": [
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 47,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Verse 2 · Bar 47",
      "lh": [
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 48,
      "key": "G",
      "chord": "C",
      "roman": "G:IV",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C)",
      "cue": "Verse 2 · Bar 48",
      "lh": [
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 49,
      "key": "G",
      "chord": "C | D",
      "roman": "G:IV | G:V",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | D)",
      "cue": "Verse 2 · Bar 49",
      "lh": [
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 0.5,
          "dur": 3
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 50,
      "key": "G",
      "chord": "D",
      "roman": "G:V",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D)",
      "cue": "Verse 2 · Bar 50",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "A4",
            "A5"
          ],
          "beat": 4.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "A4",
              "A5"
            ],
            "beat": 4.5,
            "dur": 2
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 51,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Verse 2 · Bar 51",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 6
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "note": "A3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "F#4",
          "beat": 4.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 5.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "F#4",
              "F#5"
            ],
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 52,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 2 · Bar 52",
      "lh": [
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 53,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Verse 2 · Bar 53",
      "lh": [
        {
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 7.5,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 54,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Verse 2 · Bar 54",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 55,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Verse 2 · Bar 55",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "E4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 56,
      "key": "G",
      "chord": "C",
      "roman": "G:IV",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C)",
      "cue": "Verse 2 · Bar 56",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 4,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 57,
      "key": "G",
      "chord": "C | D",
      "roman": "G:IV | G:V",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | D)",
      "cue": "Verse 2 · Bar 57",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 7,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 58,
      "key": "G",
      "chord": "D",
      "roman": "G:V",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D)",
      "cue": "Verse 2 · Bar 58",
      "lh": [
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 0,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 0.5,
          "dur": 4,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "F#3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "F#3",
            "beat": 6.5,
            "dur": 2
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 59,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Verse 2 · Bar 59",
      "lh": [
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D4",
          "beat": 7,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G3",
            "beat": 2.5,
            "dur": 2
          },
          {
            "note": "A3",
            "beat": 4.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 5.5,
            "dur": 1
          },
          {
            "note": "A3",
            "beat": 6.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Verse 2",
      "barNumber": 60,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Verse 2 · Bar 60",
      "lh": [
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "C5",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "B4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 61,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Final Chorus · Bar 61",
      "lh": [
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "C5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "F#4",
          "beat": 7,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "C5",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "B4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 62,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Final Chorus · Bar 62",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "E2",
            "B2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 0,
          "dur": 5,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "C5",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "B4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 63,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Final Chorus · Bar 63",
      "lh": [
        {
          "notes": [
            "E2",
            "B2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "E4",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "C5",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "B4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 64,
      "key": "G",
      "chord": "C",
      "roman": "G:IV",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C)",
      "cue": "Final Chorus · Bar 64",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "E5",
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 3,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "C5",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "B4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 65,
      "key": "G",
      "chord": "C | D",
      "roman": "G:IV | G:V",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | D)",
      "cue": "Final Chorus · Bar 65",
      "lh": [
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 3,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C5",
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 7,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "C5",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "B4",
            "beat": 4.5,
            "dur": 4
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 66,
      "key": "G",
      "chord": "D",
      "roman": "G:V",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D)",
      "cue": "Final Chorus · Bar 66",
      "lh": [
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "D2",
            "A2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 0,
          "dur": 7,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "B4",
            "beat": 3,
            "dur": 3
          },
          {
            "note": "A4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 67,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Final Chorus · Bar 67",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "G4",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "D5",
            "beat": 1.5,
            "dur": 1
          },
          {
            "note": "G4",
            "beat": 2.5,
            "dur": 1
          },
          {
            "note": "B4",
            "beat": 3,
            "dur": 2
          },
          {
            "note": "A4",
            "beat": 4.5,
            "dur": 3
          }
        ]
      }
    },
    {
      "section": "Final Chorus",
      "barNumber": 68,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Final Chorus · Bar 68",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 69,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Final Chorus · Bar 69",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "B4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 70,
      "key": "G",
      "chord": "Bm7 | Em7",
      "roman": "G:iii7 | G:vi7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Bm7 | Em7)",
      "cue": "Final Chorus · Bar 70",
      "lh": [
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 6
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "C5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "C5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "C5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "E4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 71,
      "key": "G",
      "chord": "Bm7 | C",
      "roman": "G:iii7 | G:IV",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Bm7 | C)",
      "cue": "Final Chorus · Bar 71",
      "lh": [
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 5
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "B3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "note": "B3",
          "beat": 5.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "G2",
            "C3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "B4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "G5"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "G5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 72,
      "key": "G",
      "chord": "C | Bm7",
      "roman": "G:IV | G:iii7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | Bm7)",
      "cue": "Final Chorus · Bar 72",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "G3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "B1",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 73,
      "key": "G",
      "chord": "Em7 | Am7",
      "roman": "G:vi7 | G:ii7",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | Am7)",
      "cue": "Final Chorus · Bar 73",
      "lh": [
        {
          "note": "F#2",
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "B3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G#3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "A1",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "C4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 74,
      "key": "G",
      "chord": "Em7 | D",
      "roman": "G:vi7 | G:V",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | D)",
      "cue": "Final Chorus · Bar 74",
      "lh": [
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "E3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 6
        },
        {
          "note": "E3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "E3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "E3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "C4",
            "C5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "C5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "C#4",
            "C5"
          ],
          "beat": 3.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 75,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Final Chorus · Bar 75",
      "lh": [
        {
          "notes": [
            "D3",
            "F#3",
            "A3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "D3",
            "F#3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "F#3",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "A2",
            "F#3",
            "A3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "G5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "G5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Final Chorus",
      "barNumber": 76,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Final Chorus · Bar 76",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "D5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "C5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 77,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Outro · Bar 77",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "B4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 78,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Outro · Bar 78",
      "lh": [
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "D5",
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D5",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 79,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Outro · Bar 79",
      "lh": [
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G5",
          "beat": 0.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F#5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 6.5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 80,
      "key": "G",
      "chord": "C | Bm7",
      "roman": "G:IV | G:iii7",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | Bm7)",
      "cue": "Outro · Bar 80",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 0.5,
          "dur": 3
        },
        {
          "notes": [
            "C3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 4.5,
          "dur": 3
        },
        {
          "notes": [
            "C3",
            "G3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "B1",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 0.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "F#5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 81,
      "key": "G",
      "chord": "Em7 | Am7",
      "roman": "G:vi7 | G:ii7",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | Am7)",
      "cue": "Outro · Bar 81",
      "lh": [
        {
          "note": "F#2",
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "B2",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "B3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G#3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4",
            "D5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4",
            "G4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E5",
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 6.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 82,
      "key": "G",
      "chord": "Am7 | D",
      "roman": "G:ii7 | G:V",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Am7 | D)",
      "cue": "Outro · Bar 82",
      "lh": [
        {
          "note": "A3",
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "A3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "C4",
            "E4",
            "C5"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4",
            "C5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "C4",
            "E4",
            "B4"
          ],
          "beat": 2.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C4",
            "E4",
            "C5"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4",
            "D5"
          ],
          "beat": 4.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "E5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C4",
            "E4",
            "D5"
          ],
          "beat": 6.5,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 83,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Outro · Bar 83",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 5
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "C6",
          "beat": 2.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "C6",
          "beat": 3.5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "F#4",
            "D5"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A5",
          "beat": 6.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 84,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "p",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Outro · Bar 84",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G5",
          "beat": 0.5,
          "dur": 7,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D4",
          "beat": 2.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 3.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 4.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 5.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "D4",
          "beat": 7.5,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 85,
      "key": "G",
      "chord": "G | Em7",
      "roman": "G:I | G:vi7",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G | Em7)",
      "cue": "Outro · Bar 85",
      "lh": [
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "D4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 86,
      "key": "G",
      "chord": "Em7",
      "roman": "G:vi7",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7)",
      "cue": "Outro · Bar 86",
      "lh": [
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 3
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G3",
            "B3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 87,
      "key": "G",
      "chord": "Em7 | C",
      "roman": "G:vi7 | G:IV",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (Em7 | C)",
      "cue": "Outro · Bar 87",
      "lh": [
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "G3",
            "B3"
          ],
          "beat": 1.5,
          "dur": 1
        },
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "B2",
            "G3",
            "B3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "E3",
            "B3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "E4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 88,
      "key": "G",
      "chord": "C",
      "roman": "G:IV",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C)",
      "cue": "Outro · Bar 88",
      "lh": [
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "C4",
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 89,
      "key": "G",
      "chord": "C | D",
      "roman": "G:IV | G:V",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (C | D)",
      "cue": "Outro · Bar 89",
      "lh": [
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 0.5,
          "dur": 3
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 1
        },
        {
          "notes": [
            "E3",
            "G3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "C2",
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G2",
            "E3",
            "G3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "C3",
            "E3",
            "G3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "G2",
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "C4",
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "C5",
              "C6"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 90,
      "key": "G",
      "chord": "D",
      "roman": "G:V",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D)",
      "cue": "Outro · Bar 90",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 3.5,
          "dur": 4
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 4.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 5.5,
          "dur": 1
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 6.5,
          "dur": 1
        },
        {
          "note": "D2",
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "A4",
            "A5"
          ],
          "beat": 4.5,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 5.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "F#4"
          ],
          "beat": 6.5,
          "dur": 1,
          "motion": "="
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "B4",
              "B5"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "A4",
              "A5"
            ],
            "beat": 4.5,
            "dur": 2
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 91,
      "key": "G",
      "chord": "D | G",
      "roman": "G:V | G:I",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (D | G)",
      "cue": "Outro · Bar 91",
      "lh": [
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 0.5,
          "dur": 2
        },
        {
          "notes": [
            "D3",
            "A3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "A2",
            "A3"
          ],
          "beat": 2.5,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "D6"
          ],
          "beat": 0.5,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 1.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "F#4",
            "G4",
            "G5"
          ],
          "beat": 2.5,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "F#4",
            "F#5"
          ],
          "beat": 4.5,
          "dur": 3,
          "motion": "↓"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D5",
              "D6"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 1.5,
            "dur": 1
          },
          {
            "notes": [
              "G4",
              "G5"
            ],
            "beat": 2.5,
            "dur": 2
          },
          {
            "notes": [
              "F#4",
              "F#5"
            ],
            "beat": 4.5,
            "dur": 3
          },
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 92,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Outro · Bar 92",
      "lh": [
        {
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "D3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A3",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A3",
          "beat": 4.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A3",
          "beat": 5.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "B3",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 1.5,
            "dur": 2
          },
          {
            "notes": [
              "D3",
              "A3"
            ],
            "beat": 3.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "A3"
            ],
            "beat": 4.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "A3"
            ],
            "beat": 5.5,
            "dur": 2
          },
          {
            "notes": [
              "D3",
              "B3"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      }
    },
    {
      "section": "Outro",
      "barNumber": 93,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Outro · Bar 93",
      "lh": [
        {
          "note": "D3",
          "beat": 0.5,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "F#3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "notes": [
            "D3",
            "F#3"
          ],
          "beat": 4.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "F#3"
          ],
          "beat": 5.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "B3",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B3",
          "beat": 1.5,
          "dur": 1,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D3",
              "B3"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "B3"
            ],
            "beat": 1.5,
            "dur": 2
          },
          {
            "notes": [
              "D3",
              "F#3"
            ],
            "beat": 3.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "F#3"
            ],
            "beat": 4.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "F#3"
            ],
            "beat": 5.5,
            "dur": 2
          },
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 7.5,
            "dur": 1
          }
        ]
      },
      "ritFactor": 0.8
    },
    {
      "section": "Outro",
      "barNumber": 94,
      "key": "G",
      "chord": "G",
      "roman": "G:I",
      "dynamic": "pp",
      "pedal": "clean-bar",
      "lhLabel": "Full Piano (G)",
      "cue": "Outro · Bar 94",
      "lh": [
        {
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 0.5,
          "dur": 1
        },
        {
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 1.5,
          "dur": 2
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 3.5,
          "dur": 3
        },
        {
          "note": "D3",
          "beat": 4.5,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 5.5,
          "dur": 1
        },
        {
          "note": "D3",
          "beat": 6.5,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "D3",
            "G3"
          ],
          "beat": 7.5,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "A3",
          "beat": 3.5,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "A3",
          "beat": 4.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "A3",
          "beat": 5.5,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "B3",
          "beat": 7.5,
          "dur": 1,
          "motion": "↑"
        }
      ],
      "extras": {
        "strings": [
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 0.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "G3"
            ],
            "beat": 1.5,
            "dur": 2
          },
          {
            "notes": [
              "D3",
              "A3"
            ],
            "beat": 3.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "A3"
            ],
            "beat": 4.5,
            "dur": 1
          },
          {
            "notes": [
              "D3",
              "A3"
            ],
            "beat": 5.5,
            "dur": 2
          },
          {
            "note": "D3",
            "beat": 6.5,
            "dur": 1
          },
          {
            "note": "B3",
            "beat": 7.5,
            "dur": 1
          }
        ]
      },
      "ritFactor": 0.8
    },
    {
      "section": "Outro",
      "barNumber": 95,
      "key": "G",
      "chord": "Bm7",
      "roman": "G:iii7",
      "dynamic": "pp",
      "pedal": "hold",
      "lhLabel": "Breath (Bm7)",
      "cue": "Outro · Bar 95",
      "lh": [],
      "rh": [
        {
          "note": "B3",
          "beat": 0.5,
          "dur": 1,
          "motion": "="
        },
        {
          "note": "B3",
          "beat": 1.5,
          "dur": 7,
          "motion": "="
        }
      ],
      "extras": {
        "strings": [
          {
            "note": "B3",
            "beat": 0.5,
            "dur": 1
          },
          {
            "note": "B3",
            "beat": 1.5,
            "dur": 7
          }
        ]
      },
      "ritFactor": 0.56,
      "isRolledEnd": true
    }
  ],
  "history": [
    {
      "id": "v1",
      "version": 1,
      "timestamp": "Stage 1 · Full Reproduce",
      "userPrompt": "Reproduce the full song from 063_周杰伦_不能说的秘密.mid so I can immediately recognize Jay Chou's Secret",
      "assistantSummary": "SOTA MIDI 高保真还原全曲 95 小节（保留 2269/2377 音符 · 95.5% · 独立声部: strings）。",
      "tags": [
        "full-midi",
        "88 bars",
        "G major"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Intro · Bar 1",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 0,
                  "dur": 8
                }
              ]
            }
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Breath (G)",
            "cue": "Intro · Bar 2",
            "lh": [],
            "rh": []
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Breath (G)",
            "cue": "Intro · Bar 3",
            "lh": [],
            "rh": []
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Breath (G)",
            "cue": "Intro · Bar 4",
            "lh": [],
            "rh": []
          },
          {
            "section": "Verse 1",
            "barNumber": 5,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Breath (G)",
            "cue": "Verse 1 · Bar 5",
            "lh": [],
            "rh": []
          },
          {
            "section": "Verse 1",
            "barNumber": 6,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Breath (G)",
            "cue": "Verse 1 · Bar 6",
            "lh": [],
            "rh": []
          },
          {
            "section": "Verse 1",
            "barNumber": 7,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 7",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": []
          },
          {
            "section": "Verse 1",
            "barNumber": 8,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 8",
            "lh": [
              {
                "note": "G3",
                "beat": 0.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "note": "F#3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 9,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 9",
            "lh": [
              {
                "note": "G3",
                "beat": 0.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A3",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A3",
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A3",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 10,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 10",
            "lh": [
              {
                "note": "G3",
                "beat": 0.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "note": "F#3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 11,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 11",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 12,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 12",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 13,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Verse 1 · Bar 13",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7.5,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 14,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Verse 1 · Bar 14",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 15,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Verse 1 · Bar 15",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 16,
            "key": "G",
            "chord": "C",
            "roman": "G:IV",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C)",
            "cue": "Verse 1 · Bar 16",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 17,
            "key": "G",
            "chord": "C | D",
            "roman": "G:IV | G:V",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | D)",
            "cue": "Verse 1 · Bar 17",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 18,
            "key": "G",
            "chord": "D",
            "roman": "G:V",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D)",
            "cue": "Verse 1 · Bar 18",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 0.5,
                "dur": 4,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 19,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Verse 1 · Bar 19",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 1",
            "barNumber": 20,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 1 · Bar 20",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 21,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Chorus 1 · Bar 21",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 22,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Chorus 1 · Bar 22",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 5,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 23,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Chorus 1 · Bar 23",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 24,
            "key": "G",
            "chord": "C",
            "roman": "G:IV",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C)",
            "cue": "Chorus 1 · Bar 24",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 25,
            "key": "G",
            "chord": "C | D",
            "roman": "G:IV | G:V",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | D)",
            "cue": "Chorus 1 · Bar 25",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 26,
            "key": "G",
            "chord": "D",
            "roman": "G:V",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D)",
            "cue": "Chorus 1 · Bar 26",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 7,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 27,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Chorus 1 · Bar 27",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "G3",
                    "B3",
                    "E4"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G3",
                    "B3",
                    "E4"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G3",
                    "B3",
                    "E4"
                  ],
                  "beat": 2.5,
                  "dur": 4
                }
              ]
            }
          },
          {
            "section": "Chorus 1",
            "barNumber": 28,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Chorus 1 · Bar 28",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 29,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Chorus 1 · Bar 29",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 30,
            "key": "G",
            "chord": "Bm7 | Em7",
            "roman": "G:iii7 | G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Bm7 | Em7)",
            "cue": "Chorus 1 · Bar 30",
            "lh": [
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 6
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 31,
            "key": "G",
            "chord": "Bm7 | C",
            "roman": "G:iii7 | G:IV",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Bm7 | C)",
            "cue": "Chorus 1 · Bar 31",
            "lh": [
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 5
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "B3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 5.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G5"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 32,
            "key": "G",
            "chord": "C | Bm7",
            "roman": "G:IV | G:iii7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | Bm7)",
            "cue": "Chorus 1 · Bar 32",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "B1",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 33,
            "key": "G",
            "chord": "Em7 | Am7",
            "roman": "G:vi7 | G:ii7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | Am7)",
            "cue": "Chorus 1 · Bar 33",
            "lh": [
              {
                "note": "F#2",
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "A1",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 34,
            "key": "G",
            "chord": "Em7 | D",
            "roman": "G:vi7 | G:V",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | D)",
            "cue": "Chorus 1 · Bar 34",
            "lh": [
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 6
              },
              {
                "note": "E3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "C4",
                  "C5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "C5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "C5"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 35,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Chorus 1 · Bar 35",
            "lh": [
              {
                "notes": [
                  "D3",
                  "F#3",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3",
                  "F#3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "F#3",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "A2",
                  "F#3",
                  "A3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "G5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "G5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 36,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Chorus 1 · Bar 36",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 37,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Interlude · Bar 37",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 38,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Interlude · Bar 38",
            "lh": [
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 39,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Interlude · Bar 39",
            "lh": [
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 40,
            "key": "G",
            "chord": "C | Bm7",
            "roman": "G:IV | G:iii7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | Bm7)",
            "cue": "Interlude · Bar 40",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 3
              },
              {
                "notes": [
                  "C3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 4.5,
                "dur": 3
              },
              {
                "notes": [
                  "C3",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "B1",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 41,
            "key": "G",
            "chord": "Em7 | Am7",
            "roman": "G:vi7 | G:ii7",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | Am7)",
            "cue": "Interlude · Bar 41",
            "lh": [
              {
                "note": "F#2",
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "B2",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 42,
            "key": "G",
            "chord": "Am7 | D",
            "roman": "G:ii7 | G:V",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Am7 | D)",
            "cue": "Interlude · Bar 42",
            "lh": [
              {
                "note": "A3",
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "A3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "C4",
                  "E4",
                  "C5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "C5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "B4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "C5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "D5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "D5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 43,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Interlude · Bar 43",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 5
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "B4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "B4"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Interlude",
            "barNumber": 44,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Interlude · Bar 44",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 0.5,
                "dur": 7,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 4.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 45,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Verse 2 · Bar 45",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 46,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Verse 2 · Bar 46",
            "lh": [
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 47,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Verse 2 · Bar 47",
            "lh": [
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 48,
            "key": "G",
            "chord": "C",
            "roman": "G:IV",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C)",
            "cue": "Verse 2 · Bar 48",
            "lh": [
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 49,
            "key": "G",
            "chord": "C | D",
            "roman": "G:IV | G:V",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | D)",
            "cue": "Verse 2 · Bar 49",
            "lh": [
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 3
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 50,
            "key": "G",
            "chord": "D",
            "roman": "G:V",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D)",
            "cue": "Verse 2 · Bar 50",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "A5"
                ],
                "beat": 4.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "A4",
                    "A5"
                  ],
                  "beat": 4.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 51,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Verse 2 · Bar 51",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 6
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "note": "A3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "F#4",
                "beat": 4.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 5.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "F#4",
                    "F#5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 52,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 2 · Bar 52",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 53,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Verse 2 · Bar 53",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7.5,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 54,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Verse 2 · Bar 54",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 55,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Verse 2 · Bar 55",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 56,
            "key": "G",
            "chord": "C",
            "roman": "G:IV",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C)",
            "cue": "Verse 2 · Bar 56",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 57,
            "key": "G",
            "chord": "C | D",
            "roman": "G:IV | G:V",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | D)",
            "cue": "Verse 2 · Bar 57",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 58,
            "key": "G",
            "chord": "D",
            "roman": "G:V",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D)",
            "cue": "Verse 2 · Bar 58",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 0.5,
                "dur": 4,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "F#3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "F#3",
                  "beat": 6.5,
                  "dur": 2
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 59,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Verse 2 · Bar 59",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G3",
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "note": "A3",
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 5.5,
                  "dur": 1
                },
                {
                  "note": "A3",
                  "beat": 6.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Verse 2",
            "barNumber": 60,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Verse 2 · Bar 60",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "C5",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "B4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 61,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Final Chorus · Bar 61",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "C5",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "B4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 62,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Final Chorus · Bar 62",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 5,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "C5",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "B4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 63,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Final Chorus · Bar 63",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "C5",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "B4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 64,
            "key": "G",
            "chord": "C",
            "roman": "G:IV",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C)",
            "cue": "Final Chorus · Bar 64",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "C5",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "B4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 65,
            "key": "G",
            "chord": "C | D",
            "roman": "G:IV | G:V",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | D)",
            "cue": "Final Chorus · Bar 65",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "C5",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "B4",
                  "beat": 4.5,
                  "dur": 4
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 66,
            "key": "G",
            "chord": "D",
            "roman": "G:V",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D)",
            "cue": "Final Chorus · Bar 66",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 7,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "B4",
                  "beat": 3,
                  "dur": 3
                },
                {
                  "note": "A4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 67,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Final Chorus · Bar 67",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "G4",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "D5",
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "note": "G4",
                  "beat": 2.5,
                  "dur": 1
                },
                {
                  "note": "B4",
                  "beat": 3,
                  "dur": 2
                },
                {
                  "note": "A4",
                  "beat": 4.5,
                  "dur": 3
                }
              ]
            }
          },
          {
            "section": "Final Chorus",
            "barNumber": 68,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Final Chorus · Bar 68",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 69,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Final Chorus · Bar 69",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 70,
            "key": "G",
            "chord": "Bm7 | Em7",
            "roman": "G:iii7 | G:vi7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Bm7 | Em7)",
            "cue": "Final Chorus · Bar 70",
            "lh": [
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 6
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 71,
            "key": "G",
            "chord": "Bm7 | C",
            "roman": "G:iii7 | G:IV",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Bm7 | C)",
            "cue": "Final Chorus · Bar 71",
            "lh": [
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 5
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "B3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 5.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G5"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 72,
            "key": "G",
            "chord": "C | Bm7",
            "roman": "G:IV | G:iii7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | Bm7)",
            "cue": "Final Chorus · Bar 72",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "B1",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 73,
            "key": "G",
            "chord": "Em7 | Am7",
            "roman": "G:vi7 | G:ii7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | Am7)",
            "cue": "Final Chorus · Bar 73",
            "lh": [
              {
                "note": "F#2",
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "A1",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 74,
            "key": "G",
            "chord": "Em7 | D",
            "roman": "G:vi7 | G:V",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | D)",
            "cue": "Final Chorus · Bar 74",
            "lh": [
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 6
              },
              {
                "note": "E3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "C4",
                  "C5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "C5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "C#4",
                  "C5"
                ],
                "beat": 3.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 75,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Final Chorus · Bar 75",
            "lh": [
              {
                "notes": [
                  "D3",
                  "F#3",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3",
                  "F#3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "F#3",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "A2",
                  "F#3",
                  "A3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "G5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "G5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 76,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Final Chorus · Bar 76",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "D5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "C5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 77,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Outro · Bar 77",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 78,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Outro · Bar 78",
            "lh": [
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 79,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Outro · Bar 79",
            "lh": [
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6.5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 80,
            "key": "G",
            "chord": "C | Bm7",
            "roman": "G:IV | G:iii7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | Bm7)",
            "cue": "Outro · Bar 80",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 3
              },
              {
                "notes": [
                  "C3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 4.5,
                "dur": 3
              },
              {
                "notes": [
                  "C3",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "B1",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 0.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "F#5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 81,
            "key": "G",
            "chord": "Em7 | Am7",
            "roman": "G:vi7 | G:ii7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | Am7)",
            "cue": "Outro · Bar 81",
            "lh": [
              {
                "note": "F#2",
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "B2",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G#3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4",
                  "D5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "G4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 6.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 82,
            "key": "G",
            "chord": "Am7 | D",
            "roman": "G:ii7 | G:V",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Am7 | D)",
            "cue": "Outro · Bar 82",
            "lh": [
              {
                "note": "A3",
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "A3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "C4",
                  "E4",
                  "C5"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "C5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "B4"
                ],
                "beat": 2.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "C5"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "D5"
                ],
                "beat": 4.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "E5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "E4",
                  "D5"
                ],
                "beat": 6.5,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 83,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Outro · Bar 83",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 5
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 2.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C6",
                "beat": 3.5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "D5"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 6.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 84,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Outro · Bar 84",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0.5,
                "dur": 7,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 2.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 3.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 4.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 5.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D4",
                "beat": 7.5,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 85,
            "key": "G",
            "chord": "G | Em7",
            "roman": "G:I | G:vi7",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G | Em7)",
            "cue": "Outro · Bar 85",
            "lh": [
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "D4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 86,
            "key": "G",
            "chord": "Em7",
            "roman": "G:vi7",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7)",
            "cue": "Outro · Bar 86",
            "lh": [
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 87,
            "key": "G",
            "chord": "Em7 | C",
            "roman": "G:vi7 | G:IV",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (Em7 | C)",
            "cue": "Outro · Bar 87",
            "lh": [
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "G3",
                  "B3"
                ],
                "beat": 1.5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "B2",
                  "G3",
                  "B3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "E3",
                  "B3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 88,
            "key": "G",
            "chord": "C",
            "roman": "G:IV",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C)",
            "cue": "Outro · Bar 88",
            "lh": [
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C4",
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 89,
            "key": "G",
            "chord": "C | D",
            "roman": "G:IV | G:V",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (C | D)",
            "cue": "Outro · Bar 89",
            "lh": [
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 3
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "G3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "C2",
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G2",
                  "E3",
                  "G3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "E3",
                  "G3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "G2",
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C4",
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "C5",
                    "C6"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 90,
            "key": "G",
            "chord": "D",
            "roman": "G:V",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D)",
            "cue": "Outro · Bar 90",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 3.5,
                "dur": 4
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 4.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 5.5,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 6.5,
                "dur": 1
              },
              {
                "note": "D2",
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "A5"
                ],
                "beat": 4.5,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 5.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 6.5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "B4",
                    "B5"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "A4",
                    "A5"
                  ],
                  "beat": 4.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 91,
            "key": "G",
            "chord": "D | G",
            "roman": "G:V | G:I",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (D | G)",
            "cue": "Outro · Bar 91",
            "lh": [
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 0.5,
                "dur": 2
              },
              {
                "notes": [
                  "D3",
                  "A3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "A2",
                  "A3"
                ],
                "beat": 2.5,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "D6"
                ],
                "beat": 0.5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 1.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "G4",
                  "G5"
                ],
                "beat": 2.5,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "F#5"
                ],
                "beat": 4.5,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D5",
                    "D6"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 1.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "G4",
                    "G5"
                  ],
                  "beat": 2.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "F#4",
                    "F#5"
                  ],
                  "beat": 4.5,
                  "dur": 3
                },
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 92,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Outro · Bar 92",
            "lh": [
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A3",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A3",
                "beat": 4.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A3",
                "beat": 5.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B3",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 1.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "D3",
                    "A3"
                  ],
                  "beat": 3.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "A3"
                  ],
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "A3"
                  ],
                  "beat": 5.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "D3",
                    "B3"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            }
          },
          {
            "section": "Outro",
            "barNumber": 93,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Outro · Bar 93",
            "lh": [
              {
                "note": "D3",
                "beat": 0.5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "F#3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "notes": [
                  "D3",
                  "F#3"
                ],
                "beat": 4.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "F#3"
                ],
                "beat": 5.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "B3",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B3",
                "beat": 1.5,
                "dur": 1,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D3",
                    "B3"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "B3"
                  ],
                  "beat": 1.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "D3",
                    "F#3"
                  ],
                  "beat": 3.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "F#3"
                  ],
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "F#3"
                  ],
                  "beat": 5.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            },
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 94,
            "key": "G",
            "chord": "G",
            "roman": "G:I",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Full Piano (G)",
            "cue": "Outro · Bar 94",
            "lh": [
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 0.5,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 1.5,
                "dur": 2
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 3.5,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 4.5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 5.5,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 6.5,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 7.5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A3",
                "beat": 3.5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A3",
                "beat": 4.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A3",
                "beat": 5.5,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B3",
                "beat": 7.5,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "extras": {
              "strings": [
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "G3"
                  ],
                  "beat": 1.5,
                  "dur": 2
                },
                {
                  "notes": [
                    "D3",
                    "A3"
                  ],
                  "beat": 3.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "A3"
                  ],
                  "beat": 4.5,
                  "dur": 1
                },
                {
                  "notes": [
                    "D3",
                    "A3"
                  ],
                  "beat": 5.5,
                  "dur": 2
                },
                {
                  "note": "D3",
                  "beat": 6.5,
                  "dur": 1
                },
                {
                  "note": "B3",
                  "beat": 7.5,
                  "dur": 1
                }
              ]
            },
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 95,
            "key": "G",
            "chord": "Bm7",
            "roman": "G:iii7",
            "dynamic": "pp",
            "pedal": "hold",
            "lhLabel": "Breath (Bm7)",
            "cue": "Outro · Bar 95",
            "lh": [],
            "rh": [
              {
                "note": "B3",
                "beat": 0.5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B3",
                "beat": 1.5,
                "dur": 7,
                "motion": "="
              }
            ],
            "extras": {
              "strings": [
                {
                  "note": "B3",
                  "beat": 0.5,
                  "dur": 1
                },
                {
                  "note": "B3",
                  "beat": 1.5,
                  "dur": 7
                }
              ]
            },
            "ritFactor": 0.56,
            "isRolledEnd": true
          }
        ],
        "bpm": 72,
        "theme": "studio-dark"
      }
    },
    {
      "id": "v2",
      "version": 2,
      "timestamp": "Stage 2 · Full Variation",
      "userPrompt": "Make a fuller concert Nocturne & Octave variation of the entire 88-bar song",
      "assistantSummary": "Transformed all 88 bars with 1–5–8–10 Nocturne spreads, continuous 8th-note verse ripples, Octave + 10th chorus drives, and richer 2–3 note RH harmonies.",
      "tags": [
        "full-variation",
        "88 bars",
        "taipei-nocturne"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "Iconic 不能說的秘密 piano opening",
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
                "note": "G3",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F#4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#4",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "Iconic 不能說的秘密 piano opening",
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
                "note": "G3",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A3",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "Iconic 不能說的秘密 piano opening",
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
                "note": "G3",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F#4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#4",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "Iconic 不能說的秘密 piano opening",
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
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 5,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "冷咖啡離開了杯墊 我忍住的情緒在很後面",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 6,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "冷咖啡離開了杯墊 我忍住的情緒在很後面",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 7,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "冷咖啡離開了杯墊 我忍住的情緒在很後面",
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
                "note": "F#4",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 8,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "冷咖啡離開了杯墊 我忍住的情緒在很後面",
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
                "note": "E4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "拼命想挽回的從前 在我臉上依舊清晰可見",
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 10,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "拼命想挽回的從前 在我臉上依舊清晰可見",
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 11,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "拼命想挽回的從前 在我臉上依舊清晰可見",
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
                "notes": [
                  "F#4",
                  "A4"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 12,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "拼命想挽回的從前 在我臉上依舊清晰可見",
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
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 13,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 14,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 15,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 1,
                "dur": 5,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 16,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "note": "E4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 17,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 18,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 19,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "notes": [
                  "F#4",
                  "A4"
                ],
                "beat": 1,
                "dur": 7,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 20,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "最美的不是下雨天 — Verse 1 build",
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
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 21,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "最美的不是下雨天 是曾與你躲過雨的屋簷",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 22,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "最美的不是下雨天 是曾與你躲過雨的屋簷",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 23,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "最美的不是下雨天 是曾與你躲過雨的屋簷",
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
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 24,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "最美的不是下雨天 是曾與你躲過雨的屋簷",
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
                "note": "B4",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 25,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "回憶的畫面 在盪著鞦韆 夢開始不甜",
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
                "note": "E5",
                "beat": 1,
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
                "note": "F#5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 26,
            "chord": "G/B",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G/B)",
            "cue": "回憶的畫面 在盪著鞦韆 夢開始不甜",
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
                "note": "G2",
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
                "note": "G2",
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
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 27,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am7)",
            "cue": "回憶的畫面 在盪著鞦韆 夢開始不甜",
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
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 28,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D)",
            "cue": "回憶的畫面 在盪著鞦韆 夢開始不甜",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 29,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "你說把愛漸漸放下會走更遠 又何必去改變",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 30,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "你說把愛漸漸放下會走更遠 又何必去改變",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 31,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "你說把愛漸漸放下會走更遠 又何必去改變",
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
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "A5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 32,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "你說把愛漸漸放下會走更遠 又何必去改變",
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
                "note": "G5",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 33,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "你用你的指尖阻止我說再見 想像你在身邊",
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
                "note": "E5",
                "beat": 1,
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
                "note": "F#5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 34,
            "chord": "G/B",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G/B)",
            "cue": "你用你的指尖阻止我說再見 想像你在身邊",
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
                "note": "G2",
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
                "note": "G2",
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
                "note": "D5",
                "beat": 1,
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
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 35,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am7)",
            "cue": "你用你的指尖阻止我說再見 想像你在身邊",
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
                "note": "E3",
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
                "note": "E3",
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
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 36,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D)",
            "cue": "你用你的指尖阻止我說再見 想像你在身邊",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F#3",
                  "A3",
                  "D4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 37,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "note": "B3",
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
                  "G4"
                ],
                "beat": 1,
                "dur": 6,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 38,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "note": "B3",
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
                  "D5",
                  "G5"
                ],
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
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 39,
            "chord": "Em",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 40,
            "chord": "Em",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 41,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 42,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 43,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "B5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "A5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 44,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Instrumental piano interlude (Secret motif)",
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
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 45,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 46,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 47,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "F#4",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 48,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "E4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 49,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 50,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 51,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "notes": [
                  "F#4",
                  "A4"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 52,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 53,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 54,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (G)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "B3",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 55,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 1,
                "dur": 5,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 56,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Em)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "E4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 57,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 58,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 59,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "notes": [
                  "F#4",
                  "A4"
                ],
                "beat": 1,
                "dur": 7,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 60,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (D)",
            "cue": "Verse 2 — return to intimate storytelling",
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
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 61,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 62,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 63,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 64,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "B4",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 65,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "E5",
                "beat": 1,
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
                "note": "F#5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 66,
            "chord": "G/B",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G/B)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "G2",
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
                "note": "G2",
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
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 67,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am7)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 68,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 69,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 70,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 71,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "A5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 72,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "G5",
                "beat": 1,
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
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "E5",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 73,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "E5",
                "beat": 1,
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
                "note": "F#5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F#5",
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 74,
            "chord": "G/B",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G/B)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "G2",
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
                "note": "G2",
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
                "note": "D5",
                "beat": 1,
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
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 75,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am7)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "E3",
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
                "note": "E3",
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
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "E5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Final Chorus",
            "barNumber": 76,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D)",
            "cue": "Final Chorus — soaring emotional climax!",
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
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A5",
                  "C6"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 77,
            "chord": "G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "Outro — echoing the Secret motif",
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
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 1,
                "dur": 7,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 78,
            "chord": "G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "Outro — echoing the Secret motif",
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
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 79,
            "chord": "Em",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (Em)",
            "cue": "Outro — echoing the Secret motif",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 80,
            "chord": "Em",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (Em)",
            "cue": "Outro — echoing the Secret motif",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 81,
            "chord": "C",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (C)",
            "cue": "Outro — echoing the Secret motif",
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
                "note": "E3",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 82,
            "chord": "C",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (C)",
            "cue": "Outro — echoing the Secret motif",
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
                "note": "E3",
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
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 83,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (D)",
            "cue": "Outro — echoing the Secret motif",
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
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "B5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "A5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 84,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (D)",
            "cue": "Outro — echoing the Secret motif",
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
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 3,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D5",
                  "F#5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 85,
            "chord": "G",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "rit. — Fading Secret piano coda",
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
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G3",
                  "D4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "D4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "D4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "D4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 86,
            "chord": "G",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "rit. — Fading Secret piano coda",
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
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "F#4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              }
            ],
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 87,
            "chord": "G",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Nocturne Spread (G)",
            "cue": "rit. — Fading Secret piano coda",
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
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G3",
                  "D4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G3",
                  "D4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "D4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "D4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 88,
            "chord": "G",
            "dynamic": "pp",
            "pedal": "hold",
            "lhLabel": "Warm Rolled Gadd9 Ending",
            "cue": "rit. — Fading Secret piano coda",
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
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B3",
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G3",
                  "B3"
                ],
                "beat": 2,
                "dur": 6,
                "motion": "="
              }
            ],
            "ritFactor": 0.56,
            "isRolledEnd": true
          }
        ],
        "bpm": 72,
        "theme": "taipei-nocturne"
      }
    },
    {
      "id": "v3",
      "version": 3,
      "timestamp": "Stage 3 · Full New Song",
      "userPrompt": "Write a full-length original new song from the core idea of 不能說的秘密",
      "assistantSummary": "Composed \"Unspoken Time (未說的時光)\" — a complete 40-bar original piano ballad (Intro, Verse 1, Chorus 1, Interlude, Cm6 Bridge & Quiet Drop, Final Chorus, Outro) built from Secret's harmonic & motivic DNA.",
      "tags": [
        "new-song",
        "40 bars",
        "original-melody"
      ],
      "snapshot": {
        "bars": [
          {
            "barNumber": 1,
            "pedal": "clean-bar",
            "section": "Intro",
            "chord": "Gadd9",
            "dynamic": "mp",
            "lhLabel": "1–5–8–10 Spread: G",
            "cue": "Original ticking-clock motif (B4→A4→B4→D5)",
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
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "D5"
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
            ]
          },
          {
            "barNumber": 2,
            "pedal": "clean-bar",
            "section": "Intro",
            "chord": "D/F♯",
            "dynamic": "mp",
            "lhLabel": "Canon Descent: F♯2",
            "cue": "Descending bass F♯2 under sighing D5 → C5 → B4",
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
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 3,
            "pedal": "clean-bar",
            "section": "Intro",
            "chord": "Em9",
            "dynamic": "mp",
            "lhLabel": "1–5–8–10 Spread: Em9",
            "cue": "Nostalgic Em9 resonance",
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
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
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
                "notes": [
                  "D4",
                  "F#4",
                  "B4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 4,
            "pedal": "clean-bar",
            "section": "Intro",
            "chord": "Cmaj9",
            "dynamic": "mp",
            "lhLabel": "1–5–8–10 Spread: Cmaj9",
            "cue": "Shimmering Cmaj9 pause before Verse 1",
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
                "note": "E3",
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
                "notes": [
                  "E4",
                  "G4",
                  "B4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 5,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "G",
            "dynamic": "mp",
            "lhLabel": "Flowing 8th Ripple: G",
            "cue": "Repeated-note sighing phrase (B4-B4-B4-D5-A4)",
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
                "note": "B3",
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
                  "B4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 6,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Em9",
            "dynamic": "mp",
            "lhLabel": "Flowing 8th Ripple: Em9",
            "cue": "Warm answer phrase on Em9",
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
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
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
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "barNumber": 7,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Cmaj9",
            "dynamic": "mp",
            "lhLabel": "Flowing 8th Ripple: Cmaj9",
            "cue": "Rising repeated C5 → D5 → E5",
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
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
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
            "barNumber": 8,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "D9",
            "dynamic": "mp",
            "lhLabel": "Flowing 8th Ripple: D9",
            "cue": "Gentle suspended turnaround on D9",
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
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 9,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "G",
            "dynamic": "mf",
            "lhLabel": "Flowing 8th Ripple: G",
            "cue": "Second half of Verse — higher lift to E5",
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
                "note": "B3",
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
                  "G4",
                  "D5"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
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
            "barNumber": 10,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Em7",
            "dynamic": "mf",
            "lhLabel": "Flowing 8th Ripple: Em7",
            "cue": "Bittersweet minor curve B4 → C5 → D5",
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
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B4",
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
                "notes": [
                  "G4",
                  "D5"
                ],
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
            "barNumber": 11,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Cmaj9",
            "dynamic": "mf",
            "lhLabel": "Flowing 8th Ripple: Cmaj9",
            "cue": "Swell into the Chorus pickup",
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
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 12,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "D9",
            "dynamic": "mf",
            "lhLabel": "Chorus Lift: D2+D3 → A2 → F♯3",
            "cue": "High-leap Chorus pickup: D5 → E5 → G5 → F♯5!",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 13,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "G",
            "dynamic": "f",
            "lhLabel": "Octave Drive: G",
            "cue": "Original Chorus Hook — E5 → D5 → B4 → D5",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 14,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "D/F♯",
            "dynamic": "f",
            "lhLabel": "Octave Slash Bass: D/F♯",
            "cue": "Soaring leap to A5 peak over F♯2!",
            "lh": [
              {
                "notes": [
                  "F#2",
                  "F#3"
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
                  "F#3",
                  "A3"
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
                  "F#3",
                  "A3"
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 15,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Em7",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Em7",
            "cue": "Cascading 6ths F♯5 → E5 → D5 → B4",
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
                  "A4",
                  "F#5"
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 16,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Bm7",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Bm7",
            "cue": "Bittersweet Bm7 answer",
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
                  "F#4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "B4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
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
            "barNumber": 17,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Cmaj9",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Cmaj9",
            "cue": "Warm Cmaj9 surge E5 → D5 → C5 → B4",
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
                  "B4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 18,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "G/B",
            "dynamic": "f",
            "lhLabel": "Octave Slash Bass: G/B",
            "cue": "Stepwise bass C2 → B1 → A1",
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
                "note": "G2",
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
                "note": "G2",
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
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 19,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Am7",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Am7",
            "cue": "Emotional crest on C5 → D5 → E5",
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
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 20,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "D9",
            "dynamic": "mf",
            "lhLabel": "Resolution Turn: D9",
            "cue": "Exhale gently from D5 → B4 → A4",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "B4"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 21,
            "pedal": "clean-bar",
            "section": "Interlude",
            "chord": "Gadd9",
            "dynamic": "mf",
            "lhLabel": "1–5–8–10 Spread: G",
            "cue": "Clockwork piano interlude in high register",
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
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 22,
            "pedal": "clean-bar",
            "section": "Interlude",
            "chord": "Em9",
            "dynamic": "mf",
            "lhLabel": "1–5–8–10 Spread: Em9",
            "cue": "Descending arpeggio sparkle",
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
                "notes": [
                  "B4",
                  "F#5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "E5",
                "beat": 2,
                "dur": 2,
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
                "note": "B4",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 23,
            "pedal": "clean-bar",
            "section": "Interlude",
            "chord": "Cmaj9",
            "dynamic": "mp",
            "lhLabel": "1–5–8–10 Spread: Cmaj9",
            "cue": "Softening into the Minor-4 Bridge",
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
                "note": "E3",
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
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 24,
            "pedal": "clean-bar",
            "section": "Interlude",
            "chord": "D9",
            "dynamic": "mp",
            "lhLabel": "1–5–8–10 Spread: D9",
            "cue": "Prepare for the Minor-4 Cm6 Bridge!",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 25,
            "pedal": "clean-bar",
            "section": "Bridge (Cm6)",
            "chord": "Cm6",
            "dynamic": "mf",
            "colorShift": true,
            "lhLabel": "✦ Borrowed Cm6 (E♭!): C2→G2→C3→E♭3",
            "cue": "✦ Heartbreak Color Shift: Borrowed Minor-4 Cm6 (E♭!)",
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
                  "C5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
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
                  "Eb4",
                  "G4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 26,
            "pedal": "clean-bar",
            "section": "Bridge (Cm6)",
            "chord": "G/B",
            "dynamic": "mp",
            "lhLabel": "Tender Release: B1→G2→B2→D3",
            "cue": "E♭ melts warmly into G/B",
            "lh": [
              {
                "note": "B1",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 1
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
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 27,
            "pedal": "clean-bar",
            "section": "Bridge (Cm6)",
            "chord": "Am7",
            "dynamic": "pp",
            "isQuietDrop": true,
            "lhLabel": "Quiet Drop: Single Bass A1",
            "cue": "Whisper-soft Quiet Drop before Final Chorus",
            "lh": [
              {
                "note": "A1",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "C5"
                ],
                "beat": 1,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 28,
            "pedal": "clean-bar",
            "section": "Bridge (Cm6)",
            "chord": "D9",
            "dynamic": "mf",
            "lhLabel": "Crescendo Swell: D2+D3 → A2 → F♯3",
            "cue": "Swell back up into the Final Octave Chorus!",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 29,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "G",
            "dynamic": "f",
            "lhLabel": "Octave Drive: G",
            "cue": "Original Chorus Hook — E5 → D5 → B4 → D5",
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
                  "B3"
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
                  "B3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 30,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "D/F♯",
            "dynamic": "f",
            "lhLabel": "Octave Slash Bass: D/F♯",
            "cue": "Soaring leap to A5 peak over F♯2!",
            "lh": [
              {
                "notes": [
                  "F#2",
                  "F#3"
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
                  "F#3",
                  "A3"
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
                  "F#3",
                  "A3"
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "C5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "G5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 31,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "Em7",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Em7",
            "cue": "Cascading 6ths F♯5 → E5 → D5 → B4",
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
                  "A4",
                  "F#5"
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 32,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "Bm7",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Bm7",
            "cue": "Bittersweet Bm7 answer",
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
                  "F#4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "B4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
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
            "barNumber": 33,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "Cmaj9",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Cmaj9",
            "cue": "Warm Cmaj9 surge E5 → D5 → C5 → B4",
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
                  "B4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 34,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "G/B",
            "dynamic": "f",
            "lhLabel": "Octave Slash Bass: G/B",
            "cue": "Stepwise bass C2 → B1 → A1",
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
                "note": "G2",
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
                "note": "G2",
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
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "E5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "D5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 35,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "Am7",
            "dynamic": "f",
            "lhLabel": "Octave Drive: Am7",
            "cue": "Emotional crest on C5 → D5 → E5",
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
                "notes": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 36,
            "pedal": "clean-bar",
            "section": "Final Chorus",
            "chord": "D9",
            "dynamic": "mf",
            "lhLabel": "Resolution Turn: D9",
            "cue": "Exhale gently from D5 → B4 → A4",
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
                "notes": [
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4",
                  "B4"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "F#4",
                  "A4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 37,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "Gadd9",
            "dynamic": "p",
            "lhLabel": "1–5–8–10 Spread: G",
            "cue": "Gentle echo of the opening ticking-clock motif",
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
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 38,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "D/F♯",
            "dynamic": "p",
            "lhLabel": "Canon Descent: F♯2",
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
                "notes": [
                  "F#4",
                  "D5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 39,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "Cm6",
            "dynamic": "pp",
            "colorShift": true,
            "ritFactor": 0.76,
            "lhLabel": "✦ Final Minor-4 Sigh: Cm6 (E♭)",
            "cue": "rit. — One last bittersweet Cm6 (E♭) sigh...",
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
                "notes": [
                  "Eb4",
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "G4",
                  "A4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 40,
            "pedal": "hold",
            "section": "Outro",
            "chord": "Gadd9",
            "dynamic": "pp",
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "lhLabel": "Warm Rolled Gadd9 Ending",
            "cue": "rit. — Unspoken Time (未說的時光) final resolution",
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
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 72,
        "theme": "taipei-nocturne"
      }
    }
  ]
});
})(window);
