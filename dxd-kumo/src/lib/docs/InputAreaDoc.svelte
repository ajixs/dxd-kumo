<script>
  import InputArea from '../custom/InputArea.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrel = `import { InputArea, Textarea } from '@dxd/kumo';`;
  const granular = `import { InputArea } from '@dxd/kumo/components/input';`;
  const usage = `<script>\n  import { InputArea } from '@dxd/kumo';\n\n  let notes = $state("");\n<\/script>\n\n<InputArea label="Notes" bind:value={notes} />`;
  const bareUsage = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea aria-label="Notes" rows={3} placeholder="Add notes..." />`;
  const rowsCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Notes" rows={5} />`;
  const errorStringCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Summary" error="A summary is required" />`;
  const errorObjectCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea
  label="Summary"
  required
  error={{ message: 'A summary is required', match: 'valueMissing' }}
/>`;
  const sizesCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea size="xs" label="Extra small" />
<InputArea size="sm" label="Small" />
<InputArea label="Base" />
<InputArea size="lg" label="Large" />`;
  const disabledCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Notes" placeholder="Unavailable" disabled />`;
  const resize = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Description" autoResize minRows={3} maxRows={8} />`;
  const optionalCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Details" placeholder="Additional context" required={false} />`;
  const tooltipCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Token" labelTooltip="Keep this value private" placeholder="sk-..." />`;
  const withLabelCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea label="Project description" placeholder="Describe the project..." />`;
  const richLabelCode = `<script>
  import { InputArea } from '@dxd/kumo';
<\/script>

<InputArea>
  {#snippet label()}
    <span>Project <strong>description</strong></span>
  {/snippet}
</InputArea>`;

  let notes = $state('');
</script>

<h1>Input Area</h1>
<p>A multi-line text input for longer content with built-in label, description, and error support.</p>

<ComponentExample code={usage} controlled>
  <InputArea
    label="Notes"
    placeholder="Enter a description..."
    description={notes ? `${notes.length} characters` : 'Provide details about your project'}
    bind:value={notes}
  />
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
  <InputArea label="Project description" placeholder="Describe the project..." />
</ComponentExample>

<h3>Custom Row Count</h3>
<p>Use the <code>rows</code> prop to control the initial height.</p>
<ComponentExample code={rowsCode}>
  <InputArea label="Notes" rows={5} />
</ComponentExample>

<h3>Error State (String)</h3>
<p>Error styling is automatically applied when the <code>error</code> prop is truthy.</p>
<ComponentExample code={errorStringCode}>
  <InputArea label="Summary" error="A summary is required" />
</ComponentExample>

<h3>Error State (Object)</h3>
<p>Use an error object with <code>match</code> for constraint validation.</p>
<ComponentExample code={errorObjectCode}>
  <InputArea
    label="Summary"
    required
    error={{ message: 'A summary is required', match: 'valueMissing' }}
  />
</ComponentExample>

<h3>Sizes</h3>
<p>Four sizes are available: <code>xs</code>, <code>sm</code>, <code>base</code> (default), and <code>lg</code>.</p>
<ComponentExample code={sizesCode}>
  <InputArea size="xs" label="Extra small" />
  <InputArea size="sm" label="Small" />
  <InputArea label="Base" />
  <InputArea size="lg" label="Large" />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode}>
  <InputArea label="Notes" placeholder="Unavailable" disabled />
</ComponentExample>

<h3>Auto Resize</h3>
<p>Use <code>autoResize</code> to let the textarea grow vertically as users type or paste multi-line content. <code>minRows</code> sets the minimum height, and the optional <code>maxRows</code> caps growth — content beyond the cap scrolls.</p>
<ComponentExample code={resize} controlled>
  <InputArea label="Description" autoResize minRows={3} maxRows={8} placeholder="Type multiple lines..." />
</ComponentExample>

<h3>Bare InputArea</h3>
<p>InputArea without <code>label</code> renders as a bare textarea. You must provide <code>aria-label</code> for accessibility.</p>
<ComponentExample code={bareUsage}>
  <InputArea aria-label="Internal notes" rows={3} placeholder="Add notes..." />
</ComponentExample>

<h3>Optional Field</h3>
<p>Set <code>required={false}</code> to show "(optional)" text after the label.</p>
<ComponentExample code={optionalCode}>
  <InputArea label="Details" placeholder="Additional context" required={false} />
</ComponentExample>

<h3>Label with Tooltip</h3>
<p>Use <code>labelTooltip</code> to add an info icon with additional context on hover.</p>
<ComponentExample code={tooltipCode}>
  <InputArea label="Token" labelTooltip="Keep this value private" placeholder="sk-..." />
</ComponentExample>

<h3>React Node Label</h3>
<p>The <code>label</code> prop also accepts a Svelte snippet for rich formatting.</p>
<ComponentExample code={richLabelCode}>
  <InputArea>
    {#snippet label()}
      <span>Project <strong>description</strong></span>
    {/snippet}
  </InputArea>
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
