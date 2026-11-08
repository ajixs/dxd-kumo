<script>
  import Loader from '../custom/Loader.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Loader } from '@dxd/kumo';`;
  const granularCode = `import { Loader } from '@dxd/kumo/components/loader';`;
  const usageCode = `<Loader />`;
  const defaultCode = `<Loader />`;
  const sizesCode = `<Loader size="sm" />
<Loader size="base" />
<Loader size="lg" />
<Loader size={45} />`;
  const customCode = `<Loader size={20} />
<Loader size={60} />`;
  const customColorCode = `<Loader class="text-kumo-subtle" />`;
</script>

<h1>Loader</h1>
<p>Animated circular spinner for indicating loading states.</p>

<ComponentExample code={defaultCode} controlled>
  <Loader />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Sizes</h3>
<ComponentExample code={sizesCode} controlled>
  <Loader size="sm" />
  <Loader size="base" />
  <Loader size="lg" />
  <Loader size={45} />
</ComponentExample>

<h3>Custom</h3>
<ComponentExample code={customCode} controlled>
  <Loader size={20} />
  <Loader size={60} />
</ComponentExample>

<h3>Custom Color</h3>
<p>Change the loader color using <code>class</code>.</p>
<ComponentExample code={customColorCode} controlled>
  <Loader class="text-kumo-subtle" />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Loader" />
