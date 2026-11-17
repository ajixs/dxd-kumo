import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Link audit.
 *
 * Reference: original/.../pages/components/link.mdx
 *            original/.../components/link/link.tsx
 *
 * One real bug: the LinkProvider snippet could not be pasted and run.
 *
 * It read:
 *
 *   <script>
 *     import { Link, LinkProvider } from "@dxd/kumo";
 *     import AppLink from "./AppLink.svelte";
 *   </script>
 *   <LinkProvider component={AppLink}>
 *     <App />
 *   </LinkProvider>
 *
 * and referenced TWO files the reader does not have — `./AppLink.svelte` and
 * `<App />`. Copying it produced
 * `Failed to resolve import "./AppLink.svelte"`. The snippet verifier reported
 * 6/7. It is now a proper two-file listing using the repo's `// File:` convention:
 * AppLink.svelte is written out in full (including the external-URL branch
 * upstream's example shows), and App.svelte renders a real `<Link>` instead of
 * an undefined `<App />`. 7/7.
 *
 * While rewriting it I hit two self-inflicted errors worth recording:
 * - the first draft wrote `href.origin` on a string; it is `new URL(href).origin`
 * - the first draft also carried `<RouterLink>` inside an HTML comment, which
 *   the snippet verifier reads as a component usage and flagged as a missing
 *   import. Comments in snippets must not contain angle-bracket component names.
 *
 * Verified in the browser and correct as documented:
 * - 6 ComponentExamples, 3 tables (Variants + two PropsTables), no overflow, no
 *   console errors.
 * - The three variants emit their documented classes: inline and plain use
 *   `text-kumo-link`, current uses `text-current` so it inherits from a coloured
 *   container; plain drops the underline.
 * - External links built the documented way (`target="_blank"` plus
 *   `rel="noopener noreferrer"`) really carry both attributes.
 * - `Link.ExternalIcon` renders a 1em SVG with `aria-hidden="true"`, so it never
 *   joins the link's accessible name — matching the Accessibility bullet.
 * - The `render` escape hatch really swaps the element: the documented example
 *   renders a `<button data-testid="router-link">`, not an anchor, and the props
 *   are merged onto it.
 * - The deprecated `to` prop still resolves to `href`, which is what the
 *   Framework Integration bullet promises ("`to` is deprecated — use `href`").
 *
 * Note: `LinkProvider` has no registry entry and no PropsTable on this page, so
 * nothing renders empty. Its API is documented in prose and in AGENTS-KOMPONEN.md
 * instead. `Link.ExternalIcon` uses the flat registry key `LinkExternalIcon`.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/LinkDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Link — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Basic Link',
      'External Links', 'Framework Integration (LinkProvider)',
      'Composition with render prop', 'Examples', 'Inline in Paragraph',
      'External Link with Icon', 'Current Variant (Color Inheritance)',
      'Composition with render prop', 'API Reference', 'Link Props',
      'Variants', 'Link.ExternalIcon', 'Design Guidelines',
      'When to Use Each Variant', 'External Link Indicators',
      'Framework Integration', 'Accessibility',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 6 ComponentExamples and 2 PropsTables', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(2);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Link', 'LinkExternalIcon']);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });

  it('keeps the four Design Guidelines lists', () => {
    expect(MARKUP).toContain('default choice for links within body text');
    expect(MARKUP).toContain('links inside alerts, banners, or other colored containers');
    expect(MARKUP).toContain('Always use');
    expect(MARKUP).toContain('noopener noreferrer');
    expect(MARKUP).toContain('Links are keyboard focusable by default');
  });
});

describe('Link — the LinkProvider snippet is pasteable', () => {
  it('declares both files with the // File: convention', () => {
    const start = DOC.indexOf('const providerCode');
    const body = DOC.slice(start, DOC.indexOf('`;', start));
    expect(body).toContain('// File: AppLink.svelte');
    expect(body).toContain('// File: App.svelte');
  });

  it('writes AppLink out instead of importing it from a file the reader lacks', () => {
    const start = DOC.indexOf('const providerCode');
    const body = DOC.slice(start, DOC.indexOf('`;', start));
    expect(body).not.toContain('import AppLink from "./AppLink.svelte"');
    // The wrapper itself must be defined in the listing.
    expect(body).toContain('let { href, children, ...rest } = $props();');
  });

  it('does not reference an undefined App component', () => {
    const start = DOC.indexOf('const providerCode');
    const body = DOC.slice(start, DOC.indexOf('`;', start));
    expect(body).not.toMatch(/<App\s*\/>/);
  });

  it('builds the external check on a URL object, not on the string', () => {
    const start = DOC.indexOf('const providerCode');
    const body = DOC.slice(start, DOC.indexOf('`;', start));
    expect(body).toContain('new URL(href).origin');
    expect(body).not.toContain('href.origin');
  });

  it('keeps UNIMPORTED component names out of comments', () => {
    // The verifier reads comments as code. A name that is imported is harmless
    // (the page's "every <Link href>" comment is fine); a name that is not
    // imported is reported as a missing import, which is what happened with
    // <RouterLink>.
    const start = DOC.indexOf('const providerCode');
    const body = DOC.slice(start, DOC.indexOf('`;', start));
    const imported = new Set(
      [...body.matchAll(/import\s+\{([^}]*)\}/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      )
    );
    const comments = [...body.matchAll(/<!--([\s\S]*?)-->/g)].map((m) => m[1]);
    for (const comment of comments) {
      const named = [...comment.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]);
      const unimported = named.filter((n) => !imported.has(n));
      expect(unimported, `comment mentions unimported ${unimported.join(', ')}`).toEqual([]);
    }
  });
});

