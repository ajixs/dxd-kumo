/**
 * Does the user prefer reduced motion?
 *
 * Every call site used to inline this as
 * `typeof window !== 'undefined' && window.matchMedia(...).matches`, which is
 * wrong in any environment where `window` exists but `matchMedia` does not —
 * jsdom is exactly that. The component then threw before it could render, and
 * the docs page for it could not be tested at all.
 *
 * One helper so the guard cannot be half-written again.
 *
 * @param {string} query A media query, e.g. '(prefers-reduced-motion: reduce)'.
 * @returns {boolean} False when there is no window, no matchMedia, or no match.
 */
export function prefersMediaQuery(query) {
  if (typeof window === 'undefined') return false;
  if (typeof window.matchMedia !== 'function') return false;
  return window.matchMedia(query).matches;
}

/** Shorthand for the animation checks used across the sidebar components. */
export function prefersReducedMotion() {
  return prefersMediaQuery('(prefers-reduced-motion: reduce)');
}
