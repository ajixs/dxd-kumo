<script>
  import Tooltip from '../custom/Tooltip.svelte';
  import TooltipProvider from '../custom/TooltipProvider.svelte';
  import Button from '../custom/Button.svelte';
  import Icon from '../custom/Icon.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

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

  const basicCode = `<script>
  import { Button, Icon, Tooltip, TooltipProvider } from '@dxd/kumo';
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet child({ props })}
  <Button {...props} shape="square" icon={plusIcon} aria-label="Add new item" />
{/snippet}

<TooltipProvider>
  <Tooltip content="Add new item" {child} />
</TooltipProvider>`;

  const multipleCode = `<script>
  import { Button, Icon, Tooltip } from '@dxd/kumo';
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet translateIcon()}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 256 256"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="16"
    aria-hidden="true"
  >
    <polyline points="240 216 184 104 128 216" />
    <line x1="144" y1="184" x2="224" y2="184" />
    <line x1="96" y1="32" x2="96" y2="56" />
    <line x1="32" y1="56" x2="160" y2="56" />
    <path d="M128,56a96,96,0,0,1-96,96" />
    <path d="M69.47,88A96,96,0,0,0,160,152" />
  </svg>
{/snippet}

{#snippet addChild({ props })}
  <Button {...props} shape="square" icon={plusIcon} aria-label="Add" />
{/snippet}

{#snippet languageChild({ props })}
  <Button {...props} shape="square" icon={translateIcon} aria-label="Change language" />
{/snippet}

<div class="flex flex-wrap gap-2">
  <Tooltip content="Add" child={addChild} />
  <Tooltip content="Change language" child={languageChild} />
</div>`;

  const longContentCode = `<script>
  import { Button, Tooltip } from '@dxd/kumo';

  const longContent =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.';
<\/script>

{#snippet leftChild({ props })}
  <Button {...props} variant="secondary">Near left edge</Button>
{/snippet}

{#snippet centerChild({ props })}
  <Button {...props} variant="secondary">Centered</Button>
{/snippet}

{#snippet rightChild({ props })}
  <Button {...props} variant="secondary">Near right edge</Button>
{/snippet}

<div class="flex w-full flex-wrap justify-between gap-2">
  <Tooltip content={longContent} side="bottom" child={leftChild} />
  <Tooltip content={longContent} side="bottom" child={centerChild} />
  <Tooltip content={longContent} side="bottom" child={rightChild} />
</div>`;

  const delayCode = `<script>
  import { Button, Tooltip } from '@dxd/kumo';
<\/script>

{#snippet slowChild({ props })}
  <Button {...props} variant="secondary">1s open delay</Button>
{/snippet}

{#snippet lingerChild({ props })}
  <Button {...props} variant="secondary">500ms close delay</Button>
{/snippet}

{#snippet instantChild({ props })}
  <Button {...props} variant="secondary">Instant + 1s close</Button>
{/snippet}

<div class="flex flex-wrap gap-4">
  <Tooltip content="Opens after 1 second" delay={1000} child={slowChild} />
  <Tooltip content="Stays open 500ms after leaving" closeDelay={500} child={lingerChild} />
  <Tooltip content="Instant open, stays 1s" delay={0} closeDelay={1000} child={instantChild} />
</div>`;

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

  const longContent =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet translateIcon()}
  <!-- Phosphor Translate regular icon (multi-element, not in ICON_PATHS) -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 256 256"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="16"
    aria-hidden="true"
  >
    <polyline points="240 216 184 104 128 216" />
    <line x1="144" y1="184" x2="224" y2="184" />
    <line x1="96" y1="32" x2="96" y2="56" />
    <line x1="32" y1="56" x2="160" y2="56" />
    <path d="M128,56a96,96,0,0,1-96,96" />
    <path d="M69.47,88A96,96,0,0,0,160,152" />
  </svg>
{/snippet}

<h1>Tooltip</h1>
<p>A popup that displays information related to an element when it receives keyboard focus or hover.</p>

<ComponentExample code={basicCode}>
  <TooltipProvider>
    <Tooltip content="Add new item">
      {#snippet child({ props })}
        <Button {...props} shape="square" icon={plusIcon} aria-label="Add new item" />
      {/snippet}
    </Tooltip>
  </TooltipProvider>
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
  <TooltipProvider>
    <Tooltip content="Add">
      {#snippet child({ props })}
        <Button {...props} shape="square" icon={plusIcon} aria-label="Add" />
      {/snippet}
    </Tooltip>
  </TooltipProvider>
</ComponentExample>

<h3>Multiple Tooltips</h3>
<ComponentExample code={multipleCode}>
  <TooltipProvider>
    <div class="flex flex-wrap gap-2">
      <Tooltip content="Add">
        {#snippet child({ props })}
          <Button {...props} shape="square" icon={plusIcon} aria-label="Add" />
        {/snippet}
      </Tooltip>
      <Tooltip content="Change language">
        {#snippet child({ props })}
          <Button {...props} shape="square" icon={translateIcon} aria-label="Change language" />
        {/snippet}
      </Tooltip>
    </div>
  </TooltipProvider>
</ComponentExample>

<h3>Long Content / Overflow</h3>
<p>
  Tooltips with long content automatically constrain their width to the available
  viewport space using the positioner's available-width value. Hover over the
  edge buttons to see the tooltip wrap instead of overflowing the viewport.
</p>
<ComponentExample code={longContentCode}>
  <TooltipProvider>
    <div class="flex w-full flex-wrap justify-between gap-2">
      <Tooltip content={longContent} side="bottom">
        {#snippet child({ props })}
          <Button {...props} variant="secondary">Near left edge</Button>
        {/snippet}
      </Tooltip>
      <Tooltip content={longContent} side="bottom">
        {#snippet child({ props })}
          <Button {...props} variant="secondary">Centered</Button>
        {/snippet}
      </Tooltip>
      <Tooltip content={longContent} side="bottom">
        {#snippet child({ props })}
          <Button {...props} variant="secondary">Near right edge</Button>
        {/snippet}
      </Tooltip>
    </div>
  </TooltipProvider>
</ComponentExample>

<h3>Delay Control</h3>
<p>
  Use <code>delay</code> to control how long to wait before opening (default:
  600ms) and <code>closeDelay</code> to control how long to wait before closing
  (default: 0ms).
</p>
<ComponentExample code={delayCode}>
  <TooltipProvider>
    <div class="flex flex-wrap gap-4">
      <Tooltip content="Opens after 1 second" delay={1000}>
        {#snippet child({ props })}
          <Button {...props} variant="secondary">1s open delay</Button>
        {/snippet}
      </Tooltip>
      <Tooltip content="Stays open 500ms after leaving" closeDelay={500}>
        {#snippet child({ props })}
          <Button {...props} variant="secondary">500ms close delay</Button>
        {/snippet}
      </Tooltip>
      <Tooltip content="Instant open, stays 1s" delay={0} closeDelay={1000}>
        {#snippet child({ props })}
          <Button {...props} variant="secondary">Instant + 1s close</Button>
        {/snippet}
      </Tooltip>
    </div>
  </TooltipProvider>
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
