# AGENTS.md — Kumo Svelte Port

Read this before touching anything. It exists so you do not "fix" deliberate deviations.

## WHAT THIS REPO IS

A 1:1 port of Cloudflare Kumo (React + Base UI) to **Svelte 5 runes + bits-ui**. Two packages live here:

- `dxd-kumo/` — the port, package name `@dxd/kumo`. This is the only thing you edit.
- `original/` — verbatim copy of upstream `@cloudflare/kumo`. **READ-ONLY.**

Upstream also exists at `/home/dian/project/kumo2/original/`. Same content, also read-only.

## NON-NEGOTIABLE RULES

1. **Never modify `original/`.** Not a typo fix, not a formatting pass. It is the reference the port is diffed against.
2. **Never "fix" an accepted deviation** (see table below). It looks wrong against upstream on purpose.
3. **Docs parity is source-of-truth by heading.** The port doc's `<h2>`/`<h3>` sequence must match upstream `.mdx` `##`/`###` sequence, in order and casing.
4. **Every component change updates `src/lib/docs/component-registry.js`.** Missing key = `PropsTable` renders an empty box, silently.
5. **Verify in a browser, not just vitest.** jsdom does not run CSS or catch silent render failures.

## WHERE THINGS LIVE

| Need | Path |
| --- | --- |
| Component implementations | `src/lib/custom/*.svelte` (294 files) |
| Compound namespace objects | `src/lib/custom/<name>-compound.js` |
| Variant helpers | `src/lib/custom/<name>-variants.js` |
| Barrel + per-component entry points | `src/lib/components/*.js` |
| Doc pages (hash-routed) | `src/lib/docs/*Doc.svelte` (86 files) |
| Props source for every doc page | `src/lib/docs/component-registry.js` (161 keys) |
| Tests | `tests/*.test.js` (164 files) |
| Upstream component source | `original/packages/kumo/src/components/<name>/` |
| Upstream doc `.mdx` | `original/packages/kumo-docs-astro/src/pages/components/<name>.mdx` |
| Upstream demo components | `original/packages/kumo-docs-astro/src/components/demos/<Name>Demo.tsx` |

## COMMANDS

Run from `dxd-kumo/`, not the repo root.

```bash
npx vitest run            # full suite. jsdom only — no layout, no CSS.
npx vitest run tests/x.test.js
npm run build             # must succeed before you call anything done
npm run dev               # http://192.168.229.4:5144/  (hash routes: /#meter, /#popover, ...)
npm run test:layout       # REAL BROWSER: 66 routes × 320/390/1280px, fails on
                          # horizontal overflow or any runtime page error.
npm run build:styles      # compile dist/styles/standalone.css (pre-compiled sheet)
npm run check:styles      # fail if that artifact is stale (CI)
```

### Styles: two entry points, one source of truth

| Export | File | Who it is for |
| --- | --- | --- |
| `@dxd/kumo/styles` / `styles/tailwind` | `src/lib/styles/tailwind.css` | Tailwind users. Tokens + binding, does **not** import Tailwind — the app does. |
| `@dxd/kumo/styles/standalone` | `dist/styles/standalone.css` (**built**) | No-Tailwind users. Pre-compiled: utilities + tokens + binding, all resolved. |

- Component CSS that is **not** a utility (keyframes, `.skeleton-line`,
  `.animate-refresh`, `.no-scrollbar`, `.kumo-popover-arrow`, `[data-kumo-*]`
  state rules) lives in `src/lib/styles/binding.css`. `app.css` imports it, so
  the docs app and consumers share one copy. Never re-declare those classes
  inside a component's scoped `<style>` — Svelte scopes them, so any other
  component using the same class silently gets nothing (this is exactly how
  `.no-scrollbar` was broken for Empty and SidebarContent).
- Docs-shell CSS (`.kumo-prose`, `main { … }`) stays in `app.css`, never in
  `binding.css`.
- `dist/` is gitignored, so `npm run build` must run before publishing and
  `tests/standalone-styles.test.js` builds on demand from a clean tree.
- `vite build` empties `dist/`, which is why `npm run build` runs
  `vite build && node scripts/build-styles.mjs` in that order.

### `npm run test:layout` — when to run it

