# AGENTS.md — src/lib/docs

Doc pages for the port, one `<Component>Doc.svelte` per hash route. Root AGENTS.md covers commands, deviations, upstream paths; this file covers this directory's contracts only.

## Doc page contract

Fixed skeleton, order mandatory:

```
<h1>ComponentName</h1>
intro <p>
live demo (<ComponentExample code={...}>)
<h2>Installation</h2> → <h3>Barrel</h3> + <h3>Granular</h3> (two import <Snippet>s, lang="js")
<h2>Usage</h2>
<h2>Examples</h2> (each example: <h3>, short <p>, demo)
<h2>API Reference</h2> (compound parts: one <h3> per namespace member, e.g. Popover.Root)
```

- Heading text must match upstream `.mdx` exactly — order AND casing (`## / ###` in mdx ↔ `<h2> / <h3>` in the Doc).
- Quick outline diff:
  - port: `grep '<h2\|<h3' src/lib/docs/XDoc.svelte`
  - upstream: `grep '^## \|^### ' ../original/packages/kumo-docs-astro/src/pages/components/x.mdx`
- No port-only sections. Additions get caught by parity tests like `tests/meter.test.js` ("ports every upstream section").

## PropsTable ↔ component-registry.js

- `<PropsTable component="Meter" />` → `getComponentData()` in `component-registry.js` looks up `COMPONENT_REGISTRY` by exact string key.
- Compound parts use dotted keys: `"Select.Option"`, `"Popover.Root"`. Every documented part needs its own registry key.
- Missing/typo'd key → `PropsTable` prints `Unknown component: <name>`; unknown keys in code are only caught by tests, not by render.
- Prop names document the upstream (React) API even where the port deviates (e.g. `className`, not `class` — see `tests/meter.test.js`).

## ComponentExample vs Snippet

- `ComponentExample.svelte` = live demo + editable code panel. Demo markup lives in the default children snippet; the code string goes in `code={...}`. Keep the two in sync manually — the child is what actually renders (the code panel is text). With `controlled`, `parse-snippet.js` re-parses the edited code and renders supported components live.
- `Snippet.svelte` = code block only (shiki-highlighted), no rendering. Used for installation imports, usage blocks, and non-Svelte output (bash, json).
- Never embed raw markup where a `xxxCode` const belongs; examples reference consts, never inline backticks in the template.

## Code const naming

Per-demo source lives in `<script>` template consts named `xxxCode`: `barrelCode`, `granularCode`, `usageCode`, `basicCode`, then one per example (`customValueCode`, `sizesCode`, `withIconCode`, ...). Match this; tests read the Doc source and code-const names make grep parity checks trivial.

## Snippet lang conventions

`lang` prop → shiki via `CODE_LANG_MAP` in `code-highlighter.js`: `svelte` (component markup, default), `js` (imports), `bash`, `ts`, `tsx`, `css`, `json`, `jsonc`. Installation blocks are always `lang="js"`. CLI snippets stay upstream-verbatim (`npx`, `@cloudflare/kumo` install commands) while JS imports say `@dxd/kumo`.
