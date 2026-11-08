<script>
  import Label from '../custom/Label.svelte';
  import Field from '../custom/Field.svelte';
  import Input from '../custom/Input.svelte';
  import Select from '../custom/select-compound.js';
  import Checkbox from '../custom/Checkbox.svelte';
  import KumoLocaleProvider from '../custom/KumoLocaleProvider.svelte';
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
  const localeCode = `<KumoLocaleProvider
  translations={{ label: { optional: "(opcional)", tooltip: "Mais informações" } }}
>
  <Label showOptional>Rótulo traduzido</Label>
  <Label tooltip="Mais informações sobre este campo">Rótulo com dica</Label>
</KumoLocaleProvider>`;
  const integrationCode = `<div class="flex max-w-md flex-col gap-4">
  <Input label="Full Name" placeholder="John Doe" />
  <Input
    label="Email"
    labelTooltip="We'll send your receipt here"
    placeholder="john@example.com"
    type="email"
  />
  <Input label="Company" required={false} placeholder="Acme Inc." />
  <Select label="Country" placeholder="Select a country">
    <Select.Option value="us">United States</Select.Option>
    <Select.Option value="uk">United Kingdom</Select.Option>
    <Select.Option value="ca">Canada</Select.Option>
  </Select>
</div>`;
  const checkboxCode = `<Checkbox label="Accept terms" />`;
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

<h3>Locale Provider</h3>
<p>
  Wrap your app (or any subtree) in <code>KumoLocaleProvider</code> to translate the
  built-in copy that Label renders — the "(optional)" suffix and the tooltip's
  accessible label. Components without an override keep the English defaults, and
  explicit props like <code>optionalLabel</code> still take precedence.
</p>
<ComponentExample code={localeCode} controlled>
  <KumoLocaleProvider
    translations={{ label: { optional: '(opcional)', tooltip: 'Mais informações' } }}
  >
    <Label showOptional>Rótulo traduzido</Label>
    <Label tooltip="Mais informações sobre este campo">Rótulo com dica</Label>
  </KumoLocaleProvider>
</ComponentExample>

<h3>Form Integration</h3>
<p>
  Label composes with form controls: <code>Input</code>, <code>Select</code>, and
  <code>Checkbox</code> all render it through the shared <code>Field</code> wrapper.
</p>
<ComponentExample code={integrationCode} controlled>
  <div class="flex max-w-md flex-col gap-4">
    <Input label="Full Name" placeholder="John Doe" />
    <Input
      label="Email"
      labelTooltip="We'll send your receipt here"
      placeholder="john@example.com"
      type="email"
    />
    <Input label="Company" required={false} placeholder="Acme Inc." />
    <Select label="Country" placeholder="Select a country">
      <Select.Option value="us">United States</Select.Option>
      <Select.Option value="uk">United Kingdom</Select.Option>
      <Select.Option value="ca">Canada</Select.Option>
    </Select>
  </div>
</ComponentExample>

<h3>Checkbox Integration</h3>
<p>Checkbox renders Label for its accessible name, supporting the same optional and tooltip props.</p>
<ComponentExample code={checkboxCode} controlled>
  <Checkbox label="Accept terms" />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Label" />
