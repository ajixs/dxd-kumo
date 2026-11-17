import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Switch audit.
 *
 * Reference: original/.../pages/components/switch.mdx
 *            original/.../components/switch/switch.tsx
 *
 * Two accessibility bugs in `Switch.Group`, both the same shape as the Checkbox
 * and Radio findings:
 *
 * 1. `<Switch.Legend>` gave the group no accessible name. The group rendered
 *    the legend inside its items container, which makes the `<legend>` a
 *    GRANDCHILD of the `<fieldset>`. HTML only treats a `<legend>` that is a
 *    direct child of `<fieldset>` as that fieldset's caption, so a composed
 *    legend captioned nothing, and `SwitchGroup` had no `aria-labelledby`
 *    fallback at all. Measured: the "Visually Hidden Legend" and "Custom Legend
 *    Styling" demos rendered `<legend>` inside a `<div>` with
 *    `aria-labelledby: null` on the fieldset. Upstream avoids this because its
 *    `Switch.Legend` renders Base UI's `Fieldset.Legend`, which registers with
 *    `Fieldset.Root`. Each legend now registers its id with the group and the
 *    fieldset points at the first one.
 *
 * 2. The group `error` and `description` rendered as bare `<p>` with no id, and
 *    the fieldset had no `aria-describedby`. Visible message, never announced.
 *
 * Verified in the browser and correct as documented:
 * - 12 ComponentExamples, 4 PropsTables, 25 switches, no overflow, no console
 *   errors.
 * - The prose matches the reference section for section, including the four
 *   sections that have no paragraph there either (Off State, On State,
 *   Disabled, Neutral States). Nothing was lost on this page.
 * - Click and Space toggle; `data-state` and `aria-checked` move together.
 * - Disabled sets `disabled` and `data-disabled`.
 * - Variants really differ: the default on-state track paints the brand blue
 *   (`oklch(0.623 0.214 259.815)`), the neutral on-state paints grey
 *   (`oklch(0.556 0 none)`).
 * - Sizes measure 32x16, 36x18 and 40x20 for sm/base/lg.
 * - `id` reaches both the switch and its `<label for>`.
 *
 * Index note, because I got this wrong twice: the FIRST `.component-example` on
 * every doc page is the hero, so the section called "Off State" is example 1,
 * "On State" is example 2. Reading "On State" as example 1 makes it look like
 * `bind:checked` dropped its initial `true`; it did not.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SwitchDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const GROUP = readFileSync(join(ROOT, 'src/lib/custom/SwitchGroup.svelte'), 'utf8');
const LEGEND = readFileSync(join(ROOT, 'src/lib/custom/SwitchLegend.svelte'), 'utf8');

describe('Switch — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples', 'Off State',
      'On State', 'Disabled', 'Variants', 'Neutral Variant', 'Neutral States',
      'Sizes', 'Custom ID', 'Switch Group', 'Visually Hidden Legend',
      'Custom Legend Styling', 'API Reference', 'Switch', 'Switch.Group',
      'Switch.Legend', 'Switch.Item',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 12 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(12);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Switch', 'Switch.Group', 'Switch.Legend', 'Switch.Item']);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });

  it('keeps the prose the reference has, and only that', () => {
    // Upstream has a paragraph on exactly these sections; the four without one
    // are demo-only there too, so their absence here is parity, not a loss.
    const withProse = ['Variants', 'Neutral Variant', 'Sizes', 'Custom ID',
      'Switch Group', 'Visually Hidden Legend', 'Custom Legend Styling'];
    const withoutProse = ['Off State', 'On State', 'Disabled', 'Neutral States'];
    for (const name of withProse) {
      const start = MARKUP.indexOf(`>${name}</h`);
      const body = MARKUP.slice(start, MARKUP.indexOf('<ComponentExample', start));
      expect(body, `${name} lost its paragraph`).toMatch(/<p[ >]/);
    }
    for (const name of withoutProse) {
      const start = MARKUP.indexOf(`>${name}</h`);
      const body = MARKUP.slice(start, MARKUP.indexOf('<ComponentExample', start));
      expect(body, `${name} gained a paragraph upstream does not have`).not.toMatch(/<p[ >]/);
    }
  });
});

