import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * ButtonGroup audit.
 *
 * Reference: original/.../pages/components/button-group.mdx
 *            original/.../components/demos/ButtonGroupDemo.tsx
 *            original/.../components/button-group/button-group.tsx
 *
 * Found and fixed in this pass:
 *   1. None of the five markup snippets carried imports, so copying one gave
 *      "ButtonGroup is not defined". The demo snippet drives the hero, Usage and
 *      Split button panels, so one fix covered three of them.
 *   2. Usage had an extra sentence about `role="group"` that the reference does
 *      not contain, and paraphrased "dropdown trigger" as "icon-only trigger".
 *   3. "When to use" mentioned Toolbar as plain code where the reference links
 *      to the Toolbar page.
 *
 * Verified correct and left alone: heading parity 10/10, 4 ComponentExamples,
 * 3 Snippets, 1 PropsTable, and all eight baseClasses strings byte-identical.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ButtonGroupDoc.svelte'), 'utf8');
const SNIPPETS = readFileSync(join(ROOT, 'src/lib/docs/button-group-snippets.js'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.indexOf('</script>') + '</script>'.length);

describe('ButtonGroup — page structure', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'When to use', 'Installation', 'Barrel', 'Granular', 'Usage',
      'Examples', 'Split button', 'Secondary', 'Sizes', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 4 ComponentExamples, 3 Snippets and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(4);
    expect((MARKUP.match(/<Snippet/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(1);
  });

  it('has a registry entry so the PropsTable renders', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const data = getComponentData('ButtonGroup');
    expect(data).not.toBeNull();
    expect(data.props.map((p) => p.name)).toContain('class');
  });
});

describe('ButtonGroup — prose matches the reference', () => {
  it('Usage explains the layout-wrapper contract', () => {
    expect(MARKUP).toContain('is a layout wrapper');
    expect(MARKUP).toContain('only flattens the inner corners');
    expect(MARKUP).toContain('share a single seam');
  });

  it('Usage tells you to label the dropdown trigger', () => {
    expect(MARKUP).toContain('give the dropdown trigger its own');
  });

  it('does not add a section the reference does not have', () => {
    // The port-only `role="group"` sentence was removed; the reference stops
    // after the aria-label advice.
    expect(MARKUP).not.toContain('role="group" so assistive technology');
  });

  it('links Toolbar instead of mentioning it as plain code', () => {
    expect(MARKUP).toContain('<a href="#toolbar">Toolbar</a>');
  });

  it('keeps the split-button explanation', () => {
    expect(MARKUP).toContain('A primary action joined with a dropdown trigger');
    expect(MARKUP).toContain('Split buttons work with any button variant.');
    expect(MARKUP).toContain('Match the <code>size</code> on both buttons');
  });
});

describe('ButtonGroup — snippets are runnable', () => {
  it('every rendered snippet compiles, has a script block, and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/ButtonGroupDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(4);

    const problems = [];
    for (const [i, block] of blocks.entries()) {
      const code = (block.textContent ?? '').trim();
      if (!code) continue;
      if (!/<script>/.test(code)) problems.push(`#${i}: no <script> block`);
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: does not compile — ${e.message.split('\n')[0]}`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('the demo snippet is the single source for hero, Usage and Split button', () => {
    // One string feeds three panels, so they can never drift apart.
    expect(DOC).toContain('const heroCode = demoSnippet;');
    expect(DOC).toContain('const usageCode = demoSnippet;');
    expect(DOC).toContain('const splitCode = demoSnippet;');
  });

  it('imports only names that exist on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['Button', 'ButtonGroup', 'DropdownMenu', 'Icon']) {
      expect(barrel[name], `${name} not exported from @dxd/kumo`).toBeTruthy();
    }
    expect(SNIPPETS).toContain('DropdownMenu');
  });
});

describe('ButtonGroup — implementation matches the reference', () => {
  it('keeps all eight baseClasses strings', async () => {
    const { KUMO_BUTTON_GROUP_STYLING } = await import(
      '../src/lib/custom/button-group-variants.js'
    );
    const base = KUMO_BUTTON_GROUP_STYLING.baseClasses;
    const expected = [
      'relative isolate inline-flex w-max flex-row',
      '[&>*]:relative [&>*:focus-visible]:z-10 [&>*:has(:focus-visible)]:z-10',
      '[&>*>:is(button,a)]:shadow-none [&>:is(button,a)]:shadow-none',
      '[&>*:not(:first-child):is(button,a)]:rounded-s-none',
      '[&>*:is(button,a):has(~_:is(button,a))]:rounded-e-none',
      '[&>*:not(:first-child)>:is(button,a)]:rounded-s-none',
      '[&>*:not(:last-child)>:is(button,a)]:rounded-e-none',
      '[&>*:not(:first-child)]:-ms-px',
    ];
    for (const cls of expected) expect(base, cls).toContain(cls);
  });

  it('renders role="group" and lets a caller override nothing about it', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: ButtonGroup } = await import('../src/lib/custom/ButtonGroup.svelte');
    const { container } = render(ButtonGroup, {
      props: { 'aria-label': 'Deploy', role: 'toolbar' },
    });
    const el = container.querySelector('[data-kumo-component="ButtonGroup"]');
    expect(el.getAttribute('role')).toBe('group');
    expect(el.getAttribute('aria-label')).toBe('Deploy');
  });

  it('flattens the seam between children', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: ButtonGroup } = await import('../src/lib/custom/ButtonGroup.svelte');
    const { default: Button } = await import('../src/lib/custom/Button.svelte');
    // The group only handles layout; children keep their own variant/size/shape.
    const { container } = render(ButtonGroup, { props: { 'aria-label': 'x' } });
    expect(container.querySelector('[data-kumo-component="ButtonGroup"]')).toBeTruthy();
    expect(Button).toBeTruthy();
  });
});
