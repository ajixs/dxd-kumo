<script>
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import TooltipBasic from './demos/tooltip/Basic.svelte';
  import TooltipMultipleTooltips from './demos/tooltip/MultipleTooltips.svelte';
  import TooltipLongContent from './demos/tooltip/LongContent.svelte';
  import TooltipDelayControl from './demos/tooltip/DelayControl.svelte';
  import basicCode from './demos/tooltip/Basic.svelte?raw';
  import multipleCode from './demos/tooltip/MultipleTooltips.svelte?raw';
  import longContentCode from './demos/tooltip/LongContent.svelte?raw';
  import delayCode from './demos/tooltip/DelayControl.svelte?raw';

  // Hash routing owns `location.hash`, so a plain `href="#tooltipprovider"`
  // would be read as a route and land on the Stub fallback. In-page jumps are
  // done by scrolling instead.
  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const barrelCode = `import { Tooltip, TooltipProvider } from '@dxd/kumo';`;
  const granularCode = `import { Tooltip, TooltipProvider } from '@dxd/kumo/components/tooltip';`;

  // The trigger element must BE the interactive element. Passing `child` lets
  // Tooltip merge its trigger props into that element instead of wrapping it in
  // a second <button> (which would nest interactive content and leave the outer
  // button without an accessible name).
  const usageCode = `<script>
  import { Button, Tooltip } from '@dxd/kumo';
<\/script>

{#snippet child({ props })}
  <Button {...props}>Hover me</Button>
{/snippet}

<Tooltip content="Tooltip text" {child} />`;





  const providerCode = `<script>
  import { Button, Icon, Tooltip, TooltipProvider } from '@dxd/kumo';
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<!-- Wrap your app or layout once -->
<TooltipProvider>
  <!-- your app goes here -->

  <!-- Then use Tooltip anywhere inside -->
  <Tooltip content="Add">
    {#snippet child({ props })}
      <Button {...props} shape="square" icon={plusIcon} aria-label="Add" />
    {/snippet}
  </Tooltip>
</TooltipProvider>`;

</script>

<h1>Tooltip</h1>
<p>A popup that displays information related to an element when it receives keyboard focus or hover.</p>

<ComponentExample code={basicCode}>
  <TooltipBasic />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<p>
  For delay grouping across multiple tooltips, see
  <button
    type="button"
    class="cursor-pointer text-kumo-link hover:underline"
    onclick={() => scrollToSection('tooltipprovider')}
  >TooltipProvider</button>.
</p>

<h2>Examples</h2>

<h3>Basic Tooltip</h3>
<ComponentExample code={basicCode}>
  <TooltipBasic />
</ComponentExample>

<h3>Multiple Tooltips</h3>
<ComponentExample code={multipleCode}>
  <TooltipMultipleTooltips />
</ComponentExample>

<h3>Long Content / Overflow</h3>
<p>
  Tooltips with long content automatically constrain their width to the available
  viewport space using the positioner's available-width value. Hover over the
  edge buttons to see the tooltip wrap instead of overflowing the viewport.
</p>
<ComponentExample code={longContentCode}>
  <TooltipLongContent />
</ComponentExample>

<h3>Delay Control</h3>
<p>
  Use <code>delay</code> to control how long to wait before opening (default:
  600ms) and <code>closeDelay</code> to control how long to wait before closing
  (default: 0ms).
</p>
<ComponentExample code={delayCode}>
  <TooltipDelayControl />
</ComponentExample>

<h2 id="tooltipprovider">TooltipProvider</h2>
<p>
  <code>TooltipProvider</code> groups multiple tooltips so that after the first
  tooltip has been shown, switching to another skips the open delay. Place it
  once at your app root or layout — not around each individual
  <code>Tooltip</code>.
</p>
<Snippet code={providerCode} lang="svelte" />

<h2>API Reference</h2>

<h3>Tooltip</h3>
<PropsTable component="Tooltip" />

<h3>TooltipProvider</h3>
<PropsTable component="Tooltip.Provider" />
