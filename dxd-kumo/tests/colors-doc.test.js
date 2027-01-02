import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  TEXT_COLOR_TOKENS,
  CORE_COLOR_TOKENS,
  COMPONENT_COLOR_GROUPS,
  PRIMITIVE_COLOR_TOKENS,
  TOTAL_TOKEN_COUNT,
} from '../src/lib/docs/color-tokens.js';
import { readUpstream } from './upstream.js';

/**
 * The Colors page has two data-driven parts that can silently rot:
 *
 *  1. The token tables (Surface / Brand / Status / Text / Borders) — every token
 *     listed must actually exist in `src/tokens.css`, or the page documents a
 *     class nobody can use.
 *  2. The Token Reference — upstream renders EVERY token from a build plugin;
 *     this port generates the list from tokens.css. If the generator is stale,
 *     the reference silently under-reports.
 *
 * These tests compare both against tokens.css, the source of truth.
 */
const ROOT = process.cwd();
const TOKENS_CSS = readFileSync(join(ROOT, 'src/tokens.css'), 'utf8');
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SemanticColorsDoc.svelte'), 'utf8');
// Lewat helper: `original/` di-gitignore dan tidak selalu ada. readUpstream
// mengembalikan null kalau filenya tidak ada, jadi test di-skip dengan jujur
// alih-alih crash ENOENT.
const UPSTREAM = readUpstream('packages/kumo-docs-astro/src/pages/colors.mdx');

/** Every `--color-kumo-<name>` and `--text-color-kumo-<name>` declared. */
function declared(prefix) {
  const re = new RegExp(`--${prefix}-([a-z0-9-]+)\\s*:`, 'g');
  const out = new Set();
  for (const m of TOKENS_CSS.matchAll(re)) out.add(m[1]);
  return out;
}

const declaredColors = declared('color-kumo');
const declaredTextColors = declared('text-color-kumo');

