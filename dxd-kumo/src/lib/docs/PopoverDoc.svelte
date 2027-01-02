<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import PopoverHero from './demos/popover/Hero.svelte';
  import PopoverBasic from './demos/popover/Basic.svelte';
  import PopoverLegacy from './demos/popover/Legacy.svelte';
  import PopoverScrollable from './demos/popover/Scrollable.svelte';
  import PopoverCssVariables from './demos/popover/CssVariables.svelte';
  import PopoverWithClose from './demos/popover/WithClose.svelte';
  import PopoverPositioning from './demos/popover/Positioning.svelte';
  import PopoverCustomContent from './demos/popover/CustomContent.svelte';
  import PopoverOpenOnHover from './demos/popover/OpenOnHover.svelte';
  import PopoverVirtualAnchor from './demos/popover/VirtualAnchor.svelte';
  import heroCode from './demos/popover/Hero.svelte?raw';
  import basicCode from './demos/popover/Basic.svelte?raw';
  import legacyCode from './demos/popover/Legacy.svelte?raw';
  import overflowCode from './demos/popover/Scrollable.svelte?raw';
  import cssVariablesCode from './demos/popover/CssVariables.svelte?raw';
  import withCloseCode from './demos/popover/WithClose.svelte?raw';
  import positioningCode from './demos/popover/Positioning.svelte?raw';
  import customContentCode from './demos/popover/CustomContent.svelte?raw';
  import openOnHoverCode from './demos/popover/OpenOnHover.svelte?raw';
  import virtualAnchorCode from './demos/popover/VirtualAnchor.svelte?raw';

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
</script>

<h1>Popover</h1>

<!-- Hero: notifications popover -->
<ComponentExample code={heroCode}>
  <PopoverHero />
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
  <PopoverBasic />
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
  <PopoverLegacy />
</ComponentExample>

<h3>Scrollable content</h3>
<p>
  When the arrow and heading should remain fixed, place the overflowing content
  in an inner scroll container. Existing overflow styles on the deprecated
  <code>Popover.Content</code> remain supported by its fade-only transition.
</p>
<ComponentExample code={overflowCode} controlled={false}>
  <PopoverScrollable />
</ComponentExample>

<h3>CSS variables</h3>
<p>
  bits-ui exposes the space between the trigger and the viewport edge as
  <code>--available-height</code>. This example gives the popup a preferred height of
  320px, then uses the variable as its maximum height so the popup shrinks and
  its inner content scrolls when less space is available.
</p>
<ComponentExample code={cssVariablesCode} controlled={false}>
  <PopoverCssVariables />
</ComponentExample>

<h3>With Close Button</h3>
<ComponentExample code={withCloseCode} controlled={false}>
  <PopoverWithClose />
</ComponentExample>

<h3>Positioning</h3>
<p>
  Use the <code>side</code> prop on <code>Popover.Positioner</code> to control where
  the popover appears relative to the trigger.
</p>
<ComponentExample code={positioningCode} controlled={false}>
  <PopoverPositioning />
</ComponentExample>

<h3>Custom Content</h3>
<p>
  Popovers can contain any content, including custom layouts with avatars,
  buttons, and more.
</p>
<ComponentExample code={customContentCode} controlled={false}>
  <PopoverCustomContent />
</ComponentExample>

<h3>Open on Hover</h3>
<p>
  Use <code>openOnHover</code> on the trigger to open the popover when the user hovers
  over it. You can also specify an <code>openDelay</code> in milliseconds before the
  popover appears.
</p>
<ComponentExample code={openOnHoverCode} controlled={false}>
  <PopoverOpenOnHover />
</ComponentExample>

<h3>Virtual Anchor</h3>
<p>
  Use the <code>anchor</code> prop on <code>Popover.Positioner</code> to position the
  popover against an element other than the trigger, or against a virtual point
  (e.g., a <code>DOMRect</code> from <code>getBoundingClientRect()</code>). This is
  useful when the trigger and the desired anchor are in different component trees.
</p>
<ComponentExample code={virtualAnchorCode} controlled={false}>
  <PopoverVirtualAnchor />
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
