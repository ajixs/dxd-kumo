// Port of upstream packages/kumo-docs-astro/src/lib/use-is-dark-mode.ts.
//
// Upstream's `useIsDarkMode()` is a React hook: it reads the current theme, then
// subscribes to `data-mode` / `class` mutations on <html> and to the
// `prefers-color-scheme` media query. In Svelte the same thing is a rune-backed
// state plus one $effect that wires the observers, so any component that reads
// `isDark` re-renders when the theme changes.
//
// The docs GUI sets `document.documentElement.dataset.mode` (see App.svelte),
// which is exactly the attribute upstream watches first.

/** Current theme, resolved in the same priority order as upstream `getIsDark`. */
export function getIsDark() {
  if (typeof document === 'undefined') return false;

  const root = document.documentElement;

  const mode = root.getAttribute('data-mode');
  if (mode === 'dark') return true;
  if (mode === 'light') return false;

  if (root.classList.contains('dark')) return true;
  if (root.classList.contains('light')) return false;

  return globalThis.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? false;
}

/**
 * Reactive `isDark` for Svelte components. Call once per component instance.
 *
 * Returns a getter, not a snapshot: reading `isDarkMode()` inside `$derived`,
 * `$effect`, or template markup is what registers the dependency. Returning the
 * plain boolean would freeze the value at call time, so a theme toggle would
 * never reach the caller.
 *
 * @returns {() => boolean} getter that reads `true` while the docs GUI is dark.
 *
 * @example
 * ```svelte
 * const isDarkMode = useIsDarkMode();
 * const color = $derived(ChartPalette.semantic('Neutral', isDarkMode()));
 * ```
 */
export function useIsDarkMode() {
  let isDark = $state(getIsDark());

  $effect(() => {
    // `prefers-color-scheme` is not the only trigger, so both paths share one
    // update function exactly like upstream does.
    const update = () => {
      isDark = getIsDark();
    };

    update();

    const mediaQuery =
      typeof globalThis.matchMedia === 'function'
        ? globalThis.matchMedia('(prefers-color-scheme: dark)')
        : null;

    // `data-mode` covers the docs toggle; `class` covers consumers that drive
    // Tailwind's `dark` class instead.
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode', 'class'],
    });

    mediaQuery?.addEventListener('change', update);

    return () => {
      mediaQuery?.removeEventListener('change', update);
      observer.disconnect();
    };
  });

  return () => isDark;
}
