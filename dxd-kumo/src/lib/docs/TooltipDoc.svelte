<script>
  import Tooltip from '../custom/Tooltip.svelte';
  import Button from '../custom/Button.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Tooltip } from '@dxd/kumo';`;
  const granularCode = `import { Tooltip } from '@dxd/kumo/components/tooltip';`;
  const usageCode = `<Tooltip content="Add new item">
  <Button variant="secondary">Hover me</Button>
</Tooltip>`;
  const basicCode = `<Tooltip content="Add new item">
  <Button variant="secondary">Hover me</Button>
</Tooltip>`;
  const sidesCode = `<Tooltip content="Top" side="top"><Button variant="secondary">Top</Button></Tooltip>
<Tooltip content="Bottom" side="bottom"><Button variant="secondary">Bottom</Button></Tooltip>
<Tooltip content="Left" side="left"><Button variant="secondary">Left</Button></Tooltip>
<Tooltip content="Right" side="right"><Button variant="secondary">Right</Button></Tooltip>`;
  const multipleCode = `<Tooltip content="First"><Button variant="secondary">One</Button></Tooltip>
<Tooltip content="Second"><Button variant="secondary">Two</Button></Tooltip>`;
  const longContentCode = `<Tooltip content="This tooltip has enough content to demonstrate wrapping across multiple lines.">
  <Button variant="secondary">Long content</Button>
</Tooltip>`;
  const delayCode = `<Tooltip content="Appears quickly" delay={100}>
  <Button variant="secondary">Delay 100ms</Button>
</Tooltip>`;
</script>

<h1>Tooltip</h1>
<p>A popup that displays information related to an element when it receives keyboard focus or hover.</p>

<ComponentExample code={basicCode} controlled>
  <Tooltip content="Add new item">
    <Button variant="secondary">Hover me</Button>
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
  <Tooltip content="Top" side="top"><Button variant="secondary">Top</Button></Tooltip>
  <Tooltip content="Bottom" side="bottom"><Button variant="secondary">Bottom</Button></Tooltip>
  <Tooltip content="Left" side="left"><Button variant="secondary">Left</Button></Tooltip>
  <Tooltip content="Right" side="right"><Button variant="secondary">Right</Button></Tooltip>
</ComponentExample>

<h3>Multiple</h3>
<ComponentExample code={multipleCode} controlled>
  <Tooltip content="First"><Button variant="secondary">One</Button></Tooltip>
  <Tooltip content="Second"><Button variant="secondary">Two</Button></Tooltip>
</ComponentExample>

<h3>Long Content</h3>
<ComponentExample code={longContentCode} controlled>
  <Tooltip content="This tooltip has enough content to demonstrate wrapping across multiple lines.">
    <Button variant="secondary">Long content</Button>
  </Tooltip>
</ComponentExample>

<h3>Delay Control</h3>
<ComponentExample code={delayCode} controlled>
  <Tooltip content="Appears quickly" delay={100}>
    <Button variant="secondary">Delay 100ms</Button>
  </Tooltip>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Tooltip" />
