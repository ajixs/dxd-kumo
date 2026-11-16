import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Banner audit against upstream.
 *
 * Upstream sources:
 *   packages/kumo-docs-astro/src/pages/components/banner.mdx
 *   packages/kumo-docs-astro/src/components/demos/BannerDemo.tsx
 *
 * Findings fixed in this pass:
 *   1. 11 of 14 code snippets were React/JSX and did not compile as Svelte:
 *      `icon={<Icon name="info" />}` and `action={<>…</>}`. Users copying them
 *      got code that cannot run.
 *   2. `<PropsTable component="Banner.Action" />` was rendered but Banner.Action
 *      had no registry entry, so it rendered NOTHING — silently. Upstream renders
 *      a single PropsTable for Banner.
 *
 * Verified correct and left alone: heading parity 19/19, 12 ComponentExamples,
 * 4 banners in the hero/Variants demo, 4 in With action, demo titles and copy
 * identical to BannerDemo.tsx.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/BannerDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

const SNIPPETS = (() => {
  const out = {};
  for (const m of DOC.matchAll(/const (\w+Code) = `([\s\S]*?)`;/g)) {
    out[m[1]] = m[2].replace(/\\\//g, '/');
  }
  return out;
})();

const PRELUDE = `<script>
  import { Banner, Link, Icon, Text } from '@dxd/kumo';
</script>
`;

describe('Banner — every snippet compiles as Svelte', () => {
  it('finds the snippets (guards against a vacuous pass)', () => {
    expect(Object.keys(SNIPPETS).length).toBe(14);
  });

  it('no snippet uses JSX-only syntax', () => {
    // These three forms are what made the snippets unrunnable.
    for (const [name, code] of Object.entries(SNIPPETS)) {
      expect(code, `${name} uses icon={<...>}`).not.toMatch(/icon=\{\s*</);
      expect(code, `${name} uses a JSX fragment`).not.toMatch(/=\{\s*<>/);
      expect(code, `${name} uses description={var}`).not.toMatch(/description=\{\w+\}/);
    }
  });

  it('every rendered snippet compiles as Svelte, as-is', async () => {
    // Compile the code exactly as the user sees it on the page. Reading the
    // source file would only yield `${IMPORT_BANNER}` placeholders.
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BannerDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBeGreaterThan(10);

    const broken = [];
    for (const [i, block] of blocks.entries()) {
      const code = (block.textContent ?? '').trim();
      if (!code) continue;
      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        broken.push(`#${i}: ${e.message.split('\n')[0]}`);
      }
    }
    expect(broken, broken.join('\n')).toEqual([]);
  });

  it('the snippets use the Svelte snippet form for icon/action/description', () => {
    expect(DOC).toContain('{#snippet icon()}');
    expect(DOC).toContain('{#snippet action()}');
    expect(DOC).toContain('{#snippet description()}');
  });
});

describe('Banner — page structure matches upstream', () => {
  it('keeps the upstream heading sequence, including the h4 sub-sections', () => {
    const up = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Variants',
      'Default', 'Alert', 'Error', 'Secondary', 'With icon', 'With action',
      'With multiple actions', 'Compact size', 'With inline link', 'With CTA',
      'Without action', 'Custom content', 'API Reference',
    ];
    const port = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(port).toEqual(up);
  });

  it('has 12 ComponentExamples like upstream', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(12);
  });

  it('renders exactly one PropsTable, for Banner only', () => {
    // Upstream: a single `<PropsTable component="Banner" />`. The port also had
    // Banner.Action, which has no registry entry and rendered nothing at all.
    const tables = [...MARKUP.matchAll(/<PropsTable component="([^"]+)" \/>/g)].map((m) => m[1]);
    expect(tables).toEqual(['Banner']);
  });

  it('every PropsTable target exists in the registry', async () => {
    // AGENTS.md: a missing registry key makes PropsTable render an empty box,
    // silently. This is the general guard for that failure mode.
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const targets = [...MARKUP.matchAll(/<PropsTable component="([^"]+)" \/>/g)].map((m) => m[1]);
    const missing = targets.filter((t) => getComponentData(t) === null);
    expect(missing, `no registry entry: ${missing.join(', ')}`).toEqual([]);
  });

  it('the hero and Variants demos both show the four variants', () => {
    const hero = MARKUP.slice(0, MARKUP.indexOf('<h2>Installation</h2>'));
    const variants = MARKUP.slice(MARKUP.indexOf('<h3>Variants</h3>'), MARKUP.indexOf('<h3>With icon</h3>'));
    for (const block of [hero, variants]) {
      expect((block.match(/<Banner[\s>]/g) ?? []).length, block.slice(0, 40)).toBe(4);
    }
  });

  it('the "With action" demo shows four banners like upstream', () => {
    const block = MARKUP.slice(MARKUP.indexOf('<h3>With action</h3>'), MARKUP.indexOf('<h3>With multiple actions</h3>'));
    expect((block.match(/<Banner[\s>]/g) ?? []).length).toBe(4);
  });

  it('keeps upstream copy for the compact-size guidance', () => {
    expect(DOC).toContain(
      'Use <code>size="sm"</code> in dialogs and other space-constrained contexts.'
    );
    expect(DOC).toContain('renders at the trailing end');
  });

  it('the displayed code matches the live markup for Custom content', () => {
    // The snippet used to say `description={customDescription}` while the live
    // demo used `{#snippet description()}` — different code from what ran.
    const snippet = SNIPPETS.customContentCode;
    expect(snippet).toContain('{#snippet description()}');
    const live = MARKUP.slice(MARKUP.indexOf('<h3>Custom content</h3>'), MARKUP.indexOf('<h2>API Reference</h2>'));
    expect(live).toContain('{#snippet description()}');
  });
});

