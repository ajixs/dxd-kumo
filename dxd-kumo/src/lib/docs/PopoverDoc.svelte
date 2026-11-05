<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import Popover from '../custom/popover-compound.js';

  const barrelCode = `import { Popover } from '@dxd/kumo';`;
  const granularCode = `import { Popover } from '@dxd/kumo/components/popover';`;

  const usageCode = `<script>
  import { Popover } from "@dxd/kumo";
<\/script>

<Popover.Root>
  <Popover.Trigger>Open popover</Popover.Trigger>
  <Popover.Portal>
    <Popover.Content side="bottom" align="start">
      <Popover.Title>Notifications</Popover.Title>
      <Popover.Description>You have 1 new message.</Popover.Description>
      <Popover.Close>Close</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`;

  const renderCode = `<Popover.Trigger render={({ props }) => (
  <button {...props}>Render-driven trigger</button>
)} />`;

  const sideCode = `<Popover.Content side="top">Top</Popover.Content>
<Popover.Content side="bottom">Bottom</Popover.Content>
<Popover.Content side="left">Left</Popover.Content>
<Popover.Content side="right">Right</Popover.Content>`;

  const alignmentCode = `<Popover.Content align="start">Start</Popover.Content>
<Popover.Content align="center">Center</Popover.Content>
<Popover.Content align="end">End</Popover.Content>`;

  const controlledCode = `<script>
  import { Popover } from "@dxd/kumo";

  let open = $state(false);
<\/script>

<Popover.Root bind:open>
  <Popover.Trigger>{open ? 'Close' : 'Open popover'}</Popover.Trigger>
  <Popover.Portal>
    <Popover.Content side="bottom" align="start">
      {open ? 'Open content' : 'Nothing to see'}
      <Popover.Close on:click={() => (open = false)}>Close</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`;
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
      <Popover.Content side="bottom" align="start">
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

<h2>Placements and alignment</h2>
<p>
  <code>side</code> selects which edge of the trigger the popover opens toward;
  <code>align</code> selects the alignment along that edge.
</p>
<ComponentExample code={sideCode} controlled={false}>
  <div class="grid grid-cols-2 gap-4">
    <Popover.Root><Popover.Trigger>Top</Popover.Trigger>
      <Popover.Portal><Popover.Content side="top">Top</Popover.Content></Popover.Portal>
    </Popover.Root>
    <Popover.Root><Popover.Trigger>Bottom</Popover.Trigger>
      <Popover.Portal><Popover.Content side="bottom">Bottom</Popover.Content></Popover.Portal>
    </Popover.Root>
    <Popover.Root><Popover.Trigger>Left</Popover.Trigger>
      <Popover.Portal><Popover.Content side="left">Left</Popover.Content></Popover.Portal>
    </Popover.Root>
    <Popover.Root><Popover.Trigger>Right</Popover.Trigger>
      <Popover.Portal><Popover.Content side="right">Right</Popover.Content></Popover.Portal>
    </Popover.Root>
  </div>
</ComponentExample>

<h3>Variants</h3>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th class="px-4 py-3 text-left font-semibold">side</th>
        <th class="px-4 py-3 text-left font-semibold">Description</th>
        <th class="px-4 py-3 text-left font-semibold">Use case</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">top</td>
        <td class="px-4 py-3 text-xs">Popover appears above the trigger</td>
        <td class="px-4 py-3 text-xs">Tooltips above a control</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">bottom</td>
        <td class="px-4 py-3 text-xs">Popover appears below the trigger</td>
        <td class="px-4 py-3 text-xs">Default: menus and settings</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">left</td>
        <td class="px-4 py-3 text-xs">Popover appears to the left of the trigger</td>
        <td class="px-4 py-3 text-xs">Docked panels, right-to-left layouts</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">right</td>
        <td class="px-4 py-3 text-xs">Popover appears to the right of the trigger</td>
        <td class="px-4 py-3 text-xs">Side sheets, confirmations</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Alignment</h3>
<ComponentExample code={alignmentCode} controlled={false}>
  <Popover.Root><Popover.Trigger>Start</Popover.Trigger>
    <Popover.Portal><Popover.Content align="start">Start</Popover.Content></Popover.Portal>
  </Popover.Root>
  <Popover.Root><Popover.Trigger>Center</Popover.Trigger>
    <Popover.Portal><Popover.Content align="center">Center</Popover.Content></Popover.Portal>
  </Popover.Root>
  <Popover.Root><Popover.Trigger>End</Popover.Trigger>
    <Popover.Portal><Popover.Content align="end">End</Popover.Content></Popover.Portal>
  </Popover.Root>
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
