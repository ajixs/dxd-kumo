import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * LayerDialog audit.
 *
 * Reference: original/.../pages/components/layer-dialog.mdx
 *            original/.../components/layer-dialog/layer-dialog.tsx
 *
 * One real bug, found by writing a host that uses `Actions` the way the API
 * allows: a dialog whose footer is only the automatic dismiss button,
 * configured through `dismissLabel`.
 *
 *     <LayerDialog.Actions dismissLabel="Tutup" />
 *
 * `Content` rendered `{@render slots.actions.children()}` guarded only by
 * `{#if slots.actions}`. With no children the snippet is `undefined`, Svelte
 * throws `invalid_snippet`, and the dialog never opens at all — clicking the
 * trigger produced zero dialogs. Upstream renders `{children}` in React, where
 * `undefined` is simply nothing, so this shape is valid there. Guarded on
 * `slots.actions?.children`; the dismiss button still renders with the custom
 * label.
 *
 * Deliberately NOT "fixed": a dialog without `Title` or without `Body` throws.
 * That is the documented composition contract ("exactly one Title, one Body"),
 * enforced on purpose in `Content`, and it matches upstream. A test below pins
 * the contract so a future reader does not mistake it for the same bug.
 *
 * Verified in the browser and left alone: 15 ComponentExamples, 9 PropsTables,
 * all 15 dialogs open with `role="dialog"` (alertdialog for the destructive
 * one), aria-modal, aria-labelledby resolving to the visible title,
 * aria-describedby, Escape, backdrop click, focus trap (8 Tabs stay inside),
 * desktop widths 448/576/672 for Small/Default/Large, top-aligned variant,
 * maximum height scrolling its inner viewport (1892px of content in a 371px
 * viewport at a 600px window, dialog fully on screen), nested dialogs stacking
 * to 2 and Escape closing only the inner one, native `<form>` with
 * type="submit" primary action, in-dialog search filtering 6 rows to 1 then 0
 * with the empty message, and the cleanup counter incrementing through
 * `onOpenChange`.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/LayerDialogDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const CONTENT = readFileSync(join(ROOT, 'src/lib/custom/LayerDialogContent.svelte'), 'utf8');

describe('LayerDialog — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Composition rules',
      'Informational dialog', 'Standard action', 'Native forms',
      'Search and pickers', 'Dividing body content', 'Multiple primary actions',
      'Cancellation wording', 'Confirmation and destructive actions',
      'Nested dialogs', 'Pending work', 'Cleanup', 'Localization',
      'Desktop width', 'Desktop placement', 'Maximum height', 'API Reference',
      'LayerDialog.Root', 'LayerDialog.Alert', 'LayerDialog.Trigger',
      'LayerDialog.Content', 'LayerDialog.Title', 'LayerDialog.Description',
      'LayerDialog.Body', 'LayerDialog.Separator', 'LayerDialog.Actions',
      'LayerDialog.Action',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 15 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(15);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(9);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('LayerDialog — Actions works without children', () => {
  it('guards the children snippet', () => {
    // Unguarded, this throws invalid_snippet and the dialog never opens.
    expect(CONTENT).toContain('slots.actions?.children');
    expect(CONTENT, 'unconditional render is back').not.toMatch(
      /\{#if slots\.actions\}\{@render slots\.actions\.children\(\)\}/
    );
  });

  it('opens and shows the custom dismiss label', async () => {
    const { default: Host } = await import('./fixtures/LayerDialogShapesHost.svelte');
    const { container } = render(Host, {
      props: { withActions: true, dismissLabel: 'Tutup' },
    });
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 350));
    const dlg = document.querySelector('[role="dialog"]');
    expect(dlg, 'dialog did not open').toBeTruthy();
    const labels = [...dlg.querySelectorAll('button')].map(
      (b) => b.getAttribute('aria-label') || b.textContent.trim()
    );
    expect(labels).toContain('Tutup');
  });

  it('a dialog without Actions gets the X button and no footer', async () => {
    const { default: Host } = await import('./fixtures/LayerDialogShapesHost.svelte');
    const { container } = render(Host, { props: { withActions: false } });
    await fireEvent.click(container.querySelector('button'));
    await new Promise((r) => setTimeout(r, 350));
    const dlg = document.querySelector('[role="dialog"]');
    expect(dlg).toBeTruthy();
    const buttons = [...dlg.querySelectorAll('button')];
    // Exactly the close icon; no footer dismiss button.
    expect(buttons.length).toBe(1);
    expect(buttons[0].getAttribute('aria-label')).toBe('Close');
  });
});

describe('LayerDialog — the composition contract is intentional', () => {
  it('throws when Title or Body is missing', async () => {
    // Not a bug: upstream requires exactly one Title and one Body. This test
    // exists so nobody "fixes" the guard into a silent render.
    expect(CONTENT).toContain('if (!slots.title || !slots.body) throw new Error(');
    const { default: Host } = await import('./fixtures/LayerDialogShapesHost.svelte');
    expect(() =>
      render(Host, { props: { withTitle: true, withBody: false } })
    ).toThrow();
  });
});

describe('LayerDialog — behaviour', () => {
  const settle = (ms = 300) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/LayerDialogShapesHost.svelte');
    const utils = render(Host, { props: { withActions: true, ...props } });
    await fireEvent.click(utils.container.querySelector('button'));
    await settle();
    return utils;
  }

  it('opens with the dialog roles and ARIA wiring', async () => {
    await mount();
    const dlg = document.querySelector('[role="dialog"]');
    expect(dlg).toBeTruthy();
    expect(dlg.getAttribute('aria-modal')).toBe('true');
    const labelledBy = dlg.getAttribute('aria-labelledby');
    expect(labelledBy, 'no aria-labelledby').toBeTruthy();
    expect(document.getElementById(labelledBy).textContent.trim()).toBe('Dialog title');
  });

  it('Escape closes it', async () => {
    await mount();
    expect(document.querySelector('[role="dialog"]')).toBeTruthy();
    await fireEvent.keyDown(document.body, { key: 'Escape' });
    await settle(450);
    expect(document.querySelector('[role="dialog"]')).toBeFalsy();
  });

  it('the dismiss button closes it', async () => {
    await mount({ dismissLabel: 'Tutup' });
    const btn = [...document.querySelectorAll('[role="dialog"] button')].find(
      (b) => (b.getAttribute('aria-label') || b.textContent.trim()) === 'Tutup'
    );
    expect(btn, 'no dismiss button').toBeTruthy();
    await fireEvent.click(btn);
    await settle(450);
    expect(document.querySelector('[role="dialog"]')).toBeFalsy();
  });

  it('renders the body content', async () => {
    await mount();
    expect(document.querySelector('[role="dialog"]').textContent).toContain('Dialog body.');
  });
});

describe('LayerDialog — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/LayerDialogDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/LayerDialogDoc.svelte');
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