jsdom runs no layout, so it can never catch "the page is wider than the phone".
`test:layout` boots Vite, drives real Chromium, and fails when a page's
`scrollWidth` exceeds `clientWidth`. It also fails on any uncaught page error,
because a page that throws renders nothing and would otherwise "pass".

- Run it after **any doc/demo edit** — especially changes to flex rows, tables,
  fixed widths (`w-[280px]`), or code blocks inside prose.
- It names the widest leaking element, so the failure is actionable.
- Faster loop: `ROUTES=button,tooltip WIDTHS=320 npm run test:layout`.
- Browser resolution: `CHROME_PATH` → known system Chrome → Playwright's bundled
  Chromium → an already-running Chrome via `CDP_URL` (default
  `http://127.0.0.1:9222`). The bundled download needs `libasound.so.2`, which
  minimal containers lack, so the CDP fallback is what usually runs.
- It takes several minutes (each route is a full document load, because the hash
  router does not remount on `#hash` change). Run it in the background while you
  do other work rather than blocking on it.

## ACCEPTED DEVIATIONS — DO NOT "FIX"

These differ from upstream deliberately. Changing them back breaks the port.

| Upstream (React) | Port (Svelte) | Why |
| --- | --- | --- |
| `forwardRef` | `bind:this` | Svelte has no ref forwarding |
| Base UI primitives | bits-ui 2.x primitives | bits-ui is the Svelte equivalent |
| `className` | `class` | Svelte attribute |
| `cn()` from a util package | local `cn()` | no dependency |
| `useId()` | module-scoped counter | `useId` does not exist |
| `motion/react` animations | CSS transitions | no motion dependency |
| `onValueChange` on checkbox | `onCheckedChange` | matches bits-ui prop name |
| Phosphor multi-element icons | inlined raw SVG at usage site | avoids a 3-file-per-icon dep |
| Render props `{(x) => <El/>}` | snippets `{#snippet render(x)}` | Svelte idiom |
| `focus:outline-none` | `focus:outline-hidden` | Tailwind v4 rename |
| `data-[highlighted]:` | `data-highlighted:` | Tailwind v4 shorthand, functionally identical |
| `has-[[data-checked]]` | `has-data-checked` | Tailwind v4 shorthand |
| Separate Barrel / Granular docs h3s | same, kept split | matches upstream doc structure |
| React date-picker engine | in-house vanilla calendar | no dependency; `onChange` naming preserved |
| `@cloudflare/kumo` imports in examples | `@dxd/kumo` | package rename; CLI/bash snippets stay upstream verbatim |
| Blocks installed by CLI (`npx @cloudflare/kumo init` + `add <Block>`) into `./components/kumo/...` | `npm install @dxd/kumo` + `import { X } from '@dxd/kumo'` (Barrel) or `@dxd/kumo/components/<slug>` (Granular) | blocks ship inside this package; there is no CLI copy step here, so block Installation sections document the package, not upstream's CLI flow |

## GOTCHAS

- **HMR staleness**: after a structural edit, hard-reload before concluding anything. Debugging a stale module wastes a lot of time.
- **Duplicate state blocks**: some doc files declare demo state twice, once inside a `` const code = `...` `` template string and once live. A blind `replace()` hits both. Check line numbers first.
- **`rowRefs`-style Maps**: `bind:this={map[key]}` is non-reactive and Svelte warns. Use a `use:` action that sets the entry on `update()`.
- **Popup portals to `document.body`**: tests must query `document`, not the test `container`.
- **Selection needs `pointerdown` then `pointerup`**, not `click`.
- **`data-selected` renders only when true** (`undefined` when false), because Tailwind variants match attribute presence.

## DEEPER DOCS

- `KUMO-COMPONENTS.md` — **generated component catalog** (all components, import forms, parts, props, one example each). Regenerate with `npm run catalog` after changing a component, its doc page, or the registry. Never edit by hand.
- `KUMO-PORT.md` — **for consumers**: API map from Kumo React to `@dxd/kumo` Svelte. Point any agent that is *using* this library at that file, not this one.
- `PORTING-PLAYBOOK.md` — per-component porting workflow, bits-ui mapping table, test checklist, jsdom limits.
- Subdirectory `AGENTS.md` files — only where the area has its own conventions.
