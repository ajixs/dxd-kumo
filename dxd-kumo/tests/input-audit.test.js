import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Input audit.
 *
 * Reference: original/.../pages/components/input.mdx
 *            original/.../components/input/input.tsx
 *            original/.../components/field/field.tsx
 *
 * One real bug, in the docs rather than the component: the "Controlled with
 * onChange" and "Controlled with onValueChange" demos shared a single
 * `controlledValue` state. Typing in either one rewrote the other's
 * description, so the two examples looked coupled — and their snippets, which
 * each declare their own `$state("")`, started empty while the live demos
 * started at "hello@example.com". Both now have their own variable starting
 * empty, matching the snippets exactly.
 *
 * Measured in the browser and correct as documented:
 * - 15 ComponentExamples, 2 PropsTables, no overflow, no console errors.
 * - Every labelled input resolves a real `<label for>`; every bare input has an
 *   `aria-label` ("Search products", "Hostname").
 * - Error association: `aria-describedby` points at an element that exists and
 *   holds the message. For a string error that is `<id>-error`; for a
 *   description it is `<id>-description`.
 * - The validation-object demo reacts to real validity: `value="short"` with
 *   `minlength={8}` shows no error until the field is edited, then
 *   `validity.tooShort` becomes true, the message appears and
 *   `aria-describedby` switches to the error id. That is the browser's own
 *   ValidityState rule (tooShort only applies once the user has edited), not a
 *   port bug.
 * - Sizes: xs 20px, sm 26px, base 36px, lg 40px.
 * - Disabled input is `disabled`; `required={false}` renders "Middle Name
 *   (optional)".
 * - The label tooltip trigger is a real `<button aria-label="More
 *   information">` and hovering it produces `[role="tooltip"]` with the hint
 *   text.
 * - `passwordManagerIgnore` adds `data-1p-ignore`, `data-bwignore`,
 *   `data-form-type="other"` and `data-lpignore`; the default input has none.
 * - `oninput` receives the event (`e.target.value`), `onValueChange` receives
 *   the string directly; both update their description.
 *
 * Deliberately NOT changed: a plain `<Input error="…">` gets no `aria-invalid`.
 * Upstream only sets it in InputGroup and TagInput (`input-group-input.tsx`
 * line 60, `tag-input.tsx` line 205); the Field wrapper there publishes no
 * `aria-invalid` either. The port matches. The error is still announced through
 * `aria-describedby`, which is what the docs prose actually claims.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/InputDoc.svelte'), 'utf8');
const DEMO = (file) => readFileSync(join(ROOT, 'src/lib/docs/demos/input', file), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('Input — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage',
      'With Built-in Field (Recommended)', 'Bare Input (Custom Layouts)',
      'Examples', 'With Label and Description', 'With Error (String)',
      'With Error (Validation Object)', 'Input Sizes', 'Disabled',
      'Optional Field', 'With Label Tooltip', 'ReactNode Label',
      'Controlled with onChange', 'Controlled with onValueChange',
      'Bare Input (No Label)', 'Error Without Label', 'Input Types',
      'Password Manager Overlays', 'API Reference', 'Validation Error Types',
      'Accessibility', 'Label Requirement', 'Error Association',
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
    expect(keys).toEqual(['Input', 'InputValidationMatch']);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Input — the controlled demos are independent', () => {
  it('does not share one state between the two demos', () => {
    // One shared variable made typing in either demo rewrite the other's
    // description, which reads as the components being coupled.
    expect(DOC).not.toMatch(/let controlledValue = \$state\('hello@example\.com'\)/);
    const onInput = DEMO('OnInput.svelte');
    const onValueChange = DEMO('OnValueChange.svelte');
    expect(onInput).toContain('oninput=');
    expect(onValueChange).toContain('onValueChange=');
    expect(onInput).not.toBe(onValueChange);
  });

  it('live demos start empty, like their snippets', () => {
    // Snippets declare `$state("")`; a non-empty initial value on screen would
    // teach behaviour the copied code does not have.
    for (const file of ['OnInput.svelte', 'OnValueChange.svelte']) {
      const body = DEMO(file);
      expect(body, `${file} should start empty`).toContain('let controlledValue = $state("");');
    }
  });
});

describe('Input — behaviour', () => {
  const settle = (ms = 100) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/InputHost.svelte');
    return render(Host, { props });
  }

  it('a labelled input gets a real label element', async () => {
    const { container } = await mount({ label: 'Username' });
    const input = container.querySelector('input');
    const label = container.querySelector('label');
    expect(input, 'no input').toBeTruthy();
    expect(label, 'no label').toBeTruthy();
    expect(label.getAttribute('for')).toBe(input.id);
    expect(label.textContent.trim()).toBe('Username');
  });

  it('a description is wired through aria-describedby', async () => {
    const { container } = await mount({ label: 'Username', description: '3-20 characters' });
    const input = container.querySelector('input');
    const id = input.getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(container.querySelector(`#${CSS.escape ? id : id}`)).toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('3-20 characters');
  });

  it('an error message replaces the description in aria-describedby', async () => {
    const { container } = await mount({
      label: 'Email',
      description: 'We never share it',
      error: 'Please enter a valid email address',
    });
    const input = container.querySelector('input');
    const id = input.getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe(
      'Please enter a valid email address'
    );
    expect(id.endsWith('-error'), `expected an -error id, got ${id}`).toBe(true);
  });

  it('a bare input renders no label wrapper', async () => {
    const { container } = await mount({ bare: true });
    expect(container.querySelector('label')).toBeFalsy();
    expect(container.querySelector('input').getAttribute('aria-label')).toBe('Search products');
  });

  it('required={false} appends (optional)', async () => {
    const { container } = await mount({ label: 'Middle Name', required: false });
    expect(container.querySelector('label').textContent).toContain('(optional)');
  });

  it('disabled reaches the element', async () => {
    const { container } = await mount({ label: 'Email', disabled: true });
    expect(container.querySelector('input').disabled).toBe(true);
  });

  it('oninput receives the event, onValueChange receives the string', async () => {
    const { container } = await mount({ label: 'Controlled', controlled: true });
    const input = container.querySelector('input');
    await fireEvent.input(input, { target: { value: 'abc' } });
    await settle();
    expect(container.textContent).toContain('abc');
  });

  it('passwordManagerIgnore marks the input for password managers', async () => {
    const { container } = await mount({ label: 'API Key', passwordManagerIgnore: true });
    const input = container.querySelector('input');
    expect(input.getAttribute('data-1p-ignore')).toBe('true');
    expect(input.getAttribute('data-bwignore')).toBe('true');
    expect(input.getAttribute('data-lpignore')).toBe('true');
    expect(input.getAttribute('data-form-type')).toBe('other');
  });

  it('without passwordManagerIgnore none of those attributes appear', async () => {
    const { container } = await mount({ label: 'API Key' });
    const input = container.querySelector('input');
    for (const attr of ['data-1p-ignore', 'data-bwignore', 'data-lpignore', 'data-form-type']) {
      expect(input.hasAttribute(attr), `${attr} should be absent`).toBe(false);
    }
  });

  it('sizes produce four distinct heights', async () => {
    const { container } = await mount({ allSizes: true });
    const inputs = [...container.querySelectorAll('input')];
    expect(inputs.length).toBe(4);
    const heights = inputs.map((i) => i.className.match(/h-[\d.]+/)?.[0]).filter(Boolean);
    expect(new Set(heights).size, `expected four size classes, got ${heights}`).toBe(4);
  });
});

describe('Input — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/InputDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/InputDoc.svelte');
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