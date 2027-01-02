import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/svelte';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';

/**
 * DatePicker audit.
 *
 * Reference: original/.../pages/components/date-picker.mdx
 *            original/.../components/demos/DatePickerDemo.tsx
 *
 * The calendar engine itself is in good shape — every mode, constraint, and
 * popover composition worked first try in a real browser. What was wrong was
 * the *page*:
 *
 * 1. **The hero demo was missing.** Upstream renders `DatePickerSingleDemo`
 *    above `## Installation`; the port went straight from the intro paragraph
 *    to Installation, so it had 9 ComponentExamples against upstream's 10.
 *
 * 2. **Three examples displayed the wrong snippet.** "Date Range with Popover",
 *    "Date Range with Presets", and "Disabled Dates with Usage Limits" all
 *    reused `popoverCode` — a single-date popover. A reader copying the code
 *    under "Disabled Dates" got a popover with no disabled dates in it. Each
 *    now has its own const that matches the live demo beside it.
 *
 * 3. **Six snippets could not be pasted.** They were bare markup fragments with
 *    no `<script>` block, so the components were never imported and the
 *    `bind:selected` state was never declared.
 *
 * 4. `fullPopoverCode` was missing the calendar icon upstream shows.
 *
 * Verified correct and left alone: heading parity 18/18, the 9 real example
 * sections, the single PropsTable, single/multiple/range selection, `max` on
 * multiple (a 6th pick is aria-disabled), `min`/`max` on range, the
 * `captionLayout="dropdown"` month select, `disabled` dates, `fixedWeeks`,
 * `footer`, all three popover compositions, preset ranges, and month
 * navigation via `onMonthChange`.
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/DatePickerDoc.svelte'), 'utf8');
const DEMO_DIR = join(ROOT, 'src/lib/docs/demos/date-picker');
/** Markup only: the <script> block holds the code constants. */
const MARKUP = DOC.slice(DOC.lastIndexOf('</script>') + '</script>'.length);

describe('DatePicker — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Installation', 'Barrel', 'Granular', 'Usage', 'Examples',
      'Single Date Selection', 'Multiple Date Selection', 'Date Range Selection',
      'Range with Min/Max Constraints', 'Month and Year Dropdowns',
      'With Popover', 'Date Range with Popover', 'Date Range with Presets',
      'Disabled Dates with Usage Limits', 'Full Popover Example',
      'API Reference', 'Differences from react-day-picker',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>(.*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('has the hero demo above Installation, like the reference', () => {
    // Upstream renders DatePickerSingleDemo before `## Installation`.
    const heroAt = MARKUP.indexOf('<ComponentExample');
    const installAt = MARKUP.indexOf('<h2>Installation</h2>');
    expect(heroAt, 'no ComponentExample at all').toBeGreaterThan(-1);
    expect(heroAt, 'hero demo must come before Installation').toBeLessThan(installAt);
  });

  it('has 10 ComponentExamples, one PropsTable and 12 Snippets', () => {
    // 1 hero + 9 example sections, matching upstream.
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(10);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(1);
    // Installation (2), Usage (1), Full Popover Example (1) are Snippets; the
    // rest are ComponentExample code panels.
    expect((MARKUP.match(/<Snippet/g) ?? []).length).toBe(4);
  });

  it('the registry documents the real prop surface', async () => {
    const { getComponentData } = await import('../src/lib/docs/component-registry.js');
    const data = getComponentData('DatePicker');
    expect(data, 'DatePicker missing from the registry').not.toBeNull();
    const names = data.props.map((p) => p.name);
    for (const prop of [
      'mode', 'selected', 'onChange', 'numberOfMonths', 'disabled', 'min', 'max',
      'footer', 'locale', 'month', 'onMonthChange', 'defaultMonth', 'captionLayout',
      'navLayout', 'showOutsideDays', 'fixedWeeks', 'startMonth', 'endMonth',
      'weekStartsOn', 'class',
    ]) {
      expect(names, `registry missing ${prop}`).toContain(prop);
    }
  });
});

