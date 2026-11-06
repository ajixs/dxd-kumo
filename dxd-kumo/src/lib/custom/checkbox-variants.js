// Checkbox variant definitions — 1:1 port of upstream
// `packages/kumo/src/components/checkbox/checkbox.tsx` (KUMO_CHECKBOX_VARIANTS).
//
// Two axes:
//   variant    — default | error    (ring colour / focus state of the checkbox)
//   appearance — default | card     (presentation of the group/items)
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Checkbox variant definitions mapping variant names to their Tailwind classes. */
export const KUMO_CHECKBOX_VARIANTS = {
  variant: {
    default: {
      classes:
        '[&:focus-within>span]:ring-kumo-focus [&:hover>span]:ring-kumo-hairline',
      description: 'Default checkbox appearance',
    },
    error: {
      classes: '[&>span]:ring-kumo-danger',
      description: 'Error state for validation failures',
    },
  },
  appearance: {
    default: {
      classes: '',
      description: 'Standard inline checkbox item',
    },
    card: {
      classes:
        'rounded-lg border border-kumo-hairline bg-kumo-base p-3 hover:not-has-data-checked:bg-kumo-elevated has-data-checked:border-kumo-interact has-data-checked:bg-kumo-tint',
      description:
        'Choice card appearance with border, padding, and highlighted selection state',
    },
  },
};

export const KUMO_CHECKBOX_DEFAULT_VARIANTS = {
  variant: 'default',
  appearance: 'default',
};

/** Resolve the merged variant + appearance classes (upstream `checkboxVariants`). */
export function checkboxVariants({
  variant = KUMO_CHECKBOX_DEFAULT_VARIANTS.variant,
  appearance = KUMO_CHECKBOX_DEFAULT_VARIANTS.appearance,
} = {}) {
  return cn(
    resolveVariant(
      KUMO_CHECKBOX_VARIANTS.variant,
      variant,
      KUMO_CHECKBOX_DEFAULT_VARIANTS.variant,
    ).classes,
    resolveVariant(
      KUMO_CHECKBOX_VARIANTS.appearance,
      appearance,
      KUMO_CHECKBOX_DEFAULT_VARIANTS.appearance,
    ).classes,
  );
}

/** Context key shared by Checkbox.Group, Checkbox.Item and Checkbox.Legend. */
export const CHECKBOX_CONTEXT_KEY = Symbol('kumo-checkbox');
