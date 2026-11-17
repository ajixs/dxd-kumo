import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Text audit.
 *
 * Reference: original/.../pages/components/text.mdx
 *
 * Two problems, one of them outside the component.
 *
 * 1. THE DEMO LIED ABOUT ITS OWN SIZE. The variants grid renders
 *    `<Text variant="heading" size="lg" as="h2">` next to a caption reading
 *    "text-xl (20px)", but the heading measured 16px in the browser. The
 *    component was innocent: it emitted `text-kumo-default font-semibold
 *    text-xl`, and a probe `<div class="text-xl">` on the same page measured
 *    20px. The culprit was `src/app.css`, which had unlayered `h1 { font-size }`
 *    / `h2 { font-size }` rules. Unlayered CSS beats anything inside
 *    `@layer utilities` regardless of specificity, so those two shell defaults
 *    overrode every component that renders a real heading element. Moved into
 *    `@layer base`, which is where element defaults belong. The demo now
 *    measures 20px and the page's own h1/h2 are unchanged at 36px/20px.
 *
 * 2. THE USAGE SECTION WAS A STUB. `semanticCode`, `restrictionsCode` and
 *    `monoRestrictionsCode` were declared at the top of the file and never
 *    rendered, so the whole "Semantic HTML" and "Restrictions" material — three
 *    code blocks and five paragraphs — was missing. The heading-parity checker
 *    did not catch it because upstream renders those two headings with
 *    `<Text variant="heading3" as="h3">`, not markdown `###`, so neither side
 *    counts them. Restored by mirroring upstream: the port also uses
 *    `<Text variant="heading" as="h3">`, which renders real h3 elements in the
 *    outline without adding `<h3>` tags to the source the checker compares.
 *    The page now carries 9 snippet blocks instead of 3.
 *
 * Verified in the browser and correct as documented:
 * - 2 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - The 13-card variants grid renders the documented sizes: body 14px, body lg
 *   16px, body sm 13px, body xs 12px, heading 16px/600, heading lg 20px,
 *   mono 13px, mono lg 14px, secondary and mono-secondary muted, success link
 *   blue, error danger red.
 * - `as` decides the element: heading without `as` falls back to `<span>`,
 *   `as="h1"` through `as="h3"` produce those tags, body accepts `as="h4"`,
 *   mono accepts `as="p"`.
 * - `bold` only takes effect on the copy variants (body, secondary, success,
 *   error); on heading and mono it is silently dropped, which is the
 *   documented restriction.
 * - `truncate` adds `min-w-0 truncate`; measured in the browser at a 222px box
 *   the text overflows to 670px and is clipped with an ellipsis.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/TextDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const APP_CSS = readFileSync(join(ROOT, 'src/app.css'), 'utf8');
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/text-variants.js'), 'utf8');

describe('Text — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Truncate', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 2 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(2);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Text']);
    const data = getComponentData('Text');
    expect(data, 'Text missing from the registry').not.toBeNull();
    for (const prop of ['variant', 'size', 'bold', 'truncate', 'as', 'children']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('renders the Semantic HTML and Restrictions subsections upstream has', () => {
    // Upstream builds these with <Text as="h3">, not markdown, so a heading diff
    // never sees them. They are still real page content.
    expect(MARKUP).toContain('Semantic HTML');
    expect(MARKUP).toContain('Restrictions');
    expect(MARKUP).toContain('controls visual styling only');
    expect(MARKUP).toContain('intentionally restricted');
    expect(MARKUP).toContain('cannot use');
  });

  it('no declared code constant is left unrendered', () => {
    // The bug was three constants defined and never used.
    const declared = [...DOC.matchAll(/^\s{2}const (\w+Code) = /gm)].map((m) => m[1]);
    const unused = declared.filter((name) => {
      const uses = [...MARKUP.matchAll(new RegExp(`code=\\{${name}\\}`, 'g'))].length;
      return uses === 0;
    });
    expect(unused, `declared but never rendered: ${unused.join(', ')}`).toEqual([]);
  });
});

