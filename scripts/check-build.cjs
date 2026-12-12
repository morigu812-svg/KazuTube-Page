'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '../public');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!/<div id="app"><\/div>/.test(html)) throw new Error('Missing Vue mount point');
const refs = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(m => m[1]);
if (!refs.some(p => p.endsWith('.js')) || !refs.some(p => p.endsWith('.css'))) {
  throw new Error('Missing JS or CSS reference');
}
for (const ref of new Set(refs)) {
  const file = path.resolve(root, '.' + ref);
  if (!file.startsWith(root + path.sep) || !fs.statSync(file).isFile()) throw new Error('Invalid asset: ' + ref);
  const bytes = fs.readFileSync(file);
  if (!bytes.length) throw new Error('Empty asset: ' + ref);
  if (ref.endsWith('.js')) {
    const check = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: bytes, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
    if (check.error) throw check.error;
    if (check.status !== 0) throw new Error(check.stderr || 'JavaScript syntax check failed: ' + ref);
  }
  console.log('OK', ref, bytes.length + ' bytes');
}
const version = JSON.parse(fs.readFileSync(path.join(root, 'version.txt'), 'utf8'));
if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Invalid version');
console.log('KazuTube ' + version + ' ready for static hosting.');
