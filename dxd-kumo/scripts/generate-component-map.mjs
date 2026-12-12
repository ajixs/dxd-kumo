// Generates COMPONENT-MAP.md — a lookup table from public component names to
// the files that implement, document, and test them.
//
// The catalog (KUMO-COMPONENTS.md) answers "what props does X take". This map
// answers "where do I edit X". Both are generated; do not edit the markdown.
//
// Run: npm run catalog:map
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => join(root, p);
const read = (p) => readFileSync(at(p), 'utf8');
const list = (p) => readdirSync(at(p));

const CUSTOM = 'src/lib/custom';
const BARRELS = 'src/lib/components';
const DOCS = 'src/lib/docs';
const TESTS = 'tests';

// ---------------------------------------------------------------------------
// Parse a barrel into { exportedName: sourceFile }.

function parseExports(content) {
  // Comments in these barrels quote upstream export statements; parsing them
  // would invent exports that do not exist.
  const source = content
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  const local = new Map();
  const exported = new Map();

  for (const m of source.matchAll(/import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g)) {
    const clause = m[1].trim();
    const file = m[2];
    if (!file.startsWith('.')) continue;

    const brace = clause.indexOf('{');
    const head = (brace === -1 ? clause : clause.slice(0, brace)).trim().replace(/,$/, '').trim();
    if (head && !head.startsWith('*')) local.set(head, file);

    if (brace !== -1) {
      const named = clause.slice(brace + 1, clause.lastIndexOf('}'));
      for (const item of named.split(',')) {
        const token = item.trim();
        if (!token) continue;
        const [original, alias] = token.split(/\s+as\s+/).map((s) => s.trim());
        local.set(alias || original, file);
      }
    }
  }

  for (const m of source.matchAll(/export\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g)) {
    const file = m[2];
    if (!file.startsWith('.')) continue;
    for (const item of m[1].split(',')) {
      const token = item.trim();
      if (!token) continue;
      const [original, alias] = token.split(/\s+as\s+/).map((s) => s.trim());
      if (original === 'default' && !alias) continue;
      exported.set(alias || original, file);
    }
  }

  // `const Checkbox = Object.assign(CheckboxRoot, { … })` and simple aliases
  // (`const ToastProvider = Toasty`) create a public name whose file is the one
  // already mapped for the base binding. Resolve repeatedly for short chains.
  let changed = true;
  while (changed) {
    changed = false;
    for (const m of source.matchAll(
      /const\s+(\w+)\s*=\s*(?:Object\.assign\(\s*(\w+)|(\w+)\s*;)/g
    )) {
      const name = m[1];
      const base = m[2] ?? m[3];
      if (!local.has(name) && local.has(base)) {
        local.set(name, local.get(base));
        changed = true;
      }
    }
  }

  for (const m of source.matchAll(/export\s*\{([^}]*)\};/g)) {
    for (const item of m[1].split(',')) {
      const token = item.trim();
      if (!token) continue;
      const [original, alias] = token.split(/\s+as\s+/).map((s) => s.trim());
      const name = alias || original;
      if (local.has(original) && !exported.has(name)) exported.set(name, local.get(original));
    }
  }

  return exported;
}

function pascal(slug) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

const MAIN_OVERRIDES = {
  chart: 'Chart',
  dropdown: 'DropdownMenu',
  toast: 'Toasty',
  'locale-provider': 'KumoLocaleProvider',
};

// Public name shown in the summary. The export can differ (`toast` ships
// `Toasty`), but people look the component up by its docs name.
const DISPLAY_NAMES = { toast: 'Toast' };

// Prefixes whose file name does not start with the export name but still
// belongs to the family (e.g. `TimeseriesTooltip` -> chart).
const FAMILY_PREFIXES = {
  chart: ['EChart', 'Maps', 'Globe', 'Timeseries', 'Sankey', 'Bubble', 'Choropleth'],
  'clipboard-text': ['Clipboard'],
  button: ['RefreshButton', 'Refresh'],
  'table-of-contents': ['use-table-of-contents'],
};

