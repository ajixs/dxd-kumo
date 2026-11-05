/**
 * Tabs variant definitions — 1:1 dengan `tabs.tsx` upstream.
 *
 * `tabsVariants()` mengembalikan satu objek berisi class string per bagian
 * (root / bg / list / tab / indicator / overflowControl) supaya tiap
 * bagian bisa digabung `cn()` dengan class pemanggil.
 */

/** @type {const} */
export const KUMO_TABS_VARIANTS = {
  variant: ['segmented', 'underline'],
  size: ['base', 'sm'],
};

/** @type {const} */
export const KUMO_TABS_DEFAULT_VARIANTS = {
  variant: 'segmented',
  size: 'base',
};

const includes = (list, value, fallback) =>
  (Array.isArray(list) ? list.includes(value) : Object.hasOwn(list, value))
    ? value
    : fallback;

/**
 * Resolve all part classes for the given variant/size.
 *
 * @param {object} [options]
 * @param {keyof typeof KUMO_TABS_VARIANTS.variant} [options.variant]
 * @param {keyof typeof KUMO_TABS_VARIANTS.size} [options.size]
 * @returns {{ root: string, bg: string, list: string, tab: string, indicator: string }}
 */
export function tabsVariants({
  variant = KUMO_TABS_DEFAULT_VARIANTS.variant,
  size = KUMO_TABS_DEFAULT_VARIANTS.size,
} = {}) {
  const v = includes(KUMO_TABS_VARIANTS.variant, variant, KUMO_TABS_DEFAULT_VARIANTS.variant);
  const s = includes(KUMO_TABS_VARIANTS.size, size, KUMO_TABS_DEFAULT_VARIANTS.size);

  const isSegmented = v === 'segmented';
  const isUnderline = v === 'underline';
  const isSm = s === 'sm';

  const root = [
    'relative isolate min-w-0 font-medium',
    isSegmented ? (isSm ? 'rounded-md' : 'rounded-lg') + ' ring ring-kumo-hairline/70' : '',
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  const bg = isSegmented
    ? [
        'absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 rounded-lg bg-kumo-recessed',
        isSm ? 'h-6.5' : 'h-9',
      ].join(' ')
    : '';

  const list = [
    'kumo-tabs-list relative flex min-w-0 shrink scroll-px-(--scroll-fade-width) items-stretch overflow-x-auto overflow-y-hidden [--scroll-fade-width:3rem]',
    isSegmented && 'rounded-lg bg-kumo-recessed px-0.5',
    isSegmented && (isSm ? 'h-6.5 rounded-md' : 'h-9'),
    isUnderline && 'gap-4 border-b border-kumo-hairline pb-2',
    isUnderline && (isSm ? 'h-6.5' : 'h-7.5'),
  ]
    .filter(Boolean)
    .join(' ');

  const tab = [
    'relative z-2 flex items-center rounded bg-transparent whitespace-nowrap focus:ring-kumo-focus/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand forced-colors:focus-visible:-outline-offset-2',
    isSm ? 'text-xs' : 'text-base',
    isSegmented &&
      'my-0.5 text-kumo-subtle hover:text-kumo-default focus-visible:ring-inset aria-selected:text-kumo-default',
    isSegmented && (isSm ? 'rounded-sm px-2' : 'rounded-md px-2.5'),
    isUnderline &&
      'text-kumo-subtle hover:bg-kumo-tint hover:text-kumo-default aria-selected:font-medium aria-selected:text-kumo-default aria-selected:hover:bg-kumo-tint',
    isUnderline && (isSm ? 'px-1.5 py-2.5' : 'px-2 py-3'),
  ]
    .filter(Boolean)
    .join(' ');

  const indicator = [
    'absolute left-0 z-1',
    'w-(--active-tab-width) translate-x-(--active-tab-left) transition-all duration-200',
    isSegmented &&
      [
        'top-(--active-tab-top) h-(--active-tab-height) bg-kumo-base shadow-sm ring ring-kumo-line',
        isSm ? 'rounded' : 'rounded-md',
      ].join(' '),
    isUnderline && 'bottom-0 h-0.5 bg-kumo-brand',
  ]
    .filter(Boolean)
    .join(' ');

  return { root, bg, list, tab, indicator };
}

/**
 * Verify that `variant`/`size` are valid tabs variant tokens.
 * @param {string} [variant]
 * @param {string} [size]
 * @returns {boolean}
 */
export function isTabsVariant(variant, size) {
  const vOk = variant === undefined || KUMO_TABS_VARIANTS.variant.includes(variant);
  const sOk = size === undefined || KUMO_TABS_VARIANTS.size.includes(size);
  return vOk && sOk;
}
