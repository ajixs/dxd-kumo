import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Field audit.
 *
 * This page has NO upstream `.mdx` — `original/.../pages/components/` has no
 * `field` entry, so the heading-parity checker reports "1 tanpa mdx upstream"
 * and there is nothing to diff section by section. The audit therefore works
 * against the component's own source (`components/field/field.tsx`), the
 * registry, and what the page promises.
 *
 * No component bug found. Everything below was measured and matched:
 * - 4 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - The registry exposes exactly upstream's prop set plus the port's `fieldId`
 *   and `class`: children, label, required, labelTooltip, error, description,
 *   controlFirst, hideLabel.
 * - `label` renders a real `<label for>` pointing at the wrapped control's id,
 *   and the description is wired through `aria-describedby`.
 * - `required={false}` appends "(optional)".
 * - A description renders with no label at all, and the control keeps its own
 *   `aria-label` — the page says Field keeps its wrapper for layout/context,
 *   which is what happens.
 * - `controlFirst` switches the root to `grid-cols-[auto_1fr]` so the control
 *   can sit before the label.
 * - `hideLabel` really omits the `<label>` element while the wrapper and
 *   description stay, so a control that names itself keeps working.
 * - Structured errors: a `match` key is checked against the control's real
 *   `ValidityState`. An empty `required` input makes `valueMissing` true, the
 *   error renders with `role="alert"`, `aria-describedby` moves to the error id,
 *   and the description disappears.
 * - A string error always matches and behaves the same way.
 * - When an error OBJECT exists but its `match` is false, neither the error nor
 *   the description is rendered and `aria-describedby` is absent — which is
 *   exactly what the page claims ("the description is hidden even when `match`
 *   is false").
 * - The label tooltip trigger is a real `<button aria-label="More
 *   information">` and hovering produces `[role="tooltip"]` with the hint.
 *
 * Two things worth recording for the next reader:
 *
 * - The error element carries `role="alert"`, which upstream's Base UI
 *   `Field.Error` does not set. It is a deliberate port addition: the error is
 *   rendered conditionally, so `role="alert"` is what makes it announced the
 *   moment it appears. The page's Accessibility section promises exactly that.
 *
 * - jsdom does not implement `minlength` validation, so `validity.tooShort`
 *   stays false there no matter what you type. Tests that want to exercise
 *   validity matching must use a key jsdom supports (`valueMissing` on a
 *   `required` control works). The `tooShort` path is proven in a real browser
 *   on the Input page, which drives this same Field component.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/FieldDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const FIELD = readFileSync(join(ROOT, 'src/lib/custom/Field.svelte'), 'utf8');

describe('Field — page structure', () => {
  it('keeps the port page heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Optional',
      'Description', 'Structured errors', 'Layout and labels', 'Label Tooltip',
      'Accessibility', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 4 ComponentExamples plus 5 code-only snippets', () => {
    // Two sections (Structured errors, Layout and labels) are code-only; the
    // other three snippets are the import lines for Barrel / Granular / Usage.
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(4);
    expect((MARKUP.match(/<Snippet /g) ?? []).length).toBe(5);
  });

  it('the registry exposes upstream props plus the port additions', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Field']);
    const data = getComponentData('Field');
    expect(data, 'Field missing from the registry').not.toBeNull();
    const names = data.props.map((p) => p.name);
    // Upstream's FieldProps, one for one.
    for (const prop of ['children', 'label', 'required', 'labelTooltip', 'error',
      'description', 'controlFirst', 'hideLabel']) {
      expect(names, `${prop} missing (upstream has it)`).toContain(prop);
    }
    // Port additions, because Svelte has no Base UI context to derive the id.
    for (const prop of ['fieldId', 'class']) {
      expect(names, `${prop} missing (port addition)`).toContain(prop);
    }
  });
});

