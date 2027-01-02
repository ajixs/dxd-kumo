<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import CommandPaletteBasic from './demos/command-palette/Basic.svelte';
  import CommandPaletteGrouped from './demos/command-palette/Grouped.svelte';
  import CommandPaletteSimple from './demos/command-palette/Simple.svelte';
  import CommandPaletteLoading from './demos/command-palette/Loading.svelte';
  import CommandPaletteNoAutocomplete from './demos/command-palette/NoAutocomplete.svelte';
  import CommandPaletteResultItem from './demos/command-palette/ResultItem.svelte';
  import basicPaletteCode from './demos/command-palette/Basic.svelte?raw';
  import groupedCode from './demos/command-palette/Grouped.svelte?raw';
  import simpleCode from './demos/command-palette/Simple.svelte?raw';
  import loadingCode from './demos/command-palette/Loading.svelte?raw';
  import noAutocompleteCode from './demos/command-palette/NoAutocomplete.svelte?raw';
  import resultItemCode from './demos/command-palette/ResultItem.svelte?raw';

  const barrelCode = `import { CommandPalette } from '@dxd/kumo';`;
  const granularCode = `import { CommandPalette } from '@dxd/kumo/components/command-palette';`;

  const usageCode = `<script>
  import { CommandPalette } from '@dxd/kumo';

  const items = [
    { id: '1', title: 'Create Project' },
    { id: '2', title: 'Open Settings' },
  ];

  let open = $state(false);
  let search = $state('');
<\/script>

<button onclick={() => (open = true)}>Open</button>

<CommandPalette.Root
  bind:open
  {items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item value={item} onClick={() => (open = false)}>
          {item.title}
        </CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No results</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>`;
</script>


<h1>Command Palette</h1>
<p>
  A composable command palette component for search and command dialogs. Built on the ported
  Autocomplete primitive with accessible keyboard navigation and customizable styling.
</p>

<ComponentExample code={basicPaletteCode}>
  <CommandPaletteBasic />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  CommandPalette is a compound component built on the Autocomplete primitive. It provides
  accessible keyboard navigation and customizable styling for command palette interfaces.
</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Keyboard Navigation</h2>
<p>Built-in keyboard navigation is provided automatically:</p>
<ul>
  <li>
    <kbd class="rounded bg-kumo-control px-1.5 py-0.5">↑</kbd>
    <kbd class="rounded bg-kumo-control px-1.5 py-0.5">↓</kbd> — Move highlight between items
  </li>
  <li>
    <kbd class="rounded bg-kumo-control px-1.5 py-0.5">Enter</kbd> — Select highlighted item
  </li>
  <li>
    <kbd class="rounded bg-kumo-control px-1.5 py-0.5">⌘/Ctrl</kbd> +
    <kbd class="rounded bg-kumo-control px-1.5 py-0.5">Enter</kbd> — Select with
    <code>newTab: true</code>
  </li>
  <li>
    <kbd class="rounded bg-kumo-control px-1.5 py-0.5">Escape</kbd> — Close the dialog
  </li>
</ul>

<h2>Examples</h2>

<h3>With Grouped Items</h3>
<p>Group related commands together with labels.</p>
<ComponentExample code={groupedCode}>
  <CommandPaletteGrouped />
</ComponentExample>

<h3>Simple Flat List</h3>
<p>For simpler use cases, use a flat array of items without grouping.</p>
<!--
  Honesty note. This demo passes no `filter`, and CommandPalette's default filter
  is `() => true` (CommandPalettePanel.svelte: "consumer memfilter sendiri"), so
  typing in this particular palette does nothing. Upstream's
  CommandPaletteDemo.tsx simple demo passes no filter either, so this is faithful
  parity — but on the rendered page it reads as a broken demo. Say so.
  Measured: the grouped demo (which does filter) narrows to "Create New Project"
  on "cre" and shows "No commands found" on "zzz".
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note:</strong> the palette below <code>does not filter on its own</code>.
  <code>CommandPalette</code> ships a pass-through default filter, so typing has no effect unless the
  demo supplies one. The <em>With Grouped Items</em> demo above does filter; this one is here to show the
  flat-array shape. To filter your own list, pass <code>filter</code> and narrow <code>items</code> before
  handing them over:
  <pre class="mt-3 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>let filtered = $derived(
  items.filter((item) =&gt;
    item.title.toLowerCase().includes(search.toLowerCase()),
  ),
);</code></pre>
</div>
<ComponentExample code={simpleCode}>
  <CommandPaletteSimple />
</ComponentExample>

<h3>Loading State</h3>
<p>Show a loading spinner while fetching results.</p>
<ComponentExample code={loadingCode}>
  <CommandPaletteLoading />
</ComponentExample>

<h3>Disabling Browser Autocomplete</h3>
<p>
  Pass standard HTML input attributes like <code>autoComplete</code>, <code>autoCorrect</code>,
  <code>spellCheck</code>, and <code>data-*</code> to suppress browser and password manager
  autocomplete overlays.
</p>
<ComponentExample code={noAutocompleteCode}>
  <CommandPaletteNoAutocomplete />
</ComponentExample>

<h3>ResultItem with Breadcrumbs</h3>
<p>
  Use <code>ResultItem</code> for rich items with breadcrumbs, icons, and optional text
  highlighting.
</p>
<ComponentExample code={resultItemCode}>
  <CommandPaletteResultItem />
</ComponentExample>

<h2>Component Parts</h2>

<h3>CommandPalette.Root</h3>
<p>
  The main wrapper that combines Dialog + Panel. Manages open state and
  Autocomplete functionality.
</p>

<h3>CommandPalette.Dialog</h3>
<p>Modal dialog wrapper. Use with Panel for swappable content (e.g., drill-down navigation).</p>

<h3>CommandPalette.Panel</h3>
<p>Autocomplete panel without dialog. Use inside Dialog for content that can swap without re-mounting.</p>

<h3>CommandPalette.Input</h3>
<p>Search input field with auto-focus and keyboard handling.</p>

<h3>CommandPalette.List</h3>
<p>Scrollable container for results.</p>

<h3>CommandPalette.Results</h3>
<p>Render snippet iterator for items/groups.</p>

<h3>CommandPalette.Group</h3>
<p>Category grouping container.</p>

<h3>CommandPalette.GroupLabel</h3>
<p>Section header text within a group.</p>

<h3>CommandPalette.Items</h3>
<p>Render snippet iterator for items within a group.</p>

<h3>CommandPalette.Item</h3>
<p>Basic selectable item.</p>

<h3>CommandPalette.ResultItem</h3>
<p>Rich item with breadcrumbs, icons, and text highlighting.</p>

<h3>CommandPalette.HighlightedText</h3>
<p>Renders text with highlighted portions based on match indices.</p>

<h3>CommandPalette.Empty</h3>
<p>Empty state when no results match.</p>

<h3>CommandPalette.Loading</h3>
<p>Loading spinner state.</p>

<h3>CommandPalette.Footer</h3>
<p>Footer for keyboard hints or other content.</p>

<h2>API Reference</h2>
<h3>CommandPalette.Root Props</h3>
<PropsTable component="CommandPalette" />
<h3>CommandPalette.ResultItem Props</h3>
<PropsTable component="CommandPalette.ResultItem" />
