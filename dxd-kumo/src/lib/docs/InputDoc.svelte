<script>
  import Input from '../custom/Input.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Input } from '@dxd/kumo';`;
  const granularCode = `import { Input } from '@dxd/kumo/components/input';`;
  const fieldUsageCode = `<Input
  label="Email"
  placeholder="you@example.com"
  description="We'll never share your email"
/>`;
  const bareUsageCode = `<Input placeholder="Search..." aria-label="Search products" />`;
  const labelDescCode = `<Input
  label="Email"
  placeholder="you@example.com"
  description="We'll never share your email"
/>`;
  const errorStringCode = `<Input label="Password" error="Password is too short" placeholder="••••••••" />`;
  const errorObjectCode = `<Input
  label="Email"
  error={{ message: 'Please enter a valid email', match: 'typeMismatch' }}
  type="email"
  placeholder="you@example.com"
/>`;
  const sizesCode = `<Input size="xs" placeholder="Extra small" />
<Input size="sm" placeholder="Small" />
<Input size="base" placeholder="Default" />
<Input size="lg" placeholder="Large" />`;
  const disabledCode = `<Input label="Email" placeholder="you@example.com" disabled />`;
  const optionalCode = `<Input label="Middle Name" required={false} placeholder="Optional" />`;
  const labelTooltipCode = `<Input label="Email" labelTooltip="We'll use this to send you updates" placeholder="you@example.com" />`;
  const reactNodeLabelCode = `<Input label="Custom <strong>label</strong>" placeholder="you@example.com" />`;
  const onChangeCode = `<Input
  label="Email"
  placeholder="you@example.com"
  onchange={(e) => console.log(e.target.value)}
/>`;
  const onValueChangeCode = `<Input
  label="Email"
  placeholder="you@example.com"
  onValueChange={(value) => console.log(value)}
/>`;
  const bareNoLabelCode = `<Input placeholder="Search..." aria-label="Search products" />`;
  const errorNoLabelCode = `<Input
  aria-label="Username"
  error="Username is taken"
  placeholder="username"
/>`;
  const typesCode = `<Input type="text" placeholder="Text" />
<Input type="email" placeholder="Email" />
<Input type="password" placeholder="Password" />
<Input type="number" placeholder="Number" />
<Input type="tel" placeholder="Phone" />
<Input type="url" placeholder="URL" />`;
  const passwordManagerCode = `<Input label="Company" passwordManagerIgnore placeholder="Acme Inc." />`;

  let controlledValue = $state('hello@example.com');
</script>

<h1>Input</h1>
<p>Text input with optional Field wrapper (label, description, error).</p>

<ComponentExample code={labelDescCode}>
  <Input label="Email" placeholder="you@example.com" description="We'll never share your email" />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>

<h3>With Built-in Field (Recommended)</h3>
<p>Use the <code>label</code> prop to enable the built-in Field wrapper with label, description, and error support.</p>
<Snippet code={fieldUsageCode} lang="svelte" />

<h3>Bare Input (Custom Layouts)</h3>
<p>For custom form layouts, use Input without <code>label</code>. Must provide <code>aria-label</code> or <code>aria-labelledby</code> for accessibility.</p>
<Snippet code={bareUsageCode} lang="svelte" />

<h2>Examples</h2>

<h3>With Label and Description</h3>
<p>The <code>label</code> prop enables the built-in Field wrapper with automatic vertical layout (label above input).</p>
<ComponentExample code={labelDescCode}>
  <Input label="Email" placeholder="you@example.com" description="We'll never share your email" />
</ComponentExample>

<h3>With Error (String)</h3>
<p>Pass <code>error</code> as a string for simple error messages. Error styling is automatically applied when the <code>error</code> prop is truthy.</p>
<ComponentExample code={errorStringCode}>
  <Input label="Password" error="Password is too short" placeholder="••••••••" />
</ComponentExample>

<h3>With Error (Validation Object)</h3>
<p>Pass <code>error</code> as an object with <code>message</code> and <code>match</code> for HTML5 validation. Error shows when field validity matches.</p>
<ComponentExample code={errorObjectCode}>
  <Input label="Email" error="Please enter a valid email" type="email" placeholder="you@example.com" />
</ComponentExample>

