import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, fireEvent } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Slider audit.
 *
 * Reference: original/.../pages/components/slider.mdx
 *            original/.../components/slider/slider.tsx
 *
 * Three real bugs.
 *
 * 1. Every thumb was an unnamed slider. `aria-label` went to bits-ui's Root,
 *    which renders a plain `<span>` with no role, while the element carrying
 *    `role="slider"` is the THUMB. Measured: all 10 thumbs across 8 examples had
 *    `aria-label: null`, so a screen reader announced "slider, 40" with no idea
 *    what it controlled. Upstream passes `getAriaLabel` to `BaseSlider.Thumb`
 *    for exactly this reason. The label now goes on each thumb.
 *
 * 2. `aria-valuetext` was never set, so the "Formatted Values" demo announced
 *    the raw `0.25` while its badge read `25%`. The page's own Accessibility
 *    section claims "each thumb already announces its formatted value". The
 *    thumb now publishes `formatValue(...)` as `aria-valuetext`, so announced
 *    and visible text agree.
 *
 * 3. `format={{ style: 'percent' }}` divided the value by 100 first. That rule
 *    exists nowhere upstream — `slider.tsx` does
 *    `new Intl.NumberFormat(locale, format).format(value)` on the raw value —
 *    and it broke the page's own documented demo: `min={0} max={1}
 *    defaultValue={0.25}` rendered "0%" instead of "25%". Removed; the demo now
 *    reads 25%, with min/max at 0% and 100%.
 *
 *    This also required changing an existing test in tests/slider.test.js, which
 *    asserted the /100 rule (min=0 max=100 defaultValue=75 expecting "75%").
 *    That test locked in a deviation no upstream demo produces and no registry
 *    description mentions ("Intl.NumberFormat options or value→string function
 *    for thumb badges"). It now asserts the 0-1 scale the docs actually use, with
 *    a comment explaining the swap rather than silently rewriting it.
 *
 * Verified in the browser and correct as documented:
 * - 8 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - ArrowRight/Home/End move the value; two-thumb range keeps the thumbs
 *   independent (25/75 -> 25/74 when the upper thumb steps left).
 * - Custom range clamps to min 0 / max 5 with step 1.
 * - Sizes: sm thumb 18px, base thumb 26px.
 * - Disabled: `aria-disabled="true"`, `tabindex="-1"`, `data-disabled`.
 * - Controlled: `onValueChange` writes back and the readout follows
 *   ("Brightness: 50%" -> "55%" after five ArrowRight presses).
 *
 * On the thumb element: upstream's docs say "Each thumb is a native range
 * input". It is not, here or upstream — both render a `<span role="slider">`
 * from the primitive. The behaviour the sentence is really about (arrow keys,
 * Page Up/Down, Home/End) does work, so the prose was left as the reference has
 * it rather than rewritten.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/SliderDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SLIDER = readFileSync(join(ROOT, 'src/lib/custom/Slider.svelte'), 'utf8');

describe('Slider — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Basic Slider', 'Range', 'Custom Range and Step', 'Formatted Values',
      'Sizes', 'Controlled', 'Disabled', 'Accessibility', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 8 ComponentExamples', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(8);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Slider']);
    const data = getComponentData('Slider');
    expect(data, 'Slider missing from the registry').not.toBeNull();
    for (const prop of ['value', 'min', 'max', 'step', 'format', 'size', 'aria-label']) {
      expect(data.props.map((p) => p.name), `${prop} missing`).toContain(prop);
    }
  });

  it('the Accessibility section keeps all three reference bullets', () => {
    const section = MARKUP.slice(MARKUP.indexOf('<h2>Accessibility</h2>'));
    expect(section).toContain('arrow keys');
    expect(section).toContain('names the slider and its thumb');
    expect(section).toContain('already announces its formatted value');
    // The port adapts `getAriaLabel` to `aria-label`, which is what it accepts.
    expect(section).toContain('<code>aria-label</code>');
    expect(section).not.toContain('getAriaLabel');
  });
});

describe('Slider — every thumb is named', () => {
  it('puts aria-label on the thumb, not only on Root', () => {
    // Root renders a <span> with no role; the thumb carries role="slider".
    expect(SLIDER).toMatch(/<BitsSlider\.Thumb[\s\S]{0,200}aria-label=\{ariaLabel\}/);
  });

  it('a labelled slider names its thumb', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, { props: { label: 'Volume' } });
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb, 'no thumb').toBeTruthy();
    expect(thumb.getAttribute('aria-label')).toBe('Volume');
  });

  it('aria-label overrides the visible label for the thumb name', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Volume', ariaLabel: 'Master volume' },
    });
    expect(container.querySelector('[role="slider"]').getAttribute('aria-label')).toBe(
      'Master volume'
    );
  });

  it('every thumb in a range gets the name', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Price range', defaultValue: [25, 75] },
    });
    const thumbs = [...container.querySelectorAll('[role="slider"]')];
    expect(thumbs.length).toBe(2);
    for (const thumb of thumbs) {
      expect(thumb.getAttribute('aria-label')).toBe('Price range');
    }
  });
});

describe('Slider — the announced value matches the visible badge', () => {
  it('sets aria-valuetext from the formatter', () => {
    expect(SLIDER).toContain('aria-valuetext={formatValue(');
  });

  it('a percent slider announces the same string its badge shows', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, {
      props: {
        label: 'Sampling rate',
        min: 0,
        max: 1,
        step: 0.05,
        defaultValue: 0.25,
        format: { style: 'percent' },
      },
    });
    const thumb = container.querySelector('[role="slider"]');
    const badge = container.querySelector('output');
    expect(thumb.getAttribute('aria-valuetext')).toBe('25%');
    expect(badge.textContent).toBe('25%');
    expect(thumb.getAttribute('aria-valuetext')).toBe(badge.textContent);
  });

  it('formats the value as given, without a hidden divide-by-100', async () => {
    // The documented demo is a 0-1 scale; 0.25 must read as 25%, not 0%.
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, {
      props: { min: 0, max: 1, step: 0.05, defaultValue: 0.25, format: { style: 'percent' } },
    });
    expect(container.querySelector('output').textContent).toBe('25%');
  });

  it('a plain slider announces the raw number', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, { props: { label: 'Volume', defaultValue: 40 } });
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb.getAttribute('aria-valuetext')).toBe('40');
    expect(thumb.getAttribute('aria-valuenow')).toBe('40');
  });

  it('accepts a formatter function too', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Temp', defaultValue: 20, format: (v) => `${v} degrees` },
    });
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb.getAttribute('aria-valuetext')).toBe('20 degrees');
  });
});

describe('Slider — behaviour', () => {
  const settle = (ms = 150) => new Promise((r) => setTimeout(r, ms));

  async function mount(props = {}) {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    return render(Host, { props });
  }

  it('renders one thumb with min/max/value', async () => {
    const { container } = await mount({ label: 'Volume', defaultValue: 40 });
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb.getAttribute('aria-valuemin')).toBe('0');
    expect(thumb.getAttribute('aria-valuemax')).toBe('100');
    expect(thumb.getAttribute('aria-valuenow')).toBe('40');
    expect(thumb.getAttribute('aria-orientation')).toBe('horizontal');
  });

  it('a two-value default renders two thumbs', async () => {
    const { container } = await mount({ label: 'Range', defaultValue: [25, 75] });
    const thumbs = [...container.querySelectorAll('[role="slider"]')];
    expect(thumbs.map((t) => t.getAttribute('aria-valuenow'))).toEqual(['25', '75']);
  });

  it('ArrowRight steps the value', async () => {
    const { container } = await mount({ label: 'Volume', defaultValue: 40 });
    const thumb = container.querySelector('[role="slider"]');
    thumb.focus();
    await fireEvent.keyDown(thumb, { key: 'ArrowRight' });
    await settle();
    expect(thumb.getAttribute('aria-valuenow')).toBe('41');
  });

  it('Home and End jump to the bounds', async () => {
    const { container } = await mount({ label: 'Volume', defaultValue: 40 });
    const thumb = container.querySelector('[role="slider"]');
    thumb.focus();
    await fireEvent.keyDown(thumb, { key: 'End' });
    await settle();
    expect(thumb.getAttribute('aria-valuenow')).toBe('100');
    await fireEvent.keyDown(thumb, { key: 'Home' });
    await settle();
    expect(thumb.getAttribute('aria-valuenow')).toBe('0');
  });

  it('respects min, max and step', async () => {
    const { container } = await mount({
      label: 'Match count',
      min: 0,
      max: 5,
      step: 1,
      defaultValue: 2,
    });
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb.getAttribute('aria-valuemax')).toBe('5');
    thumb.focus();
    await fireEvent.keyDown(thumb, { key: 'ArrowRight' });
    await settle();
    expect(thumb.getAttribute('aria-valuenow')).toBe('3');
  });

  it('disabled makes the thumb non-focusable and marked', async () => {
    const { container } = await mount({ label: 'Locked', defaultValue: 70, disabled: true });
    const thumb = container.querySelector('[role="slider"]');
    expect(thumb.getAttribute('aria-disabled')).toBe('true');
    expect(thumb.getAttribute('tabindex')).toBe('-1');
  });

  it('a controlled slider reports changes', async () => {
    const { default: Host } = await import('./fixtures/SliderHost.svelte');
    const { container } = render(Host, {
      props: { label: 'Brightness', defaultValue: 50, controlled: true },
    });
    const thumb = container.querySelector('[role="slider"]');
    thumb.focus();
    await fireEvent.keyDown(thumb, { key: 'ArrowRight' });
    await settle();
    expect(container.querySelector('[data-testid="reported"]').textContent).toBe('51');
  });
});

describe('Slider — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/SliderDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/SliderDoc.svelte');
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