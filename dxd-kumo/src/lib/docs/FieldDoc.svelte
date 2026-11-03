<script>
  import Field from '../custom/Field.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Field } from '@dxd/kumo';`;
  const granularCode = `import { Field } from '@dxd/kumo/components/field';`;
  const usageCode = `<Field label="Email">
  <Input placeholder="you@example.com" />
</Field>`;
  const basicCode = `<Field label="Email">
  <Input placeholder="you@example.com" />
</Field>`;
  const optionalCode = `<Field label="Phone" required={false}>
  <Input placeholder="+1 555-0000" />
</Field>`;
  const descriptionCode = `<Field label="Phone" required={false} description="We'll only use this for account recovery.">
  <Input placeholder="+1 555-0000" />
</Field>`;
  const errorCode = `<Field label="Password" error="Password is too short">
  <Input type="password" placeholder="••••••••" />
</Field>`;
  const tooltipCode = `<Field label="Email" labelTooltip="We'll use this to send you updates">
  <Input placeholder="you@example.com" />
</Field>`;
</script>

<h1>Field</h1>
<p>Form field wrapper with label, description, and error display around any control.</p>

<ComponentExample code={basicCode}>
  <Field label="Email">
    <input placeholder="you@example.com" />
  </Field>
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Optional</h3>
<ComponentExample code={optionalCode}>
  <Field label="Phone" required={false}>
    <input placeholder="+1 555-0000" />
  </Field>
</ComponentExample>

<h3>Description</h3>
<ComponentExample code={descriptionCode}>
  <Field label="Phone" required={false} description="We'll only use this for account recovery.">
    <input placeholder="+1 555-0000" />
  </Field>
</ComponentExample>

<h3>Error</h3>
<ComponentExample code={errorCode}>
  <Field label="Password" error="Password is too short">
    <input type="password" placeholder="••••••••" />
  </Field>
</ComponentExample>

<h3>Label Tooltip</h3>
<ComponentExample code={tooltipCode}>
  <Field label="Email" labelTooltip="We'll use this to send you updates">
    <input placeholder="you@example.com" />
  </Field>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Field" />
