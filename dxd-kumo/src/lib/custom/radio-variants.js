// Radio variant definitions — 1:1 port of upstream
// `packages/kumo/src/components/radio/radio.tsx` (KUMO_RADIO_VARIANTS).
//
// Two axes:
//   variant   — default | error      (ring colour of the radio control)
//   appearance — default | card | segmented  (presentation of the group/items)
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

/** Radio variant definitions mapping variant names to their Tailwind classes. */
export const KUMO_RADIO_VARIANTS = {
  variant: {
    default: {
      classes: 'ring-kumo-hairline',
      description: 'Default radio appearance',
    },
    error: {
      classes: 'ring-kumo-danger',
      description: 'Error state for validation failures',
    },
  },
  appearance: {
    default: {
      classes: '',
      description: 'Standard inline radio item',
    },
    card: {
      classes:
        'rounded-lg border border-kumo-hairline bg-kumo-base p-3 hover:not-has-data-checked:bg-kumo-elevated has-data-checked:border-kumo-interact has-data-checked:bg-kumo-tint',
      description: 'Choice card appearance with border, padding, and highlighted selection state',
    },
    segmented: {
      classes:
        'group relative z-0 my-0 mr-0 -ml-px first:ml-0 inline-flex h-8.5 shrink-0 cursor-pointer items-center border-r last:border-r-0 border-kumo-line/60 bg-transparent px-3 first:pl-2.75 last:pr-2.75 first:rounded-l-lg last:rounded-r-lg text-sm font-medium whitespace-nowrap text-kumo-default select-none has-data-checked:text-kumo-inverse has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-kumo-brand before:absolute before:-z-10 before:left-0 first:before:-left-px before:-right-px before:-inset-y-px first:before:rounded-l-[9px] last:before:rounded-r-[9px] hover:not-has-data-disabled:not-has-data-checked:before:bg-kumo-contrast/7 has-data-checked:before:bg-kumo-contrast',
      description: 'Compact grouped-button appearance for short, mutually exclusive options',
    },
  },
};

export const KUMO_RADIO_DEFAULT_VARIANTS = {
  variant: 'default',
  appearance: 'default',
};

/** Resolve the merged variant + appearance classes (upstream `radioVariants`). */
export function radioVariants({
  variant = KUMO_RADIO_DEFAULT_VARIANTS.variant,
  appearance = KUMO_RADIO_DEFAULT_VARIANTS.appearance,
} = {}) {
  return cn(
    resolveVariant(KUMO_RADIO_VARIANTS.variant, variant, KUMO_RADIO_DEFAULT_VARIANTS.variant).classes,
    resolveVariant(KUMO_RADIO_VARIANTS.appearance, appearance, KUMO_RADIO_DEFAULT_VARIANTS.appearance)
      .classes,
  );
}

/** Context key shared by Radio.Group, Radio.Item and Radio.Legend. */
export const RADIO_CONTEXT_KEY = Symbol('kumo-radio');
