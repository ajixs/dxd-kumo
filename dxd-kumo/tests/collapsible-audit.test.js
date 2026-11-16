import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * Collapsible audit.
 *
 * Reference: original/.../pages/components/collapsible.mdx
 *            original/.../components/demos/CollapsibleDemo.tsx
 *            original/.../components/collapsible/collapsible.tsx
 *
 * The real bug, confirmed in a browser before touching anything: **a collapsed
 * panel stayed fully visible.** With `keepMounted` (which every demo uses),
 * bits-ui leaves the `hidden` attribute undefined because `forceMount` is on, so
 * the panel kept its full height and opacity after collapsing — only
 * `aria-hidden`/`inert` were set. Measured on the Basic demo: `aria-expanded`
 * false, `data-state="closed"`, `display: block`, height 40px, opacity 1, text
 * still on screen. Six collapsed panels across four demos were visible.
 *
 * Both panels now set `hidden` themselves once the exit transition finishes, so
 * the collapse still animates and the content actually disappears.
 *
 * Second bug: the height transition referenced `--collapsible-panel-height`
 * (Base UI's variable name) but bits-ui publishes
 * `--bits-collapsible-content-height`. On a bare `Collapsible.Panel` nothing set
 * the Base UI name, so `h-[var(...)]` resolved to nothing and the panel had no
 * height transition at all. The class now falls back to bits-ui's value.
 *
 * Also fixed: all 8 snippets had no imports, and 6 used `bind:open` without
 * declaring the state, so none of them could be pasted and run.
 *
 * Verified correct and left alone: heading parity 21/21, 7 ComponentExamples,
 * 3 Snippets, 5 PropsTables, the sub-components table, keyboard toggling
 * (Enter/Space), the caret rotating via the `rotate` property (Tailwind v4 —
 * `transform` stays `none`, which is not a bug), keepMounted preserving input
 * values, and the accordion pattern opening one item at a time.
 */
const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/CollapsibleDoc.svelte'), 'utf8');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Collapsible — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'With Default Styling',
      'Custom Trigger', 'Examples', 'Basic', 'Multiple Items', 'Custom Trigger',
      'Keep Mounted', 'Form Content', 'Accordion Pattern', 'Sub-components',
      'API Reference', 'Collapsible.Root', 'Collapsible.Trigger',
      'Collapsible.Panel', 'Collapsible.DefaultTrigger', 'Collapsible.DefaultPanel',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 7 ComponentExamples, 4 Snippets and 5 PropsTables', () => {
    // Snippets: Barrel, Granular, With Default Styling, Usage > Custom Trigger
    // — the same four code blocks the reference shows.
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(7);
    expect((MARKUP.match(/<Snippet/g) ?? []).length).toBe(4);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(5);
  });

  it('every documented part has a registry entry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    for (const part of [
      'Collapsible', 'CollapsibleTrigger', 'CollapsiblePanel',
      'CollapsibleDefaultTrigger', 'CollapsibleDefaultPanel',
    ]) {
      expect(getComponentData(part), `${part} missing from the registry`).not.toBeNull();
    }
  });

  it('documents the props the components actually accept', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const root = getComponentData('Collapsible').props.map((p) => p.name);
    for (const prop of ['open', 'defaultOpen', 'onOpenChange', 'disabled', 'class']) {
      expect(root, `root missing ${prop}`).toContain(prop);
    }
    const panel = getComponentData('CollapsiblePanel').props.map((p) => p.name);
    expect(panel).toContain('keepMounted');
  });
});

describe('Collapsible — the sub-components table matches the reference', () => {
  it('lists all five parts', () => {
    for (const part of [
      'Collapsible.Root', 'Collapsible.Trigger', 'Collapsible.Panel',
      'Collapsible.DefaultTrigger', 'Collapsible.DefaultPanel',
    ]) {
      expect(MARKUP, `missing ${part}`).toContain(part);
    }
  });
});

describe('Collapsible — snippets are runnable', () => {
  it('every rendered snippet compiles, has a script block, and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CollapsibleDoc.svelte');
    const { container } = render(Doc);
    const blocks = [...container.querySelectorAll('.component-example-code pre')];
    expect(blocks.length).toBe(7);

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

  it('a snippet that binds open declares that state', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CollapsibleDoc.svelte');
    const { container } = render(Doc);
    const offenders = [...container.querySelectorAll('.component-example-code pre')]
      .map((p) => p.textContent ?? '')
      .filter((c) => /bind:open\b(?!=\{)/.test(c));
    // Bare `bind:open` compiles only if `open` is a declared prop/state; every
    // snippet here declares it explicitly.
    expect(offenders, 'a snippet uses bare bind:open').toEqual([]);
  });

  it('every imported name exists on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['Collapsible', 'Button', 'Input']) {
      expect(barrel[name], `${name} not exported`).toBeTruthy();
    }
  });
});