describe('Colors page — token tables reference real tokens', () => {
  /** The arrays the doc renders as tables. */
  const arrays = (() => {
    const out = {};
    for (const name of ['surfaces', 'brands', 'statuses', 'texts', 'borders']) {
      const m = DOC.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\n  \\];`));
      out[name] = m
        ? [...m[1].matchAll(/\['([^']+)'/g)].map((x) => x[1])
        : [];
    }
    return out;
  })();

  it('parses all five token tables (guards against a vacuous pass)', () => {
    for (const [name, list] of Object.entries(arrays)) {
      expect(list.length, `${name} table is empty`).toBeGreaterThan(0);
    }
  });

  it('every bg-* token in the tables exists in tokens.css', () => {
    const bg = [...arrays.surfaces, ...arrays.brands, ...arrays.statuses].filter((t) =>
      t.startsWith('bg-kumo-')
    );
    const missing = bg
      .map((t) => t.replace('bg-kumo-', ''))
      .filter((n) => !declaredColors.has(n));
    expect(missing, `not declared in tokens.css: ${missing.join(', ')}`).toEqual([]);
  });

  it('every text-* token in the Text Colors table exists in tokens.css', () => {
    const missing = arrays.texts
      .filter((t) => t.startsWith('text-kumo-'))
      .map((t) => t.replace('text-kumo-', ''))
      .filter((n) => !declaredTextColors.has(n));
    expect(missing, `not declared in tokens.css: ${missing.join(', ')}`).toEqual([]);
  });

  it('every border/ring token exists in tokens.css', () => {
    const missing = arrays.borders
      .map((t) => t.replace(/^(border|ring)-/, '').replace('kumo-', ''))
      .filter((n) => !declaredColors.has(n));
    expect(missing, `not declared in tokens.css: ${missing.join(', ')}`).toEqual([]);
  });
});

describe('Colors page — Token Reference covers every token', () => {
  it('the generated list is not empty', () => {
    expect(TEXT_COLOR_TOKENS.length).toBeGreaterThan(10);
    expect(CORE_COLOR_TOKENS.length).toBeGreaterThan(20);
  });

  it('covers every text color token declared in tokens.css', () => {
    const missing = [...declaredTextColors].filter((n) => !TEXT_COLOR_TOKENS.includes(n));
    expect(missing, `run: npm run catalog:tokens — missing ${missing.join(', ')}`).toEqual([]);
  });

  it('covers every color token declared in tokens.css', () => {
    const generated = new Set([
      ...CORE_COLOR_TOKENS,
      ...Object.values(COMPONENT_COLOR_GROUPS).flat(),
      ...PRIMITIVE_COLOR_TOKENS,
    ]);
    const missing = [...declaredColors].filter((n) => !generated.has(n));
    expect(missing, `run: npm run catalog:tokens — missing ${missing.join(', ')}`).toEqual([]);
  });

  it('exposes the raw palette so the reference can show the full scale', () => {
    expect(PRIMITIVE_COLOR_TOKENS.length).toBeGreaterThan(0);
    for (const t of PRIMITIVE_COLOR_TOKENS) expect(t).toMatch(/^neutral-\d+$/);
  });

  it('keeps the primitive @theme block static so those vars survive tree-shaking', () => {
    // Tailwind v4 drops theme variables no generated utility references. Without
    // `static`, the palette steps resolve to nothing and the reference would
    // print "not defined".
    expect(TOKENS_CSS).toMatch(/@theme\s+static\s*\{/);
  });

  it('TOTAL_TOKEN_COUNT matches the sum of the buckets', () => {
    const sum =
      TEXT_COLOR_TOKENS.length +
      CORE_COLOR_TOKENS.length +
      Object.values(COMPONENT_COLOR_GROUPS).reduce((n, g) => n + g.length, 0) +
      PRIMITIVE_COLOR_TOKENS.length;
    expect(TOTAL_TOKEN_COUNT).toBe(sum);
    expect(sum).toBe(declaredColors.size + declaredTextColors.size);
  });

  it('has no duplicate token names across buckets', () => {
    const all = [
      ...TEXT_COLOR_TOKENS.map((t) => `text-${t}`),
      ...CORE_COLOR_TOKENS.map((t) => `bg-${t}`),
      ...Object.values(COMPONENT_COLOR_GROUPS).flat().map((t) => `bg-${t}`),
      ...PRIMITIVE_COLOR_TOKENS.map((t) => `bg-${t}`),
    ];
    expect(new Set(all).size).toBe(all.length);
  });
});

describe('Colors page — upstream structure preserved', () => {
  it.skipIf(!UPSTREAM)('keeps the upstream heading sequence', () => {
    const up = UPSTREAM.replace(/\r/g, '');
    const upH2H3 = [...up.matchAll(/^[ \t]*(#{2,3})\s+(.+?)\s*$/gm)].map((m) =>
      m[2].replace(/`/g, '').trim().toLowerCase()
    );
    const port = [...DOC.matchAll(/<h([23])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim().toLowerCase()
    );
    expect(port).toEqual(upH2H3);
  });

  it('token reference mirrors upstream TokenGrid: Light AND Dark per card', async () => {
    // Upstream renders two ColorSwatch rows per token ("Light" / "Dark"). A
    // single-mode swatch is the regression this guards against.
    const src = readFileSync(
      join(ROOT, 'src/lib/docs/ColorTokenReference.svelte'),
      'utf8'
    );
    expect(src).toContain("colorSwatch('Light'");
    expect(src).toContain("colorSwatch('Dark'");
    // Upstream grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-2
    expect(src).toMatch(/grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-2/);
    // Upstream card chrome
    expect(src).toContain('rounded-md border border-kumo-fill bg-kumo-base px-3 py-2');
    // Upstream swatch chrome: h-8 w-8 rounded border-kumo-fill
    expect(src).toContain('h-8 w-8 shrink-0 rounded border border-kumo-fill');
  });

  it('token reference never re-enters its own theme observer', () => {
    // Sampling both modes writes `data-mode`, which the observer watches. Without
    // disconnecting first, the route hangs forever.
    const src = readFileSync(
      join(ROOT, 'src/lib/docs/ColorTokenReference.svelte'),
      'utf8'
    );
    expect(src).toMatch(/observer\?\.disconnect\(\)/);
  });

  it('detects component token groups from the bare token name', () => {
    // `bg-kumo-badge-red` must resolve to the `badge` group; splitting the raw
    // utility name yields `bg` and silently loses every group.
    const src = readFileSync(
      join(ROOT, 'src/lib/docs/ColorTokenReference.svelte'),
      'utf8'
    );
    expect(src).toMatch(/token\.replace\(\/\^\(text\|bg\)-\//);
  });

  it('wraps the status demo in ComponentExample (upstream does)', () => {
    // Upstream: <ComponentExample demo="StatusBannerDemo">. Without the wrapper
    // the demo renders as a bare div with no framed preview box, which is what
    // "the box is missing" looked like.
    const src = DOC;
    expect(src).toMatch(/<ComponentExample code=\{statusBannerCode\}>/);
    // and the demo content must sit INSIDE it
    const block = src.slice(src.indexOf('<ComponentExample code={statusBannerCode}>'));
    expect(block).toContain('<SemanticColorsStatusBanner />');
    const demo = readFileSync(
      join(ROOT, 'src/lib/docs/demos/semantic-colors/StatusBanner.svelte'),
      'utf8'
    );
    expect(demo).toContain('bg-kumo-danger-tint/70');
    expect(demo).toContain('Something went wrong.');
  });

  it('status demo uses the Icon component at 1em, not a hand-rolled svg', () => {
    // Upstream: <WarningIcon weight="fill" className="fill-kumo-danger" />.
    // Phosphor defaults to size="1em"; a hardcoded 20px does not match.
    const demo = readFileSync(
      join(ROOT, 'src/lib/docs/demos/semantic-colors/StatusBanner.svelte'),
      'utf8'
    );
    expect(demo).toContain('<Icon name="warning-fill" size="1em" class="fill-kumo-danger" />');
    expect(demo).not.toContain('<svg');
  });

  it('renders the token reference from the generated list, not a hand-written table', () => {
    expect(DOC).toContain('<ColorTokenReference />');
    // A hard-coded swatch table is what this replaced; make sure it cannot
    // creep back and silently show a subset again.
    expect(DOC).not.toMatch(/<span[^>]*class="[^"]*bg-kumo-canvas/);
  });
});