describe('Field — label and description wiring', () => {
  it('renders a label pointing at the control', async () => {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, { props: { mode: 'basic', label: 'Email' } });
    const input = container.querySelector('input');
    const label = container.querySelector('label');
    expect(label, 'no label').toBeTruthy();
    expect(label.getAttribute('for')).toBe(input.id);
    expect(label.textContent.trim()).toBe('Email');
  });

  it('wires the description through aria-describedby', async () => {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'basic', label: 'Email', description: 'Used for account notifications.' },
    });
    const id = container.querySelector('input').getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Used for account notifications.');
  });

  it('required={false} appends (optional)', async () => {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'basic', label: 'Phone', required: false },
    });
    expect(container.querySelector('label').textContent).toContain('(optional)');
  });

  it('a description renders without a label', async () => {
    // Note: passing `label: undefined` would fall back to the fixture default,
    // so this needs a dedicated mode with no label prop at all.
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'noLabel', description: 'Only a hint' },
    });
    expect(container.querySelector('label'), 'empty label should not render').toBeFalsy();
    const input = container.querySelector('input');
    expect(input.getAttribute('aria-label')).toBe('Recovery phone');
    expect(input.getAttribute('aria-describedby')).toBeTruthy();
  });

  it('controlFirst switches to the control-before-label grid', async () => {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'controlFirst', label: 'Agree', controlFirst: true },
    });
    const root = container.querySelector('[data-kumo-component="Field"]');
    expect(root.className).toContain('grid-cols-[auto_1fr]');
  });

  it('hideLabel omits the label but keeps the wrapper', async () => {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'hideLabel', label: 'Email', hideLabel: true },
    });
    expect(container.querySelector('label'), 'hideLabel still rendered a label').toBeFalsy();
    expect(container.querySelector('[data-kumo-component="Field"]')).toBeTruthy();
    expect(container.querySelector('input').getAttribute('aria-label')).toBe('Own name');
  });
});

describe('Field — structured errors', () => {
  async function mountMatch(props) {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    return render(Host, { props: { mode: 'basic', label: 'Email', ...props } });
  }

  it('a string error always matches and is announced', async () => {
    const { container } = await mountMatch({ error: 'Required' });
    const err = container.querySelector('[id$="-error"]');
    expect(err, 'no error element').toBeTruthy();
    expect(err.textContent.trim()).toBe('Required');
    expect(err.getAttribute('role')).toBe('alert');
    expect(container.querySelector('input').getAttribute('aria-describedby')).toBe(err.id);
  });

  it('a matching validity key shows the error', async () => {
    // jsdom supports valueMissing but not tooShort; see the header note.
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, {
      props: {
        mode: 'match',
        label: 'Email',
        description: 'Helper',
        error: { message: 'Email is required', match: 'valueMissing' },
      },
    });
    const input = container.querySelector('input');
    const err = container.querySelector('[id$="-error"]');
    expect(err, 'error did not render for a matching validity key').toBeTruthy();
    expect(err.textContent.trim()).toBe('Email is required');
    expect(input.getAttribute('aria-describedby')).toBe(err.id);
    expect(container.querySelector('[id$="-description"]'), 'description should hide').toBeFalsy();
  });

  it('a non-matching error object hides both the error and the description', async () => {
    // The page promises this explicitly.
    const { container } = await mountMatch({
      description: 'Helper text',
      error: { message: 'Too short', match: false },
    });
    expect(container.querySelector('[id$="-error"]')).toBeFalsy();
    expect(container.querySelector('[id$="-description"]'), 'description should hide').toBeFalsy();
    expect(container.querySelector('input').hasAttribute('aria-describedby')).toBe(false);
  });

  it('the error markup is a real alert region', () => {
    expect(FIELD).toContain('role="alert"');
  });
});

describe('Field — behaviour', () => {
  it('typing reaches the wrapped control', async () => {
    const { default: Host } = await import('./fixtures/FieldHost.svelte');
    const { container } = render(Host, { props: { mode: 'basic', label: 'Email' } });
    const input = container.querySelector('input');
    await fireEvent.input(input, { target: { value: 'a@b.co' } });
    expect(input.value).toBe('a@b.co');
  });

  it('context carries the ids controls need', () => {
    // Field publishes id/descriptionId/errorId/describedBy through context.
    expect(FIELD).toContain('setContext("field"');
    for (const key of ['descriptionId', 'errorId', 'describedBy']) {
      expect(FIELD, `${key} missing from the field context`).toContain(key);
    }
  });
});

describe('Field — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/FieldDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/FieldDoc.svelte');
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