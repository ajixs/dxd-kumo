import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Meter audit.
 *
 * Reference: original/.../pages/components/meter.mdx
 *            original/.../components/meter/meter.tsx
 *
 * Two real bugs.
 *
 * 1. `min` and `max` were not supported, and worse, they silently corrupted the
 *    widget. Upstream's MeterProps extends BaseMeter.Root.Props, which carries
 *    `min`/`max`, so `<Meter value={100} max={200} />` is valid upstream and
 *    should fill the bar halfway. The port did not destructure them, so they
 *    fell through `...rest` onto the div as literal `min="0" max="200"` HTML
 *    attributes — invalid on a div, silently ignored — while the meter still
 *    reported `aria-valuemax="100"` and pinned the bar at 100%. An assistive
 *    technology read "100 of 100" for a value that is really half.
 *    Now destructured, clamped, and used for aria-valuemin/valuemax and the bar
 *    width. A zero-width range (min === max) is pinned to full instead of
 *    dividing by zero and producing NaN%.
 *
 * 2. Two paragraphs rendered literal backticks. Svelte has no markdown pass, so
 *    "Use `customValue` to show…" reached the browser with the backticks still
 *    in it — verified in the DOM. Both are now `<code>`.
 *
 * Verified in the browser and correct as documented:
 * - 6 ComponentExamples, 1 PropsTable, no overflow, no console errors.
 * - The root is a `div role="meter"` with `aria-label`, `aria-valuemin`,
 *   `aria-valuemax` and `aria-valuenow` — the label also renders visibly.
 * - `customValue` replaces the percentage; `showValue={false}` hides it and
 *   leaves only the label; `customValue` wins over `showValue={false}`.
 * - The indicator width tracks the value: 65% of a 512px track measured
 *   332.8px, 100% measured 512px, 15% measured 76.8px.
 * - Values are clamped: 150 renders as 100%, -20 as 0%.
 * - A decimal value keeps its exact aria-valuenow (33.7) while the visible
 *   percentage rounds (34%) and the bar uses the precise width.
 * - A string value is coerced: `value="42"` renders 42%.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/MeterDoc.svelte'), 'utf8');
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);
const SRC = readFileSync(join(ROOT, 'src/lib/custom/Meter.svelte'), 'utf8');

describe('Meter — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Basic Meter', 'Custom Value Display', 'Hidden Value', 'Full Meter',
      'Low Value', 'API Reference',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has 6 ComponentExamples and 1 PropsTable', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(6);
    expect((MARKUP.match(/<PropsTable component=/g) ?? []).length).toBe(1);
  });

  it('the PropsTable target exists in the registry', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const keys = [...MARKUP.matchAll(/<PropsTable component="([^"]+)"/g)].map((m) => m[1]);
    expect(keys).toEqual(['Meter']);
    const data = getComponentData('Meter');
    expect(data, 'Meter missing from the registry').not.toBeNull();
    // The registry marks required props with a trailing asterisk.
    const names = data.props.map((p) => p.name.replace(/\*$/, ''));
    for (const prop of ['value', 'label', 'customValue', 'showValue', 'class']) {
      expect(names, `${prop} missing`).toContain(prop);
    }
  });

  it('no prose renders a literal backtick', async () => {
    // Svelte has no markdown pass; `foo` reaches the browser with the ticks.
    const { default: Doc } = await import('../src/lib/docs/MeterDoc.svelte');
    const { container } = render(Doc);
    const offenders = [...container.querySelectorAll('p')]
      .map((p) => p.textContent)
      .filter((t) => t.includes('`'));
    expect(offenders, offenders.join(' | ')).toEqual([]);
  });

  it('the two paragraphs use <code> instead', () => {
    expect(MARKUP).toContain('<code>customValue</code>');
    expect(MARKUP).toContain('<code>showValue={false}</code>');
  });
});

