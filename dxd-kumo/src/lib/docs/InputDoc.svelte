<script>
  import InputErrorObject from './demos/input/ErrorObject.svelte';
  import inputErrorObjectCode from './demos/input/ErrorObject.svelte?raw';
  import InputLabelDescription from './demos/input/LabelDescription.svelte';
  import InputErrorString from './demos/input/ErrorString.svelte';
  import InputSizes from './demos/input/Sizes.svelte';
  import InputDisabled from './demos/input/Disabled.svelte';
  import InputOptional from './demos/input/Optional.svelte';
  import InputLabelTooltip from './demos/input/LabelTooltip.svelte';
  import InputReactNodeLabel from './demos/input/ReactNodeLabel.svelte';
  import InputOnInput from './demos/input/OnInput.svelte';
  import InputOnValueChange from './demos/input/OnValueChange.svelte';
  import InputBareNoLabel from './demos/input/BareNoLabel.svelte';
  import InputErrorNoLabel from './demos/input/ErrorNoLabel.svelte';
  import InputTypes from './demos/input/Types.svelte';
  import InputPasswordManager from './demos/input/PasswordManager.svelte';
  import labelDescCode from './demos/input/LabelDescription.svelte?raw';
  import errorStringCode from './demos/input/ErrorString.svelte?raw';
  import sizesCode from './demos/input/Sizes.svelte?raw';
  import disabledCode from './demos/input/Disabled.svelte?raw';
  import optionalCode from './demos/input/Optional.svelte?raw';
  import labelTooltipCode from './demos/input/LabelTooltip.svelte?raw';
  import reactNodeLabelCode from './demos/input/ReactNodeLabel.svelte?raw';
  import onChangeCode from './demos/input/OnInput.svelte?raw';
  import onValueChangeCode from './demos/input/OnValueChange.svelte?raw';
  import bareNoLabelCode from './demos/input/BareNoLabel.svelte?raw';
  import errorNoLabelCode from './demos/input/ErrorNoLabel.svelte?raw';
  import typesCode from './demos/input/Types.svelte?raw';
  import passwordManagerCode from './demos/input/PasswordManager.svelte?raw';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Input } from '@dxd/kumo';`;
  const granularCode = `import { Input } from '@dxd/kumo/components/input';`;
  const fieldUsageCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="Email"
  placeholder="you@example.com"
  description="We'll never share your email"
/>`;
  const bareUsageCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input placeholder="Search..." aria-label="Search products" />`;

</script>

<h1>Input</h1>
<p>Text input with optional Field wrapper (label, description, error).</p>

<ComponentExample code={labelDescCode}>
  <InputLabelDescription />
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
  <InputLabelDescription />
</ComponentExample>

<h3>With Error (String)</h3>
<p>Pass <code>error</code> as a string for simple error messages. Error styling is automatically applied when the <code>error</code> prop is truthy.</p>
<ComponentExample code={errorStringCode}>
  <InputErrorString />
</ComponentExample>

<h3>With Error (Validation Object)</h3>
<p>Pass <code>error</code> as an object with <code>message</code> and <code>match</code> for HTML5 validation. Error shows when field validity matches.</p>
<ComponentExample code={inputErrorObjectCode}>
  <InputErrorObject />
</ComponentExample>

<h3>Input Sizes</h3>
<p>Four sizes available: <code>xs</code>, <code>sm</code>, <code>base</code> (default), <code>lg</code>.</p>
<ComponentExample code={sizesCode}>
  <InputSizes />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode}>
  <InputDisabled />
</ComponentExample>

<h3>Optional Field</h3>
<p>Set <code>required={false}</code> to show "(optional)" text after the label.</p>
<ComponentExample code={optionalCode}>
  <InputOptional />
</ComponentExample>

<h3>With Label Tooltip</h3>
<p>Use <code>labelTooltip</code> to add an info icon with additional context on hover.</p>
<ComponentExample code={labelTooltipCode}>
  <InputLabelTooltip />
</ComponentExample>

<h3>ReactNode Label</h3>
<p>The <code>label</code> prop accepts a text string or a snippet for rich formatting.</p>
<ComponentExample code={reactNodeLabelCode}>
  <InputReactNodeLabel />
</ComponentExample>

<h3>Controlled with onChange</h3>
<p>The standard Svelte <code>oninput</code> handler receives the full event object. Use <code>e.target.value</code> to get the value.</p>
<ComponentExample code={onChangeCode}>
  <InputOnInput />
</ComponentExample>

<h3>Controlled with onValueChange</h3>
<p><code>onValueChange</code> is a convenience handler that gives you the string value directly — no event unwrapping needed. The same pattern is used by Select, Combobox, and Radio.Group.</p>
<ComponentExample code={onValueChangeCode}>
  <InputOnValueChange />
</ComponentExample>

<h3>Bare Input (No Label)</h3>
<p>Input without <code>label</code> renders as a bare input. Must provide <code>aria-label</code> for accessibility.</p>
<ComponentExample code={bareNoLabelCode}>
  <InputBareNoLabel />
</ComponentExample>

<h3>Error Without Label</h3>
<ComponentExample code={errorNoLabelCode}>
  <InputErrorNoLabel />
</ComponentExample>

<h3>Input Types</h3>
<p>Supports all HTML input types: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>tel</code>, <code>url</code>, etc.</p>
<ComponentExample code={typesCode}>
  <InputTypes />
</ComponentExample>

<h3>Password Manager Overlays</h3>
<p>Set <code>passwordManagerIgnore</code> on non-credential inputs that password managers might incorrectly classify as login fields.</p>
<ComponentExample code={passwordManagerCode}>
  <InputPasswordManager />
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
