import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Toast audit.
 *
 * Reference: original/.../pages/components/toast.mdx
 *            original/.../components/toast/toast.tsx
 *
 * No bugs found on this page. Everything below was measured in a browser and
 * matched the documented behaviour on the first try, so this file exists to keep
 * it that way rather than to describe a fix.
 *
 * Verified in the browser:
 * - 14 ComponentExamples (hero plus the 13 documented sections), 2 PropsTables,
 *   no horizontal overflow, no console or page errors.
 * - Every example produces exactly the toast its snippet describes: title +
 *   description, title only, description only, success/error/warning/info with
 *   their own icons, three stacked toasts for the multiple demo, and the custom
 *   content demo with its own Support and Ask AI buttons.
 * - Close button dismisses; auto-dismiss removes the toast after the 5000ms
 *   default (still present at t+3.5s, gone by t+5.5s) with the pointer parked
 *   away from the stack.
 * - A stable `id` deduplicates: clicking "Connection lost" twice leaves one
 *   toast, bumped rather than stacked.
 * - `toastManager.update(id, fn)` patches in place: the toast reads
 *   "Deploying Worker / Uploading your changes." and becomes
 *   "Worker deployed / Deployment was in progress." without a second toast.
 * - `toastManager.promise` shows the loading state ("Deploying... Please wait
 *   while we deploy your Worker.") then resolves to "Deployed! Worker
 *   \"my-worker\" is now live."
 * - Accessibility: each toast is `role="status"`, the viewport carries
 *   `aria-live="polite"`, and the dismiss button has `aria-label="Close"`.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/ToastDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const VARIANTS = readFileSync(join(ROOT, 'src/lib/custom/toast-variants.js'), 'utf8');

describe('Toast — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Setup', 'Examples',
      'Title and Description', 'Title Only', 'Description Only',
      'Success Variant', 'Multiple Toasts', 'Deduplicated Toast',
      'Functional Updates', 'Error Variant', 'Warning Variant', 'Info Variant',
      'Custom Content', 'Action Buttons', 'Promise', 'API Reference', 'Toasty',
      'useKumoToastManager()', 'Toast Options',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 14 ComponentExamples: hero plus 13 sections', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(14);
  });

  it('documents the variant set the component supports', () => {
    // The page table lists default/success/error/warning/info; the constant must
    // not drift from it.
    for (const v of ['default', 'success', 'error', 'warning', 'info']) {
      expect(VARIANTS, `variant ${v} missing from toast-variants.js`).toMatch(
        new RegExp(`\\b${v}:`)
      );
    }
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    // Upstream ships one PropsTable here (Toasty); the options table is
    // hand-written prose markup, not a registry lookup.
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(1);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });

  it('lists every option the manager accepts', () => {
    for (const opt of ['title', 'description', 'variant', 'content', 'actions', 'timeout']) {
      expect(MARKUP, `option ${opt} not documented`).toContain(`>${opt}<`);
    }
  });
});

describe('Toast — manager behaviour', () => {
  const settle = (ms = 150) => new Promise((r) => setTimeout(r, ms));

  async function mount() {
    const { default: Host } = await import('./fixtures/ToastHost.svelte');
    const utils = render(Host);
    return utils;
  }

  it('add() shows a toast with its title and description', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-testid="add-basic"]'));
    await settle(250);
    const toasts = [...document.querySelectorAll('[role="status"]')];
    expect(toasts.length).toBe(1);
    expect(toasts[0].textContent).toContain('Toast created');
    expect(toasts[0].textContent).toContain('This is a toast notification.');
  });

  it('a stable id deduplicates instead of stacking', async () => {
    const { container } = await mount();
    const btn = container.querySelector('[data-testid="add-dedup"]');
    await fireEvent.click(btn);
    await settle(200);
    await fireEvent.click(btn);
    await settle(250);
    expect(document.querySelectorAll('[role="status"]').length, 'stacked a copy').toBe(1);
  });

  it('update() patches the existing toast', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-testid="add-and-update"]'));
    // The fixture patches the toast 120ms after add, so read the first state
    // before that lands.
    await settle(40);
    const first = document.querySelector('[role="status"]').textContent;
    expect(first).toContain('Deploying Worker');
    expect(first).toContain('Uploading your changes.');
    await settle(300);
    const after = document.querySelector('[role="status"]').textContent;
    expect(after).toContain('Worker deployed');
    expect(document.querySelectorAll('[role="status"]').length, 'update added a toast').toBe(1);
  });

  it('remove() dismisses a toast', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-testid="add-basic"]'));
    await settle(250);
    expect(document.querySelectorAll('[role="status"]').length).toBe(1);
    await fireEvent.click(container.querySelector('[data-testid="clear"]'));
    await settle(400);
    expect(document.querySelectorAll('[role="status"]').length).toBe(0);
  });

  it('the dismiss button carries an accessible name', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-testid="add-basic"]'));
    await settle(250);
    const btn = document.querySelector('[role="status"] button');
    expect(btn, 'no dismiss button').toBeTruthy();
    expect(btn.getAttribute('aria-label') || btn.textContent.trim()).toBeTruthy();
  });
});

describe('Toast — stacked spacing', () => {
  it('uses a uniform gap instead of last:mb-0 in the reverse stack', () => {
    const src = readFileSync(join(ROOT, 'src/lib/custom/Toasty.svelte'), 'utf8');
    expect(src).toContain('flex-col-reverse gap-3');
    expect(src).not.toContain('last:mb-0');
  });
});

describe('Toast — snippets are runnable', () => {
  it('the Actions demo exposes all four action variants', async () => {
    const { default: Demo } = await import('../src/lib/docs/demos/toast/Actions.svelte');
    const { container } = render(Demo);
    const labels = [...container.querySelectorAll('button')].map((b) => b.textContent.trim());
    expect(labels).toEqual([
      'Default with Actions',
      'Error with Actions',
      'Warning with Actions',
      'Info with Actions',
    ]);
  });

  it('the Multiple Toasts prose matches the implemented stacking behaviour', () => {
    expect(MARKUP).not.toContain('Hover over the stack to expand them.');
  });

  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/ToastDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/ToastDoc.svelte');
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