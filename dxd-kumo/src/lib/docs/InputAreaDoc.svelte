<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import InputAreaUsage from './demos/input-area/Usage.svelte';
  import InputAreaWithLabel from './demos/input-area/WithLabel.svelte';
  import InputAreaRows from './demos/input-area/Rows.svelte';
  import InputAreaErrorString from './demos/input-area/ErrorString.svelte';
  import InputAreaErrorObject from './demos/input-area/ErrorObject.svelte';
  import InputAreaSizes from './demos/input-area/Sizes.svelte';
  import InputAreaDisabled from './demos/input-area/Disabled.svelte';
  import InputAreaAutoResize from './demos/input-area/AutoResize.svelte';
  import InputAreaBare from './demos/input-area/Bare.svelte';
  import InputAreaOptional from './demos/input-area/Optional.svelte';
  import InputAreaTooltip from './demos/input-area/Tooltip.svelte';
  import InputAreaRichLabel from './demos/input-area/RichLabel.svelte';
  import usageDemoCode from './demos/input-area/Usage.svelte?raw';
  import withLabelCode from './demos/input-area/WithLabel.svelte?raw';
  import rowsCode from './demos/input-area/Rows.svelte?raw';
  import errorStringCode from './demos/input-area/ErrorString.svelte?raw';
  import errorObjectCode from './demos/input-area/ErrorObject.svelte?raw';
  import sizesCode from './demos/input-area/Sizes.svelte?raw';
  import disabledCode from './demos/input-area/Disabled.svelte?raw';
  import resize from './demos/input-area/AutoResize.svelte?raw';
  import bareCode from './demos/input-area/Bare.svelte?raw';
  import optionalCode from './demos/input-area/Optional.svelte?raw';
  import tooltipCode from './demos/input-area/Tooltip.svelte?raw';
  import richLabelCode from './demos/input-area/RichLabel.svelte?raw';

  const barrel = `import { InputArea, Textarea } from '@dxd/kumo';`;
  const granular = `import { InputArea } from '@dxd/kumo/components/input';`;
  const usage = `<script>\n  import { InputArea } from '@dxd/kumo';\n\n  let notes = $state("");\n<\/script>\n\n<InputArea label="Notes" bind:value={notes} />`;
  const bareUsage = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea aria-label="Notes" rows={3} placeholder="Add notes..." />`;

</script>

<h1>Input Area</h1>
<p>A multi-line text input for longer content with built-in label, description, and error support.</p>

<ComponentExample code={usageDemoCode}>
  <InputAreaUsage />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrel} lang="js" />
<h3>Granular</h3>
<Snippet code={granular} lang="js" />
<p><code>Textarea</code> is also exported as an alias for <code>InputArea</code> for discoverability when migrating from other libraries.</p>

<h2>Usage</h2>
<h3>With Built-in Field (Recommended)</h3>
<p>Use the <code>label</code> prop to enable the built-in Field wrapper with label, description, and error support. Svelte's canonical <code>bind:value</code> gives two-way state.</p>
<Snippet code={usage} lang="svelte" />
<h3>Bare InputArea (Custom Layouts)</h3>
<p>For custom form layouts, use InputArea without <code>label</code>. You must provide <code>aria-label</code> or <code>aria-labelledby</code> for accessibility.</p>
<Snippet code={bareUsage} lang="svelte" />

<h2>Examples</h2>

<h3>With Label</h3>
<ComponentExample code={withLabelCode}>
  <InputAreaWithLabel />
</ComponentExample>

<h3>Custom Row Count</h3>
<p>Use the <code>rows</code> prop to control the initial height.</p>
<ComponentExample code={rowsCode}>
  <InputAreaRows />
</ComponentExample>

<h3>Error State (String)</h3>
<p>Error styling is automatically applied when the <code>error</code> prop is truthy.</p>
<ComponentExample code={errorStringCode}>
  <InputAreaErrorString />
</ComponentExample>

<h3>Error State (Object)</h3>
<p>Use an error object with <code>match</code> for constraint validation.</p>
<ComponentExample code={errorObjectCode}>
  <InputAreaErrorObject />
</ComponentExample>

<h3>Sizes</h3>
<p>Four sizes are available: <code>xs</code>, <code>sm</code>, <code>base</code> (default), and <code>lg</code>.</p>
<ComponentExample code={sizesCode}>
  <InputAreaSizes />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode}>
  <InputAreaDisabled />
</ComponentExample>

<h3>Auto Resize</h3>
<p>Use <code>autoResize</code> to let the textarea grow vertically as users type or paste multi-line content. <code>minRows</code> sets the minimum height, and the optional <code>maxRows</code> caps growth — content beyond the cap scrolls.</p>
<ComponentExample code={resize}>
  <InputAreaAutoResize />
</ComponentExample>

<h3>Bare InputArea</h3>
<p>InputArea without <code>label</code> renders as a bare textarea. You must provide <code>aria-label</code> for accessibility.</p>
<ComponentExample code={bareCode}>
  <InputAreaBare />
</ComponentExample>

<h3>Optional Field</h3>
<p>Set <code>required={false}</code> to show "(optional)" text after the label.</p>
<ComponentExample code={optionalCode}>
  <InputAreaOptional />
</ComponentExample>

<h3>Label with Tooltip</h3>
<p>Use <code>labelTooltip</code> to add an info icon with additional context on hover.</p>
<ComponentExample code={tooltipCode}>
  <InputAreaTooltip />
</ComponentExample>

<h3>React Node Label</h3>
<p>The <code>label</code> prop also accepts a Svelte snippet for rich formatting.</p>
<ComponentExample code={richLabelCode}>
  <InputAreaRichLabel />
</ComponentExample>

<h2>API Reference</h2>
<p>InputArea accepts all standard HTML textarea attributes plus the following:</p>
<PropsTable component="InputArea" />

<h2>Accessibility</h2>
<h3>Label Requirement</h3>
<p>InputArea requires an accessible name via one of:</p>
<ul>
  <li><code>label</code> prop (recommended)</li>
  <li><code>placeholder</code> + <code>aria-label</code> for bare textareas</li>
  <li><code>aria-labelledby</code> for custom label association</li>
</ul>
<p>Missing accessible names trigger console warnings in development.</p>
<h3>Error Association</h3>
<p>Error messages and descriptions are associated with the textarea through matching <code>aria-describedby</code> IDs, so screen readers announce them.</p>
<p>Deprecated <code>variant="error"</code> and missing accessible-name warnings are development-only.</p>
