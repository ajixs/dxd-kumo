# KUMO-PORT.md — Consuming `@dxd/kumo` in Svelte 5

For agents **using** this library to build apps. If you know React Kumo
(`@cloudflare/kumo`): unlearn three things first — `className`, `forwardRef`,
and render props. Everything else maps almost 1:1.

## INSTALLATION

```bash
npm install @dxd/kumo
```

Two import styles (both work identically):

```js
// Barrel
import { Button, Select, TagInput } from '@dxd/kumo';

// Granular (smaller bundles)
import Button from '@dxd/kumo/components/button';
```

## THE BIG PATTERN SHIFTS (React → Svelte)

| You would write (React Kumo) | Write this instead (`@dxd/kumo`) |
| --- | --- |
| `className="..."` | `class="..."` |
| `ref={el}` | `bind:this={el}` |
| `render={<MyEl />}` | `{#snippet render({ props })}` then `<MyEl {...props} />` |
| `useId()` / `useMemo` / hooks | Svelte runes: `$state`, `$derived`, `$effect` |
| Controlled `value` + `onChange` | `bind:value` (or `value` + `onValueChange`) |
| Checkbox `onValueChange` | `onCheckedChange` |
| `useState` | `let x = $state(...)` |
| Children as props | snippets / inline content |

### Render-prop example

```svelte
<!-- React: <Select.Trigger render={<MyButton />} /> -->
<Select.Trigger>
  {#snippet render({ props })}
    <MyButton {...props}>Choose…</MyButton>
  {/snippet}
</Select.Trigger>
```

## COMPOUND COMPONENTS

Every compound family is a namespace object imported as one name:

```svelte
<script>
  import Popover from '@dxd/kumo/components/popover';
</script>

<Popover.Root>
  <Popover.Trigger>Open</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Title</Popover.Title>
        <Popover.Description>Content.</Popover.Description>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
```

Families: `Select`, `Popover`, `Dropdown`, `Radio`, `Tabs`, `CommandPalette`,
`Toolbar`, `Table`, `Toast`, `LayerDialog`, `TableOfContents`, `Flow`, `Grid`,
`ButtonGroup`, and others. `Popover.Content` still works (deprecated wrapper
combining Portal + Positioner + Popup + Arrow).

## FINDING WHAT EXISTS

- **Component catalog (start here):** `KUMO-COMPONENTS.md` — every component, both
  import forms, its parts, key props, and a copy-paste example. Auto-generated
  by `npm run catalog` (regenerate after a registry/component change).
- **Full prop reference (machine-readable):** `src/lib/docs/component-registry.js`
  — one key per component (`Select`, `Select.Option`, `Popover.Arrow`, …).
  Read this file. It is the API source of truth for every component.
- **Live docs:** run the dev server, navigate by hash: `/#button`, `/#select`,
  `/#tag-input`, `/#command-palette`, … Each page mirrors the upstream
  Kumo docs section-by-section.
- **Upstream docs** (`https://kumo.cloudflare.com/`) are ~95% applicable;
  only the pattern shifts above differ.

## NOTABLE COMPONENT-SPECIFIC NOTES

- **DatePicker**: self-contained calendar engine (no react-day-picker). Uses
  `onChange` like other form components, not `onSelect`.
- **TagInput**: `labels` prop translates all generated text
  (`input`, `removeValue`, `invalidValue`, `maxValuesReached`).
- **Autocomplete**: `renderValue` returns a string only (not a node).
  Grouped mode uses manual `{#each}` over `Group.Items`.
- **Icons**: single-path icons come from `icon-paths.js` (name keys);
  multi-element Phosphor icons are inlined as raw SVG at the usage site.
- **Tooltips**: in-house bits-ui implementation, not Base UI. Props are the
  same surface.

## TAILWIND

Tailwind v4. Class differences you may see in the source and should mirror:
`focus:outline-hidden` (not `outline-none`), `data-highlighted:` shorthand
(not `data-[highlighted]:`), `has-data-checked:` (not `has-[[data-checked]]`).

## WHAT NOT TO DO

- Do not import from `@cloudflare/kumo` in app code — that is the React
  upstream. This package is `@dxd/kumo`.
- Do not open a bug report for the deviations in the table above; they are
  the port's design, not drift. Full list: `AGENTS.md`.
- If a component renders an empty props table on its docs page, its
  `component-registry.js` entry is missing — add it; do not delete the
  `PropsTable`.
