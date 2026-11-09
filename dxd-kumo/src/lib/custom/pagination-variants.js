// Port of Kumo pagination variant definitions
// (upstream: pagination/pagination.tsx — KUMO_PAGINATION_VARIANTS +
// paginationVariants + i18n defaults).
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const DEFAULT_PAGE_SIZE_OPTIONS = [25, 50, 100, 250];

// Svelte context key shared by the Pagination compound parts.
export const PAGINATION_CONTEXT_KEY = 'kumo-pagination';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
export { clamp };

/**
 * Labels for internationalization of the Pagination component.
 * All labels have English defaults and can be overridden for other locales.
 *
 * Note: To customize the "Showing X-Y of Z" text, use the `render` prop
 * on `Pagination.Info` instead. To customize the "Per page:" label, use the
 * `label` prop on `Pagination.PageSize`.
 */
export const DEFAULT_LABELS = {
  navigation: 'Pagination',
  firstPage: 'First page',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  lastPage: 'Last page',
  pageNumber: 'Page number',
  pageSize: 'Page size',
};

/** Pagination controls variant definitions. */
export const KUMO_PAGINATION_VARIANTS = {
  controls: {
    full: {
      classes: '',
      description:
        'Full pagination controls with first, previous, page input, next, and last buttons',
    },
    simple: {
      classes: '',
      description:
        'Simple pagination controls with only previous and next buttons',
    },
  },
};

export const KUMO_PAGINATION_DEFAULT_VARIANTS = {
  controls: 'full',
};

/**
 * Compose the pagination container classes.
 * (Mirrors upstream `paginationVariants`.)
 */
export function paginationVariants(
  { controls = KUMO_PAGINATION_DEFAULT_VARIANTS.controls } = {},
) {
  return cn(
    'flex items-center justify-between gap-2',
    resolveVariant(
      KUMO_PAGINATION_VARIANTS.controls,
      controls,
      KUMO_PAGINATION_DEFAULT_VARIANTS.controls,
    ).classes,
  );
}