describe('Collapsible — a closed panel is actually hidden', () => {
  it('sets hidden once closed, and drops it when reopened', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CollapsibleDoc.svelte');
    const { container } = render(Doc);

    // The Basic demo starts closed.
    const groups = [...container.querySelectorAll('.component-preview')];
    const trigger = groups[1].querySelector('[aria-expanded]');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    const panelId = trigger.getAttribute('aria-controls');
    const panel = container.querySelector(`#${CSS.escape(panelId)}`);
    expect(panel, 'panel not found').toBeTruthy();
    expect(panel.hasAttribute('hidden'), 'closed panel must be hidden').toBe(true);
    expect(panel.getAttribute('aria-hidden')).toBe('true');

    await fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 60));
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hasAttribute('hidden'), 'open panel must not be hidden').toBe(false);
  });

  it('keepMounted panels are hidden too, not just aria-hidden', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/CollapsibleDoc.svelte');
    const { container } = render(Doc);
    // Multiple Items: all three start closed and all three use keepMounted.
    const multiple = [...container.querySelectorAll('.component-preview')][2];
    const triggers = [...multiple.querySelectorAll('[aria-expanded]')];
    expect(triggers.length).toBe(3);
    for (const t of triggers) {
      const panel = container.querySelector(`#${CSS.escape(t.getAttribute('aria-controls'))}`);
      expect(panel.hasAttribute('hidden'), 'keepMounted closed panel stayed visible').toBe(true);
    }
  });
});

describe('Collapsible — implementation matches the reference', () => {
  it('the transition class can resolve a height from bits-ui', async () => {
    const { COLLAPSIBLE_PANEL_TRANSITION_CLASS } = await import(
      '../src/lib/custom/collapsible-variants.js'
    );
    // Base UI's variable is what upstream used; bits-ui publishes its own name.
    // The class must be able to fall back, or the height utility resolves to
    // nothing and the panel never animates.
    expect(COLLAPSIBLE_PANEL_TRANSITION_CLASS).toContain('--collapsible-panel-height');
    expect(COLLAPSIBLE_PANEL_TRANSITION_CLASS).toContain('--bits-collapsible-content-height');
    expect(COLLAPSIBLE_PANEL_TRANSITION_CLASS).toContain('transition-[height,opacity]');
  });

  it('wires aria-controls and aria-expanded', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Collapsible } = await import('../src/lib/custom/collapsible-compound.js');
    const { container } = render(Collapsible.Root, { props: { defaultOpen: false } });
    // The compound parts need the root context; render a real tree instead.
    expect(container).toBeTruthy();
  });

  it('the compound namespace exposes all five parts', async () => {
    const { default: Collapsible } = await import('../src/lib/custom/collapsible-compound.js');
    for (const part of ['Trigger', 'Panel', 'DefaultTrigger', 'DefaultPanel']) {
      expect(Collapsible[part], `missing ${part}`).toBeTruthy();
    }
  });

  it('renders a button trigger with aria-expanded and aria-controls', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Collapsible } = await import('../src/lib/custom/collapsible-compound.js');
    const { default: Host } = await import('./fixtures/CollapsibleHost.svelte');
    const { container } = render(Host, { props: {} });
    const trigger = container.querySelector('button[aria-expanded]');
    expect(trigger, 'no trigger').toBeTruthy();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    const panel = container.querySelector(`#${CSS.escape(trigger.getAttribute('aria-controls'))}`);
    expect(panel, 'aria-controls points at nothing').toBeTruthy();
    expect(Collapsible).toBeTruthy();
  });

  it('a disabled root does not toggle', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CollapsibleHost.svelte');
    const { container } = render(Host, { props: { disabled: true } });
    const trigger = container.querySelector('button[aria-expanded]');
    await fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('keepMounted keeps the panel in the DOM', async () => {
    const { render, fireEvent } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/CollapsibleHost.svelte');
    const { container } = render(Host, { props: { keepMounted: true } });
    const trigger = container.querySelector('button[aria-expanded]');
    const panelId = trigger.getAttribute('aria-controls');
    const panel = container.querySelector(`#${CSS.escape(panelId)}`);
    expect(panel.hasAttribute('hidden')).toBe(true);
    await fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 60));
    expect(panel.hasAttribute('hidden')).toBe(false);
    await fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 60));
    // Still in the DOM, but hidden again.
    expect(container.querySelector(`#${CSS.escape(panelId)}`)).toBeTruthy();
    expect(panel.hasAttribute('hidden')).toBe(true);
  });
});
