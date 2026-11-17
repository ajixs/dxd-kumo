<script>
  // CommandPaletteDoc — section-by-section parity with
  // packages/kumo-docs-astro/src/pages/components/command-palette.mdx
  // + all demos from components/demos/CommandPaletteDemo.tsx.
  import CommandPalette from '../custom/command-palette-compound.js';
  import Button from '../custom/Button.svelte';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  // Demo state — each demo has its own state (playbook rule).
  let basicOpen = $state(false);
  let basicSearch = $state('');
  let basicSelected = $state(null);

  let simpleOpen = $state(false);
  let simpleSearch = $state('');

  let loadingOpen = $state(false);
  let loading = $state(false);
  let loadingSearch = $state('');

  let noAcOpen = $state(false);
  let noAcSearch = $state('');

  let resultOpen = $state(false);
  let resultSearch = $state('');

  const sampleGroups = [
    {
      id: 'commands',
      label: 'Commands',
      items: [
        { id: 'new-project', title: 'Create New Project', icon: 'folder' },
        { id: 'settings', title: 'Open Settings', icon: 'gear' },
        { id: 'search', title: 'Search Files', icon: 'magnifying-glass' },
      ],
    },
    {
      id: 'pages',
      label: 'Pages',
      items: [
        { id: 'home', title: 'Home', icon: 'house' },
        { id: 'dashboard', title: 'Dashboard', icon: 'chart-line' },
        { id: 'users', title: 'Users', icon: 'users' },
      ],
    },
  ];

  const simpleItems = [
    { id: '1', title: 'Copy' },
    { id: '2', title: 'Paste' },
    { id: '3', title: 'Cut' },
    { id: '4', title: 'Delete' },
    { id: '5', title: 'Select All' },
  ];

  const searchResults = [
    { id: '1', title: 'Button', breadcrumbs: ['Components'], icon: 'file' },
    { id: '2', title: 'Dialog', breadcrumbs: ['Components'], icon: 'file' },
    { id: '3', title: 'Page Header', breadcrumbs: ['Blocks'], icon: 'file' },
  ];

  const getSelectableItems = (groups) => groups.flatMap((group) => group.items);

  function filterGroupsWithItems(groups, query) {
    if (!query) return groups;
    const lowerQuery = query.toLowerCase();
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.title.toLowerCase().includes(lowerQuery)),
      }))
      .filter((group) => group.items.length > 0);
  }

  const basicGroups = $derived(filterGroupsWithItems(sampleGroups, basicSearch));
  const loadingGroups = $derived(filterGroupsWithItems(sampleGroups, loadingSearch));
  const noAcGroups = $derived(filterGroupsWithItems(sampleGroups, noAcSearch));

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
  const groupedCode = `<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let selected = $state(undefined);
  let search = $state('');

  const groups = [
    {
      label: 'Commands',
      items: [
        { id: 'new', icon: 'file', title: 'Create New Project' },
        { id: 'settings', icon: 'gear', title: 'Open Settings' },
        { id: 'search', icon: 'magnifying-glass', title: 'Search Files' },
      ],
    },
  ];

  const getSelectableItems = (items) => items.flatMap((group) => group.items);
<\/script>

<Button onclick={() => (open = true)}>Open Command Palette</Button>

<CommandPalette.Root
  bind:open
  items={groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  {getSelectableItems}
  onSelect={(item) => {
    selected = item.title;
    search = '';
  }}
>
  <CommandPalette.Input placeholder="Type a command or search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(group)}
        <CommandPalette.Group items={group.items}>
          <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
          <CommandPalette.Items>
            {#snippet render(item)}
              <CommandPalette.Item value={item} onClick={() => (open = false)}>
                <span class="flex items-center gap-3">
                  {#if item.icon}
                    <span class="text-kumo-subtle">
                      <Icon name={item.icon} size={16} />
                    </span>
                  {/if}
                  <span>{item.title}</span>
                </span>
              </CommandPalette.Item>
            {/snippet}
          </CommandPalette.Items>
        </CommandPalette.Group>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No commands found</CommandPalette.Empty>
  </CommandPalette.List>
  <CommandPalette.Footer>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↑↓</kbd>
      <span>Navigate</span>
    </span>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↵</kbd>
      <span>Select</span>
    </span>
  </CommandPalette.Footer>
</CommandPalette.Root>`;
  const simpleCode = `<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');

  const items = [
    { id: 'home', title: 'Home' },
    { id: 'dashboard', title: 'Dashboard' },
    { id: 'users', title: 'Users' },
  ];
<\/script>

<Button onclick={() => (open = true)}>Open Simple Palette</Button>

<CommandPalette.Root
  bind:open
  items={items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
  onSelect={() => (open = false)}
>
  <CommandPalette.Input placeholder="Search actions..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item value={item} onClick={() => (open = false)}>
          {item.title}
        </CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No actions found</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>`;
  const loadingCode = `<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let loading = $state(false);
  let search = $state('');

  const groups = [
    {
      label: 'Commands',
      items: [
        { id: 'new', icon: 'file', title: 'Create New Project' },
        { id: 'settings', icon: 'gear', title: 'Open Settings' },
        { id: 'search', icon: 'magnifying-glass', title: 'Search Files' },
      ],
    },
  ];

  const getSelectableItems = (items) => items.flatMap((group) => group.items);

  const openWithLoading = () => {
    open = true;
    loading = true;
    setTimeout(() => (loading = false), 1500);
  };
<\/script>

<Button
  onclick={() => {
    openWithLoading();
  }}
>
  Open with Loading
</Button>

<CommandPalette.Root
  bind:open
  items={loading ? [] : groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  {getSelectableItems}
  onSelect={() => (open = false)}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    {#if loading}
      <CommandPalette.Loading />
    {:else}
      <CommandPalette.Results>
        {#snippet render(group)}
          <CommandPalette.Group items={group.items}>
            <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
            <CommandPalette.Items>
              {#snippet render(item)}
                <CommandPalette.Item value={item} onClick={() => (open = false)}>
                  <span class="flex items-center gap-3">
                    {#if item.icon}
                      <span class="text-kumo-subtle">
                        <Icon name={item.icon} size={16} />
                      </span>
                    {/if}
                    <span>{item.title}</span>
                  </span>
                </CommandPalette.Item>
              {/snippet}
            </CommandPalette.Items>
          </CommandPalette.Group>
        {/snippet}
      </CommandPalette.Results>
      <CommandPalette.Empty>No results found</CommandPalette.Empty>
    {/if}
  </CommandPalette.List>
</CommandPalette.Root>`;
  const noAutocompleteCode = `<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');

  const groups = [
    {
      label: 'Commands',
      items: [
        { id: 'new', icon: 'file', title: 'Create New Project' },
        { id: 'settings', icon: 'gear', title: 'Open Settings' },
        { id: 'search', icon: 'magnifying-glass', title: 'Search Files' },
      ],
    },
  ];

  const getSelectableItems = (items) => items.flatMap((group) => group.items);
<\/script>

<Button onclick={() => (open = true)}>Open Palette</Button>

<CommandPalette.Root
  bind:open
  items={groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  {getSelectableItems}
  onSelect={() => (open = false)}
>
  <CommandPalette.Input
    placeholder="Search commands..."
    autoComplete="off"
    autoCorrect="off"
    autoCapitalize="none"
    spellCheck={false}
    data-1p-ignore="true"
    data-lpignore="true"
  />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(group)}
        <CommandPalette.Group items={group.items}>
          <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
          <CommandPalette.Items>
            {#snippet render(item)}
              <CommandPalette.Item value={item} onClick={() => (open = false)}>
                <span class="flex items-center gap-3">
                  {#if item.icon}
                    <span class="text-kumo-subtle">
                      <Icon name={item.icon} size={16} />
                    </span>
                  {/if}
                  <span>{item.title}</span>
                </span>
              </CommandPalette.Item>
            {/snippet}
          </CommandPalette.Items>
        </CommandPalette.Group>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No commands found</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>`;
  const resultItemCode = `<script>
  import { CommandPalette } from '@dxd/kumo';
  import { Button } from '@dxd/kumo';
  import { Icon } from '@dxd/kumo';

  let open = $state(false);
  let search = $state('');

  const results = [
    {
      id: 'intro',
      icon: 'file',
      title: 'Introduction',
      breadcrumbs: ['Docs', 'Getting Started'],
    },
    {
      id: 'install',
      icon: 'gear',
      title: 'Installation',
      breadcrumbs: ['Docs', 'Getting Started'],
    },
  ];
<\/script>

<Button onclick={() => (open = true)}>Open with ResultItem</Button>

<CommandPalette.Root
  bind:open
  items={results}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search documentation..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.ResultItem
          value={item}
          title={item.title}
          breadcrumbs={item.breadcrumbs}
          onClick={() => (open = false)}
        >
          {#snippet icon()}
            <Icon name={item.icon} size={16} />
          {/snippet}
        </CommandPalette.ResultItem>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No pages found</CommandPalette.Empty>
  </CommandPalette.List>
  <CommandPalette.Footer>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↑↓</kbd>
      <span>Navigate</span>
    </span>
    <span class="flex items-center gap-2">
      <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">⌘↵</kbd>
      <span>Open in new tab</span>
    </span>
  </CommandPalette.Footer>
</CommandPalette.Root>`;
</script>

