import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

afterEach(cleanup);
import Badge from '../src/lib/custom/Badge.svelte';
import {
  KUMO_BADGE_BASE_STYLES,
  KUMO_BADGE_VARIANTS,
  KUMO_BADGE_DOT_COLORS,
} from '../src/lib/custom/badge-variants.js';

/**
 * Badge audit against upstream.
 *
 * Upstream sources:
 *   packages/kumo/src/components/badge/badge.tsx   (variants, base styles)
 *   packages/kumo/src/components/badge/index.ts    (export shape)
 *   packages/kumo-docs-astro/src/pages/components/badge.mdx
 *   packages/kumo-docs-astro/src/components/demos/BadgeDemo.tsx
 *
 * Findings fixed in this pass:
 *   1. `components/badge` exported only a default, but upstream (and the docs
 *      after the fix) use a NAMED export. `import Badge from
 *      '@dxd/kumo/components/badge'` resolved to undefined.
 *   2. `KUMO_BADGE_BASE_STYLES` was not exported at all.
 *   3. The "Other color variants" demo showed 9 badges (added teal-subtle and
 *      destructive); upstream's demo shows 7.
 *   4. Prose had been paraphrased away from upstream's wording.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/BadgeDoc.svelte'), 'utf8');

/** Upstream variant class strings, transcribed from badge.tsx. */
const UPSTREAM_VARIANTS = {
  primary: 'bg-kumo-badge-inverted text-kumo-badge-inverted',
  secondary: 'bg-kumo-fill text-kumo-badge-neutral-subtle',
  error: 'bg-kumo-danger-tint text-kumo-danger',
  warning: 'bg-kumo-warning-tint text-kumo-warning',
  success: 'bg-kumo-success-tint text-kumo-success',
  destructive: 'bg-kumo-badge-red text-white',
  info: 'bg-kumo-info-tint text-kumo-info',
  beta: 'border border-dashed border-kumo-brand bg-transparent text-kumo-link',
  outline: 'border border-kumo-fill bg-kumo-base text-kumo-default',
  red: 'bg-kumo-badge-red text-white',
  green: 'bg-kumo-badge-green text-white',
  neutral: 'bg-kumo-badge-neutral text-white',
  orange: 'bg-kumo-badge-orange text-black',
  purple: 'bg-kumo-badge-purple text-white',
  teal: 'bg-kumo-badge-teal text-white',
  'teal-subtle': 'bg-kumo-badge-teal-subtle text-kumo-badge-teal-subtle',
  blue: 'bg-kumo-badge-blue text-white',
};

describe('Badge — variants match upstream exactly', () => {
  it('has exactly the upstream variant set (no missing, no extras)', () => {
    expect(Object.keys(KUMO_BADGE_VARIANTS.variant).sort()).toEqual(
      Object.keys(UPSTREAM_VARIANTS).sort()
    );
  });

  it('every variant carries the upstream class string', () => {
    for (const [name, classes] of Object.entries(UPSTREAM_VARIANTS)) {
      expect(KUMO_BADGE_VARIANTS.variant[name].classes, name).toBe(classes);
    }
  });

  it('has the upstream appearance variants', () => {
    expect(Object.keys(KUMO_BADGE_VARIANTS.appearance).sort()).toEqual(['dot', 'filled']);
    expect(KUMO_BADGE_VARIANTS.appearance.dot.classes).toBe(
      'gap-1.5 bg-transparent text-kumo-default ring ring-kumo-hairline'
    );
    expect(KUMO_BADGE_VARIANTS.appearance.filled.classes).toBe('');
  });

  it('exposes KUMO_BADGE_BASE_STYLES verbatim', () => {
    expect(KUMO_BADGE_BASE_STYLES).toBe(
      'inline-flex w-fit flex-none shrink-0 items-center justify-self-start gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap [a:hover_&]:ring [a:hover_&]:ring-current'
    );
  });

  it('dot colours cover the four documented variants', () => {
    expect(Object.keys(KUMO_BADGE_DOT_COLORS).sort()).toEqual([
      'error',
      'neutral',
      'success',
      'warning',
    ]);
  });

  it('the component renders the base styles from the shared module', () => {
    // Guards against the component drifting from the exported constants.
    const src = readFileSync(join(ROOT, 'src/lib/custom/Badge.svelte'), 'utf8');
    expect(src).toContain('KUMO_BADGE_BASE_STYLES');
    expect(src).toContain('KUMO_BADGE_VARIANTS');
    // the old hard-coded class blob must not come back
    expect(src).not.toContain('inline-flex w-fit flex-none shrink-0 items-center');
  });
});

describe('Badge — granular export shape matches upstream', () => {
  it('exports Badge as a NAMED export, like upstream index.ts', async () => {
    // upstream: export { Badge, KUMO_BADGE_BASE_STYLES, type BadgeVariant }
    const mod = await import('../src/lib/components/badge.js');
    expect(mod.Badge).toBeTruthy();
    expect(typeof mod.KUMO_BADGE_BASE_STYLES).toBe('string');
  });

  it('the docs teach the named import, not a default one', () => {
    expect(DOC).toContain("import { Badge } from '@dxd/kumo/components/badge'");
    expect(DOC).not.toContain("import Badge from '@dxd/kumo/components/badge'");
  });
});

