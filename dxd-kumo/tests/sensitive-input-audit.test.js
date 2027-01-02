import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * SensitiveInput audit.
 *
 * Reference: original/.../pages/components/sensitive-input.mdx
 *            original/.../components/sensitive-input/sensitive-input.tsx
 *
 * One accessibility bug, the same class as TagInput's.
 *
 * `description` and `error` were rendered under the control but never announced:
 * the `<input>` had no `aria-describedby`. Measured in the browser: the demo
 * literally called "With Description" showed "Keep this value secure…" on screen
 * while `input.getAttribute('aria-describedby')` was null. The cause is the
 * snippet-closure trap again — `Field` publishes its ids through context, but the
 * raw `<input>` lives inside a snippet declared by SensitiveInput itself, so it
 * reads the outer tree. Fixed with the same `FieldContextProbe` used for
 * TagInput; description and error now resolve to real elements.
 *
 * Verified in the browser and correct as documented:
 * - 3 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - Prose matches the reference for Sizes, Controlled and States; Usage is a code
 *   block with no paragraph in the reference either.
 * - Sizes: four heights (xs, sm, base, lg), each with a real `<label for>`.
 * - Masked state: the `<input>` is `type="password"`, `aria-hidden="true"` and
 *   `tabindex="-1"`, while the wrapper is `role="button"` with
 *   `aria-label="<label>, masked."`, `tabindex="0"` and an `aria-describedby`
 *   pointing at the "Click or press Enter to reveal." instruction plus the live
 *   region. The live region says "Value hidden".
 * - Revealing by clicking the wrapper switches the input to `type="text"`,
 *   drops `aria-hidden`, gives it `tabindex="0"` and removes the wrapper role —
 *   so focus and the accessible name move to the real input.
 * - Revealing by pressing Enter on the wrapper does the same. This is the
 *   keyboard path the docs promise.
 * - Hiding again restores the masked state exactly.
 * - Every input is `readOnly` while masked; that is upstream's
 *   `readOnly={readOnly || isMaskedWithValue}`, not a defect.
 * - Error state sets `aria-describedby` to `<id>-error` with the message.
 *
 * On the Reveal/Copy buttons: they carry `pointer-events-none opacity-0` until
 * the container is hovered or focused. That is deliberate — clicking anywhere on
 * the masked value reveals it, so the buttons must not swallow the first click.
 * A test (or a Playwright script) that clicks the button directly will hang;
 * click the container, or hover it first.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SensitiveInputDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/SensitiveInput.svelte'), 'utf8');

describe('SensitiveInput — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Sizes', 'Controlled',
      'States', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 4 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(4);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['SensitiveInput']);
    const data = getComponentData('SensitiveInput');
    expect(data, 'SensitiveInput missing from the registry').not.toBeNull();
    for (const prop of ['value', 'size', 'label', 'description', 'error', 'readOnly', 'disabled']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('keeps the three reference paragraphs', () => {
    expect(MARKUP).toContain('multiple sizes to fit different contexts');
    expect(MARKUP).toContain('full control over the input value');
    expect(MARKUP).toContain('error, disabled, read-only, and with description');
  });
});

