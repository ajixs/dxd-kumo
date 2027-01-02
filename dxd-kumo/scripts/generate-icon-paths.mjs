// Regenerate src/lib/custom/icon-paths.js from a local @phosphor-icons/core
// copy: every icon in assets/regular (1512 at v2.1.1), one `<path d>` each.
// Existing entries are kept as-is when the same name exists — several were
// ported at bold/fill weight to match upstream Kumo usage, and a few hand-made
// aliases (refresh, slider-horizontal, warning-fill, caret-down-bold) are not
// Phosphor names and are preserved too.
//
// Usage: node scripts/generate-icon-paths.mjs [path/to/@phosphor-icons/core]
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const target = join(root, 'src/lib/custom/icon-paths.js');
const core = process.argv[2] ?? join(root, 'node_modules/@phosphor-icons/core');
const dir = join(core, 'assets/regular');
if (!existsSync(dir)) {
  console.error(`No assets/regular at ${dir}. Pass the path to @phosphor-icons/core as argument.`);
  process.exit(1);
}

const { ICON_PATHS } = await import(target);
const merged = new Map();

for (const file of readdirSync(dir).filter((f) => f.endsWith('.svg')).sort()) {
  const name = file.slice(0, -'.svg'.length);
  const svg = readFileSync(join(dir, file), 'utf8');
  const d = svg.match(/<path d="([^"]+)"/)?.[1];
  if (!d) throw new Error(`${file}: no <path d>`);
  merged.set(name, d);
}

let preserved = 0;
for (const [name, d] of Object.entries(ICON_PATHS)) {
  if (!merged.has(name)) preserved++;
  merged.set(name, d);
}

const body = [...merged.keys()].sort().flatMap((name) => {
  const d = merged.get(name);
  const line = `  '${name}': '${d}',`;
  return line.length > 200 ? line.replace(`'${name}': `, `'${name}':\n    `) : [line];
});

const out = `// Phosphor regular icons (256x256 viewBox, one <path d> per glyph), local
// port, no dependencies. Source: @phosphor-icons/core@2.1.1 assets/regular
// (${merged.size} entries: 1512 Phosphor regular + ${preserved} local aliases/variants).
// A few entries were ported at bold/fill weight to match upstream Kumo usage
// and are kept; Icon.svelte renders each entry as a single filled path.
// Regenerate with: node scripts/generate-icon-paths.mjs [path/to/core]
export const ICON_PATHS = {
${body.join('\n')}
};
`;

writeFileSync(target, out);
console.log(`icon-paths.js: ${merged.size} entries (${preserved} non-Phosphor names preserved)`);
