// Slider variants — 1:1 from slider.tsx (size: sm|base).
// Upstream live DOM (kumo-ui.com/components/slider, measured Nov 6 2026):
//   root wrapper  : flex flex-col gap-2 data-disabled:opacity-50 (+ w-72 utk single default)
//   shell (base)  : bg-kumo-recessed p-[3px] ring ring-kumo-line h-8 rounded-lg
//   shell (sm)    : bg-kumo-recessed p-[3px] ring ring-kumo-line h-6 rounded-md
//   thumb (base)  : group h-full w-4 rounded-md
//   thumb (sm)    : group h-full w-4 rounded
//   indicator     : box-content! bg-kumo-overlay shadow-sm ring ring-kumo-line
//                   base -> rounded-md, sm -> rounded   (radius follows size)
//   value badge   : rounded bg-kumo-contrast px-1.5 font-medium text-kumo-inverse text-sm
//                   (positioned below the thumb, mt-[11px])
//   min/max labels: flex justify-between text-kumo-subtle tabular-nums text-sm
//
// Note: the sm thumb is STILL w-4 (16px) upstream — not w-3.5. Only the
// shell height shrinks (24px), so the thumb with h-full = 18px.
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_SLIDER_VARIANTS = {
  size: {
    sm: {
      // shell h-6 (24px), rounded-md (6px)
      classes: 'h-6 rounded-md',
      description: 'Small slider untuk dense layout',
    },
    base: {
      // shell h-8 (32px), rounded-lg (8px)
      classes: 'h-8 rounded-lg',
      description: 'Default slider size',
    },
  },
};

export const KUMO_SLIDER_DEFAULT_VARIANTS = {
  size: 'base',
};

/** Return the shell (track) class string for a size variant (upstream parity). */
export function sliderVariants({ size = KUMO_SLIDER_DEFAULT_VARIANTS.size } = {}) {
  const v = resolveVariant(KUMO_SLIDER_VARIANTS.size, size, KUMO_SLIDER_DEFAULT_VARIANTS.size);
  return cn(
    'bg-kumo-recessed p-[3px] ring ring-kumo-line',
    v.classes,
  );
}

/** Radius for the thumb/indicator hands, small vs default. */
export function sliderInnerRadius(size) {
  return size === 'sm' ? 'rounded' : 'rounded-md';
}
