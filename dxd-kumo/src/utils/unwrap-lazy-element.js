// Svelte port of upstream `utils/unwrap-lazy-element.ts`.
//
// Upstream unwraps lazy element wrappers that the React Flight client can
// deliver for element props (e.g. `icon={<Star />}` sent from a Server
// Component); rendering the wrapper directly throws. Svelte has no equivalent
// lazy wrapper, so the icon value always passes through unchanged and this
// function exists to keep call sites aligned with upstream.
//
// The `isComponent` helper lets icon renderers accept both forms used in this
// port: compiled Svelte 5 components are function declarations (they carry a
// `prototype`), while snippets are arrow functions without one.
export function unwrapLazyElement(icon) {
  return icon;
}

export function isComponent(icon) {
  return typeof icon === 'function' && icon.prototype != null;
}
