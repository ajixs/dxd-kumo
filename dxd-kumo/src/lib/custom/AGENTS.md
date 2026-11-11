# src/lib/custom/ — porting rules

Svelte 5 ports of upstream Kumo React components. Never edit a React file; write here. All Svelte files, JS helpers, and barrels live flat in this directory.

## File naming
- Components: `PascalCase.svelte` (one file per compound part, e.g. `PopoverRoot.svelte`, `PopoverContent.svelte`).
- Non-component JS: `kebab-case.js` (`<name>-compound.js`, `<name>-variants.js`, `use-*.svelte.js`, `<name>-manager.svelte.js`).
- Helpers live next to the components they serve (`date-utils.js`, `combobox-filter.js`), shared ones in `../utils/`.

## Compound namespace pattern (two export surfaces, both mandatory)
1. `<name>-compound.js`: `const X = Object.assign(XRoot, { Root, Trigger, ... })`, `export default X`, plus named re-exports of every part and of the variants file.
2. `index.js` (barrel): `import X from './x-compound.js'` then export it AND every part as named exports, plus re-export the variants module.
3. `../components/<name>.js`: same re-export job at the package-entry layer (`export { Popover, PopoverRoot, ... }` from `../custom/...`).
- Forget any one of these exports and consumers importing that name silently render nothing. New part = update compound file, index.js, and `../components/<name>.js` in the same change.
- Simple components (`Meter.svelte`, `Button.svelte`) skip compound files: `export { default as X } from '../custom/X.svelte'`.

## Context pattern
- Compound state via `setContext('kumo-<name>', ctx)` in the root part, where `ctx` is a `$state({...})` object (Combobox.svelte:121, Autocomplete.svelte:137) or a plain object with getter methods (`Select.svelte:168`, `get size() { return size; }` for reactivity without extra proxies).
- Consumer side: `getContext('kumo-<name>')`. Exception: Field wrapper uses the unprefixed `'field'` key (`getContext("field")` in Input/InputArea/InputControl/InputAreaControl).

## Variants files (`<name>-variants.js`)
- Export `KUMO_<NAME>_VARIANTS` (object of `{ classes, description }` entries), `KUMO_<NAME>_DEFAULT_VARIANTS`, and a `<name>Variants(options)` function returning one space-joined Tailwind string (array `.filter(Boolean).join(' ')`).
- Resolve each option with `resolveVariant(KUMO_X_VARIANTS.<opt>, val, DEFAULT.<opt>)` from `../utils/resolve-variant.js`; it logs a console warning on unknown keys in dev.
- Extra component-specific exports allowed (`KUMO_SELECT_TRIGGER_ICONS`, `KUMO_LAYER_DIALOG_STYLING`, `is<Name>X()` validators).
- Component applies via `cn(variants(...), klass)` in a `$derived`; support both `class` and `className` props (see Input.svelte).

## Exemplars to copy
- Popup/overlay component (popover, dialog, tooltip): copy `popover-compound.js` + `PopoverRoot.svelte`; bits-ui wraps as `BitsPopover.Root` with `{@render children?.()}`.
- Form field wrapper (label/error/description wiring): copy `Input.svelte` + `Field.svelte` + `field-variants.js` (`normalizeFieldError`, `uniqueId`).
- Object-value / registry + bits-ui bridging: copy `Select.svelte`.
- Multi-part list + context: copy `Combobox.svelte`.
- Dev-only warnings: wrap in `$effect` guarded by `import.meta.env.DEV`.
