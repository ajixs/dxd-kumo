import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Empty state size variant definitions mapping sizes to their Tailwind classes. */
export const KUMO_EMPTY_VARIANTS = {
  size: {
    sm: {
      classes: 'px-6 py-8 gap-4',
      description: 'Compact empty state for smaller containers',
    },
    base: {
      classes: 'px-10 py-16 gap-6',
      description: 'Default empty state size',
    },
    lg: {
      classes: 'px-12 py-20 gap-8',
      description: 'Large empty state for prominent placement',
    },
  },
};

export const KUMO_EMPTY_DEFAULT_VARIANTS = {
  size: 'base',
};

export function emptyVariants({
  size = KUMO_EMPTY_DEFAULT_VARIANTS.size,
} = {}) {
  return cn(
    'flex w-full flex-col items-center rounded-xl border border-kumo-fill bg-kumo-control text-kumo-default',
    resolveVariant(
      KUMO_EMPTY_VARIANTS.size,
      size,
      KUMO_EMPTY_DEFAULT_VARIANTS.size,
    ).classes,
  );
}
