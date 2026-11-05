/**
 * Submenu offset helpers for `DropdownMenu.SubContent`.
 *
 * The Kumo (and Base UI's submenu) pattern treats offsets as a function of the
 * resolved popup side: block sides (top/bottom) sit at the main-axis spacing of
 * a top-level menu, while inline sides (left/right) overlap the parent menu a
 * little and cancel its padding so the first row aligns with its trigger.
 *
 * Bits UI's `<SubContent>` only accepts numeric `sideOffset`/`alignOffset` and
 * exposes the resolved placement as `data-side` on the content element, so this
 * file resolves those functions into numbers.
 */

/** `top` and `bottom` are the block axes of an LTR layout. */
export function isBlockSide(side) {
  return side === 'top' || side === 'bottom';
}

/** Approximate the Kumo popup `p-1.5` padding, 6px. */
export const POPUP_PADDING = 6;

/**
 * Resolve numeric offsets for a raw `data-side` value exposed by the primitive.
 *
 * Side `top`/`bottom` (block) snaps back to the top-level menu spacing of 8px;
 * the `left`/`right` (inline) case keeps the tight 2px overlap and cancels 6px
 * of popup padding so the first item lines up with its trigger. `undefined` (no
 * placement yet) defaults to the inline pair, which is the primitive's own
 * default reference and the tightest conservative fallback.
 */
export function offsetsForSide(side) {
  const block = isBlockSide(side);
  return { sideOffset: block ? 8 : 2, alignOffset: block ? 0 : -POPUP_PADDING };
}
