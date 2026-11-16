/**
 * Support both `render` snippet signatures on triggers that pass props flat.
 *
 * Two conventions exist in this port, and both are in use in the docs:
 *
 *   {#snippet render(props)}          <Button {...props}>      ← flat
 *   {#snippet render({ props })}      <Button {...props}>      ← wrapped
 *
 * bits-ui's native `child` snippets hand over `{ props }` (wrapped), which is why
 * Popover and Dialog use the wrapped form. `DropdownMenu.Trigger` and
 * `Collapsible.Trigger` instead pass the props object directly, so a doc that
 * writes `render({ props })` against them destructures `props` from a props
 * object, gets `undefined`, and spreads nothing — the trigger then has no click
 * handler and the menu never opens. That was a real bug on the Dialog page.
 *
 * Rather than pick a winner and rewrite ~30 snippets, hand over an object that
 * satisfies both: the props themselves, plus a non-enumerable `props` property
 * that points back at them. Spreading (`{...props}`) copies only enumerable own
 * properties, so the self-reference never leaks onto the DOM as an attribute,
 * while `render({ props })` still gets the full props object.
 *
 * @param {Record<string, any>} flat Props to place on the consumer's element.
 * @returns {Record<string, any>} The same object, also readable as `.props`.
 */
export function asRenderArg(flat) {
  if (flat && typeof flat === 'object' && !Object.prototype.hasOwnProperty.call(flat, 'props')) {
    Object.defineProperty(flat, 'props', {
      value: flat,
      enumerable: false,
      configurable: true,
      writable: true,
    });
  }
  return flat;
}