<h3>Input Sizes</h3>
<p>Four sizes available: <code>xs</code>, <code>sm</code>, <code>base</code> (default), <code>lg</code>.</p>
<ComponentExample code={sizesCode}>
  <Input size="xs" placeholder="Extra small" />
  <Input size="sm" placeholder="Small" />
  <Input size="base" placeholder="Default" />
  <Input size="lg" placeholder="Large" />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode}>
  <Input label="Email" placeholder="you@example.com" disabled />
</ComponentExample>

<h3>Optional Field</h3>
<p>Set <code>required={false}</code> to show "(optional)" text after the label.</p>
<ComponentExample code={optionalCode}>
  <Input label="Middle Name" required={false} placeholder="Optional" />
</ComponentExample>

<h3>With Label Tooltip</h3>
<p>Use <code>labelTooltip</code> to add an info icon with additional context on hover.</p>
<ComponentExample code={labelTooltipCode}>
  <Input label="Email" labelTooltip="We'll use this to send you updates" placeholder="you@example.com" />
</ComponentExample>

<h3>ReactNode Label</h3>
<p>The <code>label</code> prop accepts ReactNode for rich formatting.</p>
<ComponentExample code={reactNodeLabelCode}>
  <Input label="Custom label" placeholder="you@example.com" />
</ComponentExample>

<h3>Controlled with onChange</h3>
<p>The standard React <code>onChange</code> handler receives the full event object. Use <code>e.target.value</code> to get the value.</p>
<ComponentExample code={onChangeCode}>
  <Input label="Email" placeholder="you@example.com" value={controlledValue} oninput={(e) => (controlledValue = e.target.value)} />
  <p class="text-sm text-kumo-subtle">Current value: {controlledValue}</p>
</ComponentExample>

<h3>Controlled with onValueChange</h3>
<p><code>onValueChange</code> is a convenience handler from Base UI that gives you the string value directly — no event unwrapping needed. This is the same pattern used by <code>Select</code>, <code>Combobox</code>, and <code>Radio.Group</code>.</p>
<ComponentExample code={onValueChangeCode}>
  <Input label="Email" placeholder="you@example.com" value={controlledValue} oninput={(e) => (controlledValue = e.target.value)} />
  <p class="text-sm text-kumo-subtle">Current value: {controlledValue}</p>
</ComponentExample>

<h3>Bare Input (No Label)</h3>
<p>Input without <code>label</code> renders as a bare input. Must provide <code>aria-label</code> for accessibility.</p>
<ComponentExample code={bareNoLabelCode}>
  <Input placeholder="Search..." aria-label="Search products" />
</ComponentExample>

<h3>Error Without Label</h3>
<p>Error messages and descriptions render even without a visible <code>label</code> — use <code>aria-label</code> to keep the input accessible.</p>
<ComponentExample code={errorNoLabelCode}>
  <Input aria-label="Username" error="Username is taken" placeholder="username" />
</ComponentExample>

<h3>Input Types</h3>
<p>Supports all HTML input types: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>tel</code>, <code>url</code>, etc.</p>
<ComponentExample code={typesCode}>
  <Input type="text" placeholder="Text" />
  <Input type="email" placeholder="Email" />
  <Input type="password" placeholder="Password" />
  <Input type="number" placeholder="Number" />
  <Input type="tel" placeholder="Phone" />
  <Input type="url" placeholder="URL" />
</ComponentExample>

<h3>Password Manager Overlays</h3>
<p>Set <code>passwordManagerIgnore</code> on non-credential inputs that password managers might incorrectly classify as login fields.</p>
<ComponentExample code={passwordManagerCode}>
  <Input label="Company" passwordManagerIgnore placeholder="Acme Inc." />
</ComponentExample>

<h2>API Reference</h2>
<p>Input accepts all standard HTML input attributes plus the following:</p>
<PropsTable component="Input" />

<h3>Validation Error Types</h3>
<p>When using <code>error</code> as an object, the <code>match</code> property corresponds to HTML5 ValidityState values:</p>
<PropsTable component="InputValidationMatch" />

<h2>Accessibility</h2>

<h3>Label Requirement</h3>
<p>Inputs require an accessible name via one of:</p>
<ul>
  <li><code>label</code> prop (recommended)</li>
  <li><code>placeholder</code> + <code>aria-label</code> for bare inputs</li>
  <li><code>aria-labelledby</code> for custom label association</li>
</ul>
<p>Missing accessible names trigger console warnings in development.</p>

<h3>Error Association</h3>
<p>Error messages are automatically associated with the input via ARIA attributes for screen reader announcement.</p>