describe('Banner — snippets are self-contained and runnable', () => {
  /**
   * Upstream `extract-demo-snippet.ts` rebuilds each snippet with the imports it
   * actually uses, so the code on screen can be copied and run as-is. The port's
   * snippets had NO imports at all: 11 of 12 were a bare `<Banner>` that cannot
   * run in a fresh file.
   *
   * These assertions read the RENDERED page rather than the source file, because
   * the snippets are template literals that interpolate shared import constants —
   * a source-level regex would see `${IMPORT_BANNER}` instead of the real text.
   */
  it('every snippet declares <script> with the imports it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BannerDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBeGreaterThan(10);

    const problems = [];
    for (const [i, block] of blocks.entries()) {
      const code = block.textContent ?? '';
      const used = [...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]);
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      if (!/<script>/.test(code)) problems.push(`#${i}: no <script> block`);
      const missing = [...new Set(used)].filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('every name the snippets import actually exists in the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['Banner', 'Icon', 'Link', 'Text']) {
      expect(barrel[name], `${name} not exported from @dxd/kumo`).toBeTruthy();
    }
    expect(barrel.Banner.Action, 'Banner.Action missing').toBeTruthy();
  });

  it('every specifier used resolves through package exports', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    const specs = [...DOC.matchAll(/from '(@dxd\/kumo[^']*)'/g)].map((m) => m[1]);
    const key = (spec) => '.' + spec.slice(pkg.name.length);
    const resolves = (spec) => {
      const k = key(spec);
      if (pkg.exports[k]) return true;
      return Object.keys(pkg.exports).some((pattern) => {
        if (!pattern.includes('*')) return false;
        const [prefix, suffix = ''] = pattern.split('*');
        return k.startsWith(prefix) && k.endsWith(suffix);
      });
    };
    const unresolved = [...new Set(specs)].filter((s) => !resolves(s));
    expect(unresolved, `not exported: ${unresolved.join(', ')}`).toEqual([]);
  });
});