const barrels = list(BARRELS)
  .filter((file) => file.endsWith('.js'))
  .map((file) => {
    const slug = basename(file, '.js');
    const exports = parseExports(read(`${BARRELS}/${file}`));
    const wanted = MAIN_OVERRIDES[slug] ?? pascal(slug);
    const main = exports.has(wanted) ? wanted : [...exports.keys()][0];
    return { slug, file: `${BARRELS}/${file}`, exports, main };
  })
  .sort((a, b) => a.slug.localeCompare(b.slug));

// Files reachable through any barrel or through the package barrel.
const publicFiles = new Set();
for (const barrel of barrels) for (const file of barrel.exports.values()) publicFiles.add(file);
const indexExports = parseExports(read(`${CUSTOM}/index.js`));
for (const file of indexExports.values()) publicFiles.add(file);

const publicNames = new Set([...publicFiles].map((file) => basename(file)));
const allCustom = list(CUSTOM)
  .filter((file) => /\.(svelte|js)$/.test(file))
  .map((file) => `${CUSTOM}/${file}`);

// Internal files are grouped under the component whose exported names they
// start with. Longest prefix wins, so `ButtonGroup` never lands under `Button`.
const familyFiles = new Map(barrels.map((barrel) => [barrel.slug, []]));
const orphanFiles = [];
for (const file of allCustom) {
  const name = basename(file);
  if (publicNames.has(name) || name === 'index.js') continue;
  let owner = null;
  let score = 0;
  for (const barrel of barrels) {
    const prefixes = new Set([
      barrel.slug,
      barrel.main,
      pascal(barrel.slug),
      ...barrel.exports.keys(),
      ...(FAMILY_PREFIXES[barrel.slug] ?? []),
    ]);
    for (const prefix of prefixes) {
      const key = prefix.toLowerCase();
      if (name.toLowerCase().startsWith(key) && key.length > score) {
        owner = barrel.slug;
        score = key.length;
      }
    }
  }
  if (owner) familyFiles.get(owner).push(file);
  else orphanFiles.push(file);
}
for (const files of familyFiles.values()) files.sort();

// ---------------------------------------------------------------------------
// Docs routes: slug -> { ident, file } parsed from App.svelte.

const app = read('src/App.svelte');
const docImports = new Map();
for (const m of app.matchAll(/import\s+(\w+)\s+from\s+'\.\/lib\/docs\/([^']+)'/g)) {
  docImports.set(m[1], `${DOCS}/${m[2]}`);
}
const pagesBody = app.match(/const PAGES = \{([\s\S]*?)\}\s*;/)?.[1] ?? '';
const routes = [];
for (const m of pagesBody.matchAll(/(?:'([^']+)'|(\w+))\s*:\s*(\w+)/g)) {
  const slug = m[1] ?? m[2];
  const ident = m[3];
  routes.push({ slug, ident, file: docImports.get(ident) ?? `${DOCS}/${ident}.svelte` });
}
routes.sort((a, b) => a.slug.localeCompare(b.slug));

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');

function docsFor(barrel) {
  if (barrel.slug === 'chart') return routes.filter((r) => r.slug.startsWith('charts'));
  if (barrel.slug === 'code') return routes.filter((r) => r.slug === 'code' || r.slug === 'code-highlighted');
  const slugKey = normalize(barrel.slug);
  const mainKey = normalize(barrel.main.replace(/Root$/, ''));
  return routes.filter((route) => {
    const last = normalize(route.slug.split('/').pop());
    return last === slugKey || last === mainKey;
  });
}

// ---------------------------------------------------------------------------
// Tests: assign each test file to the longest matching barrel.

