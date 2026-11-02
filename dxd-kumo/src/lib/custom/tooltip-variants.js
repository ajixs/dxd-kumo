import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_TOOLTIP_VARIANTS = {
  side: {
    top: { classes: '', description: 'Tooltip appears above the trigger' },
    bottom: { classes: '', description: 'Tooltip appears below the trigger' },
    left: { classes: '', description: 'Tooltip appears to the left of the trigger' },
    right: { classes: '', description: 'Tooltip appears to the right of the trigger' }
  }
};
export const KUMO_TOOLTIP_DEFAULT_VARIANTS = { side: 'top' };

export function tooltipVariants({ side = KUMO_TOOLTIP_DEFAULT_VARIANTS.side } = {}) {
  return [
    'flex origin-[var(--transform-origin)] flex-col rounded-md bg-kumo-base px-2.5 py-1.5 text-sm text-kumo-default',
    'shadow-md outline-1 outline-kumo-line',
    resolveVariant(KUMO_TOOLTIP_VARIANTS.side, side, KUMO_TOOLTIP_DEFAULT_VARIANTS.side).classes
  ]
    .filter(Boolean)
    .join(' ');
}
