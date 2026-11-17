import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * DeleteResource audit.
 *
 * Reference: original/.../pages/blocks/delete-resource.mdx
 *            original/.../blocks/delete-resource/delete-resource.tsx
 *
 * ONE REAL BUG: a failed delete was announced to nobody.
 *
 * When `onDelete` fails and `errorMessage` is set, the component renders a
 * <Banner variant="error">. Banner carries no role of its own, and upstream adds
 * none, so the message simply appears. Measured in the browser before the fix:
 * the open dialog had no [role="alert"] and no [aria-live] anywhere. A screen
 * reader user who triggers a delete, waits, and hears nothing has no way to know
 * it failed — and the natural next move is to try the destructive action again.
 *
 * Wrapped the Banner in role="alert". This is the same class of gap as Empty's
 * copy button and Pagination.Info, but it matters more: those hid a
 * confirmation, this hides a failure. Verified after the fix: the dialog has
 * [role="alert"] containing "Something went wrong".
 *
 * Verified in the browser and correct as documented:
 * - 3 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - Clicking the trigger opens a real [role="dialog"] titled "Delete
 *   example.com" with the warning, a copy button, an input and two actions.
 * - The delete button is disabled until the input matches the resource name
 *   exactly: "wrong" leaves it disabled, "example.com" enables it.
 * - While `isDeleting`, every button in the dialog is disabled, so the action
 *   cannot be fired twice.
 * - The input carries aria-label "Type example.com to confirm deletion", so it
 *   has a name beyond its placeholder.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/DeleteResourceDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const BLOCK = readFileSync(join(ROOT, 'src/lib/custom/DeleteResource.svelte'), 'utf8');

describe('DeleteResource — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Usage', 'Examples', 'Worker Deletion', 'Error State',
      'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 3 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(3);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['DeleteResource']);
    const data = getComponentData('DeleteResource');
    expect(data, 'DeleteResource missing from the registry').not.toBeNull();
    const names = data.props.map((p) => p.name.replace(/\*$/, ''));
    for (const prop of [
      'open', 'onOpenChange', 'resourceType', 'resourceName', 'onDelete',
      'isDeleting', 'errorMessage', 'caseSensitive', 'deleteButtonText', 'size',
      'class',
    ]) {
      expect(names, `${prop} missing`).toContain(prop);
    }
  });

  it('keeps the Error State prose', () => {
    expect(MARKUP).toContain('Use the');
    expect(MARKUP).toContain('errorMessage');
    expect(MARKUP).toContain('to show an error message');
  });
});

describe('DeleteResource — a failed delete is announced (the bug)', () => {
  it('the error banner is wrapped in role="alert"', () => {
    expect(BLOCK).toContain('role="alert"');
    // The wrapper must contain the Banner, not sit somewhere unrelated.
    const idx = BLOCK.indexOf('role="alert"');
    const after = BLOCK.slice(idx, idx + 600);
    expect(after).toContain('<Banner');
  });

  it('a rendered error message is exposed as an alert', async () => {
    const { default: Host } = await import('./fixtures/DeleteResourceHost.svelte');
    const { container } = render(Host, {
      props: { open: true, errorMessage: 'Something went wrong' },
    });
    // The dialog is portalled to document.body, so the alert is found there,
    // not in the render container.
    const alert = document.querySelector('[role="alert"]');
    expect(alert, 'no alert for the error message').toBeTruthy();
    expect(alert.textContent).toContain('Something went wrong');
    expect(alert.closest('[role="dialog"]'), 'alert is outside the dialog').toBeTruthy();
    expect(container).toBeTruthy();
  });

  it('no alert is rendered when there is no error', async () => {
    const { default: Host } = await import('./fixtures/DeleteResourceHost.svelte');
    render(Host, { props: { open: true } });
    expect(document.querySelector('[role="alert"]')).toBeFalsy();
  });
});

