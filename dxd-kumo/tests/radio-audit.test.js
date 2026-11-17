import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Radio audit.
 *
 * Reference: original/.../pages/components/radio.mdx
 *            original/.../components/radio/radio.tsx
 *
 * Three real bugs.
 *
 * 1. Same accessibility bug as Checkbox, in `Radio.Group`: a group labelled with
 *    `<Radio.Legend>` had NO accessible name. The fieldset only got
 *    `aria-labelledby` from the `legend` string prop; composable Legend children
 *    registered with the group but their rendered element carried no `id`, so
 *    nothing could point at them. Measured in the browser: three demos
 *    ("Segmented with a custom legend", "Visually Hidden Legend", "Custom Legend
 *    Styling") all had `aria-labelledby: null`. Upstream gets this for free
 *    because its Radio.Legend renders Base UI's `Fieldset.Legend`, which
 *    registers with `Fieldset.Root`; the port renders a plain `<fieldset>`.
 *
 * 2. The group `error` and `description` rendered as bare `<p>` with no id, and
 *    the fieldset had no `aria-describedby`. Visible message, never announced.
 *
 * 3. The page had lost the prose for 18 of its example sections. Upstream has an
 *    explanatory paragraph under nearly every heading ("Radio groups display
 *    vertically by default…", "Items do not wrap, so architect accordingly…");
 *    the port rendered the heading straight into the demo. Restored, with the
 *    React-isms translated: `className` -> `class`, "React nodes" -> snippet,
 *    and the TypeScript type-parameter paragraph rewritten, because Svelte has
 *    no generics — the component just round-trips the original value.
 *
 * Verified in the browser and correct as documented:
 * - 19 ComponentExamples, 3 PropsTables, no overflow, no console errors.
 * - Every fieldset now resolves a real name, from either the `legend` prop or a
 *   composed `Radio.Legend`.
 * - Click selects; ArrowDown/ArrowUp move the selection; roving tabindex puts
 *   `0` only on the checked item.
 * - Segmented really is a different surface: 34px tall, `rounded-lg`,
 *   `bg-kumo-control`, one shared ring — against the default appearance's
 *   transparent 21px row.
 * - Card appearance gives a single rounded ring-wrapped surface; horizontal card
 *   is `grid grid-cols-2`.
 * - Disabled disables both the fieldset and the individual items.
 * - Typed values round-trip: clicking "25" reports `number:25`, not `"25"`.
 * - `sr-only` legend still names the group.
 *
 * An earlier reading of "segmented is broken" was my own index mistake: example
 * 2 is Horizontal, example 3 is Segmented. Recorded here so the next reader does
 * not repeat it.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/RadioDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const GROUP = readFileSync(join(ROOT, 'src/lib/custom/RadioGroup.svelte'), 'utf8');

describe('Radio — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Default (Vertical)', 'Horizontal', 'Segmented',
      'Should this be segmented?', 'Default and segmented',
      'Disabled segmented controls', 'Segmented with a custom legend',
      'Long labels and narrow layouts', 'With Description', 'Control Position',
      'Radio Card', 'Radio Card (Control on the Left)', 'Rich Label Content',
      'Radio Card (Horizontal)', 'With Error', 'Disabled',
      'Visually Hidden Legend', 'Custom Legend Styling', 'Typed Values',
      'API Reference', 'Radio.Group', 'Radio.Legend', 'Radio.Item',
      'Accessibility', 'Semantic HTML', 'Keyboard Navigation', 'Screen Readers',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 19 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(19);
  });

  it('every PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Radio.Group', 'Radio.Legend', 'Radio.Item']);
    for (const key of keys) {
      expect(getComponentData(key), `${key} missing from the registry`).not.toBeNull();
    }
  });
});

describe('Radio — every example section keeps its reference prose', () => {
  it('no section goes straight from heading to demo', () => {
    // 18 sections had lost their paragraph; upstream has one under each.
    const parts = MARKUP.split(/(<h[234][^>]*>[\s\S]*?<\/h[234]>)/);
    const missing = [];
    for (let i = 1; i < parts.length; i += 2) {
      const heading = parts[i].replace(/<[^>]+>/g, '').trim();
      const body = parts[i + 1] ?? '';
      if (!/<ComponentExample/.test(body)) continue;
      if (!/<p[ >]/.test(body)) missing.push(heading);
    }
    expect(missing, `sections with a demo but no prose: ${missing.join(', ')}`).toEqual([]);
  });

  it('the restored prose is the reference wording, not a paraphrase', () => {
    for (const phrase of [
      'Radio groups display vertically by default',
      "Items wrap when there isn't enough space",
      'Items do not wrap, so architect accordingly',
      'The appearance changes presentation only',
      'keep their intrinsic width and do not wrap',
      'to place labels before radio buttons',
      'separated by dividers',
      'to lay the options out in two columns within the same card',
      'already labeled by a parent',
      'for full control over legend presentation',
    ]) {
      expect(MARKUP, `missing reference phrase: ${phrase}`).toContain(phrase);
    }
  });

  it('translates React-only wording instead of copying it', () => {
    // `className` and "React nodes" would be wrong instructions in a Svelte port.
    expect(MARKUP).not.toContain('className');
    expect(MARKUP).not.toContain('React nodes');
    expect(MARKUP).toContain('accepts a snippet');
    expect(MARKUP).toContain('class="sr-only"');
  });

  it('the Typed Values paragraph explains what Svelte actually does', () => {
    // Upstream tells you to pass a TypeScript type parameter; Svelte has none.
    const section = MARKUP.slice(MARKUP.indexOf('<h3>Typed Values</h3>'));
    const paragraph = section.slice(0, section.indexOf('<ComponentExample'));
    expect(paragraph).toContain('keeps whatever type you give it');
    expect(paragraph).toContain('Svelte has no generics');
    expect(paragraph).not.toContain('Pass a type parameter');
  });
});

