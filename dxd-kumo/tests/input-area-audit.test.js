import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import InputAreaAutoResizeHost from './fixtures/InputAreaAutoResizeHost.svelte';

/**
 * InputArea audit.
 *
 * Reference: original/.../pages/components/input-area.mdx
 *            original/.../components/input/input-area.tsx
 *
 * No bugs found. Recorded checks, all measured in a browser:
 *
 * - 12 ComponentExamples, 1 PropsTable, 15 textareas, no overflow, no console
 *   errors.
 * - Every labelled textarea resolves a real `<label for>`; the bare one carries
 *   `aria-label="Internal notes"`.
 * - `description` wires `aria-describedby` to `<id>-description`; an error
 *   switches it to `<id>-error` holding the message.
 * - `rows={5}` really produces a taller box (58px at rows=2 vs 121px at rows=5).
 * - Auto resize works end to end: 79px empty, 121px at 5 lines, capped at 184px
 *   with 10 lines (that is `maxRows={8}`), and back to 79px when the content is
 *   short again. At the cap the textarea's scrollHeight (226px) exceeds its
 *   clientHeight (184px), so the overflow scrolls — exactly what the prose
 *   promises.
 * - Sizes: xs/sm are 48px at 12px text, base/lg are 58px at 14px text. xs and sm
 *   differ in horizontal padding, base and lg likewise; for a textarea the
 *   `h-*` utility is irrelevant because `rows` drives height. That is the same
 *   `inputVariants` call upstream makes, so the two pairs sharing a height is
 *   correct, not a missing size.
 * - The label tooltip trigger is a real `<button aria-label="More
 *   information">`; hovering produces `[role="tooltip"]` with the hint.
 * - The error-object demo (`match: 'valueMissing'` on a required empty field)
 *   shows its message immediately, which is right: `valueMissing` is true before
 *   any edit, unlike `tooShort` on the Input page.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/InputAreaDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('InputArea — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage',
      'With Built-in Field (Recommended)', 'Bare InputArea (Custom Layouts)',
      'Examples', 'With Label', 'Custom Row Count', 'Error State (String)',
      'Error State (Object)', 'Sizes', 'Disabled', 'Auto Resize',
      'Bare InputArea', 'Optional Field', 'Label with Tooltip',
      'React Node Label', 'API Reference', 'Accessibility',
      'Label Requirement', 'Error Association',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 12 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(12);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['InputArea']);
    const data = getComponentData('InputArea');
    expect(data, 'InputArea missing from the registry').not.toBeNull();
    for (const prop of ['autoResize', 'minRows', 'maxRows', 'rows', 'size', 'label', 'error']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });
});

describe('InputArea — behaviour', () => {
  const settle = (ms = 120) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/InputAreaHost.svelte');
    return render(Host, { props });
  }

  it('a labelled textarea gets a real label element', async () => {
    const { container } = await mount({ label: 'Notes' });
    const ta = container.querySelector('textarea');
    const label = container.querySelector('label');
    expect(ta, 'no textarea').toBeTruthy();
    expect(label.getAttribute('for')).toBe(ta.id);
    expect(label.textContent.trim()).toBe('Notes');
  });

  it('a description is wired through aria-describedby', async () => {
    const { container } = await mount({
      label: 'Notes',
      description: 'Provide details about your project',
    });
    const id = container.querySelector('textarea').getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe(
      'Provide details about your project'
    );
  });

  it('an error replaces the description in aria-describedby', async () => {
    const { container } = await mount({
      label: 'Summary',
      description: 'We never share it',
      error: 'A summary is required',
    });
    const id = container.querySelector('textarea').getAttribute('aria-describedby');
    expect(id.endsWith('-error')).toBe(true);
    expect(document.getElementById(id).textContent.trim()).toBe('A summary is required');
  });

  it('rows reaches the element', async () => {
    const { container } = await mount({ label: 'Notes', rows: 5 });
    expect(container.querySelector('textarea').rows).toBe(5);
  });

  it('a bare textarea carries an aria-label instead of a label element', async () => {
    const { container } = await mount({ bare: true });
    expect(container.querySelector('label')).toBeFalsy();
    expect(container.querySelector('textarea').getAttribute('aria-label')).toBe(
      'Internal notes'
    );
  });

  it('required={false} appends (optional)', async () => {
    const { container } = await mount({ label: 'Details', required: false });
    expect(container.querySelector('label').textContent).toContain('(optional)');
  });

  it('disabled reaches the element', async () => {
    const { container } = await mount({ label: 'Notes', disabled: true });
    expect(container.querySelector('textarea').disabled).toBe(true);
  });

  it('autoResize sets an inline height and hides the scrollbar', async () => {
    const { container } = await mount({
      label: 'Description',
      autoResize: true,
      minRows: 3,
      maxRows: 8,
    });
    const ta = container.querySelector('textarea');
    // jsdom has no layout, so scrollHeight is 0 and the measured height stays
    // 0px; the browser run is what proves growth (79 -> 121 -> capped 184).
    // What this asserts is that the component opts into the auto-size path at
    // all rather than leaving a fixed rows height.
    expect(ta.getAttribute('style') ?? '').toContain('height');
    expect(ta.getAttribute('style') ?? '').toContain('overflow-y: hidden');
  });

  it('without autoResize no inline height is written', async () => {
    const { container } = await mount({ label: 'Notes', rows: 3 });
    const ta = container.querySelector('textarea');
    expect(ta.getAttribute('style') ?? '').not.toContain('height');
  });

  it('autoResize re-measures when the parent replaces value', async () => {
    const { container, rerender } = render(InputAreaAutoResizeHost, { value: 'one line' });
    await settle();
    const ta = container.querySelector('textarea');
    let scrollHeight = 120;
    Object.defineProperty(ta, 'scrollHeight', { configurable: true, get: () => scrollHeight });
    await rerender({ value: 'a\nb\nc' });
    await settle();
    expect(ta.style.height).toBe('120px');
    scrollHeight = 40;
    await rerender({ value: 'short' });
    await settle();
    expect(ta.style.height).toBe('40px');
  });

  it('typing updates a controlled value', async () => {
    const { container } = await mount({ label: 'Notes', controlled: true });
    await fireEvent.input(container.querySelector('textarea'), {
      target: { value: 'hello' },
    });
    await settle();
    expect(container.querySelector('textarea').value).toBe('hello');
  });
});

describe('InputArea — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/InputAreaDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/InputAreaDoc.svelte');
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