describe('Meter — min and max', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/MeterHost.svelte');
    return render(Host, { props: { mode } });
  }

  function meter(container) {
    return container.querySelector('[role="meter"]');
  }

  function barWidth(container) {
    const ind = container.querySelector('[role="meter"] div[style*="width"]');
    return ind.getAttribute('style');
  }

  it('a custom max is reflected in aria-valuemax and the bar', async () => {
    // The bug: aria-valuemax stayed 100 and the bar pinned at 100% while the
    // dead HTML attribute max="200" sat on the div.
    const { container } = await mount('range');
    const el = meter(container);
    expect(el.getAttribute('aria-valuemax')).toBe('200');
    expect(el.getAttribute('aria-valuenow')).toBe('100');
    expect(barWidth(container)).toContain('50%');
  });

  it('min and max are not leaked as HTML attributes', async () => {
    const { container } = await mount('range');
    const el = meter(container);
    expect(el.hasAttribute('max'), 'dead max attribute on the div').toBe(false);
    expect(el.hasAttribute('min'), 'dead min attribute on the div').toBe(false);
  });

  it('an offset range computes the fraction between min and max', async () => {
    const { container } = await mount('offsetRange');
    const el = meter(container);
    expect(el.getAttribute('aria-valuemin')).toBe('20');
    expect(el.getAttribute('aria-valuemax')).toBe('40');
    // 30 within 20..40 is halfway.
    expect(barWidth(container)).toContain('50%');
  });

  it('a zero-width range pins to full instead of NaN', async () => {
    const { container } = await mount('zeroRange');
    expect(barWidth(container)).toContain('100%');
    expect(barWidth(container)).not.toContain('NaN');
  });

  it('the default range is 0..100', async () => {
    const { container } = await mount('basic');
    const el = meter(container);
    expect(el.getAttribute('aria-valuemin')).toBe('0');
    expect(el.getAttribute('aria-valuemax')).toBe('100');
  });
});

describe('Meter — value handling', () => {
  async function mount(mode) {
    const { default: Host } = await import('./fixtures/MeterHost.svelte');
    return render(Host, { props: { mode } });
  }

  it('renders a labelled meter', async () => {
    const { container } = await mount('basic');
    const el = container.querySelector('[role="meter"]');
    expect(el.getAttribute('aria-label')).toBe('Storage used');
    expect(el.getAttribute('aria-valuenow')).toBe('65');
    expect(el.textContent).toContain('Storage used');
    expect(el.textContent).toContain('65%');
  });

  it('customValue replaces the percentage', async () => {
    const { container } = await mount('custom');
    const el = container.querySelector('[role="meter"]');
    expect(el.textContent).toContain('750 / 1,000');
    expect(el.textContent).not.toContain('75%');
  });

  it('showValue={false} hides the percentage but keeps the label', async () => {
    const { container } = await mount('hidden');
    const el = container.querySelector('[role="meter"]');
    expect(el.textContent).toContain('Progress');
    expect(el.textContent).not.toContain('%');
  });

  it('customValue wins over showValue={false}', async () => {
    const { container } = await mount('hiddenCustom');
    expect(container.querySelector('[role="meter"]').textContent).toContain('8 of 10');
  });

  it('clamps above max and below min', async () => {
    const over = await mount('over');
    expect(over.container.querySelector('[role="meter"]').getAttribute('aria-valuenow')).toBe('100');
    cleanup();
    const under = await mount('negative');
    expect(under.container.querySelector('[role="meter"]').getAttribute('aria-valuenow')).toBe('0');
  });

  it('keeps the exact value for AT while rounding the visible percentage', async () => {
    const { container } = await mount('decimal');
    const el = container.querySelector('[role="meter"]');
    expect(el.getAttribute('aria-valuenow')).toBe('33.7');
    expect(el.textContent).toContain('34%');
  });

  it('coerces a numeric string', async () => {
    const { container } = await mount('stringValue');
    expect(container.querySelector('[role="meter"]').getAttribute('aria-valuenow')).toBe('42');
  });

  it('full and low values render their ends', async () => {
    const full = await mount('full');
    expect(full.container.querySelector('[role="meter"]').textContent).toContain('100%');
    cleanup();
    const low = await mount('low');
    expect(low.container.querySelector('[role="meter"]').textContent).toContain('15%');
  });
});

describe('Meter — implementation guards', () => {
  it('min and max are destructured, not left in ...rest', () => {
    expect(SRC).toContain('min = 0,');
    expect(SRC).toContain('max = 100,');
  });

  it('aria-valuemin and aria-valuemax use the resolved range', () => {
    expect(SRC).toContain('aria-valuemin={rangeMin}');
    expect(SRC).toContain('aria-valuemax={rangeMax}');
  });

  it('the zero-width range is handled explicitly', () => {
    expect(SRC).toContain('rangeMax === rangeMin');
  });
});

describe('Meter — snippets are runnable', () => {
  it('every snippet imports what it renders', async () => {
    const { default: Doc } = await import('../src/lib/docs/MeterDoc.svelte');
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
    const { default: Doc } = await import('../src/lib/docs/MeterDoc.svelte');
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
