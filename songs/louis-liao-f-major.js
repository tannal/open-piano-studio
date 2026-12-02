(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "louis-liao-f-major",
  "title": "Louis Liao F Major Study",
  "subtitle": "F大調鋼琴練習 (圖1–2)",
  "artist": "Louis Liao Style · Transcribed from Screenshots",
  "bpm": 74,
  "defaultJianpu": true,
  "keyboardRange": [
    "F2",
    "B5"
  ],
  "keySignature": {
    "tonic": "F",
    "preferSharps": false,
    "label": "F Major · 1 Black Key: B♭ (4)",
    "colorShiftLabel": "✦ Passing Harmony",
    "blackKeys": [
      "Bb"
    ],
    "borrowedNotes": [],
    "scaleNotes": [
      "F",
      "G",
      "A",
      "Bb",
      "C",
      "D",
      "E"
    ]
  },
  "chordTones": {
    "Am/E": [
      "A",
      "C",
      "E"
    ],
    "Dm": [
      "D",
      "F",
      "A"
    ],
    "F → B♭": [
      "F",
      "A",
      "C",
      "Bb",
      "D"
    ],
    "Gm7/C": [
      "G",
      "Bb",
      "D",
      "F",
      "C"
    ],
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
    "Gm7": [
      "G",
      "Bb",
      "D",
      "F"
    ],
    "C7": [
      "C",
      "E",
      "G",
      "Bb"
    ],
    "F": [
      "F",
      "A",
      "C"
    ]
  },
  "bars": [
    {
      "section": "Phrase A (Img 2)",
      "barNumber": 1,
      "chord": "Am/E",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Am/E)",
      "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
      "lh": [
        {
          "note": "E3",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "E4",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Ab4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "E4",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "E4",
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
            "G4",
            "C5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "•"
        },
        {
          "note": "C5",
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "G5",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 5,
          "dur": 3,
          "motion": "="
        }
      ]
    },
    {
      "section": "Phrase A (Img 2)",
      "barNumber": 2,
      "chord": "Dm",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Dm)",
      "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
      "lh": [
        {
          "note": "D3",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "A3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "D4",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "F4",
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
          "note": "D4",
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
            "D5",
            "F5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 6,
          "dur": 1,
          "motion": "="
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
      "section": "Phrase B (Img 1)",
      "barNumber": 3,
      "chord": "F → B♭",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th Split Arpeggio: F → B♭",
      "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
      "lh": [
        {
          "note": "F3",
          "beat": 0,
          "dur": 1
        },
        {
          "note": "C4",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "F4",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "A4",
          "beat": 3,
          "dur": 1
        },
        {
          "note": "Bb3",
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F4",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Bb4",
          "beat": 6,
          "dur": 1
        },
        {
          "note": "D5",
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "F5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 3,
          "motion": "="
        }
      ]
    },
    {
      "section": "Phrase B (Img 1)",
      "barNumber": 4,
      "chord": "Gm7/C",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (Gm7/C)",
      "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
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
            "C5",
            "E5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "C5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Chorus Loop",
      "barNumber": 5,
      "chord": "Am/E",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Am/E)",
      "cue": "Repeat Phrase A with warmer weight on G5",
      "lh": [
        {
          "notes": [
            "E3",
            "E4"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "C4",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "E4",
            "Ab4"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "C4",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "E4",
            "Ab4"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "G4",
            "C5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "note": "G5",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 5,
          "dur": 3,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus Loop",
      "barNumber": 6,
      "chord": "Dm",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Dm)",
      "cue": "Climb cleanly to A5 peak",
      "lh": [
        {
          "notes": [
            "D3",
            "D4"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "D4",
            "F4"
          ],
          "beat": 3,
          "dur": 2
        },
        {
          "note": "A3",
          "beat": 5,
          "dur": 1
        },
        {
          "notes": [
            "D4",
            "F4"
          ],
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "F5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G5",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A5",
          "beat": 6,
          "dur": 1,
          "motion": "="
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
      "section": "Chorus Loop",
      "barNumber": 7,
      "chord": "F → B♭",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Split Octave Drive: F → B♭",
      "cue": "Keep B♭ black key centered under finger 2/3",
      "lh": [
        {
          "notes": [
            "F3",
            "F4"
          ],
          "beat": 0,
          "dur": 2
        },
        {
          "note": "C4",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "F4",
            "A4"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Bb3",
            "Bb4"
          ],
          "beat": 4,
          "dur": 2
        },
        {
          "note": "F4",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "Bb4",
            "D5"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "D5",
            "F5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "Bb4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 4,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "F5",
          "beat": 5,
          "dur": 3,
          "motion": "="
        }
      ]
    },
    {
      "section": "Chorus Loop",
      "barNumber": 8,
      "chord": "Gm7/C",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Gm7/C)",
      "cue": "Prepare to resolve into F Major cadence",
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
            "C5",
            "E5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "G5",
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "C5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Cadence",
      "barNumber": 9,
      "chord": "B♭",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (B♭)",
      "cue": "Warm subdominant sigh on B♭",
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
            "D5",
            "F5"
          ],
          "beat": 0,
          "dur": 4,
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
      "section": "Cadence",
      "barNumber": 10,
      "chord": "F/A",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (F/A)",
      "cue": "Stepwise bass descent B♭2 → A2",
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
          "dur": 4,
          "motion": "="
        },
        {
          "note": "A4",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Cadence",
      "barNumber": 11,
      "chord": "Gm7",
      "dynamic": "p",
      "pedal": "clean-bar",
      "ritFactor": 0.82,
      "lhLabel": "1–5–8–10 Ballad Spread (Gm7)",
      "cue": "rit. — Gentle pre-dominant turnaround",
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
          "note": "Bb4",
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "A4",
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "G4",
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Cadence",
      "barNumber": 12,
      "chord": "F",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.6,
      "isRolledEnd": true,
      "cue": "rit. — Warm rolled F Major resolution",
      "lh": [
        {
          "note": "F2",
          "beat": 0,
          "dur": 8
        },
        {
          "note": "C3",
          "beat": 1,
          "dur": 7
        },
        {
          "note": "F3",
          "beat": 2,
          "dur": 6
        }
      ],
      "rh": [
        {
          "note": "A4",
          "beat": 3,
          "dur": 5,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "F5"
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
      "userPrompt": "Create \"Louis Liao F Major Study\"",
      "assistantSummary": "Original arrangement (12 bars · 74 BPM).",
      "tags": [
        "original",
        "12 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 1,
            "chord": "Am/E",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Arpeggio: E3 → A3 → C4",
            "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 2,
            "chord": "Dm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Arpeggio: D3 → A3 → D4 → D3",
            "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "D4",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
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
            "section": "Phrase B (Img 1)",
            "barNumber": 3,
            "chord": "F → B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Anchor: F3 → B♭3 (Watch B♭!)",
            "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
            "lh": [
              {
                "note": "F3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 4,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Walk: B♭2 → G3 → C4 → B♭2",
            "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "C5",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus Loop",
            "barNumber": 5,
            "chord": "Am/E",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "4-Note Flowing LH: E3 → A3 → C4 → A3",
            "cue": "Repeat Phrase A with warmer weight on G5",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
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
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus Loop",
            "barNumber": 6,
            "chord": "Dm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "4-Note Flowing LH: D3 → A3 → D4 → A3",
            "cue": "Climb cleanly to A5 peak",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "D4",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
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
            "section": "Chorus Loop",
            "barNumber": 7,
            "chord": "F → B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Anchor: F3 → B♭3",
            "cue": "Keep B♭ black key centered under finger 2/3",
            "lh": [
              {
                "note": "F3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus Loop",
            "barNumber": 8,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Walk: B♭2 → G3 → C4 → B♭2",
            "cue": "Prepare to resolve into F Major cadence",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "C5",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Cadence",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH Arpeggio: B♭2 → F3 → B♭3",
            "cue": "Warm subdominant sigh on B♭",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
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
            "section": "Cadence",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "LH Arpeggio: A2 → F3 → A3",
            "cue": "Stepwise bass descent B♭2 → A2",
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
                "dur": 4,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Cadence",
            "barNumber": 11,
            "chord": "Gm7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.82,
            "lhLabel": "LH Arpeggio: G2 → D3 → F3",
            "cue": "rit. — Gentle pre-dominant turnaround",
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
                "note": "F3",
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
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Cadence",
            "barNumber": 12,
            "chord": "F",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.6,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled F Major resolution",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "C3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5"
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
            "section": "Phrase A (Img 2)",
            "barNumber": 1,
            "chord": "Am/E",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Am/E)",
            "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "E4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "E4",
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
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 2,
            "chord": "Dm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Dm)",
            "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F4",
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
                "note": "D4",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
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
            "section": "Phrase B (Img 1)",
            "barNumber": 3,
            "chord": "F → B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th Split Arpeggio: F → B♭",
            "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
            "lh": [
              {
                "note": "F3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "F4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "D5",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 4,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (Gm7/C)",
            "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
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
                  "C5",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus Loop",
            "barNumber": 5,
            "chord": "Am/E",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am/E)",
            "cue": "Repeat Phrase A with warmer weight on G5",
            "lh": [
              {
                "notes": [
                  "E3",
                  "E4"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "E4",
                  "Ab4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "E4",
                  "Ab4"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus Loop",
            "barNumber": 6,
            "chord": "Dm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Dm)",
            "cue": "Climb cleanly to A5 peak",
            "lh": [
              {
                "notes": [
                  "D3",
                  "D4"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "D4",
                  "F4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "D4",
                  "F4"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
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
            "section": "Chorus Loop",
            "barNumber": 7,
            "chord": "F → B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Split Octave Drive: F → B♭",
            "cue": "Keep B♭ black key centered under finger 2/3",
            "lh": [
              {
                "notes": [
                  "F3",
                  "F4"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "F4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Bb3",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F4",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus Loop",
            "barNumber": 8,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Gm7/C)",
            "cue": "Prepare to resolve into F Major cadence",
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
                  "C5",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Cadence",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (B♭)",
            "cue": "Warm subdominant sigh on B♭",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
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
            "section": "Cadence",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (F/A)",
            "cue": "Stepwise bass descent B♭2 → A2",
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
                "dur": 4,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Cadence",
            "barNumber": 11,
            "chord": "Gm7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.82,
            "lhLabel": "1–5–8–10 Ballad Spread (Gm7)",
            "cue": "rit. — Gentle pre-dominant turnaround",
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
                "note": "Bb4",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Cadence",
            "barNumber": 12,
            "chord": "F",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.6,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled F Major resolution",
            "lh": [
              {
                "note": "F2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "C3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5"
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
            "section": "Phrase A (Img 2)",
            "barNumber": 1,
            "chord": "Am/E",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Am/E)",
            "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 2,
            "chord": "Dm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Dm)",
            "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "F5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 3,
            "chord": "F → B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F → B♭)",
            "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 4,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7/C)",
            "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 5,
            "chord": "Am/E",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Am/E)",
            "cue": "Repeat Phrase A with warmer weight on G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 6,
            "chord": "Dm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Dm)",
            "cue": "Climb cleanly to A5 peak",
            "lh": [
              {
                "note": "D2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "F5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 7,
            "chord": "F → B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F → B♭)",
            "cue": "Keep B♭ black key centered under finger 2/3",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 8,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Gm7/C)",
            "cue": "Prepare to resolve into F Major cadence",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Cadence",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (B♭)",
            "cue": "Warm subdominant sigh on B♭",
            "lh": [
              {
                "note": "Bb2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "F5",
                "beat": 0,
                "dur": 4,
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Cadence",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (F/A)",
            "cue": "Stepwise bass descent B♭2 → A2",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "C5",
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
            "section": "Cadence",
            "barNumber": 11,
            "chord": "Gm7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.82,
            "lhLabel": "左手单音根音 (Gm7)",
            "cue": "rit. — Gentle pre-dominant turnaround",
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
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Cadence",
            "barNumber": 12,
            "chord": "F",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.6,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled F Major resolution",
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
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody",
            "lhLabel": "左手单音根音 (F)"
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
            "section": "Phrase A (Img 2)",
            "barNumber": 1,
            "chord": "Am/E",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Am/E)",
            "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "•"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 2,
            "chord": "Dm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Dm)",
            "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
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
                "note": "F5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 3,
            "chord": "F → B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F → B♭)",
            "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 4,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7/C)",
            "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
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
                "note": "E5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 5,
            "chord": "Am/E",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Am/E)",
            "cue": "Repeat Phrase A with warmer weight on G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "C5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 6,
            "chord": "Dm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Dm)",
            "cue": "Climb cleanly to A5 peak",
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
                "note": "F5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 7,
            "chord": "F → B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F → B♭)",
            "cue": "Keep B♭ black key centered under finger 2/3",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 8,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Gm7/C)",
            "cue": "Prepare to resolve into F Major cadence",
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
                "note": "E5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "G5",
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Cadence",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (B♭)",
            "cue": "Warm subdominant sigh on B♭",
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
                "note": "F5",
                "beat": 0,
                "dur": 4,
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
            ],
            "rhRole": "melody"
          },
          {
            "section": "Cadence",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (F/A)",
            "cue": "Stepwise bass descent B♭2 → A2",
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
            "section": "Cadence",
            "barNumber": 11,
            "chord": "Gm7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.82,
            "lhLabel": "左手 1-5-1 骨架 (Gm7)",
            "cue": "rit. — Gentle pre-dominant turnaround",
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
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Cadence",
            "barNumber": 12,
            "chord": "F",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.6,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled F Major resolution",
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
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody",
            "lhLabel": "左手 1-5-1 骨架 (F)"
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
            "section": "Phrase A (Img 2)",
            "barNumber": 1,
            "chord": "Am/E",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Am/E)",
            "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E3",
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
                "motion": "•"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 2,
            "chord": "Dm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Dm)",
            "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 3,
            "chord": "F → B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F → B♭)",
            "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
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
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 4,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7/C)",
            "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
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
                  "Bb4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 5,
            "chord": "Am/E",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Am/E)",
            "cue": "Repeat Phrase A with warmer weight on G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C5",
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 6,
            "chord": "Dm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Dm)",
            "cue": "Climb cleanly to A5 peak",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "F5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 7,
            "chord": "F → B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F → B♭)",
            "cue": "Keep B♭ black key centered under finger 2/3",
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
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 8,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7/C)",
            "cue": "Prepare to resolve into F Major cadence",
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
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Cadence",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (B♭)",
            "cue": "Warm subdominant sigh on B♭",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "D5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Cadence",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (F/A)",
            "cue": "Stepwise bass descent B♭2 → A2",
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
                  "A4",
                  "C5"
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
            "section": "Cadence",
            "barNumber": 11,
            "chord": "Gm7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.82,
            "lhLabel": "左手自动挡 + 右手补和弦 (Gm7)",
            "cue": "rit. — Gentle pre-dominant turnaround",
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
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Cadence",
            "barNumber": 12,
            "chord": "F",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.6,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled F Major resolution",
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
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony",
            "lhLabel": "左手自动挡 + 右手补和弦 (F)"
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
            "section": "Phrase A (Img 2)",
            "barNumber": 1,
            "chord": "Am/E",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Am/E)",
            "cue": "Img 2 · Dyad G4+C5 leaps up to repeated G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "E3",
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
                "motion": "•"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Phrase A (Img 2)",
            "barNumber": 2,
            "chord": "Dm",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Dm)",
            "cue": "Img 2 · Dyad D5+F5 climbs G5 → A5 (B♭4 pickup)",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 3,
            "chord": "F → B♭",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F → B♭)",
            "cue": "Img 1 · Dyad D5+F5 drops to B♭4 then repeated F5",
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
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Phrase B (Img 1)",
            "barNumber": 4,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7/C)",
            "cue": "Img 1 · Dyad C5+E5 climbs F5 → G5 → G4+C5",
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
                  "Bb4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 5,
            "chord": "Am/E",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Am/E)",
            "cue": "Repeat Phrase A with warmer weight on G5",
            "lh": [
              {
                "note": "E2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "A4",
                  "C5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "C5",
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 6,
            "chord": "Dm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Dm)",
            "cue": "Climb cleanly to A5 peak",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "F5",
                  "A5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 7,
            "chord": "F → B♭",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F → B♭)",
            "cue": "Keep B♭ black key centered under finger 2/3",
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
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Chorus Loop",
            "barNumber": 8,
            "chord": "Gm7/C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Gm7/C)",
            "cue": "Prepare to resolve into F Major cadence",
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
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "D5",
                  "G5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Cadence",
            "barNumber": 9,
            "chord": "B♭",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (B♭)",
            "cue": "Warm subdominant sigh on B♭",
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
                  "D5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "D5"
                ],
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
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Cadence",
            "barNumber": 10,
            "chord": "F/A",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (F/A)",
            "cue": "Stepwise bass descent B♭2 → A2",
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
                  "A4",
                  "C5"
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
            "section": "Cadence",
            "barNumber": 11,
            "chord": "Gm7",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.82,
            "lhLabel": "左手半拍流动织体 (Gm7)",
            "cue": "rit. — Gentle pre-dominant turnaround",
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
                "note": "A4",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Cadence",
            "barNumber": 12,
            "chord": "F",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.6,
            "isRolledEnd": true,
            "cue": "rit. — Warm rolled F Major resolution",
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
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony",
            "lhLabel": "左手半拍流动织体 (F)"
          }
        ],
        "bpm": 74,
        "theme": "taipei-nocturne"
      }
    }
  ]
});
})(window);
