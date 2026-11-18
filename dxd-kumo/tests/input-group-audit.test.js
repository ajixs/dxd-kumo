import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readUpstream } from './upstream.js';

/**
 * InputGroup audit.
 *
 * Reference: original/.../pages/components/input-group.mdx
 *            original/.../components/input-group/input-group.tsx
 *
 * No component bug. One documentation claim that is false in BOTH the port and
 * the reference: the "Group Role" section says "InputGroup automatically
 * renders with role="group", which semantically associates the input with its
 * addons". Measured in the browser across all 10 examples: the group element
 * carries `data-slot="input-group"` and no role at all, and upstream's
 * `input-group.tsx` contains no `role` anywhere either. Rather than invent a
 * role the reference does not set (which would change how screen readers
 * announce the group and break parity), the port page now carries a visible
 * note saying so and pointing at the `role` prop, which does forward.
 *
 * Verified in the browser and correct as documented:
 * - 10 ComponentExamples, 6 PropsTables, no overflow, no console errors.
 * - Focus-mode detection really works, and it is not a flat "container":
 *   the Button demo's second group reports `data-focus-mode="hybrid"` with a
 *   `input-group-container-zone` wrapper holding the addons while the direct
 *   `InputGroupButton` stays a sibling. The eye-toggle group stays `container`
 *   because its button sits inside the addon, not at group level.
 * - Sizes measure 20/26/36/40px for xs/sm/base/lg.
 * - States: the error group's input carries `aria-invalid="true"` and
 *   `aria-describedby` resolving to `<id>-error`; the disabled group carries
 *   `data-disabled`.
 * - Loading: the Loader inside the end addon is an `<svg role="status"
 *   aria-label="Loading">` animated with SMIL `animateTransform`, not a CSS
 *   spinner — so looking for `animate-spin` finds nothing and is the wrong test.
 * - Button with Tooltip: the wrapper is a `<span data-slot="input-group-button">`
 *   and the real `<button>` inside it carries `aria-label="Query language
 *   help"`, `data-tooltip-trigger` and `data-state`. Hovering opens
 *   `[role="tooltip"]` with that text and `aria-describedby` resolves to it.
 * - Kbd renders `<kbd>` (⌘K) inside an addon.
 * - Inline Suffix renders `.workers.dev` in an end addon and switches the input
 *   to `field-sizing: content` so the suffix hugs the text.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/InputGroupDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const UPSTREAM = readUpstream('packages/kumo/src/components/input-group/input-group.tsx');

describe('InputGroup — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage',
      'With Built-in Field (Recommended)', 'Bare InputGroup (Custom Layouts)',
      'Examples', 'Icon', 'Text', 'Button', 'Button with Tooltip', 'Kbd',
      'Loading', 'Inline Suffix', 'Sizes', 'States', 'API Reference',
      'InputGroup', 'InputGroup.Input', 'InputGroup.Addon', 'InputGroup.Button',
      'InputGroup.Suffix', 'Validation Error Types', 'Accessibility',
      'Label Requirement', 'Group Role',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2]
        .replace(/<[^>]+>/g, '')
        .replace(/`/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 10 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(10);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys.length).toBe(6);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('InputGroup — the role="group" claim is corrected, not invented', () => {
  it('the port page carries a visible note', () => {
    expect(DOC).toContain('Note for this port');
    expect(DOC).toContain('does not actually carry');
  });

  it.skipIf(!UPSTREAM)('upstream really sets no role, so parity means no role here either', () => {
    // If upstream ever starts setting it, this assertion fails and the note
    // should be replaced with a real role.
    expect(UPSTREAM).not.toMatch(/\brole[=:]/);
  });

  it('a caller can still pass role and have it forwarded', async () => {
    const { default: Host } = await import('./fixtures/InputGroupHost.svelte');
    const { container } = render(Host, { props: { role: 'group' } });
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group.getAttribute('role')).toBe('group');
  });

  it('without the prop the group has no role', async () => {
    const { default: Host } = await import('./fixtures/InputGroupHost.svelte');
    const { container } = render(Host);
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group.hasAttribute('role')).toBe(false);
  });
});

describe('InputGroup — behaviour', () => {
  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/InputGroupHost.svelte');
    return render(Host, { props });
  }

  it('renders a group container with the input inside', async () => {
    const { container } = await mount({ bare: true });
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group, 'no group element').toBeTruthy();
    expect(group.querySelector('input')).toBeTruthy();
    expect(group.getAttribute('data-focus-mode')).toBeTruthy();
  });

  it('a labelled group renders a Field label pointing at the input', async () => {
    const { container } = await mount({ label: 'Subdomain' });
    const input = container.querySelector('input');
    const label = [...container.querySelectorAll('label')].find((l) => !l.hasAttribute('data-slot'));
    expect(label, 'no visible label').toBeTruthy();
    expect(label.getAttribute('for')).toBe(input.id);
    expect(label.textContent.trim()).toBe('Subdomain');
  });

  it('an error is wired through aria-describedby and aria-invalid', async () => {
    const { container } = await mount({ label: 'Email', error: 'Please enter a valid email address' });
    const input = container.querySelector('input');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const id = input.getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe(
      'Please enter a valid email address'
    );
  });

  it('disabled marks the group and disables the input', async () => {
    const { container } = await mount({ label: 'Email', disabled: true });
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group.hasAttribute('data-disabled')).toBe(true);
    expect(container.querySelector('input').disabled).toBe(true);
  });

  it('a direct non-ghost button plus addons selects hybrid mode', async () => {
    // The partition into a container zone is the observable part of hybrid.
    const { container } = await mount({ withAddon: true, directButton: true });
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group.getAttribute('data-focus-mode')).toBe('hybrid');
    expect(
      group.querySelector('[data-slot="input-group-container-zone"]'),
      'hybrid should wrap addons in a zone'
    ).toBeTruthy();
  });

  it('addons alone keep container mode', async () => {
    const { container } = await mount({ withAddon: true });
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group.getAttribute('data-focus-mode')).toBe('container');
  });

  it('the input accepts typing', async () => {
    const { container } = await mount({ label: 'Worker' });
    const input = container.querySelector('input');
    await fireEvent.input(input, { target: { value: 'my-worker' } });
    expect(input.value).toBe('my-worker');
  });
});

describe('InputGroup — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/InputGroupDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/InputGroupDoc.svelte');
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