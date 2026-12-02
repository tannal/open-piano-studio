#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const [, , songId, customOutPath] = process.argv;
if (!songId) {
  console.error('Usage: node scripts/export-standalone.mjs <song-id> [output.html]');
  console.error('Example: node scripts/export-standalone.mjs louis-liao-f-major');
  process.exit(1);
}

const songPath = path.join(rootDir, 'songs', `${songId}.js`);
if (!fs.existsSync(songPath)) {
  console.error(`Error: Song file not found at ${songPath}`);
  process.exit(1);
}

const read = (rel) => fs.readFileSync(path.join(rootDir, rel), 'utf8');

const css = [read('engine/studio.css'), read('engine/workspace.css')].join('\n\n');
const engineFiles = [
  'engine/music-theory.js',
  'engine/music-ir.js',
  'engine/music-linter.js',
  'engine/audio-engine.js',
  'engine/keyboard.js',
  'engine/history-manager.js',
  'engine/midi-parser-sota.js',
  'engine/midi-browser-importer.js',
  'engine/studio-mcp-tools.js',
  'engine/deepseek-byok.js',
  'engine/staff-renderer.js',
  'engine/workspace-shell.js',
  'engine/studio-app.js',
];
const engineJs = engineFiles.map(read).join('\n\n');
const songJs = fs.readFileSync(songPath, 'utf8');

let html = read('index.html');

html = html.replace(
  /<!-- STUDIO_CSS -->[\s\S]*?<!-- \/STUDIO_CSS -->/,
  `<style>\n${css}\n  </style>`
);

html = html.replace(
  /<!-- STUDIO_ENGINE -->[\s\S]*?<!-- \/STUDIO_ENGINE -->/,
  `<script>\n${engineJs}\n  </script>`
);

html = html.replace(
  /<!-- SONGS_START -->[\s\S]*?<!-- SONGS_END -->/,
  `<script>\n${songJs}\n  </script>`
);

const outDir = path.join(rootDir, 'dist');
fs.mkdirSync(outDir, { recursive: true });
const outPath = customOutPath
  ? path.resolve(process.cwd(), customOutPath)
  : path.join(outDir, `${songId}.html`);

fs.writeFileSync(outPath, html, 'utf8');
console.log(`Exported standalone single-file HTML: ${outPath} (${(html.length / 1024).toFixed(1)} KB)`);
