// date-utils — pure date helpers for the DatePicker engine.
//
// Menggantikan dependensi `react-day-picker` + `date-fns` upstream dengan
// helper vanilla yang scope-nya dibatasi pada API yang dipakai DatePicker:
// grid bulan, perbandingan tanggal, dan matcher `disabled`.

/** Normalisasi ke awal hari (00:00:00.000) — time zone tetap lokal. */
export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Tanggal + n bulan (clamp ke akhir bulan: 31 Jan + 1 bulan → 28/29 Feb). */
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

/** Selisih hari kalender (b - a), abaikan waktu. */
export function diffInDays(a, b) {
  const utc = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(b) - utc(a)) / 86_400_000);
}

/** true jika tanggal sama (abaikan waktu). */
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
 * Matriks 6 kolom × N minggu berisi `Date` untuk satu bulan.
 * Baris selalu dimulai pada `weekStartsOn` (0 = Minggu).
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
 * Matcher `disabled` ala react-day-picker (subset yang dipakai Kumo):
 * Date, { before }, { after }, { dayOfWeek }, fungsi (date) => boolean,
 * atau array dari semuanya.
 */
export function isDateDisabled(date, matchers) {
  if (matchers == null) return false;
  return asArray(matchers).some((m) => {
    if (m == null) return false;
    if (typeof m === 'function') return !!m(date);
    if (m instanceof Date) return isSameDay(m, date);
    // `before`: tanggal SEBELUM matcher disabled → date < m.before.
    if (m.before && diffInDays(m.before, date) < 0) return true;
    // `after`: tanggal SETELAH matcher disabled → date > m.after.
    if (m.after && diffInDays(m.after, date) > 0) return true;
    if (m.dayOfWeek != null) {
      return asArray(m.dayOfWeek).some((dw) => dw === date.getDay());
    }
    return false;
  });
}

/** true jika date ∈ [from, to] inklusif (abaikan waktu). */
export function isBetweenDays(date, from, to) {
  const d = startOfDay(date);
  return d >= startOfDay(from) && d <= startOfDay(to);
}

/** Daftar tahun yang valid antara startMonth dan endMonth. */
export function yearsBetween(startMonth, endMonth, fallbackYear) {
  const start = startMonth ? startMonth.getFullYear() : fallbackYear - 10;
  const end = endMonth ? endMonth.getFullYear() : fallbackYear + 10;
  const years = [];
  for (let y = Math.min(start, end); y <= Math.max(start, end); y++) years.push(y);
  return years;
}
