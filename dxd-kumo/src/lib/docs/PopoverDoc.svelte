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
  import { Popover } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>Open popover</Popover.Trigger>
  <Popover.Portal>
    <Popover.Content side="bottom">
      <Popover.Title>Notifications</Popover.Title>
      <Popover.Description>You have 1 new message.</Popover.Description>
      <Popover.Close>Close</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`;

  const renderCode = `<Popover.Trigger render={({ props }) => (
  <button {...props}>Render-driven trigger</button>
)} />`;

  const positioningCode = `<script>
  import { Popover, Button } from "@dxd/kumo";
<\/script>

<div class="flex flex-wrap gap-4">
  {#each ["bottom", "top", "left", "right"] as side (side)}
    <Popover.Root>
      <Popover.Trigger>
        {#snippet render({ props })}
          <Button {...props} variant="secondary">{side}</Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content side={side}>
          <Popover.Title>{side}</Popover.Title>
          <Popover.Description>
            {side === "bottom" ? "Popover on bottom (default)." : \`Popover on \${side}.\`}
          </Popover.Description>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  {/each}
</div>`;

  const controlledCode = `<script>
  import { Popover } from "@dxd/kumo";

  let open = $state(false);
<\/script>

<Popover.Root bind:open>
  <Popover.Trigger>{open ? 'Close' : 'Open popover'}</Popover.Trigger>
  <Popover.Portal>
    <Popover.Content side="bottom">
      {open ? 'Open content' : 'Nothing to see'}
      <Popover.Close on:click={() => (open = false)}>Close</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`;

  const overflowCode = `<Popover.Root>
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

  const cssVariablesCode = `<Popover.Root>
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

  const withCloseCode = `<Popover.Root>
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

  const customContentCode = `<Popover.Root>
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

  const openOnHoverCode = `<Popover.Root>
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
  let selectedRow = $state(null);
  let anchorRect = $state(null);
  const rowRefs = new Map();

  const rows = [
    { id: "1", name: "api-gateway", status: "Active" },
    { id: "2", name: "auth-service", status: "Active" },
    { id: "3", name: "worker-prod", status: "Paused" },
  ];

  function handleEdit(id) {
    const row = rowRefs.get(id);
    if (row) {
      anchorRect = row.getBoundingClientRect();
      selectedRow = id;
    }
  }
<\/script>

<Popover.Root
  open={selectedRow !== null}
  onOpenChange={(nextOpen) => !nextOpen && (selectedRow = null)}
>
  <Popover.Portal>
    <Popover.Positioner
      side="left"
      anchor={anchorRect ? { getBoundingClientRect: () => anchorRect } : undefined}
    >
      <Popover.Popup>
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

  function handleEdit(id) {
    const row = rowRefs.get(id);
    if (row) {
      anchorRect = row.getBoundingClientRect();
      selectedRow = id;
    }
  }
</script>

<h1>Popover</h1>
<p>
  A floating popover anchored to a trigger. It renders through a portal so it escapes
  stacking contexts and available viewport clipping, and it ships the arrow, placement
  and positioning logic out of the box.
</p>

<ComponentExample code={usageCode} controlled={false}>
  <Popover.Root>
    <Popover.Trigger>Open popover</Popover.Trigger>
    <Popover.Portal>
      <Popover.Content side="bottom">
        <Popover.Title>Notifications</Popover.Title>
        <Popover.Description>You have 1 new message.</Popover.Description>
        <Popover.Close>Close</Popover.Close>
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  The Popover family is a compound component:
  <code>Popover.Root</code> owns the open state,
  <code>Popover.Trigger</code> activates it, and
  <code>Popover.Content</code> renders the popup with the arrow. A
  <code>Popover.Portal</code> is required so the popup escapes its container.
</p>
<Snippet code={usageCode} lang="svelte" />

<h3>Render-driven trigger</h3>
<p>
  Pass a <code>render</code> snippet when the trigger needs more control — it receives the
  primitive <code>props</code>, which must be spread onto your element.
</p>
<Snippet code={renderCode} lang="svelte" />

<h3>Positioning</h3>
<p>
  Use the <code>side</code> prop on <code>Popover.Content</code> to control where
  the popover appears relative to the trigger.
</p>
<ComponentExample code={positioningCode} controlled={false}>
  <div class="flex flex-wrap gap-4">
    {#each ['bottom', 'top', 'left', 'right'] as side (side)}
      <Popover.Root>
        <Popover.Trigger>
          {#snippet render({ props })}
            <Button {...props} variant="secondary">{side}</Button>
          {/snippet}
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content side={side}>
            <Popover.Title>{side}</Popover.Title>
            <Popover.Description>
              {side === 'bottom' ? 'Popover on bottom (default).' : `Popover on ${side}.`}
            </Popover.Description>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    {/each}
  </div>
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
  Use <code>openOnHover</code> on the trigger to open the popover when the user hovers over
  it. You can also specify an <code>openDelay</code> in milliseconds before the popover appears.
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
  Use the <code>anchor</code> prop on <code>Popover.Positioner</code> to position the popover against
  an element other than the trigger, or against a virtual point (e.g., a
  <code>DOMRect</code> from <code>getBoundingClientRect()</code>). This is useful when the trigger and
  the desired anchor are in different component trees.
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
              bind:this={rowRefs[row.id]}
              class={selectedRow === row.id ? 'bg-kumo-recessed' : 'bg-kumo-base'}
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
          <Popover.Popup>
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

<h2>Controlled open state</h2>
<p>
  Bind <code>open</code> to control the popover from the parent component. The
  <code>onOpenChange</code> callback mirrors the native open state.
</p>
<Snippet code={controlledCode} lang="svelte" />

<h2>API Reference</h2>

<h3>Popover Props</h3>
<p>Extends all native anchor attributes.</p>
<PropsTable component="Popover" />

<h3>Parts</h3>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th class="px-4 py-3 text-left font-semibold">Part</th>
        <th class="px-4 py-3 text-left font-semibold">Element</th>
        <th class="px-4 py-3 text-left font-semibold">Description</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Root</td>
        <td class="px-4 py-3 text-xs"><code>&lt;BitsPopover.Root /&gt;</code></td>
        <td class="px-4 py-3 text-xs">Root state machine that owns <code>open</code>.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Trigger</td>
        <td class="px-4 py-3 text-xs"><code>&lt;button&gt;</code></td>
        <td class="px-4 py-3 text-xs">The toggle; accepts a render snippet.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Portal</td>
        <td class="px-4 py-3 text-xs">portal</td>
        <td class="px-4 py-3 text-xs">Portals the popup to body.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Content</td>
        <td class="px-4 py-3 text-xs"><code>&lt;div&gt;</code></td>
        <td class="px-4 py-3 text-xs">Popup surface: placement, arrow, focus trap.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Title</td>
        <td class="px-4 py-3 text-xs"><code>&lt;h2&gt;</code></td>
        <td class="px-4 py-3 text-xs">Accessible name of the popup.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Description</td>
        <td class="px-4 py-3 text-xs"><code>&lt;p&gt;</code></td>
        <td class="px-4 py-3 text-xs">Assisting description.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Close</td>
        <td class="px-4 py-3 text-xs"><code>&lt;button&gt;</code></td>
        <td class="px-4 py-3 text-xs">Closes the popover.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Arrow</td>
        <td class="px-4 py-3 text-xs"><code>&lt;svg&gt;</code></td>
        <td class="px-4 py-3 text-xs">Predicate-colored arrow.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">Popover.Backdrop</td>
        <td class="px-4 py-3 text-xs"><code>&lt;div&gt;</code></td>
        <td class="px-4 py-3 text-xs">Self-attention scrim layer.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Design Guidelines</h2>

<h3>When to use each placement</h3>
<ul>
  <li><strong>top</strong> — the trigger is at the top of the viewport and space below is restricted</li>
  <li><strong>bottom</strong> — the default choice; most human-reading windows start below a control</li>
  <li><strong>left</strong> — docked drawers, right-to-left text when menus are blocked</li>
  <li><strong>right</strong> — when the trigger sits on the far left of a wide banner</li>
</ul>

<h3>Alignment</h3>
<ul>
  <li><strong>start</strong> — align the popup's leading edge with the trigger's</li>
  <li><strong>center</strong> — the default; safest when the trigger is wide</li>
  <li><strong>end</strong> — opposite of start; useful for small trigger groups</li>
</ul>

<h3>Accessibility</h3>
<ul>
  <li>Every Popover.Close must be at least two clicks or one Escape key from the popup</li>
  <li>Use the arrow from <code>Popover.Arrow</code> so the pointer points toward the trigger</li>
</ul>