const testFiles = list(TESTS).filter((file) => file.endsWith('.test.js'));
const aliases = {
  chart: ['charts', 'chart'],
  'page-header': ['page-header', 'pageheader'],
  'delete-resource': ['delete-resource', 'deleteresource'],
  'resource-list': ['resource-list', 'resourcelist'],
  'date-range-picker': ['date-range-picker', 'daterangepicker'],
};

const assigned = new Map(barrels.map((barrel) => [barrel.slug, []]));
for (const file of testFiles) {
  const base = basename(file, '.test.js');
  let best = null;
  let bestScore = 0;
  for (const barrel of barrels) {
    const keys = [
      barrel.slug,
      normalize(barrel.slug),
      normalize(barrel.main),
      ...(aliases[barrel.slug] ?? []),
    ];
    for (const key of keys) {
      const matches =
        base === key ||
        base.startsWith(`${key}-`) ||
        (base.startsWith(key) && key.length > 6);
      if (matches && key.length > bestScore) {
        best = barrel.slug;
        bestScore = key.length;
      }
    }
  }
  if (best) assigned.get(best).push(`${TESTS}/${file}`);
}
for (const [slug, files] of assigned) files.sort();

// ---------------------------------------------------------------------------
// Registry keys, used to point at the props table source.

const { COMPONENT_REGISTRY } = await import(
  pathToFileURL(at(`${DOCS}/component-registry.js`)).href
);
const registryKeys = Object.keys(COMPONENT_REGISTRY);

function registryFor(barrel) {
  return registryKeys.filter(
    (key) => key === barrel.main || key.startsWith(`${barrel.main}.`)
  );
}

// ---------------------------------------------------------------------------
// Markdown.

const lines = [];
const push = (...values) => lines.push(...values);
const code = (value) => `\`${value}\``;

push(
  '# PETA KOMPONEN — di mana file-nya',
  '',
  '> Digenerate oleh `npm run catalog:map` (`scripts/generate-component-map.mjs`).',
  '> Jangan edit manual: jalankan ulang setelah menambah, memindahkan, atau',
  '> menamai ulang komponen.',
  '>',
  '> Semua path relatif terhadap `dxd-kumo/`.',
  '',
  'Dokumen ini menjawab **"saya mau mengedit X, buka file mana?"**. Untuk daftar',
  'props dan contoh pakai, lihat `KUMO-COMPONENTS.md`. Untuk aturan kerja, lihat',
  '`AGENTS.md`.',
  '',
  '---',
  '',
  '## Lookup cepat',
  '',
  '| Mau mengubah | File |',
  '| --- | --- |',
  `| Perilaku/struktur satu komponen | ${code('src/lib/custom/<Nama>.svelte')} (lihat tabel per komponen di bawah) |`,
  `| Kelas/varian Tailwind | ${code('src/lib/custom/<nama>-variants.js')} + ${code('src/lib/styles/binding.css')} |`,
  `| Compound namespace (mis. \`Dialog.Root\`) | ${code('src/lib/custom/<nama>-compound.js')} |`,
  `| Nama ekspor publik (barrel per komponen) | ${code('src/lib/components/<nama>.js')} |`,
  `| Ekspor paket utama | ${code('src/lib/custom/index.js')} |`,
  `| Halaman dokumentasi | ${code('src/lib/docs/<Nama>Doc.svelte')} |`,
  `| Props di tabel API | ${code('src/lib/docs/component-registry.js')} |`,
  `| Urutan/daftar menu sidebar | ${code('src/lib/docs/nav-data.js')} |`,
  `| Route hash (\`#slug\`) | ${code('src/App.svelte')} → map \`PAGES\` |`,
  '| Test komponen | `tests/<nama>.test.js` + `tests/<nama>-audit.test.js` |',
  '| Snippet yang bisa di-copy-paste | blok `usageCode` di `*Doc.svelte`, lalu `npm run catalog:snippets` |',
  '| Token warna | `src/tokens.css`, daftar: `src/lib/docs/color-tokens.js` |',
  '| CSS shell dokumentasi | `src/app.css`, `src/lib/styles/binding.css` |',
  '',
  '---',
  '',
  '## Ringkasan komponen',
  '',
  'Komponen publik = barrel di `src/lib/components/`. Kolom **File utama** adalah',
  'target pertama saat mengedit; daftar lengkap part ada di bagian berikutnya.',
  '',
  '| Komponen | Barrel | File utama | Docs | Test |',
  '| --- | --- | --- | --- | --- |'
);