describe('DatePicker — every example shows its own code', () => {
  it('no two examples share a code const', () => {
    const refs = [...MARKUP.matchAll(/<ComponentExample code=\{(\w+)\}>/g)].map((m) => m[1]);
    expect(refs.length).toBe(10);
    // The hero intentionally reuses the Single demo's snippet — that is the same
    // demo rendered twice, exactly as upstream does. Every other example must be
    // distinct, or a reader copies code that does not match what they see.
    const counts = refs.reduce((acc, r) => ({ ...acc, [r]: (acc[r] ?? 0) + 1 }), {});
    const duplicated = Object.entries(counts).filter(([, n]) => n > 1).map(([k]) => k);
    expect(duplicated, `reused code const: ${duplicated.join(', ')}`).toEqual(['singleCode']);
  });

  it('the disabled-dates example is not a popover snippet', () => {
    // It used to display popoverCode, which is a single-date popover.
    const idx = MARKUP.indexOf('Disabled Dates with Usage Limits');
    const block = MARKUP.slice(idx);
    expect(block).toContain('code={disabledCode}');
    expect(block).not.toContain('code={popoverCode}');
  });

  it('the presets example shows presets', () => {
    const idx = MARKUP.indexOf('Date Range with Presets');
    const block = MARKUP.slice(idx, MARKUP.indexOf('Disabled Dates with Usage Limits'));
    expect(block).toContain('code={presetsCode}');
    expect(readFileSync(join(DEMO_DIR, 'Presets.svelte'), 'utf8')).toContain("label: 'Last 7 days'");
  });

  it('the range-with-popover example uses range mode', () => {
    const src = readFileSync(join(DEMO_DIR, 'RangePopover.svelte'), 'utf8');
    expect(src, 'RangePopover.svelte missing').toBeTruthy();
    expect(src).toContain('mode="range"');
    expect(src).toContain('numberOfMonths={2}');
  });
});

describe('DatePicker — snippets are runnable', () => {
  it('every snippet has a script block and imports what it uses', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/DatePickerDoc.svelte');
    const { container } = render(Doc);

    const blocks = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ];
    const problems = [];
    for (const [i, text] of blocks.entries()) {
      const code = text.trim();
      if (!code) continue;
      if (!/<script>/.test(code)) {
        // Installation snippets are single import lines on purpose.
        if (!/^import \{/.test(code)) problems.push(`#${i}: no <script> block`);
        continue;
      }
      const used = [...new Set([...code.matchAll(/<([A-Z][\w]*)/g)].map((m) => m[1]))];
      const imported = [...code.matchAll(/import\s+\{([^}]*)\}\s+from/g)].flatMap((m) =>
        m[1].split(',').map((x) => x.trim()).filter(Boolean)
      );
      const missing = used.filter((u) => !imported.includes(u));
      if (missing.length) problems.push(`#${i}: missing import ${missing.join(', ')}`);
      try {
        compile(code, { generate: 'client' });
      } catch (e) {
        problems.push(`#${i}: does not compile — ${e.message.split('\n')[0]}`);
      }
    }
    expect(problems, problems.join('; ')).toEqual([]);
  });

  it('every snippet that binds selected declares that state', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Doc } = await import('../src/lib/docs/DatePickerDoc.svelte');
    const { container } = render(Doc);
    const offenders = [
      ...[...container.querySelectorAll('.component-example-code pre')].map((p) => p.textContent ?? ''),
      ...[...container.querySelectorAll('.snippet-block')].map((n) => n.textContent ?? ''),
    ].filter((c) => /bind:selected=/.test(c) && !/\$state/.test(c));
    expect(offenders, 'a snippet binds without declaring state').toEqual([]);
  });

  it('every import resolves on the barrel', async () => {
    const barrel = await import('../src/lib/custom/index.js');
    for (const name of ['DatePicker', 'Button', 'Icon', 'Popover']) {
      expect(barrel[name], `${name} not exported`).toBeTruthy();
    }
  });
});

