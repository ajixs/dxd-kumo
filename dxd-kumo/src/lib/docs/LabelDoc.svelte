<script>
  import Label from '../custom/Label.svelte';
  import Field from '../custom/Field.svelte';
  import Input from '../custom/Input.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Label } from '@dxd/kumo';`;
  const granularCode = `import { Label } from '@dxd/kumo/components/label';`;
  const usageCode = `<Label>Email</Label>`;
  const basicCode = `<Label>Email</Label>`;
  const optionalCode = `<Label showOptional>Middle Name</Label>`;
  const tooltipCode = `<Label tooltip="We'll use this to send you updates">Email</Label>`;
  const reactNodeCode = `<Label><span>Custom label with <strong>bold</strong> text</span></Label>`;
  const mixedCode = `<script>
  import { Field, Input } from "@dxd/kumo";
<\/script>

<Field label="Email" required>
  <Input placeholder="you@example.com" aria-label="Email" />
</Field>
<Field label="Nickname" required={false}>
  <Input placeholder="What should we call you?" aria-label="Nickname" />
</Field>`;
  const standaloneCode = `<Label tooltip="This field is mandatory">Username</Label>`;
</script>

<h1>Label</h1>
<p>Label for form fields.</p>

<ComponentExample code={basicCode} controlled>
  <Label>Email</Label>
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
<ComponentExample code={optionalCode} controlled>
  <Label showOptional>Middle Name</Label>
</ComponentExample>

<h3>Tooltip</h3>
<ComponentExample code={tooltipCode} controlled>
  <Label tooltip="We'll use this to send you updates">Email</Label>
</ComponentExample>

<h3>Rich Content</h3>
<ComponentExample code={reactNodeCode} controlled>
  <Label><span>Custom label with <strong>bold</strong> text</span></Label>
</ComponentExample>

<h3>Form with Mixed Fields</h3>
<p>Real-world example showing required and optional fields together.</p>
<ComponentExample code={mixedCode} controlled>
  <Field label="Email" required>
    <Input placeholder="you@example.com" aria-label="Email" />
  </Field>
  <Field label="Nickname" required={false}>
    <Input placeholder="What should we call you?" aria-label="Nickname" />
  </Field>
</ComponentExample>

<h3>Standalone Label</h3>
<p>Use Label directly for custom layouts or non-form contexts.</p>
<ComponentExample code={standaloneCode} controlled>
  <Label tooltip="This field is mandatory">Username</Label>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Label" />
