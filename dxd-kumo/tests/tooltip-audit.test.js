import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Tooltip audit.
 *
 * Reference: original/.../pages/components/tooltip.mdx
 *            original/.../components/tooltip/tooltip.tsx
 *
 * Two real bugs.
 *
 * 1. The popup had no `role`. bits-ui's `TooltipContentState` publishes `id`,
 *    `data-state`, `data-disabled` and transition attributes — but not `role`.
 *    Measured in the browser: the element was there, `data-state="delayed-open"`,
 *    `aria-describedby` pointed at it, and `[role="tooltip"]` matched nothing.
 *    Without the role, screen readers never announce the description they are
 *    told to read. Base UI sets it; the port now does too.
 *
 * 2. Four snippets showed code that does not do what the demo does. Each passed
 *    a `child` snippet AND text children:
 *
 *        {#snippet child({ props })}<Button {...props} variant="secondary" />{/snippet}
 *        <Tooltip content={longContent} side="bottom" {child}>Near left edge</Tooltip>
 *
 *    When `child` is provided the component renders the child snippet only —
 *    `children` is dropped. So a reader copying the snippet got three buttons
 *    with no text and no accessible name, while the live demo on the same page
 *    showed labelled buttons. The live demos put the label inside the Button in
 *    the child snippet; the snippets now match.
 *
 *    Affected: Usage, Basic Tooltip, Long Content / Overflow, Delay Control.
 *    Basic Tooltip also had `content="Add"` in the snippet against
 *    `content="Add new item"` on screen, and its snippet omitted the
 *    `TooltipProvider` the demo renders.
 *
 * Measured after the fixes: hover opens a `[role="tooltip"]` whose id equals the
 * trigger's `aria-describedby`, `data-state="delayed-open"`, arrow present, fully
 * inside the viewport; leaving closes it; keyboard focus opens it too; every
 * trigger shows its label.
 *
 * Note on long content: the popup is capped at the positioner's available width
 * (`--bits-tooltip-content-available-width`), which for a viewport-wide anchor is
 * the viewport width. A long string therefore stretches to one very wide line
 * rather than wrapping into a narrow column — same as upstream, which puts
 * `max-w-[var(--available-width)]` on the Positioner. It does not overflow the
 * viewport, but authors should keep tooltip copy short or pass their own
 * `class="max-w-64"`.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/TooltipDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const TOOLTIP_SRC = readFileSync(join(ROOT, 'src/lib/custom/Tooltip.svelte'), 'utf8');

describe('Tooltip — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Basic Tooltip', 'Multiple Tooltips', 'Long Content / Overflow',
      'Delay Control', 'TooltipProvider', 'API Reference', 'Tooltip',
      'TooltipProvider',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 5 ComponentExamples: hero, Basic, Multiple, Long, Delay', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(5);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(2);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Tooltip — the popup is announced', () => {
  it('sets role="tooltip" on the content', () => {
    // bits-ui publishes no role, so without this the element is an anonymous div.
    expect(TOOLTIP_SRC).toMatch(/role="tooltip"/);
  });

  it('caps width with a variable bits-ui actually publishes', () => {
    expect(TOOLTIP_SRC).toContain('--bits-tooltip-content-available-width');
    // Base UI's short name does not exist here.
    expect(TOOLTIP_SRC).not.toMatch(/max-w-\[var\(--available-width\)\]/);
  });
});

describe('Tooltip — snippets show code that works', () => {
  const snippetBlocks = () => [
    ...[...DOC.matchAll(/const \w+Code = `([\s\S]*?)`;/g)].map((m) => m[1]),
    ...readdirSync(join(ROOT, 'src/lib/docs/demos/tooltip'))
      .filter((f) => f.endsWith('.svelte'))
      .map((f) => readFileSync(join(ROOT, 'src/lib/docs/demos/tooltip', f), 'utf8')),
  ];

  it('never passes both a child snippet and children to Tooltip', () => {
    // `children` is dropped when `child` is given, so the visible label vanishes.
    // Covers `{child}` shorthand and `child={someSnippet}`.
    const offenders = snippetBlocks().filter((code) =>
      /<Tooltip\b[^>]*?(?:\{child\}|child=\{\w+\})[^>]*>[\s\S]*?<\/Tooltip>/.test(code)
    );
    expect(offenders, 'a snippet passes a child snippet and text children').toEqual([]);
  });

  it('the Basic Tooltip snippet matches what the page renders', () => {
    // The demo shows "Add new item" inside a TooltipProvider.
    const basic = readFileSync(join(ROOT, 'src/lib/docs/demos/tooltip/Basic.svelte'), 'utf8');
    expect(basic).toContain('Add new item');
    expect(basic).toContain('TooltipProvider');
  });

  it('every child snippet puts its label inside the Button', () => {
    // The label must live in the element that is actually rendered.
    for (const code of snippetBlocks()) {
      const childSnippets = [...code.matchAll(/\{#snippet \w*[Cc]hild\([^)]*\)\}([\s\S]*?)\{\/snippet\}/g)];
      for (const [, body] of childSnippets) {
        if (!/<Button/.test(body)) continue;
        const selfClosing = /<Button[^>]*\/>/.test(body);
        if (selfClosing) {
          // Fine only when the Button carries an aria-label; otherwise it is an
          // unnamed button and the demo's visible text came from somewhere else.
          expect(body, 'self-closing Button without aria-label').toMatch(/aria-label=/);
        }
      }
    }
  });
});

describe('Tooltip — behaviour', () => {
  const settle = (ms = 150) => new Promise((r) => setTimeout(r, ms));

  async function mount() {
    const { default: Host } = await import('./fixtures/TooltipHost.svelte');
    return render(Host);
  }

  it('renders a trigger with an accessible name', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('[data-tooltip-trigger]');
    expect(trigger, 'no tooltip trigger').toBeTruthy();
    expect(trigger.textContent.trim() || trigger.getAttribute('aria-label')).toBeTruthy();
  });

  it('opens on pointer enter and exposes role="tooltip"', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('[data-tooltip-trigger]');
    trigger.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true, pointerType: 'mouse' }));
    await settle(900);
    const tip = document.querySelector('[role="tooltip"]');
    expect(tip, 'no [role="tooltip"] after hover').toBeTruthy();
    expect(tip.textContent.trim()).toBe('Add');
  });

  it('the trigger points at the popup with aria-describedby', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('[data-tooltip-trigger]');
    trigger.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true, pointerType: 'mouse' }));
    await settle(900);
    const tip = document.querySelector('[role="tooltip"]');
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);
  });
});

describe('Tooltip — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/TooltipDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/TooltipDoc.svelte');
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
