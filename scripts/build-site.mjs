#!/usr/bin/env node
/**
 * Open Piano Studio — Portable Static Site Builder & Pre-Deploy SRE Gate
 * Produces a clean, immutable static artifact in `public/` that deploys identically
 * to GitHub Pages, Cloudflare Workers, Vercel, Netlify, AWS S3, or Google Cloud Storage.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

// 1. Pre-Deploy SRE Gate: Syntax check every JS file in engine/
const engineDir = path.join(ROOT, 'engine');
const engineJsFiles = fs.readdirSync(engineDir).filter(f => f.endsWith('.js'));
for (const file of engineJsFiles) {
  execFileSync(process.execPath, ['--check', path.join(engineDir, file)], { stdio: 'inherit' });
}

// 2. Pre-Deploy SRE Gate: Verify all DOM IDs & registered song files exist
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const uiJs = ['studio-app.js', 'workspace-shell.js']
  .map(f => fs.readFileSync(path.join(engineDir, f), 'utf8'))
  .join('\n');
const ids = [...new Set([...uiJs.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map(m => m[1]))];
const missingIds = ids.filter(id => !indexHtml.includes(`id="${id}"`));
if (missingIds.length) {
  console.error('SRE Gate FAILED — Missing DOM IDs in index.html:', missingIds);
  process.exit(1);
}

const songRefs = [...indexHtml.matchAll(/<script src="(songs\/[^"]+)"><\/script>/g)].map(m => m[1]);
for (const rel of songRefs) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    console.error('SRE Gate FAILED — Missing song file:', rel);
    process.exit(1);
  }
}

// 3. Build Clean Immutable Static Bundle in `public/`
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'index.html'), path.join(OUT_DIR, 'index.html'));
copyDir(path.join(ROOT, 'engine'), path.join(OUT_DIR, 'engine'));
copyDir(path.join(ROOT, 'songs'), path.join(OUT_DIR, 'songs'));
if (fs.existsSync(path.join(ROOT, 'skills'))) {
  copyDir(path.join(ROOT, 'skills'), path.join(OUT_DIR, 'skills'));
}
// Prevent GitHub Pages Jekyll from ignoring files
fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

// 4. Write lightweight static healthcheck endpoint for uptime monitors
const health = {
  status: 'ok',
  service: 'open-piano-studio',
  builtAt: new Date().toISOString(),
  engineModules: engineJsFiles.length,
  songsRegistered: songRefs.length,
  domBindingsVerified: ids.length,
};
fs.writeFileSync(path.join(OUT_DIR, 'health.json'), JSON.stringify(health, null, 2) + '\n');

console.log(`SRE Gate PASSED: ${engineJsFiles.length} engine modules, ${ids.length} DOM IDs, ${songRefs.length} songs.`);
console.log(`Built portable static artifact -> ${OUT_DIR}`);
