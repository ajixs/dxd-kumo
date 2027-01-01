// Run from a consuming project. No install hooks or network access.
import { appendFileSync, existsSync, lstatSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { preview, guideSuffix } from './cli/guide.mjs';

function setup() {
  const args = process.argv.slice(2);
  if (args.length === 0) return console.log(preview);
  if (args.length !== 1 || args[0] !== '--write') throw Error('Gunakan --write atau tanpa argumen.');
  const app = JSON.parse(readFileSync('package.json', 'utf8'));
  if (!(app.dependencies?.['@dxd/kumo'] || app.devDependencies?.['@dxd/kumo']) ||
      !existsSync('node_modules/@dxd/kumo/AI-GUIDE.md')) {
    throw Error('Jalankan di folder aplikasi setelah memasang @dxd/kumo sebagai dependency langsung.');
  }
  const file = resolve('AGENTS.md');
  const stat = lstatSync(file, { throwIfNoEntry: false });
  if (stat && !stat.isFile()) throw Error('AGENTS.md harus file biasa.');
  const previous = stat ? readFileSync(file, 'utf8') : '';
  const suffix = guideSuffix(previous);
  if (!suffix) return console.log('Panduan Kumo sudah terpasang.');
  appendFileSync(file, suffix, { flag: stat ? 'a' : 'wx' });
  console.log('Panduan Kumo ditambahkan ke ' + file);
}

setup();