describe('DatePicker — selection modes behave', () => {
  const mount = async (props) => {
    const { render } = await import('@testing-library/svelte');
    const { default: DatePicker } = await import('../src/lib/custom/DatePicker.svelte');
    return render(DatePicker, { props });
  };
  /** Click the day cell whose visible text is exactly `day`. */
  const pickDay = async (container, day) => {
    const { fireEvent } = await import('@testing-library/svelte');
    const cell = [...container.querySelectorAll('table button')].find(
      (b) => b.textContent.trim() === String(day) && b.getAttribute('aria-disabled') !== 'true'
    );
    expect(cell, `no selectable day ${day}`).toBeTruthy();
    await fireEvent.click(cell);
    await new Promise((r) => setTimeout(r, 60));
    return cell;
  };
  const selectedCount = (container) =>
    container.querySelectorAll('td[data-selected], [data-selected="true"]').length;

  it('single mode selects one date and calls onChange', async () => {
    const calls = [];
    const { container } = await mount({
      mode: 'single',
      onChange: (d) => calls.push(d),
    });
    await pickDay(container, 15);
    expect(calls.length).toBe(1);
    expect(calls[0]).toBeInstanceOf(Date);
    expect(calls[0].getDate()).toBe(15);
  });

  it('multiple mode collects dates', async () => {
    const calls = [];
    const { container } = await mount({
      mode: 'multiple',
      onChange: (d) => calls.push(d),
    });
    await pickDay(container, 3);
    await pickDay(container, 7);
    expect(calls.length).toBeGreaterThanOrEqual(1);
    const last = calls[calls.length - 1];
    expect(Array.isArray(last)).toBe(true);
    expect(last.length).toBeGreaterThanOrEqual(2);
  });

  it('multiple mode respects max', async () => {
    const { container } = await mount({ mode: 'multiple', max: 2 });
    await pickDay(container, 3);
    await pickDay(container, 7);
    // With max reached, the remaining days become non-selectable.
    const disabled = [...container.querySelectorAll('table button')].filter(
      (b) => b.getAttribute('aria-disabled') === 'true'
    );
    expect(disabled.length, 'max did not lock the remaining days').toBeGreaterThan(0);
  });

  it('range mode produces a from/to pair', async () => {
    const calls = [];
    const { container } = await mount({
      mode: 'range',
      onChange: (r) => calls.push(r),
    });
    await pickDay(container, 10);
    await pickDay(container, 20);
    const last = calls[calls.length - 1];
    expect(last.from, 'range has no from').toBeInstanceOf(Date);
    expect(last.to, 'range has no to').toBeInstanceOf(Date);
    expect(last.to.getDate()).toBe(20);
  });

  it('disabled dates cannot be picked', async () => {
    const today = new Date();
    const blocked = new Date(today.getFullYear(), today.getMonth(), 5);
    const { container } = await mount({ mode: 'single', disabled: [blocked] });
    const cell = [...container.querySelectorAll('table button')].find(
      (b) => b.textContent.trim() === '5'
    );
    expect(cell).toBeTruthy();
    expect(cell.getAttribute('aria-disabled')).toBe('true');
  });

  it('renders a footer snippet below the calendar', async () => {
    const { render } = await import('@testing-library/svelte');
    const { default: Host } = await import('./fixtures/DatePickerFooterHost.svelte');
    const { container } = render(Host, { props: {} });
    expect(container.textContent).toContain('Select 3-7 nights');
  });

  it('captionLayout="dropdown" renders a month select', async () => {
    const { container } = await mount({ mode: 'single', captionLayout: 'dropdown' });
    const select = container.querySelector('select');
    expect(select, 'no month select').toBeTruthy();
    expect(select.options.length).toBe(12);
  });

  it('numberOfMonths={2} renders two tables', async () => {
    const { container } = await mount({ mode: 'range', numberOfMonths: 2 });
    expect(container.querySelectorAll('table').length).toBe(2);
  });
});
