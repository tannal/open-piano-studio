(function (global) {
  'use strict';
  const PianoStudio = (global.PianoStudio = global.PianoStudio || {});
  PianoStudio.registerSong({
  "id": "dong-feng-po-evolution",
  "title": "East Wind → Ink & Thunder",
  "subtitle": "東風破 · 中國風抒情搖滾 (4版本含快版)",
  "artist": "Full 94b MIDI · Lyrical Rock · New Song · 122 BPM Fast Rock",
  "theme": "taipei-nocturne",
  "bpm": 122,
  "defaultJianpu": true,
  "keyboardRange": [
    "A1",
    "A5"
  ],
  "keySignature": {
    "tonic": "G",
    "preferSharps": true,
    "label": "G Major → A♭ Major Climax · Chinese Pentatonic",
    "colorShiftLabel": "✦ +1 Semitone Key Change: A♭ Major (B♭, E♭, A♭, D♭)",
    "blackKeys": [
      "F#"
    ],
    "borrowedNotes": [
      "Ab",
      "Bb",
      "Db",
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
    "D5": [
      "D",
      "A",
      "E"
    ],
    "A♭": [
      "Ab",
      "C",
      "Eb"
    ],
    "E♭/G": [
      "Eb",
      "G",
      "Bb"
    ],
    "Fm": [
      "F",
      "Ab",
      "C"
    ],
    "Fm7": [
      "F",
      "Ab",
      "C",
      "Eb"
    ],
    "Cm7": [
      "C",
      "Eb",
      "G",
      "Bb"
    ],
    "D♭": [
      "Db",
      "F",
      "Ab"
    ],
    "D♭maj9": [
      "Db",
      "F",
      "Ab",
      "C",
      "Eb"
    ],
    "B♭m7": [
      "Bb",
      "Db",
      "F",
      "Ab"
    ],
    "E♭": [
      "Eb",
      "G",
      "Bb"
    ],
    "A♭add9": [
      "Ab",
      "Bb",
      "C",
      "Eb"
    ]
  },
  "bars": [
    {
      "barNumber": 1,
      "pedal": "clean-bar",
      "section": "Guzheng Intro",
      "chord": "Gadd9",
      "dynamic": "f",
      "lhLabel": "Fast Rock 8th Chug (G)",
      "cue": "⚡ Fast Guzheng-Rock Riff! Driving 122 BPM intro",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "D3",
            "G3"
          ],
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
          "dur": 1,
          "motion": "•"
        },
        {
          "note": "E5",
          "beat": 1,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "B4",
            "G5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 4,
          "dur": 1,
          "motion": "↓"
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
            "B4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 2,
      "pedal": "clean-bar",
      "section": "Guzheng Intro",
      "chord": "Em7",
      "dynamic": "f",
      "lhLabel": "Fast Rock 8th Chug (Em)",
      "cue": "Pentatonic answer E5 → D5 → B4 → A4",
      "lh": [
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "E2",
            "B2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "B2",
            "E3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "B4",
            "E5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "D5",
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
            "E4",
            "A4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "E4",
            "G4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 3,
      "pedal": "clean-bar",
      "section": "Guzheng Intro",
      "chord": "Cmaj9",
      "dynamic": "f",
      "lhLabel": "Fast Rock 8th Chug (C)",
      "cue": "Soaring open 5th chime G4+D5 → E5 → G5",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "C2",
            "G2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "G2",
            "C3"
          ],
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
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 2,
          "dur": 2,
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
          "note": "E5",
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 4,
      "pedal": "clean-bar",
      "section": "Guzheng Intro",
      "chord": "D5",
      "dynamic": "f",
      "lhLabel": "Fast Rock Power Build (D5)",
      "cue": "Power-5th D5 launch into Verse 1!",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "D2",
            "A2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "A2",
            "D3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "A4",
            "D5",
            "E5"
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
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "A4",
            "E5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 5,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "G",
      "dynamic": "mf",
      "lhLabel": "Fast Rock Chug (G)",
      "cue": "Pentatonic storytelling: B4 → D5 → E5 → D5 → B4",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "D3",
            "G3"
          ],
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
          "note": "E5",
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
      "barNumber": 6,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "D/F♯",
      "dynamic": "mf",
      "lhLabel": "Fast Rock Chug (F♯)",
      "cue": "Descending slash bass F♯2 under A4 → B4 → D5",
      "lh": [
        {
          "notes": [
            "F#2",
            "F#3"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "C#3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "F#2",
            "C#3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "F#2",
            "F#3"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C#3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "C#3",
            "F#3"
          ],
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
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "B4",
          "beat": 2,
          "dur": 2,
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
      "barNumber": 7,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "Em7",
      "dynamic": "mf",
      "lhLabel": "Fast Rock Chug (Em)",
      "cue": "Chinese-wind sigh: B4 → A4 → G4 → E4 → G4",
      "lh": [
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "E2",
            "B2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "B2",
            "E3"
          ],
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
            "E4",
            "G4"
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
      ]
    },
    {
      "barNumber": 8,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "Bm7",
      "dynamic": "mf",
      "lhLabel": "Fast Rock Chug (Bm)",
      "cue": "Ancient-scroll minor cadence B4 → D5 → A4",
      "lh": [
        {
          "notes": [
            "B1",
            "B2"
          ],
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
          "notes": [
            "B1",
            "F#2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "B1",
            "B2"
          ],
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
          "notes": [
            "F#2",
            "B2"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "F#4",
            "B4"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 3,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "F#4",
            "A4"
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
      "chord": "Cmaj9",
      "dynamic": "mf",
      "lhLabel": "Fast Rock Chug (C)",
      "cue": "Warm surge G4 → A4 → B4 → D5 → E5",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "C2",
            "G2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "G2",
            "C3"
          ],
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
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "A4",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "B4",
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
      "barNumber": 10,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "G",
      "dynamic": "mf",
      "lhLabel": "Fast Rock Chug (G)",
      "cue": "Open pentatonic arch D5 → B4 → G4",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "D3",
            "G3"
          ],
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
            "G4"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 11,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "Am7",
      "dynamic": "f",
      "lhLabel": "Fast Rock Chug (Am)",
      "cue": "Building guitar-like intensity A4 → B4 → C5 → D5",
      "lh": [
        {
          "notes": [
            "A1",
            "A2"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "E2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "A1",
            "E2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "A1",
            "A2"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "E2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "A2"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "E4",
            "A4"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "note": "B4",
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "E4",
            "C5"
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
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 12,
      "pedal": "clean-bar",
      "section": "Verse 1",
      "chord": "D",
      "dynamic": "f",
      "lhLabel": "Fast Rock Crash (D)",
      "cue": "Soaring rock pickup into Chorus 1: D5 → E5 → G5!",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "D2",
            "A2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "A2",
            "D3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "A4",
            "D5",
            "F#5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "note": "D5",
          "beat": 4,
          "dur": 1,
          "motion": "↓"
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
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 13,
      "pedal": "clean-bar",
      "section": "Chorus 1",
      "chord": "G",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Chug (G)",
      "cue": "Anthemic Chinese Rock Hook — G5 → E5 → D5 → E5!",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "G4",
            "D5",
            "G5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "B4",
            "E5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↓"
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
          "notes": [
            "G4",
            "B4",
            "E5"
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
      "lhLabel": "⚡ Fast Rock Chug (D/F♯)",
      "cue": "Soaring pentatonic leap to A5 peak!",
      "lh": [
        {
          "notes": [
            "F#2",
            "F#3"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "C#3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "F#2",
            "C#3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "F#2",
            "F#3"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "C#3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "F#3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "C#3",
            "F#3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "A4",
            "D5",
            "F#5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "D5",
            "A5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "D5",
            "G5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "A4",
            "D5",
            "F#5"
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
      "lhLabel": "⚡ Fast Rock Chug (Em7)",
      "cue": "Heroic minor descent E5 → D5 → B4 → D5",
      "lh": [
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "E2",
            "B2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "B2",
            "E3"
          ],
          "beat": 7,
          "dur": 1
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
            "E4",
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
      "barNumber": 16,
      "pedal": "clean-bar",
      "section": "Chorus 1",
      "chord": "Bm7",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Chug (Bm7)",
      "cue": "Bittersweet ancient-wind suspension",
      "lh": [
        {
          "notes": [
            "B1",
            "B2"
          ],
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
          "notes": [
            "B1",
            "F#2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "B1",
            "B2"
          ],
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
          "notes": [
            "F#2",
            "B2"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "F#4",
            "B4",
            "D5"
          ],
          "beat": 0,
          "dur": 3,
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
            "F#4",
            "A4",
            "D5"
          ],
          "beat": 4,
          "dur": 4,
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
      "lhLabel": "⚡ Fast Rock Chug (Cmaj9)",
      "cue": "Sweeping lyrical rock arch E5 → G5 → E5 → D5",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "C2",
            "G2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "G2",
            "C3"
          ],
          "beat": 7,
          "dur": 1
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
            "B4",
            "E5",
            "G5"
          ],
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
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 18,
      "pedal": "clean-bar",
      "section": "Chorus 1",
      "chord": "G",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Chug (G)",
      "cue": "Resonant resolution D5 → B4 → G4 → B4",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 7,
          "dur": 1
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
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "D4",
            "G4",
            "B4"
          ],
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
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "D4",
            "G4",
            "B4"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 19,
      "pedal": "clean-bar",
      "section": "Chorus 1",
      "chord": "Am7",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Chug (Am7)",
      "cue": "Driving climb C5 → D5 → E5 → G5",
      "lh": [
        {
          "notes": [
            "A1",
            "A2"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "E2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "A1",
            "E2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "A1",
            "A2"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "E2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "A2",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "A2"
          ],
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
          "motion": "↑"
        },
        {
          "notes": [
            "G4",
            "C5",
            "E5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "B4",
            "E5",
            "G5"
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
      "chord": "D",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Crash (D)",
      "cue": "Hold soaring D5 before Guitar/Guzheng Bridge!",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "D2",
            "A2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "A2",
            "D3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "A4",
            "D5",
            "F#5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "notes": [
            "A4",
            "D5",
            "E5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 21,
      "pedal": "clean-bar",
      "section": "Rock Bridge",
      "chord": "Em7",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Solo (Em)",
      "cue": "Rapid pentatonic solo lick: G5→E5→D5→E5→G5→A5!",
      "lh": [
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "E2",
            "B2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "E2",
            "E3"
          ],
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
          "notes": [
            "B2",
            "E3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "note": "G5",
          "beat": 0,
          "dur": 1,
          "motion": "↑"
        },
        {
          "note": "E5",
          "beat": 1,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "D5",
          "beat": 2,
          "dur": 1,
          "motion": "↓"
        },
        {
          "note": "E5",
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
            "D5",
            "A5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 22,
      "pedal": "clean-bar",
      "section": "Rock Bridge",
      "chord": "Cmaj9",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Rock Solo (C)",
      "cue": "Cascading Guzheng sweep A5 → G5 → E5 → D5",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "C2",
            "G2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "G2",
            "C3"
          ],
          "beat": 7,
          "dur": 1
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
            "E5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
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
      "barNumber": 23,
      "pedal": "clean-bar",
      "section": "Rock Bridge",
      "chord": "D",
      "dynamic": "f",
      "lhLabel": "⚡ Fast Drum Build (D)",
      "cue": "Prepare for +1 semitone modulation to A♭ Major!",
      "lh": [
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "D2",
            "A2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "D2",
            "D3"
          ],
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
          "notes": [
            "A2",
            "D3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "A4",
            "D5",
            "F#5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "A4",
            "D5",
            "F#5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "="
        }
      ]
    },
    {
      "barNumber": 24,
      "pedal": "clean-bar",
      "section": "Rock Bridge",
      "chord": "E♭",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "✦ Key-Up Pivot Dominant: E♭ (A♭ Major!)",
      "cue": "✦ KEY CHANGE! E♭ dominant launches Final Chorus in A♭ Major!",
      "lh": [
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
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
          "notes": [
            "Eb2",
            "Bb2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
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
          "notes": [
            "Bb2",
            "Eb3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Bb4",
            "Eb5",
            "G5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "Bb4",
            "Eb5",
            "Ab5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 25,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "A♭",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (A♭)",
      "cue": "✦ +1 Semitone Key-Up Climax! Full octave rock power!",
      "lh": [
        {
          "notes": [
            "Ab2",
            "Ab3"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Ab3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Ab2",
            "Eb3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Ab2",
            "Ab3"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Ab3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "Eb3",
            "Ab3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Ab4",
            "Eb5",
            "Ab5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "F5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "Eb5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "F5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 26,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "E♭/G",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (E♭/G)",
      "cue": "Soaring pentatonic leap to A5 peak!",
      "lh": [
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "G2",
            "D3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "G2",
            "G3"
          ],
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
          "notes": [
            "D3",
            "G3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Bb4",
            "Eb5",
            "G5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Bb4",
            "Eb5",
            "Bb5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Bb4",
            "Eb5",
            "Ab5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Bb4",
            "Eb5",
            "G5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 27,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "Fm7",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (Fm7)",
      "cue": "Heroic minor descent E5 → D5 → B4 → D5",
      "lh": [
        {
          "notes": [
            "F2",
            "F3"
          ],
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
          "notes": [
            "F2",
            "C3"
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
          "notes": [
            "C3",
            "F3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Ab4",
            "C5",
            "F5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "Eb5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "F4",
            "Ab4",
            "C5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "Eb5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 28,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "Cm7",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (Cm7)",
      "cue": "Bittersweet ancient-wind suspension",
      "lh": [
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "C2",
            "G2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "C2",
            "C3"
          ],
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
          "notes": [
            "G2",
            "C3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "G4",
            "C5",
            "Eb5"
          ],
          "beat": 0,
          "dur": 3,
          "motion": "="
        },
        {
          "note": "C5",
          "beat": 3,
          "dur": 1,
          "motion": "↓"
        },
        {
          "notes": [
            "G4",
            "Bb4",
            "Eb5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 29,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "D♭maj9",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (D♭maj9)",
      "cue": "Sweeping lyrical rock arch E5 → G5 → E5 → D5",
      "lh": [
        {
          "notes": [
            "Db2",
            "Db3"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Ab2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Db3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Db2",
            "Ab2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Db2",
            "Db3"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "Ab2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Db3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "Ab2",
            "Db3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Ab4",
            "C5",
            "F5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "F5",
            "Ab5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "F5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "Eb5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 30,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "A♭",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (A♭)",
      "cue": "Resonant resolution D5 → B4 → G4 → B4",
      "lh": [
        {
          "notes": [
            "Ab2",
            "Ab3"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Ab3",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Ab2",
            "Eb3"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Ab2",
            "Ab3"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "Eb3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Ab3",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "Eb3",
            "Ab3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Ab4",
            "C5",
            "Eb5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "="
        },
        {
          "notes": [
            "Eb4",
            "Ab4",
            "C5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Eb4",
            "Ab4"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↓"
        },
        {
          "notes": [
            "Eb4",
            "Ab4",
            "C5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 31,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "B♭m7",
      "dynamic": "ff",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Chug (B♭m7)",
      "cue": "Driving climb C5 → D5 → E5 → G5",
      "lh": [
        {
          "notes": [
            "Bb1",
            "Bb2"
          ],
          "beat": 0,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 1,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 2,
          "dur": 1
        },
        {
          "notes": [
            "Bb1",
            "F2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Bb1",
            "Bb2"
          ],
          "beat": 4,
          "dur": 1
        },
        {
          "note": "F2",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Bb2",
          "beat": 6,
          "dur": 1
        },
        {
          "notes": [
            "F2",
            "Bb2"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "F4",
            "Bb4",
            "Db5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Ab4",
            "C5",
            "Eb5"
          ],
          "beat": 2,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "Ab4",
            "Db5",
            "F5"
          ],
          "beat": 4,
          "dur": 2,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "F5",
            "Ab5"
          ],
          "beat": 6,
          "dur": 2,
          "motion": "↑"
        }
      ]
    },
    {
      "barNumber": 32,
      "pedal": "clean-bar",
      "section": "Final Chorus (A♭)",
      "chord": "E♭",
      "dynamic": "f",
      "colorShift": true,
      "lhLabel": "⚡ Fast Rock Crash (E♭)",
      "cue": "Grand climax landing before Outro!",
      "lh": [
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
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
          "notes": [
            "Eb2",
            "Bb2"
          ],
          "beat": 3,
          "dur": 1
        },
        {
          "notes": [
            "Eb2",
            "Eb3"
          ],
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
          "notes": [
            "Bb2",
            "Eb3"
          ],
          "beat": 7,
          "dur": 1
        }
      ],
      "rh": [
        {
          "notes": [
            "Bb4",
            "Eb5",
            "G5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↓"
        },
        {
          "notes": [
            "Bb4",
            "Eb5",
            "F5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 33,
      "pedal": "clean-bar",
      "section": "Outro",
      "chord": "A♭add9",
      "dynamic": "mp",
      "colorShift": true,
      "lhLabel": "Guzheng 1–5–8–9 Echo (A♭)",
      "cue": "Echo the opening Guzheng chime in A♭ Major",
      "lh": [
        {
          "note": "Ab2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Eb3",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Ab3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "Bb3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Ab3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "Bb4",
            "Eb5"
          ],
          "beat": 0,
          "dur": 2,
          "motion": "↓"
        },
        {
          "note": "F5",
          "beat": 2,
          "dur": 1,
          "motion": "↑"
        },
        {
          "notes": [
            "C5",
            "Ab5"
          ],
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
          "notes": [
            "Bb4",
            "Eb5"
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
      "section": "Outro",
      "chord": "Fm7",
      "dynamic": "p",
      "colorShift": true,
      "lhLabel": "Soft Pentatonic Echo (Fm7)",
      "cue": "Wind settles over Fm7",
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
          "note": "Ab3",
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
            "C5",
            "F5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "↑"
        },
        {
          "notes": [
            "Ab4",
            "Eb5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 35,
      "pedal": "clean-bar",
      "section": "Outro",
      "chord": "D♭maj9",
      "dynamic": "pp",
      "colorShift": true,
      "ritFactor": 0.78,
      "lhLabel": "Gentle D♭maj9 Sigh",
      "cue": "rit. — Slowing down smoothly...",
      "lh": [
        {
          "note": "Db2",
          "beat": 0,
          "dur": 2
        },
        {
          "note": "Ab2",
          "beat": 2,
          "dur": 1
        },
        {
          "note": "Db3",
          "beat": 3,
          "dur": 2
        },
        {
          "note": "Eb3",
          "beat": 5,
          "dur": 1
        },
        {
          "note": "Db3",
          "beat": 6,
          "dur": 2
        }
      ],
      "rh": [
        {
          "notes": [
            "F4",
            "Ab4",
            "Eb5"
          ],
          "beat": 0,
          "dur": 4,
          "motion": "="
        },
        {
          "notes": [
            "F4",
            "Ab4",
            "C5"
          ],
          "beat": 4,
          "dur": 4,
          "motion": "↓"
        }
      ]
    },
    {
      "barNumber": 36,
      "pedal": "hold",
      "section": "Outro",
      "chord": "A♭add9",
      "dynamic": "pp",
      "colorShift": true,
      "ritFactor": 0.52,
      "isRolledEnd": true,
      "lhLabel": "Warm Rolled A♭add9 Ending",
      "cue": "rit. — Ink & Thunder (墨染東風) rolled pentatonic resolution",
      "lh": [
        {
          "note": "Ab2",
          "beat": 0,
          "dur": 8
        },
        {
          "note": "Eb3",
          "beat": 1,
          "dur": 7
        },
        {
          "note": "Ab3",
          "beat": 2,
          "dur": 6
        }
      ],
      "rh": [
        {
          "note": "Bb4",
          "beat": 3,
          "dur": 5,
          "motion": "↓"
        },
        {
          "notes": [
            "C5",
            "Eb5",
            "Ab5"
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
      "timestamp": "Stage 1 · Full Reproduce",
      "userPrompt": "Reproduce the full song from 074_周杰伦_东风破.mid (73 BPM)",
      "assistantSummary": "Extracted all 94 bars from your 東風破 MIDI (Intro, Verse 1, Chorus 1, Interlude, Verse 2, Chorus 2, +1 semitone A♭ Major Final Chorus, Outro).",
      "tags": [
        "reproduce",
        "94 bars",
        "73 BPM"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "E4"
                ],
                "beat": 3,
                "dur": 5
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E4",
                "beat": 6,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
            "lh": [
              {
                "note": "G2",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "D4"
                ],
                "beat": 4,
                "dur": 3
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "D4"
                ],
                "beat": 4,
                "dur": 4
              },
              {
                "note": "E4",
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
                "note": "B4",
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "E4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E4",
                "beat": 6,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "B4"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 5,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "G2",
                "beat": 1,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 6,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "C3",
                "beat": 1,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 7,
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Am7)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "A2",
                "beat": 1,
                "dur": 4
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "A3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 5,
                "dur": 3
              },
              {
                "note": "D4",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "G2",
                "beat": 1,
                "dur": 4
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 5,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 9,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "F2",
                "beat": 1,
                "dur": 4
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "E2",
                "beat": 5,
                "dur": 3
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 10,
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Am7)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "A2",
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "E3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 2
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
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 11,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "B2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 1,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "C4",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 5,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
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
                "note": "E4",
                "beat": 7,
                "dur": 1,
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
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "一盞離愁 孤單佇立在窗口",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "D3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "F#3",
                "beat": 2,
                "dur": 6
              },
              {
                "note": "A3",
                "beat": 3,
                "dur": 5
              },
              {
                "note": "D4",
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 13,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "notes": [
                  "G2",
                  "B3"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 5,
                "dur": 3
              },
              {
                "note": "D4",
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 14,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "note": "D4",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "D4"
                ],
                "beat": 1,
                "dur": 6
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 3
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 15,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "notes": [
                  "A2",
                  "C4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "G3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 16,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 4,
                "dur": 3
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 17,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "notes": [
                  "F2",
                  "A3"
                ],
                "beat": 1,
                "dur": 4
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
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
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
                "note": "E5",
                "beat": 5,
                "dur": 2,
                "motion": "↑"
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
            "barNumber": 18,
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Am7)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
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
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 19,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G3"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "notes": [
                  "D#3",
                  "G3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "notes": [
                  "D2",
                  "A3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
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
            "section": "Verse 1",
            "barNumber": 20,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "B3"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 21,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 3
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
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
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "E4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 22,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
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
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 23,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "note": "B3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 1,
                "dur": 6
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 5
              },
              {
                "note": "E4",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 24,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 25,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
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
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 26,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F#4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 27,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Am7)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 4
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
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
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 28,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 29,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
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
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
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
                "note": "B4",
                "beat": 4,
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
                "note": "B4",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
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
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 7,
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 31,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "note": "B3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 32,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 33,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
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
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 34,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "F2",
                  "A3"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F#4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 35,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "E4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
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
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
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
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 36,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 37,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 7,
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
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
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
            "section": "Interlude",
            "barNumber": 38,
            "chord": "D/F♯",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D/F♯)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 1,
                "dur": 7,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 39,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "G3",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 40,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "C4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "B5",
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 41,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A5",
                  "B5"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B5",
                "beat": 3,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 42,
            "chord": "D/F♯",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D/F♯)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "notes": [
                  "F#2",
                  "A3"
                ],
                "beat": 1,
                "dur": 4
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
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D#4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "D#3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "F#3",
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
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "B5",
                "beat": 6,
                "dur": 1,
                "motion": "="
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
            "section": "Interlude",
            "barNumber": 43,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "D#4",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 1,
                "dur": 4
              },
              {
                "note": "B2",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "notes": [
                  "D2",
                  "F#3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A5",
                  "B5"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 44,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G3"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "E3",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "F#3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "F#3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A5",
                  "B5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "E5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 45,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "B3"
                ],
                "beat": 1,
                "dur": 6
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 4
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 5,
                "dur": 2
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
                  "E5",
                  "G5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 46,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "notes": [
                  "G2",
                  "B3"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "B3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 5,
                "dur": 3
              },
              {
                "note": "D4",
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
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "="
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
            "section": "Verse 2",
            "barNumber": 47,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "note": "D4",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "D4"
                ],
                "beat": 1,
                "dur": 6
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 3
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 48,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "notes": [
                  "A2",
                  "C4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "G3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 2",
            "barNumber": 49,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "note": "G3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "B3",
                "beat": 4,
                "dur": 3
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 50,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "notes": [
                  "F2",
                  "A3"
                ],
                "beat": 1,
                "dur": 4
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
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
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
                "note": "E5",
                "beat": 5,
                "dur": 2,
                "motion": "↑"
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
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Am7)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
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
                "note": "E5",
                "beat": 3,
                "dur": 1,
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
            "section": "Verse 2",
            "barNumber": 52,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "note": "A2",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G3"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "notes": [
                  "D#3",
                  "G3"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "notes": [
                  "D2",
                  "A3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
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
            "section": "Verse 2",
            "barNumber": 53,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "B3"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 2
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 2",
            "barNumber": 54,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "籬笆外的古道 我牽著你走過",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 3
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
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
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "E4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 55,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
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
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 56,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "B3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 1,
                "dur": 6
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 5
              },
              {
                "note": "E4",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 57,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "A3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 58,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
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
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 59,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "G3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F#4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 60,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Am7)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "E3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 4
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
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
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 61,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 62,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D3",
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
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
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
                "note": "B4",
                "beat": 4,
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
                "note": "B4",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 63,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "D4",
                "beat": 7,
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
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "E5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 64,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Bm)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "B3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "C4",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "notes": [
                  "B2",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 65,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 66,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "D3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "D3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B3",
                  "D4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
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
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 67,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Em)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "F2",
                  "A3"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "notes": [
                  "F3",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "notes": [
                  "G#3",
                  "B3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F#4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 68,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E4"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "E3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "A3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "E4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "notes": [
                  "C4",
                  "E4"
                ],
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
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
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
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 69,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (C)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "G2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
                  "C4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 70,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "note": "C3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#3",
                  "D4"
                ],
                "beat": 7,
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
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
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
            "section": "Final Chorus (A♭)",
            "barNumber": 71,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 2
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "Eb4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "E4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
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
                  "F5",
                  "G5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 72,
            "chord": "Cm7",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Cm7)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "C4",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 1,
                "dur": 6
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 5
              },
              {
                "note": "Db4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Db4",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "Bb4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 73,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Bb2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Db4",
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Bb3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "Bb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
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
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 74,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Ab4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 75,
            "chord": "Fm",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Fm)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "Ab3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Gb2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "notes": [
                  "Gb3",
                  "Bb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "C4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "C3",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "A3",
                  "C4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 76,
            "chord": "B♭m7",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (B♭m7)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "F3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Bb2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 4
              },
              {
                "note": "Db4",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Db4",
                "beat": 5,
                "dur": 2
              },
              {
                "note": "F3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "Db4",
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
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 77,
            "chord": "D♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Ab4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 78,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "Db3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Eb3",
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
                "note": "Eb5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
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
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 79,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "Eb4",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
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
                  "F5",
                  "G5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 80,
            "chord": "Cm7",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Cm7)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "C4",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 1,
                "dur": 3
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Db4",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 5,
                "dur": 2
              },
              {
                "notes": [
                  "C3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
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
                "note": "Bb4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 81,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Bb2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 2
              },
              {
                "note": "Db4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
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
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 82,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Ab4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 83,
            "chord": "Fm",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (Fm)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Gb2",
                  "Bb3"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "notes": [
                  "Gb3",
                  "Bb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "C4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "notes": [
                  "A3",
                  "C4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 84,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Bb2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "F3",
                "beat": 2,
                "dur": 6
              },
              {
                "note": "Db4",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Db4",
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
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 85,
            "chord": "D♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "Eb5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 86,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "note": "Db3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 0,
                "dur": 1,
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
                "note": "Ab4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Bb4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 87,
            "chord": "E♭/G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭/G)",
            "cue": "Outro — A♭ Major pentatonic echo",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "G3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F4",
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 1,
                "dur": 7,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 88,
            "chord": "E♭",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭)",
            "cue": "Outro — A♭ Major pentatonic echo",
            "lh": [
              {
                "notes": [
                  "F2",
                  "C4"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 3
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
                "note": "F3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "F5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab5",
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb5",
                  "C6"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 89,
            "chord": "D♭",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D♭)",
            "cue": "Outro — A♭ Major pentatonic echo",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db4"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "F3",
                  "Db4"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "C6",
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb5",
                  "C6"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 90,
            "chord": "A♭",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "Outro — A♭ Major pentatonic echo",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb4"
                ],
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 6
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "Db4",
                  "Eb4"
                ],
                "beat": 5,
                "dur": 2
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C4",
                  "Eb4"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb5",
                  "C6"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C6",
                "beat": 3,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 91,
            "chord": "E♭/G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭/G)",
            "cue": "Outro — A♭ Major pentatonic echo",
            "lh": [
              {
                "notes": [
                  "G2",
                  "Bb3"
                ],
                "beat": 1,
                "dur": 4
              },
              {
                "note": "Bb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Db4",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "C3",
                  "E4"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 2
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
                  "F5",
                  "C6"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 92,
            "chord": "E♭",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (E♭)",
            "cue": "rit. — Fading East Wind coda in A♭ Major",
            "lh": [
              {
                "note": "E4",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 1,
                "dur": 4
              },
              {
                "note": "C3",
                "beat": 2,
                "dur": 3
              },
              {
                "note": "Ab3",
                "beat": 3,
                "dur": 2
              },
              {
                "notes": [
                  "Eb2",
                  "G3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              },
              {
                "notes": [
                  "G3",
                  "Bb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb5",
                  "C6"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "colorShift": true,
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 93,
            "chord": "D♭",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "MIDI Piano Track (D♭)",
            "cue": "rit. — Fading East Wind coda in A♭ Major",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Ab3"
                ],
                "beat": 1,
                "dur": 3
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 3
              },
              {
                "notes": [
                  "F3",
                  "Ab3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 4,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "G3"
                ],
                "beat": 5,
                "dur": 3
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 2
              },
              {
                "note": "G3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "Bb5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb5",
                  "C6"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "Ab5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb5",
                  "F5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true,
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 94,
            "chord": "A♭",
            "dynamic": "pp",
            "pedal": "hold",
            "lhLabel": "MIDI Piano Track (A♭)",
            "cue": "rit. — Fading East Wind coda in A♭ Major",
            "lh": [
              {
                "note": "Eb3",
                "beat": 0,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "C4"
                ],
                "beat": 1,
                "dur": 6
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 4
              },
              {
                "note": "Ab3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C4",
                "beat": 5,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "F5",
                  "Ab5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "colorShift": true,
            "ritFactor": 0.56,
            "isRolledEnd": true
          }
        ],
        "bpm": 73,
        "theme": "studio-dark"
      }
    },
    {
      "id": "v2",
      "version": 2,
      "timestamp": "Stage 2 · Lyrical Rock Variation",
      "userPrompt": "Transform 東風破 into Chinese-style Lyrical Rock (中國風抒情搖滾)",
      "assistantSummary": "Re-arranged all 94 bars at 80 BPM with Guzheng 1–5–8–9 open spreads, lyrical rock 8th grooves, power-5th/octave chorus drives, and open 4th/5th pentatonic RH harmonies.",
      "tags": [
        "lyrical-rock",
        "94 bars",
        "80 BPM"
      ],
      "snapshot": {
        "bars": [
          {
            "section": "Intro",
            "barNumber": 1,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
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
                "note": "A3",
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
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 2,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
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
                "note": "A3",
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
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 3,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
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
                "note": "A3",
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
                  "G4",
                  "B4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "B4"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Intro",
            "barNumber": 4,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (G)",
            "cue": "Iconic 東風破 Pipa/Erhu opening (G Major)",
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
                "note": "A3",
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
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "F#4",
                  "B4"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 5,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 6,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Bm)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 7,
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Am7)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "note": "B3",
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
                "note": "A3",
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
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 8,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 9,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Em)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 10,
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Am7)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "note": "B3",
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
                "note": "A3",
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
                  "G4",
                  "C5"
                ],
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
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 11,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Bm)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "note": "C#3",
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
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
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
                "note": "E4",
                "beat": 7,
                "dur": 1,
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
            "lhLabel": "Lyrical Rock 8th Groove (D)",
            "cue": "一盞離愁 孤單佇立在窗口",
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
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 13,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 14,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Bm)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "E3",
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
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "E4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 15,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (D)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "B3",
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
                "note": "A3",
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
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 1",
            "barNumber": 16,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "E3",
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
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 17,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Em)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "notes": [
                  "B4",
                  "E5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↑"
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
            "barNumber": 18,
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Am7)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "F#3",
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
                  "G4",
                  "C5"
                ],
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
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 19,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (C)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "B3",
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
                "note": "A3",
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
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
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
            "section": "Verse 1",
            "barNumber": 20,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "E3",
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
                  "B3",
                  "E4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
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
                  "G4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 1",
            "barNumber": 21,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "一壺漂泊 浪跡天涯難入喉",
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
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "E4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 22,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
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
                  "D4",
                  "G4",
                  "D5"
                ],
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
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 23,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Bm)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "B1",
                  "F#2",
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
                  "B1",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "F#2",
                  "B2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B3",
                  "F#4",
                  "B4"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 24,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E3",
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
                  "A2",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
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
                  "A4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 25,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 26,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Em)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "B3",
                  "F#4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 27,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Am7)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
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
                  "E2",
                  "E3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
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
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 28,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (C)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "C4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 29,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "A4",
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
                  "B3",
                  "F#4",
                  "B4"
                ],
                "beat": 4,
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
                "notes": [
                  "B3",
                  "F#4",
                  "B4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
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
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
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
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 31,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Bm)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "B1",
                  "F#2",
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
                  "B1",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "F#2",
                  "B2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B3",
                  "F#4",
                  "B4"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 32,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E3",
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
                  "A2",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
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
                  "A4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 33,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 34,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Em)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "F2",
                  "F3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "C3",
                  "F3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "B3",
                  "F#4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 35,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E3",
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
                  "A2",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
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
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "G4",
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
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 36,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (C)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "C5",
                  "E5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 1",
            "barNumber": 37,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "歲月在牆上剝落 看見小時候",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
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
            "section": "Interlude",
            "barNumber": 38,
            "chord": "D/F♯",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (D/F♯)",
            "cue": "Erhu & Pipa instrumental bridge",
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
                "note": "E3",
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
                  "A3",
                  "E4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4"
                ],
                "beat": 1,
                "dur": 7,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 39,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (D)",
            "cue": "Erhu & Pipa instrumental bridge",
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
                "note": "F#3",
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
                  "A4",
                  "E5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D5",
                  "G5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "A5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#5",
                  "B5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 40,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (C)",
            "cue": "Erhu & Pipa instrumental bridge",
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
                "note": "E3",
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
                  "E5",
                  "B5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "E5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "B5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 41,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "Erhu & Pipa instrumental bridge",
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
                "note": "E3",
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
                  "A5",
                  "B5"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G5",
                  "B5"
                ],
                "beat": 3,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 42,
            "chord": "D/F♯",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (D/F♯)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "F#2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G#3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#5",
                  "B5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "B5",
                "beat": 6,
                "dur": 1,
                "motion": "="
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
            "section": "Interlude",
            "barNumber": 43,
            "chord": "D",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (D)",
            "cue": "Erhu & Pipa instrumental bridge",
            "lh": [
              {
                "note": "D#2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "A#2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "D#3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "F3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "D#3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "A#2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "D#3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "A#2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A5",
                  "B5"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "E5"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 44,
            "chord": "C",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (C)",
            "cue": "Erhu & Pipa instrumental bridge",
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
                  "A5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "E5",
                  "B5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "G5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D5",
                  "E5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Interlude",
            "barNumber": 45,
            "chord": "G",
            "dynamic": "mf",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "Erhu & Pipa instrumental bridge",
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
                "note": "E3",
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
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 46,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 4,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "="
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
            "section": "Verse 2",
            "barNumber": 47,
            "chord": "Bm",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Bm)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "E3",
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
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 48,
            "chord": "D",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (D)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "B3",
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
                "note": "A3",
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
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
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
            "section": "Verse 2",
            "barNumber": 49,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "E3",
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
                  "D4",
                  "A4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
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
                "note": "D5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 50,
            "chord": "Em",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Em)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "notes": [
                  "B4",
                  "E5"
                ],
                "beat": 5,
                "dur": 2,
                "motion": "↑"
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
            "chord": "Am7",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (Am7)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "F#3",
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
                  "G4",
                  "C5"
                ],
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
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 52,
            "chord": "C",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (C)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "B3",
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
                "note": "A3",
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
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "G4",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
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
            "section": "Verse 2",
            "barNumber": 53,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "E3",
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
                  "B3",
                  "E4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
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
                  "G4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Verse 2",
            "barNumber": 54,
            "chord": "G",
            "dynamic": "mp",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "籬笆外的古道 我牽著你走過",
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
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "B4"
                ],
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "E4"
                ],
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 55,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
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
                  "D4",
                  "G4",
                  "D5"
                ],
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
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 56,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Bm)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "B1",
                  "F#2",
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
                  "B1",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "F#2",
                  "B2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B3",
                  "F#4",
                  "B4"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 57,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E3",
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
                  "A2",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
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
                  "A4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 58,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 59,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Em)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "B3",
                  "F#4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 60,
            "chord": "Am7",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Am7)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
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
                  "E2",
                  "E3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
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
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 61,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (C)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "C4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 62,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "A4",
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
                  "B3",
                  "F#4",
                  "B4"
                ],
                "beat": 4,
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
                "notes": [
                  "B3",
                  "F#4",
                  "B4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 63,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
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
                  "E5",
                  "F#5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 64,
            "chord": "Bm",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Bm)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "B1",
                  "F#2",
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
                  "B1",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "F#2",
                  "B2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "D4",
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B3",
                  "F#4",
                  "B4"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 65,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E3",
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
                  "A2",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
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
                  "A4",
                  "D5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "A4",
                  "D5"
                ],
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
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 66,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 67,
            "chord": "Em",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Em)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "F2",
                  "F3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "C3",
                  "F3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "B3",
                  "F#4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "G4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "E4",
                  "A4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 68,
            "chord": "G",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (G)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "A2",
                  "E3",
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
                  "A2",
                  "A3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "E3",
                  "A3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E3",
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
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "D4",
                  "G4",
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
                  "B3",
                  "G4",
                  "B4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 69,
            "chord": "C",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (C)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "C5",
                  "E5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "D5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "B4",
                  "D5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ]
          },
          {
            "section": "Chorus 2",
            "barNumber": 70,
            "chord": "D",
            "dynamic": "f",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D)",
            "cue": "誰在用琵琶彈奏 一曲東風破 (Chorus 2)",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "A4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "G3",
                  "D4",
                  "G4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "A3",
                  "D4",
                  "A4"
                ],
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
            "section": "Final Chorus (A♭)",
            "barNumber": 71,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Eb3",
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
                  "Ab2",
                  "Ab3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb3",
                  "Ab3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "Ab3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "C4",
                  "E4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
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
                "notes": [
                  "F5",
                  "G5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 72,
            "chord": "Cm7",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Cm7)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "G4",
                  "C5"
                ],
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
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 73,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "Bb2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "Bb2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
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
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 74,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Bb2",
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
                  "Eb2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Bb2",
                  "Eb3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab3",
                  "Eb4",
                  "Ab4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab3",
                  "Eb4",
                  "Ab4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "Ab4",
                  "C5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 75,
            "chord": "Fm",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Fm)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Eb3",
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
                  "Ab2",
                  "Ab3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb3",
                  "Ab3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "Ab3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "C4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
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
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 76,
            "chord": "B♭m7",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (B♭m7)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "F2",
                  "F3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "C3",
                  "F3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F4",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 77,
            "chord": "D♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab3",
                  "Db4",
                  "Ab4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab4",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 78,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "G4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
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
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 79,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Bb2",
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
                  "Eb2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Bb2",
                  "Eb3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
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
                "notes": [
                  "F5",
                  "G5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 80,
            "chord": "Cm7",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Cm7)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C4",
                  "G4",
                  "C5"
                ],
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
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 81,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "Bb2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "Bb2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Bb4",
                  "Eb5"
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
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 7,
                "dur": 1,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 82,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Bb2",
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
                  "Eb2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Bb2",
                  "Eb3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab3",
                  "Eb4",
                  "Ab4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab3",
                  "Eb4",
                  "Ab4"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C4",
                  "Ab4",
                  "C5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "="
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 83,
            "chord": "Fm",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (Fm)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Gb2",
                  "Db3",
                  "Gb3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Gb2",
                  "Gb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Gb2",
                  "Db3",
                  "Gb3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Db3",
                  "Gb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G3",
                  "C4",
                  "G4"
                ],
                "beat": 2,
                "dur": 1,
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
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb3",
                  "F4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 84,
            "chord": "A♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (A♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "Bb2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "Bb2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Eb5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "C4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 85,
            "chord": "D♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (D♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Db5",
                  "F5"
                ],
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "F5",
                "beat": 3,
                "dur": 1,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "Eb5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Final Chorus (A♭)",
            "barNumber": 86,
            "chord": "E♭",
            "dynamic": "ff",
            "pedal": "clean-bar",
            "lhLabel": "Lyrical Rock Power-5th Drive (E♭)",
            "cue": "✦ +1 Semitone Key Change to A♭ Major! Soaring climax!",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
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
                  "Ab3",
                  "Eb4",
                  "Ab4"
                ],
                "beat": 4,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "C5",
                "beat": 5,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb3",
                  "Eb4",
                  "Bb4"
                ],
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "Ab4",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 87,
            "chord": "E♭/G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (E♭/G)",
            "cue": "Outro — A♭ Major pentatonic echo",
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
                "note": "F3",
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
                  "Bb3",
                  "F4"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4"
                ],
                "beat": 1,
                "dur": 7,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 88,
            "chord": "E♭",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (E♭)",
            "cue": "Outro — A♭ Major pentatonic echo",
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
                "note": "G3",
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
                  "Bb4",
                  "F5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "Eb5",
                  "Ab5"
                ],
                "beat": 1,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "Bb5",
                "beat": 4,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "G5",
                  "C6"
                ],
                "beat": 5,
                "dur": 3,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 89,
            "chord": "D♭",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (D♭)",
            "cue": "Outro — A♭ Major pentatonic echo",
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
                "note": "F3",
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
                  "F5",
                  "C6"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "F5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb5",
                  "C6"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 90,
            "chord": "A♭",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (A♭)",
            "cue": "Outro — A♭ Major pentatonic echo",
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
                "note": "F3",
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
                  "Bb5",
                  "C6"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Eb5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab5",
                  "C6"
                ],
                "beat": 3,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 91,
            "chord": "E♭/G",
            "dynamic": "p",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (E♭/G)",
            "cue": "Outro — A♭ Major pentatonic echo",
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
                "note": "A3",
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
                  "G5",
                  "C6"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "="
              },
              {
                "note": "C6",
                "beat": 6,
                "dur": 1,
                "motion": "="
              },
              {
                "note": "Bb5",
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true
          },
          {
            "section": "Outro",
            "barNumber": 92,
            "chord": "E♭",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (E♭)",
            "cue": "rit. — Fading East Wind coda in A♭ Major",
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
                "note": "Gb3",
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
                  "Bb5",
                  "C6"
                ],
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "Ab5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "F5"
                ],
                "beat": 3,
                "dur": 3,
                "motion": "↓"
              }
            ],
            "colorShift": true,
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 93,
            "chord": "D♭",
            "dynamic": "pp",
            "pedal": "clean-bar",
            "lhLabel": "Guzheng 1–5–8–9 Open Spread (D♭)",
            "cue": "rit. — Fading East Wind coda in A♭ Major",
            "lh": [
              {
                "note": "Db2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "F5",
                  "Bb5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F5",
                  "C6"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "Ab5",
                "beat": 6,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb5",
                  "F5"
                ],
                "beat": 7,
                "dur": 1,
                "motion": "↓"
              }
            ],
            "colorShift": true,
            "ritFactor": 0.8
          },
          {
            "section": "Outro",
            "barNumber": 94,
            "chord": "A♭",
            "dynamic": "pp",
            "pedal": "hold",
            "lhLabel": "Rolled A♭add9 Rock Ballad Ending",
            "cue": "rit. — Fading East Wind coda in A♭ Major",
            "lh": [
              {
                "note": "Ab2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "Eb3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "notes": [
                  "Eb5",
                  "Ab5"
                ],
                "beat": 1,
                "dur": 4,
                "motion": "↑"
              }
            ],
            "colorShift": true,
            "ritFactor": 0.56,
            "isRolledEnd": true
          }
        ],
        "bpm": 80,
        "theme": "taipei-nocturne"
      }
    },
    {
      "id": "v3",
      "version": 3,
      "timestamp": "Stage 3 · New Song (Lyrical Rock)",
      "userPrompt": "Write a new Chinese-style Lyrical Rock song from the core idea of 東風破",
      "assistantSummary": "Composed \"Ink & Thunder (墨染東風)\" — a 36-bar original Chinese lyrical rock ballad (82 BPM) with Guzheng intro, anthemic rock chorus, pentatonic solo bridge, and +1 semitone A♭ Major climax.",
      "tags": [
        "new-song",
        "36 bars",
        "82 BPM"
      ],
      "snapshot": {
        "bars": [
          {
            "barNumber": 1,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "Gadd9",
            "dynamic": "mp",
            "lhLabel": "Guzheng 1–5–8–9 Spread (G)",
            "cue": "Guzheng pentatonic chimes (D5→E5→G5→E5→D5)",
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
                "note": "A3",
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
                  "A4",
                  "D5"
                ],
                "beat": 0,
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 2,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "Em7",
            "dynamic": "mp",
            "lhLabel": "Guzheng 1–5–8–9 Spread (Em)",
            "cue": "Pentatonic answer E5 → D5 → B4 → A4",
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
                "note": "F#3",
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
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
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
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 3,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "Cmaj9",
            "dynamic": "mp",
            "lhLabel": "Guzheng 1–5–8–9 Spread (C)",
            "cue": "Soaring open 5th chime G4+D5 → E5 → G5",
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
                "note": "D3",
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
                  "G4",
                  "D5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 2,
                "dur": 2,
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
                "note": "E5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 4,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "D5",
            "dynamic": "mf",
            "lhLabel": "Rock Drum-Fill Swell (D5)",
            "cue": "Power-5th D5 launch into Verse 1!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "E5"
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "E5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 5,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "G",
            "dynamic": "mf",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "Pentatonic storytelling: B4 → D5 → E5 → D5 → B4",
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
                  "B4"
                ],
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
                "note": "E5",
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
            "barNumber": 6,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "D/F♯",
            "dynamic": "mf",
            "lhLabel": "Canon Rock Bass (D/F♯)",
            "cue": "Descending slash bass F♯2 under A4 → B4 → D5",
            "lh": [
              {
                "note": "F#2",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "G#3",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "C#3",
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
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 2,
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
            "barNumber": 7,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Em7",
            "dynamic": "mf",
            "lhLabel": "Lyrical Rock 8th Groove (Em)",
            "cue": "Chinese-wind sigh: B4 → A4 → G4 → E4 → G4",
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
                "note": "F#3",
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
                  "E4",
                  "G4"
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
            ]
          },
          {
            "barNumber": 8,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Bm7",
            "dynamic": "mf",
            "lhLabel": "Lyrical Rock 8th Groove (Bm)",
            "cue": "Ancient-scroll minor cadence B4 → D5 → A4",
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
                "note": "C#3",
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
                "notes": [
                  "F#4",
                  "B4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "A4"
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
            "chord": "Cmaj9",
            "dynamic": "mf",
            "lhLabel": "Lyrical Rock 8th Groove (C)",
            "cue": "Warm surge G4 → A4 → B4 → D5 → E5",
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
                  "G4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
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
            "barNumber": 10,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "G",
            "dynamic": "mf",
            "lhLabel": "Lyrical Rock 8th Groove (G)",
            "cue": "Open pentatonic arch D5 → B4 → G4",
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
                  "G4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 11,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Am7",
            "dynamic": "f",
            "lhLabel": "Pre-Chorus Push (Am7)",
            "cue": "Building guitar-like intensity A4 → B4 → C5 → D5",
            "lh": [
              {
                "note": "A1",
                "beat": 0,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "B2",
                "beat": 3,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "C5"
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
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 12,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "D",
            "dynamic": "f",
            "lhLabel": "Chorus Launch (D)",
            "cue": "Soaring rock pickup into Chorus 1: D5 → E5 → G5!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 13,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "G",
            "dynamic": "f",
            "lhLabel": "Rock Power-5th Drive (G)",
            "cue": "Anthemic Chinese Rock Hook — G5 → E5 → D5 → E5!",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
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
                "notes": [
                  "G4",
                  "B4",
                  "E5"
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
            "lhLabel": "Rock Slash Drive (D/F♯)",
            "cue": "Soaring pentatonic leap to A5 peak!",
            "lh": [
              {
                "notes": [
                  "F#2",
                  "C#3",
                  "F#3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "C#3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "F#3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "C#3",
                  "F#3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "C#3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C#3",
                  "F#3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "A5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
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
            "lhLabel": "Rock Power-5th Drive (Em7)",
            "cue": "Heroic minor descent E5 → D5 → B4 → D5",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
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
                  "E2",
                  "E3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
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
                  "E4",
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
            "barNumber": 16,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Bm7",
            "dynamic": "f",
            "lhLabel": "Rock Power-5th Drive (Bm7)",
            "cue": "Bittersweet ancient-wind suspension",
            "lh": [
              {
                "notes": [
                  "B1",
                  "F#2",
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
                  "B1",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "F#2",
                  "B2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F#2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#4",
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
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
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 4,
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
            "lhLabel": "Rock Power-5th Drive (Cmaj9)",
            "cue": "Sweeping lyrical rock arch E5 → G5 → E5 → D5",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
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
                  "B4",
                  "E5",
                  "G5"
                ],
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
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 18,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "G",
            "dynamic": "f",
            "lhLabel": "Rock Power-5th Drive (G)",
            "cue": "Resonant resolution D5 → B4 → G4 → B4",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 19,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Am7",
            "dynamic": "f",
            "lhLabel": "Rock Power-5th Drive (Am7)",
            "cue": "Driving climb C5 → D5 → E5 → G5",
            "lh": [
              {
                "notes": [
                  "A1",
                  "E2",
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
                  "A1",
                  "A2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A1",
                  "E2",
                  "A2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "E2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "A2"
                ],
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
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "E5",
                  "G5"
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
            "chord": "D",
            "dynamic": "f",
            "lhLabel": "Rock Turnaround (D)",
            "cue": "Hold soaring D5 before Guitar/Guzheng Bridge!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "E5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 21,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "Em7",
            "dynamic": "f",
            "lhLabel": "Guitar/Erhu Solo Feel (Em)",
            "cue": "Rapid pentatonic solo lick: G5→E5→D5→E5→G5→A5!",
            "lh": [
              {
                "notes": [
                  "E2",
                  "B2",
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
                  "E2",
                  "E3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "B2",
                  "E3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "B2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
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
                  "D5",
                  "A5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 22,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "Cmaj9",
            "dynamic": "f",
            "lhLabel": "Soaring Solo Peak (C)",
            "cue": "Cascading Guzheng sweep A5 → G5 → E5 → D5",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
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
                  "E5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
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
            "barNumber": 23,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "D",
            "dynamic": "f",
            "lhLabel": "Tension Build (D)",
            "cue": "Prepare for +1 semitone modulation to A♭ Major!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "A2",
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
                  "D2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "A2",
                  "D3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "barNumber": 24,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "E♭",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "✦ Key-Up Pivot Dominant: E♭ (A♭ Major!)",
            "cue": "✦ KEY CHANGE! E♭ dominant launches Final Chorus in A♭ Major!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Bb2",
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
                  "Eb2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Bb2",
                  "Eb3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 25,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "A♭",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Power-5th Drive (A♭)",
            "cue": "✦ +1 Semitone Key-Up Climax! Full octave rock power!",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Eb3",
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
                  "Ab2",
                  "Ab3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb3",
                  "Ab3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "Ab3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 26,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "E♭/G",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Slash Drive (E♭/G)",
            "cue": "Soaring pentatonic leap to A5 peak!",
            "lh": [
              {
                "notes": [
                  "G2",
                  "D3",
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
                  "G2",
                  "G3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "D3",
                  "G3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "D3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "Bb5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 27,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "Fm7",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Power-5th Drive (Fm7)",
            "cue": "Heroic minor descent E5 → D5 → B4 → D5",
            "lh": [
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "F2",
                  "F3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "C3",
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
                  "C3",
                  "F3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 28,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "Cm7",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Power-5th Drive (Cm7)",
            "cue": "Bittersweet ancient-wind suspension",
            "lh": [
              {
                "notes": [
                  "C2",
                  "G2",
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
                  "C2",
                  "C3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "G2",
                  "C3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "G2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "C5",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 29,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "D♭maj9",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Power-5th Drive (D♭maj9)",
            "cue": "Sweeping lyrical rock arch E5 → G5 → E5 → D5",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Ab2",
                  "Db3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5",
                  "Ab5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 30,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "A♭",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Power-5th Drive (A♭)",
            "cue": "Resonant resolution D5 → B4 → G4 → B4",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Eb3",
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
                  "Ab2",
                  "Ab3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb3",
                  "Ab3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "Ab3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "C5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 31,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "B♭m7",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "Rock Power-5th Drive (B♭m7)",
            "cue": "Driving climb C5 → D5 → E5 → G5",
            "lh": [
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 0,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "Bb2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "F2",
                  "Bb2"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "F2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "Bb2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "Db5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "Db5",
                  "F5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5",
                  "Ab5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 32,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "E♭",
            "dynamic": "f",
            "colorShift": true,
            "lhLabel": "Rock Turnaround (E♭)",
            "cue": "Grand climax landing before Outro!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Bb2",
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
                  "Eb2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Bb2",
                  "Eb3"
                ],
                "beat": 4,
                "dur": 2
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "F5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 33,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "A♭add9",
            "dynamic": "mp",
            "colorShift": true,
            "lhLabel": "Guzheng 1–5–8–9 Echo (A♭)",
            "cue": "Echo the opening Guzheng chime in A♭ Major",
            "lh": [
              {
                "note": "Ab2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "Ab5"
                ],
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
                "notes": [
                  "Bb4",
                  "Eb5"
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
            "section": "Outro",
            "chord": "Fm7",
            "dynamic": "p",
            "colorShift": true,
            "lhLabel": "Soft Pentatonic Echo (Fm7)",
            "cue": "Wind settles over Fm7",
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
                "note": "Ab3",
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
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 35,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "D♭maj9",
            "dynamic": "pp",
            "colorShift": true,
            "ritFactor": 0.78,
            "lhLabel": "Gentle D♭maj9 Sigh",
            "cue": "rit. — Slowing down smoothly...",
            "lh": [
              {
                "note": "Db2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 36,
            "pedal": "hold",
            "section": "Outro",
            "chord": "A♭add9",
            "dynamic": "pp",
            "colorShift": true,
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "lhLabel": "Warm Rolled A♭add9 Ending",
            "cue": "rit. — Ink & Thunder (墨染東風) rolled pentatonic resolution",
            "lh": [
              {
                "note": "Ab2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "Eb3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 82,
        "theme": "taipei-nocturne"
      }
    },
    {
      "id": "v4",
      "version": 4,
      "timestamp": "Stage 4 · Fast Rock Version",
      "userPrompt": "Add a 4th Fast Rock version (疾風搖滾快版)",
      "assistantSummary": "Created the high-energy 122 BPM Fast Rock edition of \"Ink & Thunder (墨染東風 · 疾風搖滾快版)\" with relentless 8th-note LH rock octave/5th chugs and punchy pentatonic riffs.",
      "tags": [
        "fast-version",
        "122 BPM",
        "rock-chug"
      ],
      "snapshot": {
        "bars": [
          {
            "barNumber": 1,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "Gadd9",
            "dynamic": "f",
            "lhLabel": "Fast Rock 8th Chug (G)",
            "cue": "⚡ Fast Guzheng-Rock Riff! Driving 122 BPM intro",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D3",
                  "G3"
                ],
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
                "dur": 1,
                "motion": "•"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "G5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 2,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "Em7",
            "dynamic": "f",
            "lhLabel": "Fast Rock 8th Chug (Em)",
            "cue": "Pentatonic answer E5 → D5 → B4 → A4",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "E2",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "B4",
                  "E5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "D5",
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
                  "E4",
                  "A4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "E4",
                  "G4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 3,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "Cmaj9",
            "dynamic": "f",
            "lhLabel": "Fast Rock 8th Chug (C)",
            "cue": "Soaring open 5th chime G4+D5 → E5 → G5",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "C2",
                  "G2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "G2",
                  "C3"
                ],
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
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 2,
                "dur": 2,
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
                "note": "E5",
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 4,
            "pedal": "clean-bar",
            "section": "Guzheng Intro",
            "chord": "D5",
            "dynamic": "f",
            "lhLabel": "Fast Rock Power Build (D5)",
            "cue": "Power-5th D5 launch into Verse 1!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "D2",
                  "A2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "E5"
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "A4",
                  "E5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 5,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "G",
            "dynamic": "mf",
            "lhLabel": "Fast Rock Chug (G)",
            "cue": "Pentatonic storytelling: B4 → D5 → E5 → D5 → B4",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D3",
                  "G3"
                ],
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
                "note": "E5",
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
            "barNumber": 6,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "D/F♯",
            "dynamic": "mf",
            "lhLabel": "Fast Rock Chug (F♯)",
            "cue": "Descending slash bass F♯2 under A4 → B4 → D5",
            "lh": [
              {
                "notes": [
                  "F#2",
                  "F#3"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "C#3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "F#3"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C#3",
                  "F#3"
                ],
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
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 2,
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
            "barNumber": 7,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Em7",
            "dynamic": "mf",
            "lhLabel": "Fast Rock Chug (Em)",
            "cue": "Chinese-wind sigh: B4 → A4 → G4 → E4 → G4",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "E2",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "B2",
                  "E3"
                ],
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
                  "E4",
                  "G4"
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
            ]
          },
          {
            "barNumber": 8,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Bm7",
            "dynamic": "mf",
            "lhLabel": "Fast Rock Chug (Bm)",
            "cue": "Ancient-scroll minor cadence B4 → D5 → A4",
            "lh": [
              {
                "notes": [
                  "B1",
                  "B2"
                ],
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
                "notes": [
                  "B1",
                  "F#2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "B2"
                ],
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
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#4",
                  "B4"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 3,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "F#4",
                  "A4"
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
            "chord": "Cmaj9",
            "dynamic": "mf",
            "lhLabel": "Fast Rock Chug (C)",
            "cue": "Warm surge G4 → A4 → B4 → D5 → E5",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "C2",
                  "G2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "G2",
                  "C3"
                ],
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
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "A4",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "B4",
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
            "barNumber": 10,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "G",
            "dynamic": "mf",
            "lhLabel": "Fast Rock Chug (G)",
            "cue": "Open pentatonic arch D5 → B4 → G4",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D3",
                  "G3"
                ],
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
                  "G4"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 11,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "Am7",
            "dynamic": "f",
            "lhLabel": "Fast Rock Chug (Am)",
            "cue": "Building guitar-like intensity A4 → B4 → C5 → D5",
            "lh": [
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "A1",
                  "E2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "A2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "E4",
                  "A4"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "note": "B4",
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "E4",
                  "C5"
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
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 12,
            "pedal": "clean-bar",
            "section": "Verse 1",
            "chord": "D",
            "dynamic": "f",
            "lhLabel": "Fast Rock Crash (D)",
            "cue": "Soaring rock pickup into Chorus 1: D5 → E5 → G5!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "D2",
                  "A2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "note": "D5",
                "beat": 4,
                "dur": 1,
                "motion": "↓"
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
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 13,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "G",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Chug (G)",
            "cue": "Anthemic Chinese Rock Hook — G5 → E5 → D5 → E5!",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "D5",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "B4",
                  "E5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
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
                "notes": [
                  "G4",
                  "B4",
                  "E5"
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
            "lhLabel": "⚡ Fast Rock Chug (D/F♯)",
            "cue": "Soaring pentatonic leap to A5 peak!",
            "lh": [
              {
                "notes": [
                  "F#2",
                  "F#3"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "C#3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "F#2",
                  "F#3"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "C#3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "F#3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "C#3",
                  "F#3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "A5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "G5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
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
            "lhLabel": "⚡ Fast Rock Chug (Em7)",
            "cue": "Heroic minor descent E5 → D5 → B4 → D5",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "E2",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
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
                  "E4",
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
            "barNumber": 16,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Bm7",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Chug (Bm7)",
            "cue": "Bittersweet ancient-wind suspension",
            "lh": [
              {
                "notes": [
                  "B1",
                  "B2"
                ],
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
                "notes": [
                  "B1",
                  "F#2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "B1",
                  "B2"
                ],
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
                "notes": [
                  "F#2",
                  "B2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F#4",
                  "B4",
                  "D5"
                ],
                "beat": 0,
                "dur": 3,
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
                  "F#4",
                  "A4",
                  "D5"
                ],
                "beat": 4,
                "dur": 4,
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
            "lhLabel": "⚡ Fast Rock Chug (Cmaj9)",
            "cue": "Sweeping lyrical rock arch E5 → G5 → E5 → D5",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "C2",
                  "G2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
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
                  "B4",
                  "E5",
                  "G5"
                ],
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
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 18,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "G",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Chug (G)",
            "cue": "Resonant resolution D5 → B4 → G4 → B4",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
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
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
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
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "D4",
                  "G4",
                  "B4"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 19,
            "pedal": "clean-bar",
            "section": "Chorus 1",
            "chord": "Am7",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Chug (Am7)",
            "cue": "Driving climb C5 → D5 → E5 → G5",
            "lh": [
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "A1",
                  "E2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "A1",
                  "A2"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "E2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "A2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "A2"
                ],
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
                "motion": "↑"
              },
              {
                "notes": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "B4",
                  "E5",
                  "G5"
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
            "chord": "D",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Crash (D)",
            "cue": "Hold soaring D5 before Guitar/Guzheng Bridge!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "D2",
                  "A2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "E5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 21,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "Em7",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Solo (Em)",
            "cue": "Rapid pentatonic solo lick: G5→E5→D5→E5→G5→A5!",
            "lh": [
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "E2",
                  "B2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "E2",
                  "E3"
                ],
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
                "notes": [
                  "B2",
                  "E3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "note": "G5",
                "beat": 0,
                "dur": 1,
                "motion": "↑"
              },
              {
                "note": "E5",
                "beat": 1,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "D5",
                "beat": 2,
                "dur": 1,
                "motion": "↓"
              },
              {
                "note": "E5",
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
                  "D5",
                  "A5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 22,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "Cmaj9",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Rock Solo (C)",
            "cue": "Cascading Guzheng sweep A5 → G5 → E5 → D5",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "C2",
                  "G2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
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
                  "E5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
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
            "barNumber": 23,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "D",
            "dynamic": "f",
            "lhLabel": "⚡ Fast Drum Build (D)",
            "cue": "Prepare for +1 semitone modulation to A♭ Major!",
            "lh": [
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "D2",
                  "A2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "D2",
                  "D3"
                ],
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
                "notes": [
                  "A2",
                  "D3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "A4",
                  "D5",
                  "F#5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "="
              }
            ]
          },
          {
            "barNumber": 24,
            "pedal": "clean-bar",
            "section": "Rock Bridge",
            "chord": "E♭",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "✦ Key-Up Pivot Dominant: E♭ (A♭ Major!)",
            "cue": "✦ KEY CHANGE! E♭ dominant launches Final Chorus in A♭ Major!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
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
                "notes": [
                  "Eb2",
                  "Bb2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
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
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 25,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "A♭",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (A♭)",
            "cue": "✦ +1 Semitone Key-Up Climax! Full octave rock power!",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Ab3"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Ab3"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "Ab3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 26,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "E♭/G",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (E♭/G)",
            "cue": "Soaring pentatonic leap to A5 peak!",
            "lh": [
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "G2",
                  "D3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "G2",
                  "G3"
                ],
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
                "notes": [
                  "D3",
                  "G3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "Bb5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 27,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "Fm7",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (Fm7)",
            "cue": "Heroic minor descent E5 → D5 → B4 → D5",
            "lh": [
              {
                "notes": [
                  "F2",
                  "F3"
                ],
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
                "notes": [
                  "F2",
                  "C3"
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
                "notes": [
                  "C3",
                  "F3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "F4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 28,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "Cm7",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (Cm7)",
            "cue": "Bittersweet ancient-wind suspension",
            "lh": [
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "C2",
                  "G2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "C2",
                  "C3"
                ],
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
                "notes": [
                  "G2",
                  "C3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "G4",
                  "C5",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 3,
                "motion": "="
              },
              {
                "note": "C5",
                "beat": 3,
                "dur": 1,
                "motion": "↓"
              },
              {
                "notes": [
                  "G4",
                  "Bb4",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 29,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "D♭maj9",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (D♭maj9)",
            "cue": "Sweeping lyrical rock arch E5 → G5 → E5 → D5",
            "lh": [
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Ab2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Ab2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Db2",
                  "Db3"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Ab2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Db3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5",
                  "Ab5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "F5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 30,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "A♭",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (A♭)",
            "cue": "Resonant resolution D5 → B4 → G4 → B4",
            "lh": [
              {
                "notes": [
                  "Ab2",
                  "Ab3"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Eb3"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Ab2",
                  "Ab3"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "Eb3",
                  "Ab3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "="
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "C5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↓"
              },
              {
                "notes": [
                  "Eb4",
                  "Ab4",
                  "C5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 31,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "B♭m7",
            "dynamic": "ff",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Chug (B♭m7)",
            "cue": "Driving climb C5 → D5 → E5 → G5",
            "lh": [
              {
                "notes": [
                  "Bb1",
                  "Bb2"
                ],
                "beat": 0,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 1,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 2,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "F2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Bb1",
                  "Bb2"
                ],
                "beat": 4,
                "dur": 1
              },
              {
                "note": "F2",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Bb2",
                "beat": 6,
                "dur": 1
              },
              {
                "notes": [
                  "F2",
                  "Bb2"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Bb4",
                  "Db5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "C5",
                  "Eb5"
                ],
                "beat": 2,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "Db5",
                  "F5"
                ],
                "beat": 4,
                "dur": 2,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "F5",
                  "Ab5"
                ],
                "beat": 6,
                "dur": 2,
                "motion": "↑"
              }
            ]
          },
          {
            "barNumber": 32,
            "pedal": "clean-bar",
            "section": "Final Chorus (A♭)",
            "chord": "E♭",
            "dynamic": "f",
            "colorShift": true,
            "lhLabel": "⚡ Fast Rock Crash (E♭)",
            "cue": "Grand climax landing before Outro!",
            "lh": [
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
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
                "notes": [
                  "Eb2",
                  "Bb2"
                ],
                "beat": 3,
                "dur": 1
              },
              {
                "notes": [
                  "Eb2",
                  "Eb3"
                ],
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
                "notes": [
                  "Bb2",
                  "Eb3"
                ],
                "beat": 7,
                "dur": 1
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "G5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↓"
              },
              {
                "notes": [
                  "Bb4",
                  "Eb5",
                  "F5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 33,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "A♭add9",
            "dynamic": "mp",
            "colorShift": true,
            "lhLabel": "Guzheng 1–5–8–9 Echo (A♭)",
            "cue": "Echo the opening Guzheng chime in A♭ Major",
            "lh": [
              {
                "note": "Ab2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Bb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Ab3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "Bb4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 2,
                "motion": "↓"
              },
              {
                "note": "F5",
                "beat": 2,
                "dur": 1,
                "motion": "↑"
              },
              {
                "notes": [
                  "C5",
                  "Ab5"
                ],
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
                "notes": [
                  "Bb4",
                  "Eb5"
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
            "section": "Outro",
            "chord": "Fm7",
            "dynamic": "p",
            "colorShift": true,
            "lhLabel": "Soft Pentatonic Echo (Fm7)",
            "cue": "Wind settles over Fm7",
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
                "note": "Ab3",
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
                  "C5",
                  "F5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "↑"
              },
              {
                "notes": [
                  "Ab4",
                  "Eb5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 35,
            "pedal": "clean-bar",
            "section": "Outro",
            "chord": "D♭maj9",
            "dynamic": "pp",
            "colorShift": true,
            "ritFactor": 0.78,
            "lhLabel": "Gentle D♭maj9 Sigh",
            "cue": "rit. — Slowing down smoothly...",
            "lh": [
              {
                "note": "Db2",
                "beat": 0,
                "dur": 2
              },
              {
                "note": "Ab2",
                "beat": 2,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 3,
                "dur": 2
              },
              {
                "note": "Eb3",
                "beat": 5,
                "dur": 1
              },
              {
                "note": "Db3",
                "beat": 6,
                "dur": 2
              }
            ],
            "rh": [
              {
                "notes": [
                  "F4",
                  "Ab4",
                  "Eb5"
                ],
                "beat": 0,
                "dur": 4,
                "motion": "="
              },
              {
                "notes": [
                  "F4",
                  "Ab4",
                  "C5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↓"
              }
            ]
          },
          {
            "barNumber": 36,
            "pedal": "hold",
            "section": "Outro",
            "chord": "A♭add9",
            "dynamic": "pp",
            "colorShift": true,
            "ritFactor": 0.52,
            "isRolledEnd": true,
            "lhLabel": "Warm Rolled A♭add9 Ending",
            "cue": "rit. — Ink & Thunder (墨染東風) rolled pentatonic resolution",
            "lh": [
              {
                "note": "Ab2",
                "beat": 0,
                "dur": 8
              },
              {
                "note": "Eb3",
                "beat": 1,
                "dur": 7
              },
              {
                "note": "Ab3",
                "beat": 2,
                "dur": 6
              }
            ],
            "rh": [
              {
                "note": "Bb4",
                "beat": 3,
                "dur": 5,
                "motion": "↓"
              },
              {
                "notes": [
                  "C5",
                  "Eb5",
                  "Ab5"
                ],
                "beat": 4,
                "dur": 4,
                "motion": "↑"
              }
            ]
          }
        ],
        "bpm": 122,
        "theme": "taipei-nocturne"
      }
    }
  ]
});
})(window);
