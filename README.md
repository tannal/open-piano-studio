# Piano Roll Practice Studio

A modular, zero-build-dependency **Anchor-Step Beat Ribbon Piano** architecture modeled directly on [`你好不好.html`](https://tannal.github.io/%E4%BD%A0%E5%A5%BD%E4%B8%8D%E5%A5%BD.html), upgraded with **polyphonic chords/octaves**, **dynamic keyboard ranges**, **optional 1–7 Jianpu key labels**, and **1-command song forking + standalone HTML export**.

## Included Songs

| Song ID | Source | Key | Highlights |
| --- | --- | --- | --- |
| `louis-liao-f-major` | Uploaded Images 1 & 2 (Louis Liao) | F Major (`B♭`) | RH dyads (`G4+C5`, `D5+F5`, `C5+E5`), 1–7 Jianpu keyboard overlay ON by default |
| `emotive-g-major` | Uploaded Images 3–7 (Synthesia) | G Major / E Minor (`F♯`) | Full LH octaves (`C2+C3`, `E2+E3`, `D2+D3`, `A1+A2`, `G1+G2`) + RH octaves & 6ths (`D5+B5`, `E5+C6`, `C5+A5`, `B4+G5`) |
| `how-have-you-been` | Reference (`你好不好.html`) | B♭ Major (`B♭, E♭`) | Proves 100% parity with the original studio UI & borrowed-flat Bridge color shift |

## Architecture

```text
piano-roll-studio/
├── index.html                   # Universal Studio Player (works via file:// or HTTP, ?song=<id>)
├── engine/
│   ├── studio.css               # Exact dark glass-panel theme & piano key glow states
│   ├── music-theory.js          # MIDI/freq, enharmonics (♯/♭), Jianpu 1–7, chord-tone roles, authoring helpers
│   ├── audio-engine.js          # Web Audio API Grand Piano with polyphonic chord scaling & sustain pedal
│   ├── keyboard.js              # Dynamic-range interactive keyboard (auto-fits each song's range)
│   └── studio-app.js            # Beat Ribbon, Lookahead, Section Map, Practice Modes, Tempo & Shortcuts
├── songs/
│   ├── _template.song.js        # Starter template for forking new songs
│   ├── louis-liao-f-major.js    # Images 1 & 2 transcription
│   ├── emotive-g-major.js       # Images 3–7 transcription
│   └── how-have-you-been.js     # Reference song
├── scripts/
│   ├── new-song.mjs             # Fork a new song file & auto-register it in index.html
│   └── export-standalone.mjs    # Bundle any song into a single self-contained .html (like 你好不好.html)
└── dist/                        # Pre-exported standalone single-file HTMLs ready for GitHub Pages
```

## How to Fork / Derive a New Piano Roll

### 1. Fork a new song in 1 command
```bash
node scripts/new-song.mjs my-new-song "My New Song"
```
This copies `songs/_template.song.js` to `songs/my-new-song.js` and registers it in `index.html`.

### 2. Edit the bars using concise helpers
Each bar is an 8-slot eighth-note grid (`0` = Beat 1, `1` = 1&, `2` = 2, ..., `7` = 4&):
- Single note: `{ note: 'F5', beat: 2, dur: 2, motion: '↑' }`
- Octave: `oct('B4', 0, 2, '↑')` → plays `B4 + B5` simultaneously
- Dyad / Chord: `chord(['D5', 'F5'], 0, 2, '↓')`
- Left-hand patterns: `arp3('Bb2', 'F3', 'Bb3')`, `arp4('A2', 'F3', 'A3')`, `bassHold('G2')`

### 3. Export a standalone single-file HTML (for GitHub Pages or offline tablet practice)
```bash
node scripts/export-standalone.mjs my-new-song
# Outputs dist/my-new-song.html (zero external JS/CSS files needed!)
```

## Real-Life Practice Tips
- **Spacebar**: Play / Pause
- **Left / Right Arrow**: Step backward / forward one eighth-note beat at a time
- **LH Only / RH Only**: Isolate one hand while the other is muted & dimmed
- **Loop Section**: Drill a single tricky 2-bar motif (e.g., `Motif C (Img 7)` with `F♯3`) at 60–75% tempo before speeding up
- **1-7 Jianpu Toggle**: Switch scale-degree numbers ON/OFF on the keyboard anytime