<h1>Command Palette</h1>
<p>
  A composable command palette component for search and command dialogs. Built on the ported
  Autocomplete primitive with accessible keyboard navigation and customizable styling.
</p>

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
  <div class="flex flex-col items-start gap-4">
    <Button onclick={() => (basicOpen = true)}>Open Command Palette</Button>
    {#if basicSelected}
      <p class="text-sm text-kumo-subtle">
        Last selected: <span class="text-kumo-default">{basicSelected}</span>
      </p>
    {/if}

    <CommandPalette.Root
      open={basicOpen}
      onOpenChange={(open) => (basicOpen = open)}
      items={basicGroups}
      value={basicSearch}
      onValueChange={(v) => (basicSearch = v)}
      itemToStringValue={(group) => group.label}
      onSelect={(item, { newTab }) => {
        basicSelected = item.title;
        basicOpen = false;
        basicSearch = '';
      }}
      {getSelectableItems}
    >
      <CommandPalette.Input placeholder="Type a command or search..." />
      <CommandPalette.List>
        <CommandPalette.Results>
          {#snippet render(group)}
            <CommandPalette.Group items={group.items}>
              <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
              <CommandPalette.Items>
                {#snippet render(item)}
                  <CommandPalette.Item
                    value={item}
                    onClick={() => {
                      basicSelected = item.title;
                      basicOpen = false;
                      basicSearch = '';
                    }}
                  >
                    <span class="flex items-center gap-3">
                      {#if item.icon}
                        <span class="text-kumo-subtle">
                          <Icon name={item.icon} size={16} />
                        </span>
                      {/if}
                      <span>{item.title}</span>
                    </span>
                  </CommandPalette.Item>
                {/snippet}
              </CommandPalette.Items>
            </CommandPalette.Group>
          {/snippet}
        </CommandPalette.Results>
        <CommandPalette.Empty>No commands found</CommandPalette.Empty>
      </CommandPalette.List>
      <CommandPalette.Footer>
        <span class="flex items-center gap-2">
          <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↑↓</kbd>
          <span>Navigate</span>
        </span>
        <span class="flex items-center gap-2">
          <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↵</kbd>
          <span>Select</span>
        </span>
      </CommandPalette.Footer>
    </CommandPalette.Root>
  </div>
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
  <div class="flex flex-col items-start gap-4">
    <Button onclick={() => (simpleOpen = true)}>Open Simple Palette</Button>

    <CommandPalette.Root
      open={simpleOpen}
      onOpenChange={(open) => (simpleOpen = open)}
      items={simpleItems}
      value={simpleSearch}
      onValueChange={(v) => (simpleSearch = v)}
      itemToStringValue={(item) => item.title}
      onSelect={() => (simpleOpen = false)}
      getSelectableItems={(items) => items}
    >
      <CommandPalette.Input placeholder="Search actions..." />
      <CommandPalette.List>
        <CommandPalette.Results>
          {#snippet render(item)}
            <CommandPalette.Item value={item} onClick={() => (simpleOpen = false)}>
              {item.title}
            </CommandPalette.Item>
          {/snippet}
        </CommandPalette.Results>
        <CommandPalette.Empty>No actions found</CommandPalette.Empty>
      </CommandPalette.List>
    </CommandPalette.Root>
  </div>
</ComponentExample>

<h3>Loading State</h3>
<p>Show a loading spinner while fetching results.</p>
<ComponentExample code={loadingCode}>
  <div class="flex flex-col items-start gap-4">
    <Button
      onclick={() => {
        loadingOpen = true;
        loading = true;
        setTimeout(() => (loading = false), 1500);
      }}
    >
      Open with Loading
    </Button>

    <CommandPalette.Root
      open={loadingOpen}
      onOpenChange={(open) => (loadingOpen = open)}
      items={loading ? [] : loadingGroups}
      value={loadingSearch}
      onValueChange={(v) => (loadingSearch = v)}
      itemToStringValue={(group) => group.label}
      {getSelectableItems}
    >
      <CommandPalette.Input placeholder="Search..." />
      <CommandPalette.List>
        {#if loading}
          <CommandPalette.Loading />
        {:else}
          <CommandPalette.Results>
            {#snippet render(group)}
              <CommandPalette.Group items={group.items}>
                <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
                <CommandPalette.Items>
                  {#snippet render(item)}
                    <CommandPalette.Item value={item} onClick={() => (loadingOpen = false)}>
                      <span class="flex items-center gap-3">
                        {#if item.icon}
                          <span class="text-kumo-subtle">
                            <Icon name={item.icon} size={16} />
                          </span>
                        {/if}
                        <span>{item.title}</span>
                      </span>
                    </CommandPalette.Item>
                  {/snippet}
                </CommandPalette.Items>
              </CommandPalette.Group>
            {/snippet}
          </CommandPalette.Results>
          <CommandPalette.Empty>No results found</CommandPalette.Empty>
        {/if}
      </CommandPalette.List>
    </CommandPalette.Root>
  </div>
</ComponentExample>

<h3>Disabling Browser Autocomplete</h3>
<p>
  Pass standard HTML input attributes like <code>autoComplete</code>, <code>autoCorrect</code>,
  <code>spellCheck</code>, and <code>data-*</code> to suppress browser and password manager
  autocomplete overlays.
</p>
<ComponentExample code={noAutocompleteCode}>
  <div class="flex flex-col items-start gap-4">
    <Button onclick={() => (noAcOpen = true)}>Open Palette (No Autocomplete)</Button>

    <CommandPalette.Root
      open={noAcOpen}
      onOpenChange={(open) => (noAcOpen = open)}
      items={noAcGroups}
      value={noAcSearch}
      onValueChange={(v) => (noAcSearch = v)}
      itemToStringValue={(group) => group.label}
      onSelect={() => {
        noAcOpen = false;
        noAcSearch = '';
      }}
      {getSelectableItems}
    >
      <CommandPalette.Input
        placeholder="Search commands..."
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        data-1p-ignore="true"
        data-lpignore="true"
      />
      <CommandPalette.List>
        <CommandPalette.Results>
          {#snippet render(group)}
            <CommandPalette.Group items={group.items}>
              <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
              <CommandPalette.Items>
                {#snippet render(item)}
                  <CommandPalette.Item
                    value={item}
                    onClick={() => {
                      noAcOpen = false;
                      noAcSearch = '';
                    }}
                  >
                    <span class="flex items-center gap-3">
                      {#if item.icon}
                        <span class="text-kumo-subtle">
                          <Icon name={item.icon} size={16} />
                        </span>
                      {/if}
                      <span>{item.title}</span>
                    </span>
                  </CommandPalette.Item>
                {/snippet}
              </CommandPalette.Items>
            </CommandPalette.Group>
          {/snippet}
        </CommandPalette.Results>
        <CommandPalette.Empty>No commands found</CommandPalette.Empty>
      </CommandPalette.List>
    </CommandPalette.Root>
  </div>
</ComponentExample>

<h3>ResultItem with Breadcrumbs</h3>
<p>
  Use <code>ResultItem</code> for rich items with breadcrumbs, icons, and optional text
  highlighting.
</p>
<ComponentExample code={resultItemCode}>
  <div class="flex flex-col items-start gap-4">
    <Button onclick={() => (resultOpen = true)}>Open with ResultItem</Button>

    <CommandPalette.Root
      open={resultOpen}
      onOpenChange={(open) => (resultOpen = open)}
      items={searchResults}
      value={resultSearch}
      onValueChange={(v) => (resultSearch = v)}
      itemToStringValue={(item) => item.title}
      getSelectableItems={(items) => items}
    >
      <CommandPalette.Input placeholder="Search documentation..." />
      <CommandPalette.List>
        <CommandPalette.Results>
          {#snippet render(item)}
            <CommandPalette.ResultItem
              value={item}
              title={item.title}
              breadcrumbs={item.breadcrumbs}
              onClick={() => (resultOpen = false)}
            >
              {#snippet icon()}
                <Icon name={item.icon} size={16} />
              {/snippet}
            </CommandPalette.ResultItem>
          {/snippet}
        </CommandPalette.Results>
        <CommandPalette.Empty>No pages found</CommandPalette.Empty>
      </CommandPalette.List>
      <CommandPalette.Footer>
        <span class="flex items-center gap-2">
          <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">↑↓</kbd>
          <span>Navigate</span>
        </span>
        <span class="flex items-center gap-2">
          <kbd class="rounded border border-kumo-hairline bg-kumo-base px-1.5 py-0.5 text-[10px]">⌘↵</kbd>
          <span>Open in new tab</span>
        </span>
      </CommandPalette.Footer>
    </CommandPalette.Root>
  </div>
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
