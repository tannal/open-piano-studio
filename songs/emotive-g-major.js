(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "emotive-g-major",
  "title": "Emotive G Major Octaves",
  "subtitle": "G大調八度與六度練習 (圖3–7)",
  "artist": "Synthesia Transcription · Images 3–7",
  "bpm": 78,
  "defaultJianpu": false,
  "keyboardRange": [
    "G1",
    "C6"
  ],
  "keySignature": {
    "tonic": "G",
    "preferSharps": true,
    "label": "G Major / E Minor · 1 Black Key: F♯",
    "colorShiftLabel": "✦ Secondary Dominant",
    "blackKeys": [
      "F#"
    ],
    "borrowedNotes": [],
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
    "C": [
      "C",
      "E",
      "G"
    ],
    "Em": [
      "E",
      "G",
      "B"
    ],
    "D": [
      "D",
      "F#",
      "A"
    ],
    "Am": [
      "A",
      "C",
      "E"
    ],
    "G": [
      "G",
      "B",
      "D"
    ]
  },
  "bars": [
    {
      "section": "Motif A (Img 4)",
      "barNumber": 1,
      "chord": "C",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (C)",
      "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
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
          "note": "A5",
          "beat": 0,
          "dur": 1,
          "motion": "•"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 1,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4,
          "dur": 3,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 7,
          "dur": 1,
          "motion": "↑"
        }
      ]
    },
    {
      "section": "Motif A (Img 4)",
      "barNumber": 2,
      "chord": "C",
      "dynamic": "mf",
      "pedal": "clean-bar",
      "lhLabel": "Flowing 8th-Note Ripple (C)",
      "cue": "Img 4 · Resolve B octave down to A octave",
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
            "B4",
            "B5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↓"
        },
        {
          "notes": [
            "A4",
            "A5"
          ],
          "beat": 3,
          "dur": 3,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "A5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "="
        }
      ]
    },
    {
      "section": "Motif B (Img 5–6)",
      "barNumber": 3,
      "chord": "C",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (C)",
      "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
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
            "C5",
            "A5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "B4",
            "G5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "G5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Motif B (Img 5–6)",
      "barNumber": 4,
      "chord": "Em",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Em)",
      "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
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
            "B4",
            "B5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "B4",
            "B5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "section": "Motif C (Img 7)",
      "barNumber": 5,
      "chord": "D",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (D)",
      "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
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
            "G4",
            "G5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "C6"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "D5",
            "B5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Motif C (Img 7)",
      "barNumber": 6,
      "chord": "Am",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (Am)",
      "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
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
            "D5",
            "B5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "="
        },
        {
          "notes": [
            "E5",
            "C6"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D5",
            "B5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Motif D (Img 3)",
      "barNumber": 7,
      "chord": "C",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (C)",
      "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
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
            "D5",
            "B5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "="
        },
        {
          "notes": [
            "E5",
            "C6"
          ],
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "D5",
            "B5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Motif D (Img 3)",
      "barNumber": 8,
      "chord": "G",
      "dynamic": "f",
      "pedal": "clean-bar",
      "lhLabel": "Concert Octave + 10th Drive (G)",
      "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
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
          "notes": [
            "C5",
            "A5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "A5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "B4",
            "G5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 9,
      "chord": "C",
      "dynamic": "mp",
      "pedal": "clean-bar",
      "lhLabel": "1–5–8–10 Ballad Spread (C)",
      "cue": "Soften touch after the octave climax",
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
            "C5",
            "A5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "B4",
            "G5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 10,
      "chord": "D",
      "dynamic": "p",
      "pedal": "clean-bar",
      "ritFactor": 0.8,
      "lhLabel": "1–5–8–10 Ballad Spread (D)",
      "cue": "rit. — Suspended D major with F♯3 color",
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
            "A5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "D5",
            "F#5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "section": "Outro",
      "barNumber": 11,
      "chord": "G",
      "dynamic": "pp",
      "pedal": "hold",
      "ritFactor": 0.58,
      "isRolledEnd": true,
      "cue": "rit. — Resonant rolled G Major ending",
      "lh": [
        {
          "note": "G1",
          "beat": 0,
          "dur": 8
        },
        {
          "note": "D2",
          "beat": 1,
          "dur": 7
        },
        {
          "note": "G2",
          "beat": 2,
          "dur": 6
        }
      ],
      "rh": [
        {
          "note": "B4",
          "beat": 3,
          "dur": 5,
          "motion": "↑"
        },
        {
          "notes": [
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
  "history": [
    {
      "id": "v1",
      "version": 1,
      "timestamp": "Initial",
      "userPrompt": "Create \"Emotive G Major Octaves\"",
      "assistantSummary": "Original arrangement (11 bars · 78 BPM).",
      "tags": [
        "original",
        "11 bars"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Motif A (Img 4)",
            "barNumber": 1,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Spread: C2 → G2 → C3+E3",
            "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
            "lh": [
              {
                "note": "C2",
                "beat": 0,
                "dur": 4
              },
              {
                "note": "G2",
                "beat": 4,
                "dur": 2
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
                "note": "A5",
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Motif A (Img 4)",
            "barNumber": 2,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "LH Spread: G2 → C2 → G2",
            "cue": "Img 4 · Resolve B octave down to A octave",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C2",
                "beat": 2,
                "dur": 4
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
                  "B4",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "A5"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 3,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves: C2+C3 → E3+C4 → C2+C3",
            "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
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
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "C2",
                  "C3"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 4,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves: E2+E3 → E2+E3 → G3+B3",
            "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 0,
                "dur": 3
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
                "beat": 3,
                "dur": 3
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
                  "B4",
                  "B5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 5,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves: D2+D3 → F♯3+D4 → D2+D3",
            "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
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
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 6,
            "chord": "Am",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves: A1+A2 → A1+A2 → E3+C4",
            "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
            "lh": [
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 0,
                "dur": 3
              },
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 3,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "C4"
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
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "C6"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 7,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves: C2+C3 → E3+C4 → C2+C3",
            "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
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
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C2",
                  "C3"
                ],
                "beat": 4,
                "dur": 4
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
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "C6"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "LH Octaves: G1+G2 → G1+G2 → D3+B3 → G1+G2",
            "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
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
                "notes": [
                  "G1",
                  "G2"
                ],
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
                "notes": [
                  "G1",
                  "G2"
                ],
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Gentle LH: C2 → G2 → E3",
            "cue": "Soften touch after the octave climax",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.8,
            "lhLabel": "Gentle LH: D2 → A2 → F♯3",
            "cue": "rit. — Suspended D major with F♯3 color",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "A5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "F#5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 11,
            "chord": "G",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.58,
            "isRolledEnd": true,
            "cue": "rit. — Resonant rolled G Major ending",
            "lh": [
              {
                "note": "G1",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "D2",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "notes": [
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
            "section": "Motif A (Img 4)",
            "barNumber": 1,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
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
                "note": "A5",
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Motif A (Img 4)",
            "barNumber": 2,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Flowing 8th-Note Ripple (C)",
            "cue": "Img 4 · Resolve B octave down to A octave",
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
                  "B4",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "A5"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ]
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 3,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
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
                  "C5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 4,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Em)",
            "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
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
                  "B4",
                  "B5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 5,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (D)",
            "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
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
                  "G4",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "C6"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 6,
            "chord": "Am",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (Am)",
            "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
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
                  "D5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "C6"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 7,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (C)",
            "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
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
                  "D5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "notes": [
                  "E5",
                  "C6"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Concert Octave + 10th Drive (G)",
            "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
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
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "A5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "1–5–8–10 Ballad Spread (C)",
            "cue": "Soften touch after the octave climax",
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
                  "C5",
                  "A5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.8,
            "lhLabel": "1–5–8–10 Ballad Spread (D)",
            "cue": "rit. — Suspended D major with F♯3 color",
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
                  "A5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "F#5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Outro",
            "barNumber": 11,
            "chord": "G",
            "dynamic": "pp",
            "pedal": "hold",
            "ritFactor": 0.58,
            "isRolledEnd": true,
            "cue": "rit. — Resonant rolled G Major ending",
            "lh": [
              {
                "note": "G1",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "D2",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "B4",
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "notes": [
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
        "bpm": 78,
        "theme": "studio-dark"
      }
    }
  ]
});
})(window);
