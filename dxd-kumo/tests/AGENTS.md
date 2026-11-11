# AGENTS.md — tests

Vitest + jsdom + @testing-library/svelte v5. Root AGENTS.md has commands and deviations; this file covers test-writing conventions only.

## Naming + layout

- One file per component, kebab-case: `<component>.test.js` (`meter.test.js`, `layer-dialog.test.js`). Multi-concern suites get suffixes: `autocomplete-interaction.test.js`, `datepicker-year.test.js`, docs-page smoke tests end in `-doc.smoke.test.js` / `docs.smoke.test.js`.
- `tests/fixtures/*.svelte` host markup too heavy to inline (popover parts, radio variants, ...). Import a fixture, not a pile of inline HTML. Some hosts also live here directly (`AutocompleteEmptyHost.svelte`, `CommandPaletteHost.svelte`).
- `setup.js` polyfills ResizeObserver and IntersectionObserver (bits-ui / scrollspy need them) — never re-add.

## Render patterns (@testing-library/svelte v5)

- `const { container } = render(Meter, { label: 'x' })` — props object, second arg, no `props:` wrapper.
- Queries: `container.querySelector('[data-testid="..."]')` and `screen`/`toHaveTextContent`; matchers from `@testing-library/jest-dom/vitest`.
- Events: `await fireEvent.click(...)`, `fireEvent.keyDown(el, { key: 'Escape' })`. bits-ui popups need a settle wait (`const settle = () => new Promise(r => setTimeout(r, 80))`) after open/close.
- `afterEach(cleanup)` in suites that render fixtures.

## Compound part imports

Test both export paths of compound components:

```js
import compound from '../src/lib/custom/x-compound.js';            // default export
import { X as named } from '../src/lib/custom/x-compound.js';      // named
import { X as granular } from '../src/lib/components/x.js';        // granular entry
```

Loop an expected-parts list (`['Root', 'Trigger', ...]`) and assert each part exists from both barrel and granular (see `popover.test.js`). Variant helpers are tested as `instanceof Function` plus exact class-string output.

## Popup portal + selection

- Portaled popups attach to `document.body`: query `document.querySelector(...)`, not `container`. Trigger lives in `container`; popup content does not.
- Item selection is `pointerdown` then `pointerup`, not `click` (bits-ui contract). Helper pattern (autocomplete-interaction.test.js):

```js
function clickItem(el) {
  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }));
  el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }));
}
```

## What tests assert here

Upstream parity, not just behavior: heading parity against `*Doc.svelte` source (`expect(source).toContain('>Heading<')`), registry prop-name checks, exact upstream class strings, "no port-only sections" assertions. `quality-gate.test.js` and `package-exports.test.js` guard repo-wide invariants — extend rather than bypass.

## Baseline

`npx vitest run` from `dxd-kumo/` = 76 files, 873 tests. Full suite must stay green; never land with skipped or deleted tests. `npm run build` must also pass.

## jsdom limits — browser check required

These tests do NOT catch: CSS/layout (computed styles, Tailwind output), portal positioning (floating-ui geometry), focus trapping, animations/transitions, silent render failures. After visual changes, verify at the dev server hash routes (/#popover, /#meter, ...) in a real browser before calling it done.
