#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const [, , rawId, ...titleParts] = process.argv;
if (!rawId) {
  console.error('Usage: node scripts/new-song.mjs <song-slug> [Song Title]');
  console.error('Example: node scripts/new-song.mjs river-flows "River Flows in You"');
  process.exit(1);
}

const songId = rawId
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-+|-+$/g, '');

const songTitle = titleParts.length > 0
  ? titleParts.join(' ')
  : songId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const templatePath = path.join(rootDir, 'songs', '_template.song.js');
const targetPath = path.join(rootDir, 'songs', `${songId}.js`);
const indexPath = path.join(rootDir, 'index.html');

if (fs.existsSync(targetPath)) {
  console.error(`Error: ${targetPath} already exists.`);
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');
const content = template
  .replace(/__SONG_ID__/g, songId)
  .replace(/__SONG_TITLE__/g, songTitle);

fs.writeFileSync(targetPath, content, 'utf8');

// Auto-register in index.html between <!-- SONGS_START --> and <!-- SONGS_END -->
const scriptTag = `  <script src="songs/${songId}.js"></script>`;
let indexHtml = fs.readFileSync(indexPath, 'utf8');
if (!indexHtml.includes(scriptTag)) {
  indexHtml = indexHtml.replace(
    '  <!-- SONGS_END -->',
    `${scriptTag}\n  <!-- SONGS_END -->`
  );
  fs.writeFileSync(indexPath, indexHtml, 'utf8');
}

console.log(`Created song: songs/${songId}.js`);
console.log(`Registered in: index.html`);
console.log(`Open in browser: index.html?song=${songId}`);
console.log(`Export standalone HTML: node scripts/export-standalone.mjs ${songId}`);
