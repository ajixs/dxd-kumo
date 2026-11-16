/**
 * Compare a port doc page's headings against the upstream `.mdx`.
 *
 * The port heading may contain inline markup — `<h3>Alert Dialog
 * (<code>role="alertdialog"</code>)</h3>` — so a naive `[^<]*` capture misses
 * it and reports a false "missing section". Strip inner tags before comparing.
 *
 * Run: node scripts/check-heading-parity.mjs [DocName ...]
 *      node scripts/check-heading-parity.mjs            # all pages that have an mdx
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DOCS = join(ROOT, 'src/lib/docs');
const PAGES = join(ROOT, '../original/packages/kumo-docs-astro/src/pages');
const UP = join(PAGES, 'components');

/** Port headings, in order, with inline markup stripped. */
function portHeadings(source) {
  // Markup only: code consts inside <script> contain HTML-looking strings.
  let markup = source.slice(source.lastIndexOf('</script>') + '</script>'.length);
  // `{#snippet name()}…{/snippet}` blocks hold demo content — a fake sidebar or
  // card rendered inside an example. Headings in there are illustration, not
  // page structure. Drop the blocks before scanning.
  markup = markup.replace(/\{#snippet[\s\S]*?\{\/snippet\}/g, '');
  // `<ComponentExample>` children are live demos. A demo may legitimately render
  // its own headings (a legend card, a table of contents); those are not part of
  // the page outline.
  // Self-closing first: `<ComponentExample ... />` has no closing tag, and a
  // greedy paired-match would swallow the headings that follow it.
  markup = markup.replace(/<ComponentExample\b[^>]*?\/>/g, '');
  markup = markup.replace(/<ComponentExample\b[^>]*>[\s\S]*?<\/ComponentExample>/g, '');
  return (
    [...markup.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)]
      .map((m) =>
        m[2]
          .replace(/<[^>]+>/g, '')
          // Decode the few entities that appear in headings, so `&amp;` and `&`
          // compare equal instead of looking like a different section.
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&nbsp;/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
      )
      // Dynamic headings (`{section.title}`) come from live demo loops, not from
      // the page's own outline. They are not sections.
      .filter((h) => !h.includes('{'))
  );
}

/** Upstream `.mdx` headings, in order. */
function upstreamHeadings(source, isAstro = false) {
  const md = [...source.matchAll(/^[ \t]*#{2,4}[ \t]+(.+?)[ \t]*$/gm)].map((m) =>
    m[1].replace(/`/g, '').replace(/\s+/g, ' ').trim()
  );
  if (!isAstro) return md;
  // `.astro` pages mix `<Heading level={n}>Text</Heading>` and raw `<hN>`.
  const out = [];
  for (const m of source.matchAll(/<Heading\s+level=\{(\d)\}[^>]*>([\s\S]*?)<\/Heading>/g)) {
    if (+m[1] < 2) continue;
    out.push({ pos: m.index, text: m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() });
  }
  for (const m of source.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)) {
    out.push({ pos: m.index, text: m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() });
  }
  // Merge both sources in document order.
  const merged = [...md.map((t, i) => ({ pos: -1, text: t, order: i })), ...out.map((o) => ({ ...o, order: 1e9 }))]
    .sort((a, b) => (a.pos === b.pos ? a.order - b.order : a.pos - b.pos))
    .map((o) => o.text)
    .filter((t) => t && !t.includes('{'));
  return merged;
}

/** Doc page → upstream mdx basename. */
function mdxFor(docName) {
  const kebab = docName
    .replace(/\.svelte$/, '')
    .replace(/Doc$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
  const direct = join(UP, `${kebab}.mdx`);
  if (existsSync(direct)) return direct;
  // A few pages are named differently upstream.
  const aliases = {
    autocomplete: 'autocomplete',
    commandpalette: 'command-palette',
    datepicker: 'date-picker',
    tableofcontents: 'table-of-contents',
    cloudflarelogo: 'cloudflare-logo',
    semanticcolors: 'semantic-colors',
    componentsvsblocks: 'components-vs-blocks',
    inlinecopytext: 'inline-copy-text',
    inputarea: 'input-area',
    inputgroup: 'input-group',
    layerdialog: 'layer-dialog',
    layercard: 'layer-card',
    resourcelist: 'resource-list',
    deleteresource: 'delete-resource',
    skeletonline: 'skeleton-line',
    taginput: 'tag-input',
    sensitiveinput: 'sensitive-input',
    pageheader: 'page-header',
  };
  const alt = aliases[kebab.replace(/-/g, '')];
  if (alt && existsSync(join(UP, `${alt}.mdx`))) return join(UP, `${alt}.mdx`);
  // Pages that live under a subdirectory with a different filename upstream.
  const special = {
    charts: join(PAGES, 'charts/index.mdx'),
    customchart: join(PAGES, 'charts/custom.mdx'),
    timeseries: join(PAGES, 'charts/timeseries.mdx'),
    maps: join(PAGES, 'charts/maps.astro'),
    sankey: join(PAGES, 'charts/sankey.astro'),
  };
  const sp = special[kebab.replace(/-/g, '')];
  if (sp && existsSync(sp)) return sp;
  // Some pages only exist as `.astro`.
  for (const dir of ['components', 'charts', 'blocks', '']) {
    for (const ext of ['mdx', 'astro']) {
      const cand = join(PAGES, dir, `${kebab}.${ext}`);
      if (existsSync(cand)) return cand;
    }
  }
  return null;
}

/**
 * Intentional differences: the port renames React-flavoured labels to their
 * Svelte equivalents. Keyed by doc file, value maps upstream → port.
 */
const INTENTIONAL = {
  'InstallationDoc.svelte': {
    'Component File (App.tsx)': 'Component File (App.svelte)',
    'Blocks (CLI Installation)': 'Blocks (Package Installation)',
  },
};

const only = process.argv.slice(2);
const files = readdirSync(DOCS)
  .filter((f) => f.endsWith('Doc.svelte'))
  .filter((f) => (only.length ? only.some((o) => f.startsWith(o)) : true))
  .sort();

let ok = 0;
let diff = 0;
let nomdx = 0;

for (const file of files) {
  const mdx = mdxFor(file);
  if (!mdx || !existsSync(mdx)) {
    nomdx += 1;
    continue;
  }
  const isAstro = mdx.endsWith('.astro');
  let want = upstreamHeadings(readFileSync(mdx, 'utf8'), isAstro);
  const rename = INTENTIONAL[file];
  if (rename) want = want.map((h) => rename[h] ?? h);
  const got = portHeadings(readFileSync(join(DOCS, file), 'utf8'));

  const missing = want.filter((h) => !got.includes(h));
  const extra = got.filter((h) => !want.includes(h));

  if (!missing.length && !extra.length) {
    // Order matters too, but only report when the sets match.
    const sameOrder = want.every((h, i) => got[i] === h);
    if (sameOrder) {
      ok += 1;
      continue;
    }
    diff += 1;
    console.log(`\nURUTAN BEDA ${file}`);
    console.log(`  upstream: ${want.join(' > ')}`);
    console.log(`  port    : ${got.join(' > ')}`);
    continue;
  }

  diff += 1;
  console.log(`\n${file}`);
  if (missing.length) console.log(`  HILANG (${missing.length}): ${missing.join(' | ')}`);
  if (extra.length) console.log(`  EKSTRA (${extra.length}): ${extra.join(' | ')}`);
}

console.log(`\nRINGKASAN: ${ok} cocok, ${diff} beda, ${nomdx} tanpa mdx upstream`);
