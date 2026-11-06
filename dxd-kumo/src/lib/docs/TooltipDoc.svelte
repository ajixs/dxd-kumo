<script>
  import Tooltip from '../custom/Tooltip.svelte';
  import Button from '../custom/Button.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Tooltip } from '@dxd/kumo';`;
  const granularCode = `import { Tooltip } from '@dxd/kumo/components/tooltip';`;

  // The trigger element must BE the interactive element. Passing `child` lets
  // Tooltip merge its trigger props into that element instead of wrapping it in
  // a second <button> (which would nest interactive content and leave the outer
  // button without an accessible name).
  const usageCode = `<Tooltip content="Add new item">
  {#snippet child({ props })}
    <Button {...props} variant="secondary">Hover me</Button>
  {/snippet}
</Tooltip>`;

  const basicCode = usageCode;

  const sidesCode = `<Tooltip content="Top" side="top">
  {#snippet child({ props })}
    <Button {...props} variant="secondary">Top</Button>
  {/snippet}
</Tooltip>
<!-- same shape for side="bottom" | "left" | "right" -->`;

  const multipleCode = `<Tooltip content="First">
  {#snippet child({ props })}
    <Button {...props} variant="secondary">One</Button>
  {/snippet}
</Tooltip>
<Tooltip content="Second">
  {#snippet child({ props })}
    <Button {...props} variant="secondary">Two</Button>
  {/snippet}
</Tooltip>`;

  const longContentCode = `<Tooltip content="This tooltip has enough content to demonstrate wrapping across multiple lines.">
  {#snippet child({ props })}
    <Button {...props} variant="secondary">Long content</Button>
  {/snippet}
</Tooltip>`;

  const delayCode = `<Tooltip content="Appears quickly" delay={100}>
  {#snippet child({ props })}
    <Button {...props} variant="secondary">Delay 100ms</Button>
  {/snippet}
</Tooltip>`;
</script>

<h1>Tooltip</h1>
<p>A popup that displays information related to an element when it receives keyboard focus or hover.</p>

<ComponentExample code={basicCode} controlled>
  <Tooltip content="Add new item">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Hover me</Button>
    {/snippet}
  </Tooltip>
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Sides</h3>
<ComponentExample code={sidesCode} controlled>
  <Tooltip content="Top" side="top">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Top</Button>
    {/snippet}
  </Tooltip>
  <Tooltip content="Bottom" side="bottom">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Bottom</Button>
    {/snippet}
  </Tooltip>
  <Tooltip content="Left" side="left">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Left</Button>
    {/snippet}
  </Tooltip>
  <Tooltip content="Right" side="right">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Right</Button>
    {/snippet}
  </Tooltip>
</ComponentExample>

<h3>Multiple</h3>
<ComponentExample code={multipleCode} controlled>
  <Tooltip content="First">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">One</Button>
    {/snippet}
  </Tooltip>
  <Tooltip content="Second">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Two</Button>
    {/snippet}
  </Tooltip>
</ComponentExample>

<h3>Long Content</h3>
<ComponentExample code={longContentCode} controlled>
  <Tooltip content="This tooltip has enough content to demonstrate wrapping across multiple lines.">
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Long content</Button>
    {/snippet}
  </Tooltip>
</ComponentExample>

<h3>Delay Control</h3>
<ComponentExample code={delayCode} controlled>
  <Tooltip content="Appears quickly" delay={100}>
    {#snippet child({ props })}
      <Button {...props} variant="secondary">Delay 100ms</Button>
    {/snippet}
  </Tooltip>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Tooltip" />
