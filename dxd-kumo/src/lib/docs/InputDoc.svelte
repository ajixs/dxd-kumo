<script>
  import Input from '../custom/Input.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Input } from '@dxd/kumo';`;
  const granularCode = `import { Input } from '@dxd/kumo/components/input';`;
  const usageCode = `<Input label="Email" placeholder="you@example.com" />`;
  const basicCode = `<Input label="Email" placeholder="you@example.com" />`;
  const sizesCode = `<Input size="xs" placeholder="Extra small" />
<Input size="sm" placeholder="Small" />
<Input size="base" placeholder="Default" />
<Input size="lg" placeholder="Large" />`;
  const descriptionCode = `<Input label="Password" description="Must be at least 8 characters" placeholder="••••••••" />`;
  const errorCode = `<Input label="Password" error="Password is too short" placeholder="••••••••" />`;
  const bareCode = `<Input placeholder="Search..." aria-label="Search products" />`;
</script>

<h1>Input</h1>
<p>Text input with optional Field wrapper (label, description, error).</p>

<ComponentExample code={basicCode}>
  <Input label="Email" placeholder="you@example.com" />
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
<ComponentExample code={sizesCode}>
  <Input size="xs" placeholder="Extra small" />
  <Input size="sm" placeholder="Small" />
  <Input size="base" placeholder="Default" />
  <Input size="lg" placeholder="Large" />
</ComponentExample>

<h3>Description</h3>
<ComponentExample code={descriptionCode}>
  <Input label="Password" description="Must be at least 8 characters" placeholder="••••••••" />
</ComponentExample>

<h3>Error</h3>
<ComponentExample code={errorCode}>
  <Input label="Password" error="Password is too short" placeholder="••••••••" />
</ComponentExample>

<h3>Bare Input</h3>
<ComponentExample code={bareCode}>
  <Input placeholder="Search..." aria-label="Search products" />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Input" />