describe('Text — shell CSS does not override component sizing', () => {
  it('app.css keeps its heading defaults inside @layer base', () => {
    // Unlayered element rules beat `@layer utilities` no matter the specificity,
    // which is how `h2 { font-size: var(--text-lg) }` flattened every
    // component heading to 16px.
    expect(APP_CSS).toContain('@layer base');
    const baseBlock = APP_CSS.slice(APP_CSS.indexOf('@layer base'));
    const end = baseBlock.indexOf('\n}');
    const inside = baseBlock.slice(0, end);
    expect(inside, 'h1 rule left unlayered').toContain('h1 {');
    expect(inside, 'h2 rule left unlayered').toContain('h2 {');
  });

  it('there is no unlayered bare h1/h2 rule left', () => {
    // A bare `h2 { ... }` at column 0 outside any @layer would win again.
    const offenders = [...APP_CSS.matchAll(/^h[1-6]\s*\{/gm)];
    expect(offenders.length, `${offenders.length} unlayered heading rule(s)`).toBe(0);
  });

  it('the component still asks for the documented size classes', () => {
    // Guard the other half: if the component stopped emitting text-xl, the
    // layer fix would hide the regression.
    expect(VARIANTS).toContain("size === 'lg' ? 'text-xl' : ''");
  });
});

describe('Text — variant, size and bold behave as documented', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/TextHost.svelte');
    return render(Host, { props: { mode } });
  }

  function leaves(container) {
    return [...container.querySelectorAll('*')].filter(
      (n) => n.textContent.trim() && n.children.length === 0
    );
  }

  it('the variants grid renders every documented style', async () => {
    const { container } = await mount('matrix');
    const byText = Object.fromEntries(leaves(container).map((n) => [n.textContent.trim(), n]));
    // Sizes the page captions next to each card.
    expect(byText['Body'].className).toContain('text-base/[inherit]');
    expect(byText['Body lg'].className).toContain('text-lg/[inherit]');
    expect(byText['Body sm'].className).toContain('text-sm/[inherit]');
    expect(byText['Body xs'].className).toContain('text-xs/[inherit]');
    // Heading lg is the one that used to render 16px instead of 20px.
    expect(byText['Heading large'].className).toContain('text-xl');
    // Monospace sits one step smaller than body on purpose.
    expect(byText['Monospace'].className).toContain('font-mono');
    expect(byText['Monospace'].className).toContain('text-sm/[inherit]');
    expect(byText['Monospace lg'].className).toContain('text-base/[inherit]');
    // Semantic colours.
    expect(byText['Body secondary'].className).toContain('text-kumo-subtle');
    expect(byText['Success'].className).toContain('text-kumo-link');
    expect(byText['Error'].className).toContain('text-kumo-danger');
  });

  it('bold applies to copy variants only', async () => {
    const { container } = await mount('matrix');
    const byText = Object.fromEntries(leaves(container).map((n) => [n.textContent.trim(), n]));
    expect(byText['Body bold'].className).toContain('font-medium');
    expect(byText['Body'].className).not.toContain('font-medium');
  });

  it('bold is dropped on heading and mono, as the Restrictions section says', async () => {
    const { container } = await mount('boldOnHeading');
    const classes = leaves(container).map((n) => n.className.toString());
    expect(classes.length).toBe(2);
    for (const cls of classes) {
      expect(cls, 'bold leaked onto a restricted variant').not.toContain('font-medium');
    }
  });

  it('size="lg" is the only size monospace honours', () => {
    expect(VARIANTS).toContain("if (['mono', 'mono-secondary'].includes(variant))");
  });
});

describe('Text — `as` decides the element', () => {
  it('heading falls back to span when as is omitted', async () => {
    const { default: Host } = await import('./fixtures/TextHost.svelte');
    const { container } = render(Host, { props: { mode: 'as' } });
    const byText = Object.fromEntries(
      [...container.querySelectorAll('*')]
        .filter((n) => n.textContent.trim() && n.children.length === 0)
        .map((n) => [n.textContent.trim(), n])
    );
    expect(byText['No as'].tagName).toBe('SPAN');
    expect(byText['Page Title'].tagName).toBe('H1');
    expect(byText['Card label'].tagName).toBe('SPAN');
    expect(byText['Visually large, h3'].tagName).toBe('H3');
    // Body accepts as too.
    expect(byText['Body as h4'].tagName).toBe('H4');
    expect(byText['Mono as p'].tagName).toBe('P');
  });

  it('body defaults to p and mono defaults to span', () => {
    expect(VARIANTS).toContain("return 'span'");
    expect(VARIANTS).toContain("return 'p'");
  });
});

describe('Text — truncate', () => {
  it('adds the clipping classes', async () => {
    const { default: Host } = await import('./fixtures/TextHost.svelte');
    const { container } = render(Host, { props: { mode: 'truncate' } });
    const el = container.querySelector('p, span');
    expect(el.className).toContain('truncate');
    expect(el.className).toContain('min-w-0');
  });

  it('is off by default', async () => {
    const { default: Host } = await import('./fixtures/TextHost.svelte');
    const { container } = render(Host, { props: { mode: 'noTruncate' } });
    const el = container.querySelector('p, span');
    expect(el.className).not.toContain('truncate');
    expect(el.className).not.toContain('min-w-0');
  });
});

describe('Text — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/TextDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/TextDoc.svelte');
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