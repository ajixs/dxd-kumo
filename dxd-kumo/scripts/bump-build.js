import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const [major, minor] = pkg.version.split('.');

// c = jumlah komponen terport (Doc tersedia, di luar StubDoc)
const docsDir = join(root, 'src', 'lib', 'docs');
import { readdirSync } from 'node:fs';
const componentCount = readdirSync(docsDir).filter(
  (f) => f.endsWith('Doc.svelte') && f !== 'StubDoc.svelte'
).length;

// d = build ke-x, increment setiap build
const counterFile = join(root, '.build-number');
let build = 0;
if (existsSync(counterFile)) {
  build = parseInt(readFileSync(counterFile, 'utf8').trim(), 10) || 0;
}
build += 1;
writeFileSync(counterFile, String(build));

const version = `${major}.${minor}.${componentCount}.${build}`;
writeFileSync(
  join(root, 'src', 'lib', 'build-version.js'),
  `// AUTO-GENERATED tiap build — jangan edit manual.\nexport const BUILD_VERSION = '${version}';\n`
);
console.log(`build version: ${version}`);
