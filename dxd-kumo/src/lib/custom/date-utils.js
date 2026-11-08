// date-utils — pure date helpers for the DatePicker engine.
//
// Replaces the upstream `react-day-picker` + `date-fns` dependencies with
// vanilla helpers scoped to the API the DatePicker uses:
// month grid, date comparison, and the `disabled` matcher.

/** Normalize to the start of the day (00:00:00.000) — time zone stays local. */
export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Date + n months (clamped to end of month: Jan 31 + 1 month → Feb 28/29). */
export function addMonths(date, n) {
  const d = startOfDay(date);
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, daysInMonth));
  return d;
}

export function addDays(date, n) {
  const d = startOfDay(date);
  d.setDate(d.getDate() + n);
  return d;
}

/** Calendar day difference (b - a), ignoring time. */
export function diffInDays(a, b) {
  const utc = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(b) - utc(a)) / 86_400_000);
}

/** true if the dates are equal (ignoring time). */
export function isSameDay(a, b) {
  return (
    a != null &&
    b != null &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
  * A 6-column × N-week matrix of `Date`s for one month.
  * Rows always start on `weekStartsOn` (0 = Sunday).
 */
export function getMonthMatrix(year, month, { weekStartsOn = 0, fixedWeeks = false } = {}) {
  const first = new Date(year, month, 1);
  const shift = (first.getDay() - weekStartsOn + 7) % 7;
  const start = new Date(year, month, 1 - shift);
  const rows = fixedWeeks ? 6 : Math.ceil((shift + new Date(year, month + 1, 0).getDate()) / 7);
  const weeks = [];
  const cursor = new Date(start);
  for (let w = 0; w < rows; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      week.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
  }
  return weeks;
}

const asArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

/**
  * react-day-picker-style `disabled` matcher (the subset Kumo uses):
 * Date, { before }, { after }, { dayOfWeek }, fungsi (date) => boolean,
  * or an array of any of them.
 */
export function isDateDisabled(date, matchers) {
  if (matchers == null) return false;
  return asArray(matchers).some((m) => {
    if (m == null) return false;
    if (typeof m === 'function') return !!m(date);
    if (m instanceof Date) return isSameDay(m, date);
    // `before`: date BEFORE the disabled matcher → date < m.before.
    if (m.before && diffInDays(m.before, date) < 0) return true;
    // `after`: date AFTER the disabled matcher → date > m.after.
    if (m.after && diffInDays(m.after, date) > 0) return true;
    if (m.dayOfWeek != null) {
      return asArray(m.dayOfWeek).some((dw) => dw === date.getDay());
    }
    return false;
  });
}

/** true if date ∈ [from, to] inclusive (ignoring time). */
export function isBetweenDays(date, from, to) {
  const d = startOfDay(date);
  return d >= startOfDay(from) && d <= startOfDay(to);
}

/** Valid years between startMonth and endMonth. */
export function yearsBetween(startMonth, endMonth, fallbackYear) {
  const start = startMonth ? startMonth.getFullYear() : fallbackYear - 10;
  const end = endMonth ? endMonth.getFullYear() : fallbackYear + 10;
  const years = [];
  for (let y = Math.min(start, end); y <= Math.max(start, end); y++) years.push(y);
  return years;
}
