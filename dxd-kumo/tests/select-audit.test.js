import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Select audit.
 *
 * Reference: original/.../pages/components/select.mdx
 *            original/.../components/select/select.tsx
 *
 * One real bug, found by measuring the open popup in a browser at a 420px
 * viewport: `max-height` computed to **none**.
 *
 * Upstream writes `max-h-[var(--available-height)]`. That variable is Base UI's
 * name; bits-ui publishes `--bits-floating-available-height` instead. So the
 * upstream class resolved to nothing and the popup had no height limit at all.
 * With 50 options the list measured scrollHeight 1650 against clientHeight 176,
 * which only scrolled because the inner Viewport happened to carry
 * `overflow-y: auto` and got clipped by the popup's own max-height — which was
 * `none`. Anything taller than the window simply ran off screen.
 *
 * Fixed by keeping the upstream name as the first fallback and adding the
 * bits-ui name behind it, so a consumer who sets `--available-height` themselves
 * still wins:
 *
 *   max-h-[var(--available-height,var(--bits-floating-available-height))]
 *
 * Measured after the fix: max-height 188px at a 420px viewport, 560px at 600px,
 * popup bottom edge inside the viewport in both cases.
 *
 * Also fixed: the "Aligned to the selected option" demo promised a comparison
 * that cannot exist here. bits-ui 2.20 has no `alignItemWithTrigger`, so both
 * selects use anchored placement and behave identically. The upstream prose is
 * kept verbatim (page parity) with a visible port note underneath saying so.
 *
 * Deliberately NOT changed, after checking the source rather than the prose:
 * `Select.Separator` renders `role="presentation"`. The upstream MDX prose says
 * "Renders with role=separator", but upstream actually delegates to Base UI's
 * `SelectSeparator`, and `ListboxSeparator` in Base UI renders
 * `role="presentation"`. The port matches the implementation, not the prose.
 *
 * Verified working in the browser and left alone: 19 ComponentExamples, 2
 * PropsTables (upstream has exactly 2), sizes 20/26/36/40px, ArrowDown + Enter
 * selection, click selection with aria-selected moving, multiple selection
 * staying open and toggling, renderValue summarising "Location, Size and 2
 * more", grouped options with labelled groups, disabled options reporting
 * aria-disabled, Escape closing, aria-label on the unlabelled demo.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SelectDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Select — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Basic', 'Sizes', 'Placement',
      'Aligned to the selected option', 'Without Visible Label', 'With Description',
      'With Error', 'Placeholder', 'Label with Tooltip', 'Custom Rendering',
      'Loading', 'Multiple Selection', 'More Example', 'Disabled Options',
      'Disabled Items (via items prop)', 'Grouped Options',
      'Groups with Disabled Options', 'Long List (Scrolling Test)',
      'API Reference', 'Select', 'Select.Option', 'Select.Group',
      'Select.GroupLabel', 'Select.Separator',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 19 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(19);
  });

  it('documents both registry keys the page renders', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    // Upstream ships exactly two PropsTables on this page, so two is correct.
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(2);
    for (const key of ['Select', 'Select.Option']) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Select — the popup can limit its own height', () => {
  it('references a variable that bits-ui actually publishes', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/Select.svelte'), 'utf8');
    expect(src, 'no max-height utility').toContain('max-h-[');
    // The bug: only Base UI's name, which bits-ui never sets.
    expect(src, 'missing bits-ui fallback').toContain(
      'var(--bits-floating-available-height)'
    );
    // Keep the upstream name first so a consumer override still wins.
    expect(src, 'upstream name dropped').toContain('var(--available-height,');
  });

  it('the Separator matches Base UI, not the prose', () => {
    // Upstream MDX says role="separator"; Base UI's ListboxSeparator renders
    // role="presentation", and upstream delegates to it. Guard the real one so
    // nobody "fixes" this back to the prose.
    const src = readFileSync(join(ROOT, 'src/lib/custom/SelectSeparator.svelte'), 'utf8');
    expect(src).toContain('role="presentation"');
  });

  it('the alignItemWithTrigger limitation is stated on the page', () => {
    expect(DOC).toContain('alignItemWithTrigger');
    // A visible correction, not just an HTML comment nobody reading the page sees.
    expect(MARKUP).toContain('Note for this port');
  });
});

describe('Select — behaviour', () => {
  async function mount() {
    const { default: Host } = await import('./fixtures/SelectHost.svelte');
    const changes = [];
    const utils = render(Host, { props: { onValueChange: (v) => changes.push(v) } });
    return { ...utils, changes };
  }

  const open = async (container) => {
    await fireEvent.click(container.querySelector('[data-kumo-part="trigger"]'));
    await new Promise((r) => setTimeout(r, 250));
  };

  const options = () =>
    [...document.querySelectorAll('[role="option"]')].map((o) => ({
      text: o.textContent.trim(),
      selected: o.getAttribute('aria-selected'),
      disabled: o.getAttribute('aria-disabled'),
    }));

  // bits-ui selects on pointerdown + pointerup, not click (tests/AGENTS.md).
  function clickItem(el) {
    for (const type of ['pointerdown', 'pointerup']) {
      el.dispatchEvent(
        new PointerEvent(type, { bubbles: true, cancelable: true, clientX: 5, clientY: 5 })
      );
    }
  }

  it('opens a listbox with the trigger advertising it', async () => {
    const { container } = await mount();
    const trigger = container.querySelector('[data-kumo-part="trigger"]');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    await open(container);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelector('[role="listbox"]'), 'no listbox').toBeTruthy();
    expect(options().length).toBe(3);
  });

  it('shows the current value in the trigger', async () => {
    const { container } = await mount();
    expect(container.textContent).toContain('Apple');
  });

  it('selecting an option updates the value and closes', async () => {
    const { container, changes } = await mount();
    await open(container);
    const banana = [...document.querySelectorAll('[role="option"]')].find(
      (o) => o.textContent.trim() === 'Banana'
    );
    expect(banana, 'no Banana option').toBeTruthy();
    clickItem(banana);
    await new Promise((r) => setTimeout(r, 250));
    expect(changes).toContain('banana');
    expect(container.textContent).toContain('Banana');
  });

  it('marks disabled options and refuses to select them', async () => {
    const { container, changes } = await mount();
    await open(container);
    const cherry = [...document.querySelectorAll('[role="option"]')].find(
      (o) => o.textContent.trim() === 'Cherry'
    );
    expect(cherry.getAttribute('aria-disabled')).toBe('true');
    clickItem(cherry);
    await new Promise((r) => setTimeout(r, 250));
    expect(changes, 'disabled option fired a change').toEqual([]);
  });

  it('Escape closes without changing the value', async () => {
    const { container, changes } = await mount();
    await open(container);
    await fireEvent.keyDown(document.body, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 250));
    expect(document.querySelector('[role="listbox"]')).toBeFalsy();
    expect(changes).toEqual([]);
  });
});

describe('Select — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SelectDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/SelectDoc.svelte');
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
