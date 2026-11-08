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
    // 1:1 dengan `popupBaseClassName` upstream (popover.tsx:184).
    // `relative` dibutuhkan arrow untuk menempel di tepi popup.
    'relative flex flex-col rounded-lg bg-kumo-base px-4 py-3 text-sm text-kumo-default',
    'shadow-md outline outline-kumo-line kumo-popover-popup',
    // Base UI memakai `origin-(--transform-origin)`;
    // bits-ui mengekspos var yang sama sebagai `--bits-floating-transform-origin`.
    'origin-[var(--bits-floating-transform-origin)]',
    'transition-[transform,scale,opacity] duration-150',
    'data-starting-style:scale-90 data-starting-style:opacity-0',
    'data-ending-style:scale-90 data-ending-style:opacity-0',
    'data-instant:duration-0',
    resolveVariant(KUMO_POPOVER_VARIANTS.side, side, KUMO_POPOVER_DEFAULT_VARIANTS.side).classes,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Styling untuk `Popover.Content` (deprecated compound). 1:1 dengan upstream
 * `PopoverContent` yang memakai animasi *opacity-only* — tanpa transform/scale
 * seperti `Popover.Popup` (popover.tsx L360-366).
 */
export function popoverContentVariants({
  side = KUMO_POPOVER_DEFAULT_VARIANTS.side,
} = {}) {
  return [
    // 1:1 dengan `popupBaseClassName` upstream (popover.tsx:184).
    // `relative` dibutuhkan arrow untuk menempel di tepi popup.
    'relative flex flex-col rounded-lg bg-kumo-base px-4 py-3 text-sm text-kumo-default',
    'shadow-md outline outline-kumo-line kumo-popover-popup',
    'origin-[var(--bits-floating-transform-origin)]',
    'transition-opacity duration-150',
    'data-starting-style:opacity-0',
    'data-ending-style:opacity-0',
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
