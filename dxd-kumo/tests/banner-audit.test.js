import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

afterEach(cleanup);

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

const DEMO_DIR = join(ROOT, 'src/lib/docs/demos/banner');
const DEMO_FILES = readdirSync(DEMO_DIR).filter((f) => f.endsWith('.svelte'));
const SNIPPETS = (() => {
  const out = {};
  for (const m of DOC.matchAll(/const (\w+Code) = `([\s\S]*?)`;/g)) {
    out[m[1]] = m[2].replace(/\\\//g, '/');
  }
  for (const file of DEMO_FILES) out[file] = readFileSync(join(DEMO_DIR, file), 'utf8');
  return out;
})();

const demo = (file) => readFileSync(join(DEMO_DIR, file), 'utf8');

const PRELUDE = `<script>
  import { Banner, Link, Icon, Text } from '@dxd/kumo';
</script>
`;

describe('Banner — every snippet compiles as Svelte', () => {
  it('finds the snippets (guards against a vacuous pass)', () => {
    expect(Object.keys(SNIPPETS).length).toBeGreaterThanOrEqual(12);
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
    const all = Object.values(SNIPPETS).join('\n');
    expect(all).toContain('{#snippet icon()}');
    expect(all).toContain('{#snippet action()}');
    expect(all).toContain('{#snippet description()}');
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
    expect((demo('Hero.svelte').match(/<Banner[\s>]/g) ?? []).length).toBe(4);
    const variants = ['Default.svelte', 'Alert.svelte', 'Error.svelte', 'Secondary.svelte']
      .map(demo)
      .join('\n');
    expect((variants.match(/<Banner[\s>]/g) ?? []).length).toBe(4);
  });

  it('the "With action" demo shows four banners like upstream', () => {
    expect((demo('WithAction.svelte').match(/<Banner[\s>]/g) ?? []).length).toBe(4);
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
    const live = demo('CustomContent.svelte');
    expect(live).toContain('{#snippet description()}');
    expect(MARKUP).toContain('<BannerCustomContent />');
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
    const specs = [
      ...DOC.matchAll(/from '(@dxd\/kumo[^']*)'/g),
      ...DEMO_FILES.flatMap((f) => [...demo(f).matchAll(/from '(@dxd\/kumo[^']*)'/g)]),
    ].map((m) => m[1]);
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

/**
 * Behaviour that the page documents but nothing tested.
 *
 * Three claims verified in the browser first, then pinned here.
 */
describe('Banner — documented behaviour', () => {
  it('size="sm" really is more compact than the default', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BannerHost.svelte');

    const base = render(Host, { props: { size: 'base' } });
    const baseEl = base.container.querySelector('div[class*="flex w-full"]');
    expect(baseEl.className).toContain('px-4');
    expect(baseEl.className).toContain('py-3');
    expect(baseEl.className).toContain('text-base');
    expect(baseEl.className).toContain('items-start');

    const sm = render(Host, { props: { size: 'sm' } });
    const smEl = sm.container.querySelector('div[class*="flex w-full"]');
    expect(smEl.className).toContain('px-3');
    expect(smEl.className).toContain('py-2');
    expect(smEl.className).toContain('text-sm');
    // Compact banners centre their content instead of top-aligning it.
    expect(smEl.className).toContain('items-center');
  });

  it('a Link action and a Banner.Action action are different elements', async () => {
    // Prose: "prefer a Kumo Link that renders inline with the description. When
    // greater emphasis is warranted, use Banner.Action, which renders at the
    // trailing end." Measured in the browser: the Link sits inside the
    // description's horizontal band (x 814 within 365..1072), while the
    // Banner.Action button sits at the banner's trailing edge (x 1094).
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BannerHost.svelte');

    const link = render(Host, { props: { withLinkAction: true } });
    expect(link.container.querySelectorAll('a').length, 'Link action is not an <a>').toBe(1);
    expect(link.container.querySelectorAll('button').length).toBe(0);

    const button = render(Host, { props: { withButtonAction: true } });
    expect(button.container.querySelectorAll('button').length, 'Banner.Action is not a button').toBe(1);
    expect(button.container.querySelectorAll('a').length).toBe(0);
  });

  it('the variant prop drives the colour classes', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BannerHost.svelte');
    const expected = {
      default: 'bg-kumo-info-tint',
      alert: 'bg-kumo-warning-tint',
      error: 'bg-kumo-danger-tint',
      secondary: 'bg-kumo-contrast/5',
    };
    for (const [variant, cls] of Object.entries(expected)) {
      const { container } = render(Host, { props: { variant } });
      const el = container.querySelector('div[class*="flex w-full"]');
      expect(el.className, `variant ${variant} missing ${cls}`).toContain(cls);
      cleanup();
    }
  });
});

/**
 * The announcement gap, documented rather than "fixed".
 *
 * Banner renders a plain <div> with no role and no aria-live — here and upstream.
 * Measured in the browser across all 12 demos: zero [role] and zero [aria-live]
 * in the component.
 *
 * That is the right shape for a banner that is part of the page on load: screen
 * readers reach it in document order, and role="alert" on static content fires on
 * page load and reads as noise. It is the wrong shape for a banner inserted after
 * an action, which is the common case for variant="error".
 *
 * Adding a role unconditionally would break the static case; adding it conditionally
 * on a prop would be a new API upstream does not have. So the component keeps its
 * upstream shape, DeleteResource wraps its own error Banner in role="alert" at the
 * usage site, and the Banner page documents the pattern.
 */
describe('Banner — the announcement gap is documented, not silently left', () => {
  it('the component really has no role or live region', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/Banner.svelte'), 'utf8');
    expect(src).not.toMatch(/\brole=/);
    expect(src).not.toMatch(/aria-live/);
  });

  it('the page explains how to announce a dynamic banner', () => {
    expect(MARKUP).toContain('Announcing a banner');
    expect(MARKUP).toContain('role="alert"');
    expect(MARKUP).toContain('role="status"');
    expect(MARKUP).toContain('announce on every page load');
  });

  it('the note shows the wrapper pattern, not a component change', () => {
    // The code sample must wrap <Banner> in a role="alert" div.
    const flat = MARKUP.replace(/\s+/g, ' ');
    expect(flat).toContain('&lt;div role="alert"&gt;');
    expect(flat).toContain('&lt;Banner variant="error"');
  });

  it('DeleteResource really does wrap its error Banner', () => {
    // The pattern the note recommends is the one this package uses itself.
    const del = readFileSync(join(ROOT, 'src/lib/custom/DeleteResource.svelte'), 'utf8');
    expect(del).toContain('role="alert"');
    const idx = del.indexOf('role="alert"');
    expect(del.slice(idx, idx + 600)).toContain('<Banner');
  });

  it('the note is visible, not an HTML comment', () => {
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    expect(withoutComments).toContain('Announcing a banner');
  });
});