for (const barrel of barrels) {
  const mainFile = barrel.exports.get(barrel.main) ?? '—';
  const docs = docsFor(barrel);
  const docsCell = docs.length
    ? docs.map((doc) => `${code(doc.file)}<br>${code(`#${doc.slug}`)}`).join('<br>')
    : '—';
  const tests = assigned.get(barrel.slug) ?? [];
  const testsCell = tests.length ? tests.map(code).join('<br>') : '—';
  push(
    `| [${DISPLAY_NAMES[barrel.slug] ?? barrel.main}](#${barrel.slug}) | ${code(barrel.file)} | ${code(`${CUSTOM}/${basename(mainFile)}`)} | ${docsCell} | ${testsCell} |`
  );
}

push(
  '',
  '---',
  '',
  '## Detail per komponen',
  '',
  'Setiap tabel memetakan **nama ekspor** ke file implementasinya. Nama ekspor',
  'adalah yang dipakai dari barrel (`import { X } from \'@dxd/kumo/components/<nama>\'`).',
  ''
);

for (const barrel of barrels) {
  const docs = docsFor(barrel);
  const tests = assigned.get(barrel.slug) ?? [];
  const registry = registryFor(barrel);
  const compound = `${CUSTOM}/${barrel.slug}-compound.js`;
  const variants = `${CUSTOM}/${barrel.slug}-variants.js`;
  const internal = familyFiles.get(barrel.slug) ?? [];
  push(`### ${barrel.slug}`, '');
  push(`- **Ekspor utama:** ${code(barrel.main)}`);
  push(`- **Barrel:** ${code(barrel.file)}`);
  if (existsSync(at(compound))) push(`- **Compound:** ${code(compound)}`);
  if (existsSync(at(variants))) push(`- **Varian/kelas:** ${code(variants)}`);
  if (internal.length) {
    push(`- **File internal:** ${internal.map(code).join(', ')}`);
  }
  if (docs.length) {
    push(`- **Docs:** ${docs.map((doc) => `${code(doc.file)} (${code(`#${doc.slug}`)})`).join(', ')}`);
  } else {
    push('- **Docs:** —');
  }
  if (tests.length) push(`- **Test:** ${tests.map(code).join(', ')}`);
  if (registry.length) push(`- **Registry:** ${registry.map(code).join(', ')}`);
  push('', '| Ekspor | File |', '| --- | --- |');
  const entries = [...barrel.exports.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  for (const [name, file] of entries) {
    push(`| ${code(name)} | ${code(`${CUSTOM}/${basename(file)}`)} |`);
  }
  push('');
}

push(
  '---',
  '',
  '## Route dokumentasi',
  '',
  'Semua route yang terdaftar di `PAGES` (`src/App.svelte`). Slug dipakai di URL:',
  '`http://localhost:5173/#<slug>`.',
  '',
  '| Slug | Halaman |',
  '| --- | --- |'
);
for (const route of routes) push(`| ${code(route.slug)} | ${code(route.file)} |`);

push(
  '',
  '---',
  '',
  '## File bersama & pendukung',
  '',
  'Bukan komponen, tapi sering ikut tersentuh saat mengedit.',
  '',
  '| Kebutuhan | File |',
  '| --- | --- |',
  '| Shell & route aplikasi | `src/App.svelte`, `src/main.js`, `index.html` |',
  '| CSS shell dokumentasi | `src/app.css` |',
  '| Token warna | `src/tokens.css` |',
  '| Binding CSS komponen | `src/lib/styles/binding.css` |',
  '| Entry style Tailwind / standalone | `src/lib/styles/tailwind.css`, `src/lib/styles/standalone.css` |',
  '| Helper `cn`, media query, render arg | `src/utils/cn.js`, `src/utils/media-query.js`, `src/utils/render-arg.js`, `src/utils/resolve-variant.js`, `src/utils/unwrap-lazy-element.js` |',
  '| Registry props | `src/lib/docs/component-registry.js` |',
  '| Navigasi sidebar | `src/lib/docs/nav-data.js` |',
  '| Komponen docs (preview, snippet, props, search) | `src/lib/docs/ComponentExample.svelte`, `Snippet.svelte`, `PropsTable.svelte`, `SearchDialog.svelte`, `TableOfContents.svelte`, `ThemeToggle.svelte`, `ColorTokenReference.svelte` |',
  '| Highlighter & parser snippet | `src/lib/docs/code-highlighter.js`, `src/lib/docs/parse-snippet.js`, `src/lib/docs/button-group-snippets.js` |',
  '| Daftar token hasil generate | `src/lib/docs/color-tokens.js` |',
  '| Setup test | `tests/setup.js`, `tests/global-setup.js`, `tests/upstream.js` |',
  '| Konvensi komponen / test | `src/lib/custom/AGENTS.md`, `tests/AGENTS.md` |',
  '',
  '### Script',
  '',
  '| Perintah | Script | Yang dihasilkan / dilakukan |',
  '| --- | --- | --- |',
  '| `npm run dev` | `scripts/bump-build.js` → Vite | Naikkan build number, jalankan docs di `:5173` |',
  '| `npm run build` | `scripts/bump-build.js`, `scripts/build-styles.mjs` | `dist/` + `dist/styles/standalone.css` |',
  '| `npm run catalog` | `scripts/generate-component-catalog.js` | `KUMO-COMPONENTS.md` |',
  '| `npm run catalog:map` | `scripts/generate-component-map.mjs` | Dokumen ini |',
  '| `npm run catalog:tokens` | `scripts/generate-color-tokens.mjs` | `src/lib/docs/color-tokens.js` |',
  '| `npm run catalog:snippets` | `scripts/gen-pasted-snippets.mjs` | `tests/fixtures/pasted/*.svelte` |',
  '| `npm run test:layout` | `scripts/check-layout-overflow.mjs` | Audit overflow di Chrome nyata |',
  '| `npm run check:tokens` / `check:styles` | generator terkait dengan `--check` | Gagal kalau hasil generate basi |',
  '| Analisis snippet | `scripts/analyse-snippet-fragments.mjs` | Laporan snippet yang belum utuh |',
  '| Parity heading | `scripts/check-heading-parity.mjs` | Bandingkan heading docs dengan `original/` |',
  '| Audit responsif | `scripts/responsive-audit.mjs` | Tangkapan/ukur lebar viewport |',
  ''
);

if (orphanFiles.length) {
  push(
    '',
    '---',
    '',
    '## File internal tanpa keluarga komponen',
    '',
    'Helper bersama yang tidak terikat ke satu komponen. File internal milik satu',
    'komponen sudah dicantumkan sebagai **File internal** di bagian komponennya.',
    '',
    '| File |',
    '| --- |'
  );
  for (const file of orphanFiles.sort()) push(`| ${code(file)} |`);
}

push(
  '',
  '> `original/` tidak ada di clone bersih (di-gitignore). Test paritas upstream',
  '> otomatis di-skip lewat `tests/upstream.js`.',
  ''
);

writeFileSync(at('COMPONENT-MAP.md'), `${lines.join('\n')}\n`);
console.log(
  `COMPONENT-MAP.md: ${barrels.length} komponen, ${routes.length} route, ` +
    `${orphanFiles.length} file internal lepas`
);