import { resolveVariant } from '../../utils/resolve-variant.js';

/** @type {const} */
export const KUMO_POPOVER_VARIANTS = {
  side: {
    top: { classes: '', description: 'Popover appears above the trigger' },
    bottom: { classes: '', description: 'Popover appears below the trigger' },
    left: { classes: '', description: 'Popover appears to the left of the trigger' },
    right: { classes: '', description: 'Popover appears to the right of the trigger' },
  },
};

/** @type {const} */
export const KUMO_POPOVER_DEFAULT_VARIANTS = {
  side: 'bottom',
};

/**
 * Resolve the base kumo popup styling + the side variant.
 *
 * Returns one space-separated Tailwind string you can spread onto the popup
 * surface with `cn()`, e.g.:
 *
 * ```svelte
 * <Popover.Positioner>
 *   <div class={popupClasses}>...</div>
 * </Popover.Positioner>
 * ```
 *
 * @param {object} [options]
 * @param {KumoPopoverSide} [options.side]
 * @param {PopperAlign} [options.align]
 * @param {number} [options.sideOffset]
 * @param {number} [options.alignOffset]
 */
export function popoverVariants({
  side = KUMO_POPOVER_DEFAULT_VARIANTS.side,
  align = 'center',
  sideOffset = 8,
  alignOffset = 0,
} = {}) {
  return [
    'flex origin-[var(--bits-floating-transform-origin)] flex-col rounded-lg bg-kumo-base px-4 py-3 text-sm text-kumo-default',
    'shadow-lg ring ring-kumo-line outline-hidden',
    'transition-[transform,scale,opacity] duration-150 motion-reduce:transition-none',
    'data-starting-style:scale-90 data-starting-style:opacity-0',
    'data-ending-style:scale-90 data-ending-style:opacity-0',
    'data-instant:duration-0',
    resolveVariant(KUMO_POPOVER_VARIANTS.side, side, KUMO_POPOVER_DEFAULT_VARIANTS.side).classes,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Verify that `popoverVariants('<side>')` is a valid data-side token.
 * @param {string} side
 * @returns {boolean}
 */
export function isPopoverSide(side) {
  return Object.hasOwn(KUMO_POPOVER_VARIANTS.side, side);
}
