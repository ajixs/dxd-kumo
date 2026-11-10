<script>
  import Label from '../custom/Label.svelte';
  import Input from '../custom/Input.svelte';
  import Select from '../custom/select-compound.js';
  import Checkbox from '../custom/Checkbox.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Label } from '@dxd/kumo';`;
  const granularCode = `import { Label } from '@dxd/kumo/components/label';`;
  const usageCode = `<Label tooltip="This field is mandatory">Username</Label>`;
  const basicCode = `<Label>Email</Label>`;
  const formCode = `<Input label="Phone" required={false} placeholder="+1 555-0000" />

<Input label="API Key" labelTooltip="Find this in your dashboard settings" />`;
  const optionalCode = `<Input label="Phone Number" required={false} placeholder="+1 555-0000" />`;
  const tooltipCode = `<Input
  label="API Key"
  labelTooltip="Find this in your dashboard settings under API > Keys"
  placeholder="sk_live_..."
/>`;
  const reactNodeCode = `<Checkbox
  label={<span>I agree to the <strong>Terms of Service</strong></span>}
/>`;
  const mixedCode = `<div class="flex max-w-md flex-col gap-4">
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
  const standaloneCode = `<div class="flex flex-col gap-3">
  <Label>Default</Label>
  <Label showOptional>Optional</Label>
  <Label tooltip="Important field">With Tooltip</Label>
</div>`;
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

<h3>With Form Components (Recommended)</h3>
<p>
  Label features are automatically available through form components like <code>Input</code>, <code>Select</code>, <code>Checkbox</code>, and <code>Switch</code> via the <code>required</code> and <code>labelTooltip</code> props.
</p>
<Snippet code={formCode} lang="svelte" />

<h3>Standalone Label</h3>
<p>For custom form layouts, use the <code>Label</code> component directly.</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Optional Field</h3>
<p>Shows gray "(optional)" text when <code>required={false}</code>.</p>
<ComponentExample code={optionalCode} controlled>
  <Input label="Phone Number" required={false} placeholder="+1 555-0000" />
</ComponentExample>

<h3>With Tooltip</h3>
<p>Shows an info icon with a tooltip for additional context.</p>
<ComponentExample code={tooltipCode} controlled>
  <Input
    label="API Key"
    labelTooltip="Find this in your dashboard settings under API > Keys"
    placeholder="sk_live_..."
  />
</ComponentExample>

<h3>ReactNode Label Content</h3>
<p>Labels support ReactNode content for rich formatting.</p>
<ComponentExample code={reactNodeCode} controlled>
  <Checkbox label="I agree to the Terms of Service" />
</ComponentExample>

<h3>Form with Mixed Fields</h3>
<p>Real-world example showing required and optional fields together.</p>
<ComponentExample code={mixedCode} controlled>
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

<h3>Standalone Label</h3>
<p>Use Label directly for custom layouts or non-form contexts.</p>
<ComponentExample code={standaloneCode} controlled>
  <div class="flex flex-col gap-3">
    <Label>Default</Label>
    <Label showOptional>Optional</Label>
    <Label tooltip="Important field">With Tooltip</Label>
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Label" />
