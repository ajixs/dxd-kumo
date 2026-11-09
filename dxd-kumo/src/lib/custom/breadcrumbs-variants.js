// Breadcrumbs size variant definitions — 1:1 port of upstream
// packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Breadcrumbs size variant definitions. */
export const KUMO_BREADCRUMBS_VARIANTS = {
  size: {
    sm: {
      classes: 'text-sm h-10 gap-0.5',
      description: 'Compact breadcrumbs for dense UIs',
    },
    base: {
      classes: 'text-base h-12 gap-1',
      description: 'Default breadcrumbs size',
    },
  },
};

export const KUMO_BREADCRUMBS_DEFAULT_VARIANTS = {
  size: 'base',
};

/**
 * @typedef {'sm' | 'base'} KumoBreadcrumbsSize
 */

/**
 * Build the root class list for the breadcrumbs `<nav>`.
 * @param {{ size?: KumoBreadcrumbsSize }} [props]
 */
export function breadcrumbsVariants({ size = KUMO_BREADCRUMBS_DEFAULT_VARIANTS.size } = {}) {
  return cn(
    'group mr-4 flex min-w-0 grow items-center overflow-hidden whitespace-nowrap',
    resolveVariant(
      KUMO_BREADCRUMBS_VARIANTS.size,
      size,
      KUMO_BREADCRUMBS_DEFAULT_VARIANTS.size
    ).classes
  );
}