describe('Radio — a group composed with Legend has a name', () => {
  it('points aria-labelledby at the first registered legend', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'legend-child', legend: 'Notification preference' },
    });
    const fieldset = container.querySelector('fieldset');
    const id = fieldset.getAttribute('aria-labelledby');
    expect(id, 'fieldset has no accessible name').toBeTruthy();
    expect(document.getElementById(id), 'aria-labelledby does not resolve').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe('Notification preference');
  });

  it('works for a custom-styled legend too', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host, {
      props: { mode: 'legend-custom', legend: 'Configuration mode' },
    });
    const id = container.querySelector('fieldset').getAttribute('aria-labelledby');
    expect(document.getElementById(id).textContent.trim()).toBe('Configuration mode');
  });

  it('the legend prop path still works', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host, { props: { legend: 'Preferences' } });
    const id = container.querySelector('fieldset').getAttribute('aria-labelledby');
    expect(document.getElementById(id).textContent.trim()).toBe('Preferences');
  });

  it('the group markup wires both paths', () => {
    expect(GROUP).toContain('labelledByLegend');
    expect(GROUP).toMatch(/aria-labelledby=\{labelledByLegend\}/);
    expect(GROUP).toMatch(/<div id=\{entry\.id\}/);
  });
});

describe('Radio — group error and description are announced', () => {
  it('aria-describedby resolves to the error message', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host, {
      props: { error: 'Please select a payment method to continue' },
    });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(id, 'no aria-describedby').toBeTruthy();
    expect(document.getElementById(id).textContent.trim()).toBe(
      'Please select a payment method to continue'
    );
  });

  it('falls back to the description when there is no error', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host, { props: { description: 'Pick one option' } });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe('Pick one option');
  });

  it('an error wins over a description', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host, {
      props: { description: 'Pick one option', error: 'Required' },
    });
    const id = container.querySelector('fieldset').getAttribute('aria-describedby');
    expect(document.getElementById(id).textContent.trim()).toBe('Required');
  });

  it('no aria-describedby when neither is set', async () => {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    const { container } = render(Host);
    expect(container.querySelector('fieldset').hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('Radio — behaviour', () => {
  const settle = (ms = 150) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/RadioHost.svelte');
    return render(Host, { props });
  }

  const states = (container) =>
    [...container.querySelectorAll('[role="radio"]')].map((r) => r.getAttribute('aria-checked'));

  it('renders a fieldset with role=radiogroup and role=radio items', async () => {
    const { container } = await mount();
    expect(container.querySelector('fieldset'), 'no fieldset').toBeTruthy();
    const group = container.querySelector('[role="radiogroup"]');
    expect(group, 'no radiogroup').toBeTruthy();
    expect(group.querySelectorAll('[role="radio"]').length).toBe(2);
  });

  it('clicking selects exactly one', async () => {
    const { container } = await mount();
    const radios = container.querySelectorAll('[role="radio"]');
    expect(states(container)).toEqual(['true', 'false']);
    await fireEvent.click(radios[1]);
    await settle();
    expect(states(container)).toEqual(['false', 'true']);
  });

  it('roving tabindex puts 0 only on the checked item', async () => {
    const { container } = await mount();
    const radios = [...container.querySelectorAll('[role="radio"]')];
    expect(radios.map((r) => r.getAttribute('tabindex'))).toEqual(['0', '-1']);
  });

  it('ArrowDown moves the selection', async () => {
    const { container } = await mount();
    const radios = [...container.querySelectorAll('[role="radio"]')];
    radios[0].focus();
    await fireEvent.keyDown(radios[0], { key: 'ArrowDown' });
    await settle();
    expect(states(container)).toEqual(['false', 'true']);
  });

  it('disabled reaches the fieldset and the items', async () => {
    const { container } = await mount({ disabled: true });
    expect(container.querySelector('fieldset').disabled).toBe(true);
    for (const r of container.querySelectorAll('[role="radio"]')) {
      expect(r.disabled).toBe(true);
    }
  });

  it('segmented is a different surface from the default appearance', async () => {
    const { container } = await mount({ appearance: 'segmented' });
    const group = container.querySelector('[role="radiogroup"]');
    const cls = group.className.toString();
    expect(cls, 'segmented should not use the wrapping row').not.toContain('flex-wrap');
    expect(cls).toContain('inline-flex');
    expect(cls).toContain('rounded-lg');
    expect(cls).toContain('bg-kumo-control');
  });

  it('card appearance wraps the items in one ringed surface', async () => {
    const { container } = await mount({ appearance: 'card' });
    const cls = container.querySelector('[role="radiogroup"]').className.toString();
    expect(cls).toContain('ring');
    expect(cls).toContain('overflow-hidden');
  });

  it('horizontal card is a two-column grid', async () => {
    const { container } = await mount({ appearance: 'card', orientation: 'horizontal' });
    const cls = container.querySelector('[role="radiogroup"]').className.toString();
    expect(cls).toContain('grid-cols-2');
  });

  it('typed values round-trip instead of stringifying', async () => {
    const { container } = await mount({ typed: true });
    await fireEvent.click(container.querySelectorAll('[role="radio"]')[1]);
    await settle();
    // 25, not "25": the component returns the original value.
    expect(container.querySelector('[data-testid="reported"]').textContent).toBe('number:25');
  });
});

describe('Radio — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/RadioDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/RadioDoc.svelte');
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