describe('Link — variants', () => {
  async function mount(props) {
    const { default: Host } = await import('./fixtures/LinkHost.svelte');
    return render(Host, { props: { mode: 'variant', ...props } });
  }

  it('inline is the default and underlines with the link colour', async () => {
    const { container } = await mount({ variant: 'inline' });
    const a = container.querySelector('a');
    expect(a.className).toContain('text-kumo-link');
    expect(a.className).toContain('underline');
  });

  it('current inherits colour from its container', async () => {
    const { container } = await mount({ variant: 'current' });
    const a = container.querySelector('a');
    expect(a.className).toContain('text-current');
    expect(a.className).toContain('underline');
  });

  it('plain drops the underline', async () => {
    const { container } = await mount({ variant: 'plain' });
    const a = container.querySelector('a');
    expect(a.className).not.toContain('underline');
    expect(a.className).toContain('text-kumo-link');
  });

  it('renders an anchor with the href', async () => {
    const { container } = await mount({ href: '/docs' });
    const a = container.querySelector('a');
    expect(a.tagName).toBe('A');
    expect(a.getAttribute('href')).toBe('/docs');
  });
});

describe('Link — external links', () => {
  it('carries target and rel when the docs pattern is followed', async () => {
    const { default: Host } = await import('./fixtures/LinkHost.svelte');
    const { container } = render(Host, { props: { mode: 'external' } });
    const a = container.querySelector('a');
    expect(a.getAttribute('href')).toBe('https://cloudflare.com');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('Link.ExternalIcon is decorative', async () => {
    const { default: Host } = await import('./fixtures/LinkHost.svelte');
    const { container } = render(Host, { props: { mode: 'externalIcon' } });
    const svg = container.querySelector('a svg');
    expect(svg, 'no external icon').toBeTruthy();
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('width')).toBe('1em');
  });

  it('the icon does not change the link text', async () => {
    const { default: Host } = await import('./fixtures/LinkHost.svelte');
    const { container } = render(Host, { props: { mode: 'externalIcon' } });
    expect(container.querySelector('a').textContent.trim()).toBe('Visit Cloudflare');
  });
});

describe('Link — render escape hatch', () => {
  it('swaps the rendered element and merges props onto it', async () => {
    const { default: Host } = await import('./fixtures/LinkHost.svelte');
    const { container } = render(Host, { props: { mode: 'render' } });
    const el = container.querySelector('[data-testid="router-link"]');
    expect(el, 'render snippet did not take over').toBeTruthy();
    expect(el.tagName).toBe('BUTTON');
    expect(container.querySelector('a'), 'an anchor leaked alongside').toBeFalsy();
    expect(el.textContent.trim()).toBe('Dashboard (via render)');
  });
});

describe('Link — the to prop still works but is deprecated', () => {
  it('resolves to href', async () => {
    const { default: Host } = await import('./fixtures/LinkHost.svelte');
    const { container } = render(Host, { props: { mode: 'toDeprecated' } });
    expect(container.querySelector('a').getAttribute('href')).toBe('/legacy');
  });

  it('the page tells readers to prefer href', () => {
    expect(MARKUP).toContain('is deprecated');
    expect(MARKUP).toContain('<code>href</code> for all link destinations');
  });
});

describe('Link — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/LinkDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code || !/<script>/.test(code)) continue;
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/LinkDoc.svelte');
    const { container } = render(Doc);
    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    for (const code of blocks) {
      expect(code, 'default import').not.toMatch(/import\s+[A-Z]\w*\s+from\s+'@dxd\/kumo/);
      expect(code, 'React syntax').not.toMatch(/\buseState\b|\bReact\.|className=/);
    }
  });
});