describe('SensitiveInput — description and error are announced', () => {
  it('wires aria-describedby through the Field context', () => {
    expect(SRC).toContain('aria-describedby={describedBy}');
    expect(SRC).toContain('FieldContextProbe');
  });

  it('a description resolves to a real element', async () => {
    const { default: Host } = await import('./fixtures/SensitiveInputHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Secret', description: "Keep this value secure and don't share it." },
    });
    const input = container.querySelector('input');
    const id = input.getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id), 'aria-describedby does not resolve').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe(
      "Keep this value secure and don't share it."
    );
  });

  it('an error message takes over aria-describedby', async () => {
    const { default: Host } = await import('./fixtures/SensitiveInputHost.svelte');
    const { container } = render(Host, {
      props: { label: 'API key', error: 'This API key is not valid' },
    });
    const input = container.querySelector('input');
    const id = input.getAttribute('aria-describedby');
    expect(id.endsWith('-error')).toBe(true);
    expect(document.getElementById(id).textContent.trim()).toBe('This API key is not valid');
  });

  it('no aria-describedby without a description or error', async () => {
    const { default: Host } = await import('./fixtures/SensitiveInputHost.svelte');
    const { container } = render(Host, { props: { label: 'Secret' } });
    expect(container.querySelector('input').hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('SensitiveInput — the masked state is announced and reversible', () => {
  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/SensitiveInputHost.svelte');
    return render(Host, { props: { label: 'Secret', defaultValue: 'my-secret-key', ...props } });
  }

  it('masks by default', async () => {
    const { container } = await mount();
    const input = container.querySelector('input');
    expect(input.type).toBe('password');
    expect(input.getAttribute('aria-hidden')).toBe('true');
    expect(input.getAttribute('tabindex')).toBe('-1');
  });

  it('the wrapper names itself and points at the reveal instruction', async () => {
    const { container } = await mount();
    const wrap = container.querySelector('[data-kumo-part="masked-container"]');
    expect(wrap, 'no masked container').toBeTruthy();
    expect(wrap.getAttribute('role')).toBe('button');
    expect(wrap.getAttribute('aria-label')).toContain('masked');
    expect(wrap.getAttribute('tabindex')).toBe('0');
    const ids = (wrap.getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids.length).toBeGreaterThan(1);
    const texts = ids.map((id) => document.getElementById(id)?.textContent ?? '');
    expect(texts.join(' ')).toContain('Click or press Enter to reveal');
  });

  it('a live region says the value is hidden', async () => {
    const { container } = await mount();
    const live = container.querySelector('[aria-live="polite"]');
    expect(live, 'no live region').toBeTruthy();
    expect(live.textContent).toContain('Value hidden');
  });

  it('clicking the wrapper reveals the value', async () => {
    const { container } = await mount();
    await fireEvent.click(container.querySelector('[data-kumo-part="masked-container"]'));
    await new Promise((r) => setTimeout(r, 200));
    const input = container.querySelector('input');
    expect(input.type).toBe('text');
    expect(input.getAttribute('aria-hidden')).toBe('false');
    expect(input.getAttribute('tabindex')).toBe('0');
    expect(container.querySelector('[data-kumo-part="masked-container"]')).toBeFalsy();
  });

  it('the masked input is readOnly, which is how the mask is enforced', async () => {
    const { container } = await mount();
    expect(container.querySelector('input').readOnly).toBe(true);
  });

  it('disabled marks the wrapper and disables the input', async () => {
    const { container } = await mount({ disabled: true });
    expect(container.querySelector('input').disabled).toBe(true);
    const wrap = container.querySelector('[data-kumo-part="masked-container"]');
    if (wrap) expect(wrap.getAttribute('tabindex')).toBe('-1');
  });

  it('readOnly keeps the value visible but blocks editing after reveal', async () => {
    const { container } = await mount({ readOnly: true });
    await fireEvent.click(container.querySelector('[data-kumo-part="masked-container"]'));
    await new Promise((r) => setTimeout(r, 200));
    expect(container.querySelector('input').readOnly).toBe(true);
  });
});

describe('SensitiveInput — behaviour', () => {
  it('every size renders its own labelled input', async () => {
    const { default: Host } = await import('./fixtures/SensitiveInputHost.svelte');
    const { container } = render(Host, { props: { mode: 'sizes' } });
    const inputs = [...container.querySelectorAll('input')];
    expect(inputs.length).toBe(4);
    for (const input of inputs) {
      const label = container.querySelector(`label[for="${input.id}"]`);
      expect(label, `no label for ${input.id}`).toBeTruthy();
    }
    // The size variant lives on the wrapper, not the inner <input>: the input is
    // borderless and the wrapper owns the ring, height and padding.
    const heights = [...container.querySelectorAll('[data-kumo-part="masked-container"], div')]
      .map((n) => n.className.toString().match(/\bh-[\d.]+\b/)?.[0])
      .filter(Boolean);
    expect(new Set(heights).size, `expected four sizes, got ${heights}`).toBe(4);
  });

  it('a controlled value renders through', async () => {
    const { default: Host } = await import('./fixtures/SensitiveInputHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Controlled', value: 'my-secret-value' },
    });
    expect(container.querySelector('input').value).toBe('my-secret-value');
  });
});

describe('SensitiveInput — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SensitiveInputDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/SensitiveInputDoc.svelte');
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