describe('Color tokens are usable outside the Colors page', () => {
  it('registers every token in the styles entry point consumers import', () => {
    // `@dxd/kumo/styles/tailwind` must pull in tokens.css, otherwise a consumer's
    // Tailwind never registers the theme values and `bg-kumo-*` generates nothing.
    const entry = readFileSync(join(ROOT, 'src/lib/styles/tailwind.css'), 'utf8');
    expect(entry).toContain("@import '../../tokens.css';");
    expect(entry).toContain("@import './binding.css';");
  });

  it('keeps every declared token resolvable at runtime (no tree-shaken vars)', () => {
    // Tailwind v4 drops @theme vars that no utility references. The primitive
    // palette is `@theme static` for exactly this reason; a plain @theme there
    // left bg-kumo-neutral-450 resolving to nothing.
    const primitiveBlock = TOKENS_CSS.slice(
      TOKENS_CSS.indexOf('@theme static'),
      TOKENS_CSS.indexOf('@theme', TOKENS_CSS.indexOf('@theme static') + 1)
    );
    for (const step of ['neutral-450', 'neutral-850']) {
      expect(primitiveBlock).toContain(`--color-kumo-${step}`);
    }
  });

  it('never references a token that nothing declares', () => {
    // A `var(--text-color-kumo-muted)` with a hard-coded fallback silently
    // shipped the wrong color; catch that class of typo.
    const appCss = readFileSync(join(ROOT, 'src/app.css'), 'utf8');
    const declared = new Set([
      ...[...declaredColors].map((n) => `--color-kumo-${n}`),
      ...[...declaredTextColors].map((n) => `--text-color-kumo-${n}`),
    ]);
    const referenced = new Set(
      [...appCss.matchAll(/var\((--(?:text-)?color-kumo-[a-z0-9-]+)/g)].map((m) => m[1])
    );
    // Neutral palette steps are referenced only as `var(--x, fallback)` guards.
    const guarded = new Set(
      [...appCss.matchAll(/var\((--(?:text-)?color-kumo-[a-z0-9-]+)\s*,/g)].map((m) => m[1])
    );
    const missing = [...referenced].filter((n) => !declared.has(n) && !guarded.has(n));
    expect(missing, `declared nowhere: ${missing.join(', ')}`).toEqual([]);
  });
});
