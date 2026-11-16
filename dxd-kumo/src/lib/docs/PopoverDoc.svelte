<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import Popover from '../custom/popover-compound.js';
  import Button from '../custom/Button.svelte';
  import Icon from '../custom/Icon.svelte';

  const barrelCode = `import { Popover } from '@dxd/kumo';`;
  const granularCode = `import { Popover } from '@dxd/kumo/components/popover';`;

  const usageCode = `<script>
  import { Popover, Button } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props}>Open</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Popover Title</Popover.Title>
        <Popover.Description>Popover content goes here.</Popover.Description>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const basicCode = `<script>
  import { Popover, Button } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props}>Open Popover</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Popover Title</Popover.Title>
        <Popover.Description>
          This is a basic popover with a title and description.
        </Popover.Description>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const legacyCode = `<script>
  import { Popover, Button } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="secondary">Open legacy Content</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-72">
    <Popover.Title>Compatibility mode</Popover.Title>
    <Popover.Description>
      This legacy wrapper fades in without scaling or transforming.
    </Popover.Description>
  </Popover.Content>
</Popover.Root>`;

  const overflowCode = `<script>
  import { Popover } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>Open scrollable Popover</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="w-72">
        <Popover.Arrow />
        <Popover.Title>Recent notifications</Popover.Title>
        <Popover.Description>
          The list scrolls while the heading and arrow stay in place.
        </Popover.Description>
        <div aria-label="Recent notifications" class="mt-3 max-h-40 overflow-y-auto rounded-md border border-kumo-hairline outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand" tabindex="0">
          {#each Array.from({ length: 10 }, (_, index) => index + 1) as index (index)}
            <div class="border-b border-kumo-hairline px-3 py-2 last:border-b-0">Notification {index}</div>
          {/each}
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const cssVariablesCode = `<script>
  import { Popover } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>Open tall Popover</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="h-80 max-h-[var(--available-height)] w-72">
        <Popover.Arrow />
        <Popover.Title>Available-height popup</Popover.Title>
        <Popover.Description>
          The popup is 320px tall unless the viewport provides less space.
        </Popover.Description>
        <div aria-label="Popover rows" class="mt-3 min-h-0 flex-1 overflow-y-auto rounded-md border border-kumo-hairline outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand" tabindex="0">
          {#each Array.from({ length: 12 }, (_, index) => index + 1) as index (index)}
            <div class="border-b border-kumo-hairline px-3 py-2 last:border-b-0">Row {index}</div>
          {/each}
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const withCloseCode = `<script>
  import { Popover } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>Open Settings</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Settings</Popover.Title>
        <Popover.Description>
          Configure your preferences below.
        </Popover.Description>
        <div class="mt-3">
          <Popover.Close>Close</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const positioningCode = `<script>
  import { Popover, Button } from "@dxd/kumo";
<\/script>

<div class="flex flex-wrap gap-4">
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Bottom</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="bottom">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Bottom</Popover.Title>
          <Popover.Description>Popover on bottom (default).</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>

  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Top</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="top">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Top</Popover.Title>
          <Popover.Description>Popover on top.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>

  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Left</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="left">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Left</Popover.Title>
          <Popover.Description>Popover on left.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>

  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Right</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="right">
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Right</Popover.Title>
          <Popover.Description>Popover on right.</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</div>`;

  const customContentCode = `<script>
  import { Popover, Button } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>User Profile</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="w-64">
        <Popover.Arrow />
        <div class="flex items-center gap-3">
          <div class="size-10 rounded-full bg-kumo-recessed"></div>
          <div>
            <Popover.Title>Jane Doe</Popover.Title>
            <p class="text-sm text-kumo-subtle">jane@example.com</p>
          </div>
        </div>
        <div class="mt-3 flex gap-2 border-t border-kumo-hairline pt-3">
          <Button variant="secondary" size="sm" class="flex-1">Profile</Button>
          <Popover.Close class="flex-1">Sign Out</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const openOnHoverCode = `<script>
  import { Popover } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger openOnHover openDelay={200}>Hover Me</Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Hover Triggered</Popover.Title>
        <Popover.Description>
          This popover opens on hover with a 200ms delay. It can still contain
          interactive content like buttons and links.
        </Popover.Description>
        <div class="mt-3">
          <Popover.Close>Got it</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  const virtualAnchorCode = `<script>
  import { Popover, Button, Icon } from "@dxd/kumo";

  let selectedRow = $state(null);
  let anchorRect = $state(null);
  const rowRefs = new Map();

  const rows = [
    { id: "1", name: "api-gateway", status: "Active" },
    { id: "2", name: "auth-service", status: "Active" },
    { id: "3", name: "worker-prod", status: "Paused" },
  ];

  function registerRow(node, id) {
    rowRefs.set(id, node);
    return {
      update(nextId) {
        rowRefs.set(nextId, node);
      },
    };
  }

  function handleEdit(id) {
    const row = rowRefs.get(id);
    if (row) {
      anchorRect = row.getBoundingClientRect();
      selectedRow = id;
    }
  }
<\/script>

<div class="w-full">
  <div class="overflow-hidden rounded-lg border border-kumo-hairline">
    <table class="w-full text-sm">
      <thead class="bg-kumo-elevated">
        <tr>
          <th class="px-4 py-2 text-left font-medium">Name</th>
          <th class="px-4 py-2 text-left font-medium">Status</th>
          <th class="w-12 px-4 py-2"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-kumo-hairline">
        {#each rows as row (row.id)}
          <tr
            class={selectedRow === row.id ? "bg-kumo-recessed" : "bg-kumo-base"}
            use:registerRow={row.id}
          >
            <td class="px-4 py-2 font-mono">{row.name}</td>
            <td class="px-4 py-2 text-kumo-subtle">{row.status}</td>
            <td class="px-4 py-2">
              <Button
                size="xs"
                variant="ghost"
                shape="square"
                aria-label="Actions for {row.name}"
                onclick={() => handleEdit(row.id)}
              >
                <Icon name="dots-three" size={16} />
              </Button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <Popover.Root
    open={selectedRow !== null}
    onOpenChange={(nextOpen) => !nextOpen && (selectedRow = null)}
  >
    <Popover.Portal>
      <Popover.Positioner
        side="left"
        anchor={anchorRect ? { getBoundingClientRect: () => anchorRect } : undefined}
      >
        <Popover.Popup class="w-72">
          <Popover.Arrow />
          <Popover.Title>Edit {selectedRow}</Popover.Title>
          <Popover.Description>
            The popover anchors to the selected row, not the icon button.
          </Popover.Description>
          <div class="mt-3">
            <Popover.Close>Close</Popover.Close>
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</div>`;

  const heroCode = `<script>
  import { Popover, Button, Icon } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} shape="square" aria-label="Notifications">
        <Icon name="bell" size={16} />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <Popover.Arrow />
        <Popover.Title>Notifications</Popover.Title>
        <Popover.Description>You are all caught up. Good job!</Popover.Description>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`;

  // ---- Virtual anchor demo state (mirrors upstream PopoverVirtualAnchorDemo) ----
  let selectedRow = $state(null);
  let anchorRect = $state(null);
  const rowRefs = new Map();

  const rows = [
    { id: '1', name: 'api-gateway', status: 'Active' },
    { id: '2', name: 'auth-service', status: 'Active' },
    { id: '3', name: 'worker-prod', status: 'Paused' },
  ];

  // A Svelte action only runs `update` when its parameter CHANGES, so the first
  // render never populated the map and `handleEdit` found no row — the popover
  // simply never opened. Register inside the action body too.
  function registerRow(row, id) {
    rowRefs.set(id, row);
    return {
      update(nextId) {
        rowRefs.set(nextId, row);
      },
    };
  }

  function handleEdit(id) {
    const row = rowRefs.get(id);
    if (row) {
      anchorRect = row.getBoundingClientRect();
      selectedRow = id;
    }
  }
</script>

<h1>Popover</h1>

<!-- Hero: notifications popover -->
<ComponentExample code={heroCode}>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} shape="square" aria-label="Notifications">
          <Icon name="bell" size={16} />
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Notifications</Popover.Title>
          <Popover.Description>You are all caught up. Good job!</Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Popover vs Tooltip</h2>
<p>
  While popovers can be triggered on hover (using <code>openOnHover</code>), they
  serve a different purpose than tooltips. Understanding when to use each is
  important for accessibility and user experience.
</p>
<div class="not-prose overflow-hidden rounded-lg border border-kumo-hairline">
  <table class="w-full text-sm">
    <thead class="bg-kumo-elevated">
      <tr>
        <th class="px-4 py-3 text-left font-semibold"></th>
        <th class="px-4 py-3 text-left font-semibold">Tooltip</th>
        <th class="px-4 py-3 text-left font-semibold">Popover</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-kumo-hairline">
      <tr>
        <td class="px-4 py-3 font-medium">Purpose</td>
        <td class="px-4 py-3 text-kumo-subtle">
          Short, non-interactive text labels for identification
        </td>
        <td class="px-4 py-3 text-kumo-subtle">
          Rich, interactive content containers
        </td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-medium">Content</td>
        <td class="px-4 py-3 text-kumo-subtle">Plain text only</td>
        <td class="px-4 py-3 text-kumo-subtle">
          Any content: links, buttons, forms, images
        </td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-medium">Trigger</td>
        <td class="px-4 py-3 text-kumo-subtle">Hover or focus</td>
        <td class="px-4 py-3 text-kumo-subtle">Click (default) or hover</td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-medium">ARIA Role</td>
        <td class="px-4 py-3"><code>role="tooltip"</code></td>
        <td class="px-4 py-3"><code>aria-haspopup</code></td>
      </tr>
      <tr>
        <td class="px-4 py-3 font-medium">Keyboard</td>
        <td class="px-4 py-3 text-kumo-subtle">Not focusable</td>
        <td class="px-4 py-3 text-kumo-subtle">
          Focus moves inside, traps when open
        </td>
      </tr>
    </tbody>
  </table>
</div>
<p>
  <strong>Use a Tooltip</strong> when you need to label an icon button or provide a
  brief explanation. <strong>Use a Popover</strong> when users need to interact with
  the content inside, such as clicking links, filling out forms, or dismissing with
  a button.
</p>

<h2>Examples</h2>

<h3>Basic Popover</h3>
<ComponentExample code={basicCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props}>Open Popover</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Popover Title</Popover.Title>
          <Popover.Description>
            This is a basic popover with a title and description.
          </Popover.Description>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Deprecated Content compatibility</h3>
<p>
  <code>Popover.Content</code> is deprecated, but remains available so existing
  popovers do not break. It combines <code>Portal</code>, <code>Positioner</code>,
  <code>Popup</code>, and <code>Arrow</code> into one component and fades in
  smoothly using opacity only, without a scale or transform animation. New popovers
  should compose the individual parts as shown in the basic example.
</p>
<ComponentExample code={legacyCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="secondary">Open legacy Content</Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Content class="w-72">
      <Popover.Title>Compatibility mode</Popover.Title>
      <Popover.Description>
        This legacy wrapper fades in without scaling or transforming.
      </Popover.Description>
    </Popover.Content>
  </Popover.Root>
</ComponentExample>

<h3>Scrollable content</h3>
<p>
  When the arrow and heading should remain fixed, place the overflowing content
  in an inner scroll container. Existing overflow styles on the deprecated
  <code>Popover.Content</code> remain supported by its fade-only transition.
</p>
<ComponentExample code={overflowCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>Open scrollable Popover</Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup class="w-72">
          <Popover.Arrow />
          <Popover.Title>Recent notifications</Popover.Title>
          <Popover.Description>
            The list scrolls while the heading and arrow stay in place.
          </Popover.Description>
          <div
            aria-label="Recent notifications"
            class="mt-3 max-h-40 overflow-y-auto rounded-md border border-kumo-hairline outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
            tabindex="0"
          >
            {#each Array.from({ length: 10 }, (_, index) => index + 1) as index (index)}
              <div class="border-b border-kumo-hairline px-3 py-2 last:border-b-0">Notification {index}</div>
            {/each}
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>CSS variables</h3>
<p>
  bits-ui exposes the space between the trigger and the viewport edge as
  <code>--available-height</code>. This example gives the popup a preferred height of
  320px, then uses the variable as its maximum height so the popup shrinks and
  its inner content scrolls when less space is available.
</p>
<ComponentExample code={cssVariablesCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>Open tall Popover</Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup class="h-80 max-h-[var(--available-height)] w-72">
          <Popover.Arrow />
          <Popover.Title>Available-height popup</Popover.Title>
          <Popover.Description>
            The popup is 320px tall unless the viewport provides less space.
          </Popover.Description>
          <div
            aria-label="Popover rows"
            class="mt-3 min-h-0 flex-1 overflow-y-auto rounded-md border border-kumo-hairline outline-none focus-visible:ring-2 focus-visible:ring-kumo-brand"
            tabindex="0"
          >
            {#each Array.from({ length: 12 }, (_, index) => index + 1) as index (index)}
              <div class="border-b border-kumo-hairline px-3 py-2 last:border-b-0">Row {index}</div>
            {/each}
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>With Close Button</h3>
<ComponentExample code={withCloseCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>Open Settings</Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Settings</Popover.Title>
          <Popover.Description>
            Configure your preferences below.
          </Popover.Description>
          <div class="mt-3">
            <Popover.Close>Close</Popover.Close>
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Positioning</h3>
<p>
  Use the <code>side</code> prop on <code>Popover.Positioner</code> to control where
  the popover appears relative to the trigger.
</p>
<ComponentExample code={positioningCode} controlled={false}>
  <div class="flex flex-wrap gap-4">
    <Popover.Root>
      <Popover.Trigger>
        {#snippet render({ props })}
          <Button {...props} variant="secondary">Bottom</Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Bottom</Popover.Title>
            <Popover.Description>Popover on bottom (default).</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>

    <Popover.Root>
      <Popover.Trigger>
        {#snippet render({ props })}
          <Button {...props} variant="secondary">Top</Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="top">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Top</Popover.Title>
            <Popover.Description>Popover on top.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>

    <Popover.Root>
      <Popover.Trigger>
        {#snippet render({ props })}
          <Button {...props} variant="secondary">Left</Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="left">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Left</Popover.Title>
            <Popover.Description>Popover on left.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>

    <Popover.Root>
      <Popover.Trigger>
        {#snippet render({ props })}
          <Button {...props} variant="secondary">Right</Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="right">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Right</Popover.Title>
            <Popover.Description>Popover on right.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  </div>
</ComponentExample>

<h3>Custom Content</h3>
<p>
  Popovers can contain any content, including custom layouts with avatars,
  buttons, and more.
</p>
<ComponentExample code={customContentCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>User Profile</Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup class="w-64">
          <Popover.Arrow />
          <div class="flex items-center gap-3">
            <div class="size-10 rounded-full bg-kumo-recessed"></div>
            <div>
              <Popover.Title>Jane Doe</Popover.Title>
              <p class="text-sm text-kumo-subtle">jane@example.com</p>
            </div>
          </div>
          <div class="mt-3 flex gap-2 border-t border-kumo-hairline pt-3">
            <Button variant="secondary" size="sm" class="flex-1">Profile</Button>
            <Popover.Close class="flex-1">Sign Out</Popover.Close>
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Open on Hover</h3>
<p>
  Use <code>openOnHover</code> on the trigger to open the popover when the user hovers
  over it. You can also specify an <code>openDelay</code> in milliseconds before the
  popover appears.
</p>
<ComponentExample code={openOnHoverCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger openOnHover openDelay={200}>Hover Me</Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner>
        <Popover.Popup>
          <Popover.Arrow />
          <Popover.Title>Hover Triggered</Popover.Title>
          <Popover.Description>
            This popover opens on hover with a 200ms delay. It can still contain
            interactive content like buttons and links.
          </Popover.Description>
          <div class="mt-3">
            <Popover.Close>Got it</Popover.Close>
          </div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Virtual Anchor</h3>
<p>
  Use the <code>anchor</code> prop on <code>Popover.Positioner</code> to position the
  popover against an element other than the trigger, or against a virtual point
  (e.g., a <code>DOMRect</code> from <code>getBoundingClientRect()</code>). This is
  useful when the trigger and the desired anchor are in different component trees.
</p>
<ComponentExample code={virtualAnchorCode} controlled={false}>
  <div class="w-full">
    <div class="overflow-hidden rounded-lg border border-kumo-hairline">
      <table class="w-full text-sm">
        <thead class="bg-kumo-elevated">
          <tr>
            <th class="px-4 py-2 text-left font-medium">Name</th>
            <th class="px-4 py-2 text-left font-medium">Status</th>
            <th class="w-12 px-4 py-2"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-kumo-hairline">
          {#each rows as row (row.id)}
            <tr
              class={selectedRow === row.id ? 'bg-kumo-recessed' : 'bg-kumo-base'}
              use:registerRow={row.id}
            >
              <td class="px-4 py-2 font-mono">{row.name}</td>
              <td class="px-4 py-2 text-kumo-subtle">{row.status}</td>
              <td class="px-4 py-2">
                <Button
                  size="xs"
                  variant="ghost"
                  shape="square"
                  aria-label={`Actions for ${row.name}`}
                  onclick={() => handleEdit(row.id)}
                >
                  <Icon name="dots-three" size={16} />
                </Button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    <Popover.Root
      open={selectedRow !== null}
      onOpenChange={(nextOpen) => !nextOpen && (selectedRow = null)}
    >
      <Popover.Portal>
        <Popover.Positioner
          side="left"
          anchor={anchorRect ? { getBoundingClientRect: () => anchorRect } : undefined}
        >
          <Popover.Popup class="w-72">
            <Popover.Arrow />
            <Popover.Title>
              Edit {rows.find((row) => row.id === selectedRow)?.name}
            </Popover.Title>
            <Popover.Description>
              The popover anchors to the selected row, not the icon button.
            </Popover.Description>
            <div class="mt-3">
              <Popover.Close>Close</Popover.Close>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  </div>
</ComponentExample>

<h2>API Reference</h2>

<h3>Popover.Root</h3>
<p>The root component that manages the popover's open state.</p>
<PropsTable component="Popover" />

<h3>Popover.Trigger</h3>
<p>
  A button that opens the popover when clicked. Use <code>render</code> to render
  your own element.
</p>
<PropsTable component="Popover.Trigger" />

<h3>Popover.Portal</h3>
<p>
  Renders the popover outside the application DOM hierarchy. It uses the container
  from <code>KumoPortalProvider</code> by default and accepts a <code>container</code>
  prop to override it.
</p>
<PropsTable component="Popover.Portal" />

<h3>Popover.Backdrop</h3>
<p>An optional backdrop rendered behind the popover.</p>
<PropsTable component="Popover.Backdrop" />

<h3>Popover.Positioner</h3>
<p>
  Positions the popup relative to its trigger or an <code>anchor</code>. Use
  <code>side</code>, <code>align</code>, and their offset props to control placement.
</p>
<PropsTable component="Popover.Positioner" />

<h3>Popover.Popup</h3>
<p>
  The styled popup container. Place <code>Popover.Arrow</code> and the popover
  content directly inside it.
</p>
<PropsTable component="Popover.Popup" />

<h3>Popover.Arrow</h3>
<p>An optional arrow that points toward the popover's anchor.</p>
<PropsTable component="Popover.Arrow" />

<h3>Popover.Viewport</h3>
<p>
  A viewport for animating content changes when one popup is shared by multiple
  triggers. It is not required for ordinary popovers or scrolling content.
</p>
<PropsTable component="Popover.Viewport" />

<h3>Popover.Content</h3>
<p>
  A deprecated compatibility wrapper that combines <code>Portal</code>,
  <code>Positioner</code>, <code>Popup</code>, and <code>Arrow</code>. Existing
  usages remain supported, but new code should compose the individual parts shown
  above.
</p>
<PropsTable component="Popover.Content" />

<h3>Popover.Title</h3>
<p>A heading that labels the popover for accessibility.</p>
<PropsTable component="Popover.Title" />

<h3>Popover.Description</h3>
<p>A paragraph providing additional context about the popover content.</p>
<PropsTable component="Popover.Description" />

<h3>Popover.Close</h3>
<p>
  A button that closes the popover when clicked. Use <code>render</code> to render
  your own element.
</p>
<PropsTable component="Popover.Close" />
