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

  it('every snippet compiles', () => {
    const broken = [];
    for (const [name, code] of Object.entries(SNIPPETS)) {
      // a bare import line is not a component
      if (/^\s*import\s/.test(code.trim()) && code.trim().split('\n').length === 1) continue;
      const body = /<script>/.test(code) ? code : PRELUDE + code;
      try {
        compile(body, { generate: 'client' });
      } catch (e) {
        broken.push(`${name}: ${e.message.split('\n')[0]}`);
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