describe('Switch — a group composed with Legend has a name', () => {
  it('points aria-labelledby at the registered legend', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-child' } });
    const fieldset = container.querySelector('fieldset');
    const id = fieldset.getAttribute('aria-labelledby');
    expect(id, 'fieldset has no accessible name').toBeTruthy();
    expect(document.getElementById(id), 'aria-labelledby does not resolve').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Notification settings');
  });

  it('the legend sits inside the items container, which is why the id matters', async () => {
    // If this ever becomes a direct child of the fieldset the native caption
    // rule would apply and the aria-labelledby would be redundant, not wrong.
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-child' } });
    const legend = container.querySelector('legend');
    expect(legend.parentElement.tagName).toBe('DIV');
  });

  it('works for a custom-styled legend too', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-custom' } });
    const id = container.querySelector('fieldset').getAttribute('aria-labelledby');
    expect(document.getElementById(id).textContent.trim()).toBe('Notification settings');
  });

  it('the legend prop path still works', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-prop' } });
    const id = container.querySelector('fieldset').getAttribute('aria-labelledby');
    expect(document.getElementById(id).textContent.trim()).toBe('Notification settings');
  });

  it('the group and legend markup wire it up', () => {
    expect(GROUP).toContain('labelledByLegend');
    expect(GROUP).toMatch(/aria-labelledby=\{labelledByLegend\}/);
    expect(LEGEND).toMatch(/<legend id=\{entryId\}/);
    expect(LEGEND).toContain('registerLegend');
  });
});

describe('Switch — group error and description are announced', () => {
  it('aria-describedby resolves to the error message', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'group-error', error: 'Select at least one' },
    });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Select at least one');
  });

  it('falls back to the description when there is no error', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'group-description', description: 'Pick some' },
    });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe('Pick some');
  });

  it('an error wins over a description', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'group-both', description: 'Pick some', error: 'Required' },
    });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe('Required');
  });

  it('no aria-describedby when neither is set', async () => {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    const { container } = render(Host, { props: { mode: 'legend-prop' } });
    expect(container.querySelector('fieldset').hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('Switch — behaviour', () => {
  const settle = (ms = 120) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/SwitchHost.svelte');
    return render(Host, { props });
  }

  it('renders role="switch" with aria-checked', async () => {
    const { container } = await mount();
    const sw = container.querySelector('[role="switch"]');
    expect(sw, 'no switch').toBeTruthy();
    expect(sw.getAttribute('aria-checked')).toBe('false');
    expect(sw.getAttribute('data-state')).toBe('unchecked');
  });

  it('keeps an initial checked value', async () => {
    const { container } = await mount({ checked: true });
    const sw = container.querySelector('[role="switch"]');
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(sw.getAttribute('data-state')).toBe('checked');
    expect(container.querySelector('[data-testid="state"]').textContent).toBe('true');
  });

  it('clicking toggles and writes back through bind:checked', async () => {
    const { container } = await mount();
    const sw = container.querySelector('[role="switch"]');
    await fireEvent.click(sw);
    await settle();
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(container.querySelector('[data-testid="state"]').textContent).toBe('true');
  });

  it('the label is associated with the switch', async () => {
    // With a `label`, Switch wraps itself in a Field: the <label for> is a
    // sibling of the control and the control also carries aria-label.
    const { container } = await mount({ label: 'Notifications' });
    const sw = container.querySelector('[role="switch"]');
    expect(sw.getAttribute('aria-label')).toBe('Notifications');
    const label = container.querySelector(`label[for="${sw.id}"]`);
    expect(label, 'no label pointing at the switch').toBeTruthy();
    expect(label.textContent.trim()).toBe('Notifications');
  });

  it('disabled reaches the element', async () => {
    const { container } = await mount({ disabled: true });
    const sw = container.querySelector('[role="switch"]');
    expect(sw.disabled).toBe(true);
    expect(sw.hasAttribute('data-disabled')).toBe(true);
  });

  it('sizes change the track dimensions', async () => {
    const sizes = {};
    for (const size of ['sm', 'base', 'lg']) {
      const { container } = await mount({ size });
      const cls = container.querySelector('[role="switch"]').className.toString();
      sizes[size] = cls.match(/h-[\d.]+/)?.[0];
      cleanup();
    }
    expect(new Set(Object.values(sizes)).size, `expected distinct heights, got ${JSON.stringify(sizes)}`).toBe(3);
  });

  it('a group renders a fieldset with switches inside', async () => {
    const { container } = await mount({ mode: 'legend-prop' });
    const fieldset = container.querySelector('fieldset');
    expect(fieldset, 'no fieldset').toBeTruthy();
    expect(fieldset.querySelectorAll('[role="switch"]').length).toBe(1);
  });
});

describe('Switch — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SwitchDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/SwitchDoc.svelte');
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