describe('Badge — page structure and demo contents match upstream', () => {
  it('keeps the upstream heading sequence', () => {
    const up = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Primary Badges', 'Other color variants', 'Dot badges',
      'In a sentence', 'With an icon', 'Linked badge', 'API Reference',
    ];
    const port = [...DOC.matchAll(/<h([23])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(port).toEqual(up);
  });

  it('has 7 ComponentExamples like upstream', () => {
    expect((DOC.match(/<ComponentExample/g) ?? []).length).toBe(7);
  });

  it('the colour demo lists upstream\'s 7 variants in order', () => {
    // Upstream BadgeColorVariantsDemo: neutral, red, green, orange, teal, blue, purple
    const live = DOC.slice(DOC.indexOf('<h3>Other color variants</h3>'), DOC.indexOf('<h3>Dot badges</h3>'));
    const variants = [...live.matchAll(/<Badge variant="([a-z-]+)">/g)].map((m) => m[1]);
    expect(variants).toEqual(['neutral', 'red', 'green', 'orange', 'teal', 'blue', 'purple']);
  });

  it('the semantic demo lists upstream\'s 8 variants in order', () => {
    const live = DOC.slice(DOC.indexOf('<h3>Primary Badges</h3>'), DOC.indexOf('<h3>Other color variants</h3>'));
    const variants = [...live.matchAll(/<Badge variant="([a-z-]+)">/g)].map((m) => m[1]);
    expect(variants).toEqual([
      'primary', 'secondary', 'error', 'success', 'warning', 'info', 'outline', 'beta',
    ]);
  });

  it('the dot demo lists the four supported variants', () => {
    const live = DOC.slice(DOC.indexOf('<h3>Dot badges</h3>'), DOC.indexOf('<h3>In a sentence</h3>'));
    const variants = [...live.matchAll(/<Badge variant="([a-z-]+)" appearance="dot">/g)].map((m) => m[1]);
    expect(variants).toEqual(['success', 'warning', 'error', 'neutral']);
  });

  it('keeps upstream prose for the sections that explain behaviour', () => {
    expect(DOC).toContain(
      "Other color variants for specific products/use cases where the semantic badges aren't enough to convey intended meaning or status."
    );
    expect(DOC).toContain('Supported with <code>success</code>, <code>warning</code>, <code>error</code>, and <code>neutral</code> variants.');
    expect(DOC).toContain('Wrap a badge in <code>Link</code> to make it navigable.');
  });

  it('shows no React-only wording or syntax', () => {
    for (const bad of ['React element', 'className', '{(item) =>', 'onValueChange']) {
      expect(DOC, `still mentions ${bad}`).not.toContain(bad);
    }
  });
});

describe('Badge — snippets are runnable, not just valid syntax', () => {
  /**
   * Compiling proves syntax. It does not prove the imports resolve or that the
   * props exist. These assertions close that gap:
   *   - the specifier used in the snippet must resolve through the package
   *     exports map,
   *   - the named binding must exist on the resolved module,
   *   - the live demo must use the same markup the snippet shows.
   */
  it('every specifier used in the snippets resolves via package exports', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    const specs = [...DOC.matchAll(/from '(@dxd\/kumo[^']*)'/g)].map((m) => m[1]);
    expect(specs.length).toBeGreaterThan(0);

    // `@dxd/kumo/components/badge` maps to the exports key `./components/badge`;
    // the bare package name maps to `.`.
    const toExportKey = (spec) =>
      '.' + spec.slice(pkg.name.length).replace(/^$/, '');

    const resolves = (spec) => {
      const key = toExportKey(spec);
      if (pkg.exports[key]) return true;
      // wildcard patterns like "./components/*"
      return Object.keys(pkg.exports).some((pattern) => {
        if (!pattern.includes('*')) return false;
        const [prefix, suffix = ''] = pattern.split('*');
        return key.startsWith(prefix) && key.endsWith(suffix);
      });
    };

    const unresolved = specs.filter((s) => !resolves(s));
    expect(unresolved, `not exported: ${unresolved.join(', ')}`).toEqual([]);
  });

  it('the barrel snippet imports something the barrel actually exports', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.Badge).toBeTruthy();
    // the linked-badge demo also imports Link from the barrel
    expect(barrel.Link).toBeTruthy();
    expect(DOC).toContain("import { Badge } from '@dxd/kumo'");
  });

  it('the granular snippet binding exists on the granular entry', async () => {
    const mod = await import('../src/lib/components/badge.js');
    const snippet = DOC.match(/const granularCode = `([^`]*)`/)[1];
    const named = snippet.match(/import \{ (\w+) \}/)?.[1];
    expect(named, 'granular snippet should use a named import').toBeTruthy();
    expect(mod[named], `${named} missing from components/badge`).toBeTruthy();
  });

  it('props used in snippets exist on the component', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/Badge.svelte'), 'utf8');
    const declared = src.slice(src.indexOf('let {'), src.indexOf('} = $props()'));
    for (const prop of ['variant', 'appearance', 'icon']) {
      expect(declared, `Badge must accept ${prop}`).toContain(prop);
    }
  });

  it('the live "In a sentence" demo uses the classes its snippet shows', () => {
    // The demo used a scoped `.sentence-demo` class while the snippet showed
    // `class="flex items-center gap-2"`, so the code on screen was not the code
    // that ran. Both now match upstream's className.
    const live = DOC.slice(DOC.indexOf('<h3>In a sentence</h3>'), DOC.indexOf('<h3>With an icon</h3>'));
    expect(live).toContain('class="flex items-center gap-2"');
    expect(DOC).not.toContain('sentence-demo');
  });
});

/**
 * The two behavioural claims the page makes, which had no test.
 *
 * Both were verified in the browser first, then pinned here.
 */
describe('Badge — the page\'s behavioural claims are true', () => {
  it('dot badges really do ignore the icon prop', async () => {
    // Prose: "Filled badges accept a Phosphor icon component or snippet through
    // `icon`. Dot badges use their status dot and do not accept icons."
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BadgeHost.svelte');

    const withIcon = render(Host, { props: { mode: 'dot-icon' } });
    const dotBadge = withIcon.container.querySelector('[data-kumo-component="Badge"]');
    expect(dotBadge.querySelectorAll('svg').length, 'a dot badge rendered an icon').toBe(0);
    expect(dotBadge.querySelectorAll('span[class*="rounded-full"]').length, 'no status dot').toBe(1);
    expect(dotBadge.textContent.trim()).toBe('Healthy');

    const withoutIcon = render(Host, { props: { mode: 'dot' } });
    const plain = withoutIcon.container.querySelector('[data-kumo-component="Badge"]');
    // Passing the icon must change nothing at all.
    expect(plain.outerHTML).toBe(dotBadge.outerHTML);
  });

  it('filled badges do render the icon', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BadgeHost.svelte');

    const filled = render(Host, { props: { mode: 'filled-icon' } });
    const badge = filled.container.querySelector('[data-kumo-component="Badge"]');
    expect(badge.querySelectorAll('svg').length, 'the icon did not render').toBe(1);

    const plain = render(Host, { props: { mode: 'filled' } });
    expect(
      plain.container.querySelector('[data-kumo-component="Badge"]').querySelectorAll('svg').length
    ).toBe(0);
  });

  it('only the four documented variants render a dot at all', async () => {
    // The page says dot is "Supported with success, warning, error, and neutral
    // variants". Measured: the other 13 variants render NO dot element at all,
    // so `appearance="dot" variant="primary"` looks like a plain badge. Pin that,
    // because "dot with no colour" and "no dot" look identical in a screenshot
    // but behave differently in the DOM.
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/BadgeDotHost.svelte');

    const supported = {
      success: 'bg-kumo-success',
      warning: 'bg-kumo-badge-orange',
      error: 'bg-kumo-badge-red',
      neutral: 'bg-kumo-badge-neutral',
    };
    for (const [variant, colour] of Object.entries(supported)) {
      const { container } = render(Host, { props: { variant } });
      const dot = container.querySelector('[data-kumo-component="Badge"] span[class*="rounded-full"]');
      expect(dot, `${variant} rendered no dot`).toBeTruthy();
      expect(dot.className, `${variant} has the wrong dot colour`).toContain(colour);
      cleanup();
    }

    for (const variant of ['primary', 'secondary', 'info', 'blue', 'beta', 'outline']) {
      const { container } = render(Host, { props: { variant } });
      const dot = container.querySelector('[data-kumo-component="Badge"] span[class*="rounded-full"]');
      expect(dot, `${variant} unexpectedly rendered a dot`).toBeFalsy();
      cleanup();
    }
  });

  it('a linked badge rings when its ancestor link is hovered', async () => {
    // Prose: "Wrap a badge in Link to make it navigable. The badge adds a ring
    // when its ancestor link is hovered."
    // Verified in the browser: box-shadow goes from "none" to a real shadow on
    // hover. jsdom applies no CSS, so the mechanism is what gets pinned: the
    // `[a:hover_&]:ring` variant must be present on the rendered element.
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/BadgeDoc.svelte');
    const { container } = render(Doc);

    const examples = [...container.querySelectorAll('.component-example')];
    const linked = examples[6];
    const link = linked.querySelector('a');
    expect(link, 'the Linked badge demo has no link').toBeTruthy();

    const badge = linked.querySelector('[data-kumo-component="Badge"]');
    expect(badge, 'no badge inside the link').toBeTruthy();
    expect(badge.className, 'the ancestor-hover ring is missing').toContain('[a:hover_&]:ring');
  });
});
