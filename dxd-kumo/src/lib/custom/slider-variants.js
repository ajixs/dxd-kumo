// Slider variants — 1:1 dari slider.tsx (size: sm|base).
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_SLIDER_VARIANTS = {
  size: {
    sm: {
      classes: 'h-1.5',
      description: 'Small slider (track 6px, thumb 14px) untuk dense layout',
    },
    base: {
      classes: 'h-2',
      description: 'Default slider (track 8px, thumb 16px)',
    },
  },
};

export const KUMO_SLIDER_DEFAULT_VARIANTS = {
  size: 'base',
};

/** Return { track, thumb } class strings dari size variant. */
export function sliderVariants({ size = KUMO_SLIDER_DEFAULT_VARIANTS.size } = {}) {
  const track = resolveVariant(KUMO_SLIDER_VARIANTS.size, size, KUMO_SLIDER_DEFAULT_VARIANTS.size).classes;
  const thumb = size === 'sm' ? 'size-3.5' : 'size-4';
  return { track, thumb };
}