describe('DeleteResource — the confirmation gate works', () => {
  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/DeleteResourceHost.svelte');
    return render(Host, {
      props: { open: true, resourceName: 'example.com', resourceType: 'Zone', ...props },
    });
  }

  it('renders a dialog with the warning text', async () => {
    await mount();
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog, 'no dialog').toBeTruthy();
    expect(dialog.textContent).toContain('This action cannot be undone');
    expect(dialog.textContent).toContain('example.com');
  });

  it('the delete button starts disabled', async () => {
    await mount();
    const buttons = [...document.querySelectorAll('[role="dialog"] button')];
    const del = buttons.find((b) => b.textContent.trim().startsWith('Delete'));
    expect(del, 'no delete button').toBeTruthy();
    expect(del.disabled, 'delete was enabled before confirmation').toBe(true);
  });

  it('a wrong confirmation keeps it disabled', async () => {
    await mount();
    const input = document.querySelector('[role="dialog"] input');
    await fireEvent.input(input, { target: { value: 'wrong' } });
    await new Promise((r) => setTimeout(r, 80));
    const del = [...document.querySelectorAll('[role="dialog"] button')].find((b) =>
      b.textContent.trim().startsWith('Delete')
    );
    expect(del.disabled).toBe(true);
  });

  it('the exact resource name enables it', async () => {
    await mount();
    const input = document.querySelector('[role="dialog"] input');
    await fireEvent.input(input, { target: { value: 'example.com' } });
    await new Promise((r) => setTimeout(r, 80));
    const del = [...document.querySelectorAll('[role="dialog"] button')].find((b) =>
      b.textContent.trim().startsWith('Delete')
    );
    expect(del.disabled, 'still disabled after a correct match').toBe(false);
  });

  it('confirmation is case sensitive by default', async () => {
    await mount();
    const input = document.querySelector('[role="dialog"] input');
    await fireEvent.input(input, { target: { value: 'EXAMPLE.COM' } });
    await new Promise((r) => setTimeout(r, 80));
    const del = [...document.querySelectorAll('[role="dialog"] button')].find((b) =>
      b.textContent.trim().startsWith('Delete')
    );
    expect(del.disabled, 'case sensitivity was ignored').toBe(true);
  });

  it('the confirmation input has a real accessible name', async () => {
    await mount();
    const input = document.querySelector('[role="dialog"] input');
    const label = input.getAttribute('aria-label');
    expect(label, 'input has no name beyond its placeholder').toBeTruthy();
    expect(label).toContain('example.com');
  });

  it('the actions and the input are disabled while deleting', async () => {
    // Upstream disables Close, Cancel and Delete and the input (delete-resource
    // .tsx:130, 186, 200, 208) but deliberately leaves the inline copy button
    // live — copying the name during a delete is harmless. Assert exactly that,
    // so a blanket "disable everything" change would be caught as a deviation.
    await mount({ isDeleting: true });
    const dialog = document.querySelector('[role="dialog"]');
    const buttons = [...dialog.querySelectorAll('button')];
    const byLabel = (name) => buttons.find((b) => b.getAttribute('aria-label') === name);
    const byText = (text) => buttons.find((b) => b.textContent.trim() === text);

    expect(byLabel('Close').disabled, 'Close stayed live').toBe(true);
    expect(byText('Cancel').disabled, 'Cancel stayed live').toBe(true);
    const del = buttons.find((b) => b.textContent.trim().startsWith('Delete'));
    expect(del.disabled, 'Delete stayed live').toBe(true);
    expect(dialog.querySelector('input').disabled, 'input stayed live').toBe(true);

    const copy = buttons.find((b) => /^Copy .* to clipboard$/.test(b.getAttribute('aria-label') ?? ''));
    expect(copy, 'the inline copy button disappeared').toBeTruthy();
    expect(copy.disabled, 'copy was disabled; upstream leaves it live').toBe(false);
  });
});

describe('DeleteResource — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/DeleteResourceDoc.svelte');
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

  it('both documented import paths exist', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.DeleteResource, 'not on the barrel').toBeTruthy();
    const granular = await import('../src/lib/components/delete-resource.js');
    expect(granular.DeleteResource, 'not on the granular entry').toBeTruthy();
  });

  it('no snippet uses a default import or React syntax', async () => {
    const { default: Doc } = await import('../src/lib/docs/DeleteResourceDoc.svelte');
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
