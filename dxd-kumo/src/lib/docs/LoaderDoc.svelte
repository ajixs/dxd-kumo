<script>
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import LoaderDefaultSize from './demos/loader/DefaultSize.svelte';
  import LoaderCustomSize from './demos/loader/CustomSize.svelte';
  import defaultSizeCode from './demos/loader/DefaultSize.svelte?raw';
  import customSizeCode from './demos/loader/CustomSize.svelte?raw';

  const barrelCode = `import { Loader } from '@dxd/kumo';`;
  const granularCode = `import { Loader } from '@dxd/kumo/components/loader';`;
  const usageCode = `<script>
  import { Loader } from '@dxd/kumo';
<\/script>

<Loader />`;
</script>

<h1>Loader</h1>
<p>Animated circular spinner for indicating loading states.</p>

<ComponentExample code={defaultSizeCode}>
  <LoaderDefaultSize />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Default Size</h3>
<ComponentExample code={defaultSizeCode}>
  <LoaderDefaultSize />
</ComponentExample>

<h3>Custom Size</h3>
<p>
  <strong>Note for this port:</strong> <code>size={24}</code> is exactly the
  default (<code>base</code> is 24px), so this demo and the one above render the
  same 24px spinner. The reference demo uses the same value, so the two sections
  look identical there too. To actually see a different size, pass
  <code>size="sm"</code> (16px), <code>size="lg"</code> (32px), or any number of
  pixels.
</p>
<ComponentExample code={customSizeCode}>
  <LoaderCustomSize />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Loader" />
