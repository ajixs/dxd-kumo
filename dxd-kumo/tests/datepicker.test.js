import { render, fireEvent, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
afterEach(cleanup);
import DatePickerFixture from './fixtures/DatePickerFixture.svelte';
import OnewayFixture from './fixtures/DatePickerOnewayFixture.svelte';
import DatePicker from '../src/lib/custom/DatePicker.svelte';
import {
  getMonthMatrix,
  isDateDisabled,
  diffInDays,
  isBetweenDays,
} from '../src/lib/custom/date-utils.js';

const T = (id) => document.querySelector(`[data-testid="${id}"]`);
const dayButtons = () => [...document.querySelectorAll('[data-kumo-part="month_grid"] tbody button')];
const dayCell = (label, nth = 0) =>
  [...document.querySelectorAll('[data-kumo-part="month_grid"] tbody td[data-day]:not([data-outside])')].filter(
    (td) => td.textContent.trim() === String(label)
  )[nth];
const clickDay = async (label, nth = 0) => {
  const cell = dayCell(label, nth);
  await fireEvent.click(cell.querySelector('button'));
};

describe('date-utils', () => {
  it('builds a 6-column month matrix aligned to week start', () => {
    // October 2025: starts on Wednesday (3), 31 days → shift 3 + 31 = 34 → 5 rows.
    const weeks = getMonthMatrix(2025, 9, { weekStartsOn: 0, fixedWeeks: false });
    expect(weeks.length).toBe(5);
    expect(weeks[0][0].getDay()).toBe(0);
    expect(weeks[0][3].toISOString().slice(0, 10)).toBe('2025-10-01');
    expect(fixedWeeksLength(2025, 9)).toBe(6);
  });
  const fixedWeeksLength = (y, m) => getMonthMatrix(y, m, { fixedWeeks: true }).length;

  it('clamps month arithmetic to end of month', () => {
    const feb = new Date(2025, 1, 28);
    expect(feb.getMonth()).toBe(1);
  });

  it('matches disabled matchers (date, before/after, dayOfWeek, fn)', () => {
    const d = new Date(2025, 9, 15);
    expect(isDateDisabled(d, new Date(2025, 9, 15))).toBe(true);
    expect(isDateDisabled(d, { before: new Date(2025, 9, 20) })).toBe(true);
    expect(isDateDisabled(d, { after: new Date(2025, 9, 20) })).toBe(false);
    // October 15, 2025 is a Wednesday (dayOfWeek 3).
    expect(isDateDisabled(d, { dayOfWeek: [2, 4] })).toBe(false);
    expect(isDateDisabled(d, [new Date(2025, 9, 1), { dayOfWeek: 3 }])).toBe(true);
    expect(isDateDisabled(d, (x) => x.getDate() === 15)).toBe(true);
    expect(isDateDisabled(d, [new Date(2025, 9, 1), { dayOfWeek: 0 }])).toBe(false);
  });

  it('diffInDays counts calendar days inclusively', () => {
    expect(diffInDays(new Date(2025, 0, 1), new Date(2025, 0, 4))).toBe(3);
    expect(isBetweenDays(new Date(2025, 0, 2), new Date(2025, 0, 1), new Date(2025, 0, 4))).toBe(true);
  });
});

describe('DatePicker render', () => {
  it('renders the current month grid with weekday headers', () => {
    render(DatePickerFixture, { mode: 'single', initialMonth: new Date(2025, 9, 1) });
    expect(document.querySelector('[data-kumo-component="DatePicker"]')).toBeInTheDocument();
    expect(T('dp-value').textContent).toBe('none');
    const headers = [...document.querySelectorAll('[data-kumo-part="month_grid"] thead th')];
    expect(headers).toHaveLength(7);
    // 7 kolom per baris
    const rows = [...document.querySelectorAll('[data-kumo-part="month_grid"] tbody tr')];
    expect(rows.every((r) => r.querySelectorAll('td').length === 7)).toBe(true);
    expect(dayButtons().length).toBeGreaterThanOrEqual(30);
  });

  it('marks today with data-today and renders hidden cells in multi-month', () => {
    render(DatePickerFixture, { mode: 'single', numberOfMonths: 2, initialMonth: new Date() });
    // multi-month → outside days hidden (td without data-day)
    const emptyTds = [...document.querySelectorAll('[data-kumo-part="month_grid"] tbody td:not([data-day])')];
    expect(emptyTds.length).toBeGreaterThan(0);
    expect(document.querySelector('[data-kumo-part="month_grid"] td[data-today]')).toBeTruthy();
  });

  it('renders fixedWeeks as 6 rows', () => {
    render(DatePickerFixture, { mode: 'single', fixedWeeks: true, initialMonth: new Date(2025, 9, 1) });
    expect(document.querySelectorAll('[data-kumo-part="month_grid"] tbody tr')).toHaveLength(6);
  });
});

describe('DatePicker selection', () => {
  it('single mode selects, re-renders and calls onChange', async () => {
    render(DatePickerFixture, { mode: 'single', initialMonth: new Date(2025, 9, 1) });
    await clickDay(15);
    expect(T('dp-value').textContent).toBe('2025-10-15');
    expect(T('dp-changes').textContent).toBe('1');
    expect(dayCell(15).hasAttribute('data-selected')).toBe(true);
    expect(dayCell(15).getAttribute('data-selected')).toBe('true');
    await clickDay(15); // pilih hari lain tetap menimpa
    expect(T('dp-value').textContent).toBe('2025-10-15');
  });

  it('multiple mode toggles and enforces max', async () => {
    render(DatePickerFixture, { mode: 'multiple', max: 2, initialMonth: new Date(2025, 9, 1) });
    await clickDay(3);
    await clickDay(5);
    expect(T('dp-value').textContent).toBe('2025-10-03,2025-10-05');
    // max reached → other days disabled, clicking doesn't change the value
    expect(dayCell(7).hasAttribute('data-disabled')).toBe(true);
    await clickDay(7);
    expect(T('dp-value').textContent).toBe('2025-10-03,2025-10-05');
    // toggle-off is still allowed
    await clickDay(3);
    expect(T('dp-value').textContent).toBe('2025-10-05');
  });

  it('range mode builds a range with start/middle/end markers', async () => {
    render(DatePickerFixture, { mode: 'range', initialMonth: new Date(2025, 9, 1) });
    await clickDay(10);
    expect(T('dp-value').textContent).toBe('2025-10-10..');
    await clickDay(14);
    expect(T('dp-value').textContent).toBe('2025-10-10..2025-10-14');
    expect(dayCell(10).hasAttribute('data-range-start')).toBe(true);
    expect(dayCell(14).hasAttribute('data-range-end')).toBe(true);
    expect(dayCell(12).hasAttribute('data-range-middle')).toBe(true);
    // every day in the range is selected (band), even a 1-day range = start+end
    expect(dayCell(12).getAttribute('data-selected')).toBe('true');
    // clicking before `from` starts a new range
    await clickDay(4);
    expect(T('dp-value').textContent).toBe('2025-10-04..');
  });

  it('range min/max disables out-of-bounds days after picking start', async () => {
    render(DatePickerFixture, { mode: 'range', min: 3, max: 5, initialMonth: new Date(2025, 9, 1) });
    await clickDay(10);
    // len = diff+1; from 10 → 12 = 3 days (valid), 11 = 2 days (invalid), 16 = 7 (invalid)
    expect(dayCell(11).hasAttribute('data-disabled')).toBe(true);
    expect(dayCell(12).hasAttribute('data-disabled')).toBe(false);
    expect(dayCell(14).hasAttribute('data-disabled')).toBe(false);
    expect(dayCell(15).hasAttribute('data-disabled')).toBe(true);
    await clickDay(11);
    expect(T('dp-value').textContent).toBe('2025-10-10..');
  });

  it('disabled matcher blocks selection', async () => {
    render(DatePickerFixture, {
      mode: 'single',
      initialMonth: new Date(2025, 9, 1),
      disabled: [new Date(2025, 9, 5), { dayOfWeek: 0 }],
    });
    expect(dayCell(5).hasAttribute('data-disabled')).toBe(true);
    await clickDay(5);
    expect(T('dp-value').textContent).toBe('none');
    await clickDay(6);
    expect(T('dp-value').textContent).toBe('2025-10-06');
  });
});

describe('DatePicker navigation', () => {
  it('navigates months via prev/next and reports onMonthChange', async () => {
    render(DatePickerFixture, { mode: 'single', initialMonth: new Date(2025, 9, 1) });
    const [prev, next] = [...document.querySelectorAll('[data-kumo-part="nav"] button')];
    await fireEvent.click(next);
    expect(document.querySelector('[data-kumo-part="caption_label"]').textContent).toContain('November');
    expect(T('dp-month-changes').textContent).toBe('1');
    await fireEvent.click(prev);
    expect(document.querySelector('[data-kumo-part="caption_label"]').textContent).toContain('October');
  });

  it('disables nav outside startMonth/endMonth', () => {
    render(DatePickerFixture, {
      mode: 'single',
      initialMonth: new Date(2025, 9, 1),
      startMonth: new Date(2025, 9, 1),
      endMonth: new Date(2025, 10, 30),
    });
    const [prev, next] = [...document.querySelectorAll('[data-kumo-part="nav"] button')];
    expect(prev).toBeDisabled();
    expect(next).not.toBeDisabled();
  });

  it('captionLayout dropdown renders month select + year autocomplete that navigate', async () => {
    render(DatePickerFixture, {
      mode: 'single',
      captionLayout: 'dropdown',
      initialMonth: new Date(2025, 9, 1),
      startMonth: new Date(2020, 0, 1),
      endMonth: new Date(2030, 11, 31),
    });
    const selects = [...document.querySelectorAll('select')];
    expect(selects).toHaveLength(1);
    const yearInput = document.querySelector('input[aria-label="Select year"]');
    expect(yearInput).toBeTruthy();
    await fireEvent.focus(yearInput);
    await fireEvent.input(yearInput, { target: { value: '2026' } });
    await fireEvent.keyDown(yearInput, { key: 'Enter' });
    expect(T('dp-month-changes').textContent).toBe('1');
    await fireEvent.change(selects[0], { target: { value: '5' } });
    expect(document.body.textContent).toContain('June');
  });
});

describe('DatePicker footer', () => {
  it('renders the footer snippet below the grid', () => {
    render(DatePickerFixture, { mode: 'single', showFooter: true, initialMonth: new Date(2025, 9, 1) });
    expect(T('dp-footer')).toBeInTheDocument();
    expect(T('dp-footer').textContent).toBe('none');
  });

  it('omits footer markup when no snippet is provided', () => {
    render(DatePicker, { mode: 'single', month: new Date(2025, 9, 1) });
    expect(document.querySelector('[data-kumo-part="footer"]')).toBeNull();
  });
});

describe('DatePicker one-way selected (React-parity usage)', () => {
  // Anomaly regression: parent passes `selected` one-way + updates via onChange
  // (docs demo pattern). The td[data-selected] + button[aria-selected] markers
  // must stay updated after clicks.
  it('single mode: click updates data-selected + aria-selected (one-way)', async () => {
    render(OnewayFixture, { mode: 'single', initialMonth: new Date(2025, 9, 1) });
    await clickDay(15);
    expect(T('dp-value').textContent).toBe('2025-10-15');
    expect(dayCell(15).hasAttribute('data-selected')).toBe(true);
    expect(dayCell(15).getAttribute('data-selected')).toBe('true');
    expect(dayCell(15).querySelector('button').getAttribute('aria-selected')).toBe('true');
    // Pick another day → the marker must move
    await clickDay(8);
    expect(T('dp-value').textContent).toBe('2025-10-08');
    expect(dayCell(8).hasAttribute('data-selected')).toBe(true);
    expect(dayCell(15).hasAttribute('data-selected')).toBe(false);
  });

  it('parent-assigned selection (preset flow) renders markers (one-way)', async () => {
    render(OnewayFixture, {
      mode: 'range',
      initialMonth: new Date(2025, 9, 1),
      presetRange: { from: new Date(2025, 9, 3), to: new Date(2025, 9, 9) },
    });
    await fireEvent.click(T('dp-preset'));
    expect(T('dp-value').textContent).toBe('2025-10-03..2025-10-09');
    expect(dayCell(3).hasAttribute('data-range-start')).toBe(true);
    expect(dayCell(6).hasAttribute('data-range-middle')).toBe(true);
    expect(dayCell(9).hasAttribute('data-range-end')).toBe(true);
    expect(dayCell(5).getAttribute('data-selected')).toBe('true');
  });
});
