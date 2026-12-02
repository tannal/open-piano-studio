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
            "section": "Motif A (Img 4)",
            "barNumber": 1,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (C)",
            "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 8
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
                "note": "B5",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif A (Img 4)",
            "barNumber": 2,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (C)",
            "cue": "Img 4 · Resolve B octave down to A octave",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 3,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (C)",
            "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 4,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Em)",
            "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 5,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (D)",
            "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 6,
            "chord": "Am",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (Am)",
            "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 7,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (C)",
            "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (G)",
            "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
            "lh": [
              {
                "note": "G2",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Outro",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手单音根音 (C)",
            "cue": "Soften touch after the octave climax",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Outro",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.8,
            "lhLabel": "左手单音根音 (D)",
            "cue": "rit. — Suspended D major with F♯3 color",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 8
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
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
                "note": "G2",
                "beat": 0,
                "dur": 8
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
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody",
            "lhLabel": "左手单音根音 (G)"
          }
        ],
        "bpm": 72,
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
            "section": "Motif A (Img 4)",
            "barNumber": 1,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (C)",
            "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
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
                "note": "B5",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif A (Img 4)",
            "barNumber": 2,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (C)",
            "cue": "Img 4 · Resolve B octave down to A octave",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 3,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (C)",
            "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 4,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Em)",
            "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 5,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (D)",
            "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 6,
            "chord": "Am",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (Am)",
            "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "E3",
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
                "note": "B5",
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 7,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (C)",
            "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (G)",
            "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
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
                "note": "A5",
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Outro",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手 1-5-1 骨架 (C)",
            "cue": "Soften touch after the octave climax",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
          },
          {
            "section": "Outro",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.8,
            "lhLabel": "左手 1-5-1 骨架 (D)",
            "cue": "rit. — Suspended D major with F♯3 color",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "F#5",
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody"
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
                "note": "B4",
                "beat": 3,
                "dur": 5,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "rhRole": "melody",
            "lhLabel": "左手 1-5-1 骨架 (G)"
          }
        ],
        "bpm": 78,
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
            "section": "Motif A (Img 4)",
            "barNumber": 1,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (C)",
            "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "E5",
                  "A5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "B5",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 4,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif A (Img 4)",
            "barNumber": 2,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (C)",
            "cue": "Img 4 · Resolve B octave down to A octave",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 3,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (C)",
            "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "E5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 4,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Em)",
            "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 5,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (D)",
            "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 6,
            "chord": "Am",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (Am)",
            "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "E3",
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
                  "E5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 7,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (C)",
            "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (G)",
            "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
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
                  "D5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Outro",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手自动挡 + 右手补和弦 (C)",
            "cue": "Soften touch after the octave climax",
            "lh": [
              {
                "note": "C3",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "E5",
                  "A5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Outro",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.8,
            "lhLabel": "左手自动挡 + 右手补和弦 (D)",
            "cue": "rit. — Suspended D major with F♯3 color",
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
                "dur": 4
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#5",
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
            ],
            "rhRole": "melody+harmony"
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
                  "B4"
                ],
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
            ],
            "rhRole": "melody+harmony",
            "lhLabel": "左手自动挡 + 右手补和弦 (G)"
          }
        ],
        "bpm": 78,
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
            "section": "Motif A (Img 4)",
            "barNumber": 1,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (C)",
            "cue": "Img 4 · Alternating RH octaves B ↔ C over C major",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E4",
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
                "note": "G3",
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
                  "E5",
                  "A5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "B5",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 4,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif A (Img 4)",
            "barNumber": 2,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (C)",
            "cue": "Img 4 · Resolve B octave down to A octave",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E4",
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
                "note": "G3",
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
                  "G5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 6,
                "dur": 2,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 3,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (C)",
            "cue": "Img 5–6 · Descending 6ths (C+A → B+G) into G octave",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E4",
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
                "note": "G3",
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
                  "E5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif B (Img 5–6)",
            "barNumber": 4,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Em)",
            "cue": "Img 5–6 · Driving repeated B4+B5 octaves over Em",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "E4",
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
                "note": "E4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "E4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 5,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (D)",
            "cue": "Img 7 · Watch F♯3 black key! RH G → C → D+B 6th",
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
                "note": "F#4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F#4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "D4",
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif C (Img 7)",
            "barNumber": 6,
            "chord": "Am",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (Am)",
            "cue": "Img 7 · Expressive 6th sway (D+B → E+C → D+B)",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "E3",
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
                "note": "E3",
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
                  "E5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 7,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (C)",
            "cue": "Img 3 · Repeat 6th sway (D+B → E+C → D+B) over C",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E4",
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
                "note": "G3",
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
                  "G5",
                  "B5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Motif D (Img 3)",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (G)",
            "cue": "Img 3 · Land warmly on (C+A) → (C+A) → (B+G) over G",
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
                "note": "B3",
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
                  "D5",
                  "A5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A5",
                "beat": 2,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Outro",
            "barNumber": 9,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "左手半拍流动织体 (C)",
            "cue": "Soften touch after the octave climax",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "E4",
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
                "note": "G3",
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
                  "E5",
                  "A5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "G5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ],
            "rhRole": "melody+harmony"
          },
          {
            "section": "Outro",
            "barNumber": 10,
            "chord": "D",
            "dynamic": "p",
            "pedal": "clean-bar",
            "ritFactor": 0.8,
            "lhLabel": "左手半拍流动织体 (D)",
            "cue": "rit. — Suspended D major with F♯3 color",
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
                "note": "F#4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F#4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "D4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#5",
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
            ],
            "rhRole": "melody+harmony"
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
                "note": "B3",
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
                  "B4"
                ],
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
            ],
            "rhRole": "melody+harmony",
            "lhLabel": "左手半拍流动织体 (G)"
          }
        ],
        "bpm": 78,
        "theme": "taipei-nocturne"
      }
    }
  ]
});
})(window);
