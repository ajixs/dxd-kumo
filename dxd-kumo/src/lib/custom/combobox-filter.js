// combobox-filter.js — parity upstream `Combobox.useFilter()` (Base UI).
// Upstream: filtering case- AND accent-insensitive by default (Intl.Collator
// under the hood). Implementasi port memakai normalisasi NFD + strip diakritik
// lalu lowercase, yang setara untuk pencarian substring.
//
// Catatan: dipakai juga sebagai default filter root, jadi item berbentuk
// string maupun object { value, label } sama-sama didukung.

function stripDiacritics(input) {
  return String(input ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** Case- and accent-insensitive substring match. */
export function contains(value, query) {
  if (query === undefined || query === null || query === '') return true;
  return stripDiacritics(value).includes(stripDiacritics(query));
}

/** Case- and accent-insensitive prefix match. */
export function startsWith(value, query) {
  if (query === undefined || query === null || query === '') return true;
  return stripDiacritics(value).startsWith(stripDiacritics(query));
}

/** Case- and accent-insensitive suffix match. */
export function endsWith(value, query) {
  if (query === undefined || query === null || query === '') return true;
  return stripDiacritics(value).endsWith(stripDiacritics(query));
}

/**
 * Parity `Combobox.useFilter()`: returns matchers preserving the built-in
 * accent-insensitive behavior, for custom filters on object properties.
 *
 * @example
 *   const { contains } = Combobox.useFilter();
 *   <Combobox filter={(item, q) => contains(item.label, q)} />
 */
export function useFilter() {
  return { contains, startsWith, endsWith };
}
