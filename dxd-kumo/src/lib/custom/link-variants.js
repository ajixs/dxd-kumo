import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Link variant definitions mapping variant names to their Tailwind classes. */
export const KUMO_LINK_VARIANTS = {
  variant: {
    inline: {
      // text-kumo-link provides defensive color that won't be overridden by global `a` styles
      classes:
        'text-kumo-link underline underline-offset-[0.15em] decoration-[0.0625em] link-current transition-colors',
      description: 'Inline text link that flows with content',
    },
    current: {
      classes:
        'text-current underline underline-offset-[0.15em] decoration-[0.0625em] link-current transition-colors',
      description: 'Link that inherits color from parent text',
    },
    plain: {
      // text-kumo-link provides defensive color that won't be overridden by global `a` styles
      classes: 'text-kumo-link hover:text-kumo-link/70 transition-colors',
      description: 'Link without underline decoration',
    },
  },
};

export const KUMO_LINK_DEFAULT_VARIANTS = {
  variant: 'inline',
};

/** @typedef {'inline' | 'current' | 'plain'} KumoLinkVariant */

export function linkVariants({
  variant = KUMO_LINK_DEFAULT_VARIANTS.variant,
} = {}) {
  return cn(
    resolveVariant(
      KUMO_LINK_VARIANTS.variant,
      variant,
      KUMO_LINK_DEFAULT_VARIANTS.variant,
    ).classes,
  );
}
