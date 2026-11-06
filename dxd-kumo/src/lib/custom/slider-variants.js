// Slider variants — 1:1 dari slider.tsx (size: sm|base).
// Upstream live DOM:
//   root wrapper  : flex flex-col gap-2 data-disabled:opacity-50 (+ w-72 utk single default)
//   shell (base)  : bg-kumo-recessed p-[3px] ring ring-kumo-line h-8 rounded-lg
//   shell (sm)    : sama tapi h-6 + rounded
//   thumb         : group h-full w-4 (14px utk sm) rounded-md/md
//   indicator     : box-content! bg-kumo-overlay shadow-sm ring ring-kumo-line
//   value badge   : rounded bg-kumo-contrast px-1.5 font-medium text-kumo-inverse text-sm
//                   (posisi di bawah thumb, mt-[11px])
//   min/max labels: flex justify-between text-kumo-subtle tabular-nums text-sm
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_SLIDER_VARIANTS = {
  size: {
    sm: {
      // shell h-6, track lebih tipis (thumb 14px = w-3.5)
      classes: 'h-6 rounded',
      description: 'Small slider untuk dense layout',
    },
    base: {
      // shell h-8, rounded-lg
      classes: 'h-8 rounded-lg',
      description: 'Default slider size',
    },
  },
};

export const KUMO_SLIDER_DEFAULT_VARIANTS = {
  size: 'base',
};

/** Return { shell, thumb } class strings dari size variant. */
export function sliderVariants({ size = KUMO_SLIDER_DEFAULT_VARIANTS.size } = {}) {
  const v = resolveVariant(KUMO_SLIDER_VARIANTS.size, size, KUMO_SLIDER_DEFAULT_VARIANTS.size);
  const thumb = size === 'sm' ? 'w-3.5 rounded' : 'w-4 rounded-md';
  return { shell: v.classes, thumb };
}
