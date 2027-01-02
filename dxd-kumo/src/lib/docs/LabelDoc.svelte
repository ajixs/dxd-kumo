<script>
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import LabelBasic from './demos/label/Basic.svelte';
  import LabelOptionalField from './demos/label/OptionalField.svelte';
  import LabelWithTooltip from './demos/label/WithTooltip.svelte';
  import LabelRichLabelContent from './demos/label/RichLabelContent.svelte';
  import LabelMixedFields from './demos/label/MixedFields.svelte';
  import LabelStandaloneLabel from './demos/label/StandaloneLabel.svelte';
  import basicCode from './demos/label/Basic.svelte?raw';
  import optionalCode from './demos/label/OptionalField.svelte?raw';
  import tooltipCode from './demos/label/WithTooltip.svelte?raw';
  import reactNodeCode from './demos/label/RichLabelContent.svelte?raw';
  import mixedCode from './demos/label/MixedFields.svelte?raw';
  import standaloneCode from './demos/label/StandaloneLabel.svelte?raw';

  const barrelCode = `import { Label } from '@dxd/kumo';`;
  const granularCode = `import { Label } from '@dxd/kumo/components/label';`;
  const usageCode = `<script>
  import { Label } from '@dxd/kumo';
<\/script>

<Label tooltip="This field is mandatory">Username</Label>`;
  const formCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input label="Phone" required={false} placeholder="+1 555-0000" />

<Input label="API Key" labelTooltip="Find this in your dashboard settings" />`;
</script>

<h1>Label</h1>
<p>Label for form fields.</p>

<ComponentExample code={basicCode}>
  <LabelBasic />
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
<ComponentExample code={optionalCode}>
  <LabelOptionalField />
</ComponentExample>

<h3>With Tooltip</h3>
<p>Shows an info icon with a tooltip for additional context.</p>
<ComponentExample code={tooltipCode}>
  <LabelWithTooltip />
</ComponentExample>

<h3>ReactNode Label Content</h3>
<p>Labels support ReactNode content for rich formatting.</p>
<ComponentExample code={reactNodeCode}>
  <LabelRichLabelContent />
</ComponentExample>

<h3>Form with Mixed Fields</h3>
<p>Real-world example showing required and optional fields together.</p>
<ComponentExample code={mixedCode}>
  <LabelMixedFields />
</ComponentExample>

<h3>Standalone Label</h3>
<p>Use Label directly for custom layouts or non-form contexts.</p>
<ComponentExample code={standaloneCode}>
  <LabelStandaloneLabel />
</ComponentExample>

<h2>API Reference</h2>

<h3>Label Props</h3>
<p>Props for the standalone <code>Label</code> component:</p>
<PropsTable component="Label" />

<h3>Form Component Label Props</h3>
<p>
  These props are available on Input, InputArea, Select, Checkbox, Switch, SensitiveInput, and
  Combobox:
</p>
<PropsTable component="Label.FormLabel" />

<h2>Design Guidelines</h2>

<h3>When to Use Optional Indicators</h3>
<ul>
  <li>Use "(optional)" for optional fields when most fields are required</li>
  <li>Be consistent within a form</li>
  <li>Default fields (no indicator) are assumed required by users</li>
</ul>

<h3>When to Use Tooltips</h3>
<ul>
  <li>Provide additional context that doesn't fit in the label</li>
  <li>Explain format requirements or validation rules</li>
  <li>Link to help documentation for complex fields</li>
  <li>Keep tooltip content concise - 1-2 sentences max</li>
</ul>

<h3>Accessibility</h3>
<ul>
  <li>
    Optional indicators are purely visual - use the <code>required</code> attribute for validation
  </li>
  <li>Tooltips are accessible via keyboard focus on the info icon</li>
  <li>Screen readers will announce tooltip content when focused</li>
</ul>
