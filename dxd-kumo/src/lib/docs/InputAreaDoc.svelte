<script>
  import InputArea from '../custom/InputArea.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrel = `import { InputArea, Textarea } from '@dxd/kumo';`;
  const granular = `import { InputArea } from '@dxd/kumo/components/input';`;
  const usage = `<script>\n  let notes = $state(\"\");\n<\/script>\n\n<InputArea label=\"Notes\" bind:value={notes} />`;
  const resize = `<InputArea label=\"Description\" autoResize minRows={3} maxRows={8} />`;
  let notes = $state('');
</script>

<h1>InputArea</h1>
<p>A multi-line text input with Field integration, native Svelte bindings, and optional content-aware resizing.</p>

<ComponentExample code={usage} controlled>
  <InputArea label="Notes" bind:value={notes} description={notes ? `${notes.length} characters` : 'Share useful context'} />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrel} lang="js" />
<h3>Granular</h3>
<Snippet code={granular} lang="js" />
<p><code>Textarea</code> is an alias for <code>InputArea</code>.</p>

<h2>Usage</h2>
<h3>With Built-in Field (Recommended)</h3>
<p>Use <code>label</code>, <code>description</code>, and <code>error</code> to get a correctly associated Field. Use Svelte's canonical <code>bind:value</code> for two-way state.</p>
<Snippet code={usage} lang="svelte" />
<h3>Bare InputArea (Custom Layouts)</h3>
<p>For custom layouts, omit <code>label</code> and provide <code>aria-label</code> or <code>aria-labelledby</code>.</p>
<Snippet code={`<InputArea aria-label="Notes" rows={4} />`} lang="svelte" />

<h2>Examples</h2>
<h3>With Label</h3>
<ComponentExample code={`<InputArea label="Project description" placeholder="Describe the project..." />`}>
  <InputArea label="Project description" placeholder="Describe the project..." />
</ComponentExample>
<h3>Custom Row Count</h3>
<p>Use <code>rows</code> to set the initial native textarea height when automatic resizing is disabled.</p>
<Snippet code={`<InputArea label="Notes" rows={5} />`} lang="svelte" />
<h3>Error State (String)</h3>
<Snippet code={`<InputArea label="Summary" error="A summary is required" />`} lang="svelte" />
<h3>Error State (Object)</h3>
<Snippet code={`<InputArea label="Summary" required error={{ message: 'Required', match: 'valueMissing' }} />`} lang="svelte" />
<h3>Sizes</h3>
<Snippet code={`<InputArea size="xs" label="Compact" />\n<InputArea size="sm" label="Small" />\n<InputArea label="Base" />\n<InputArea size="lg" label="Large" />`} lang="svelte" />
<h3>Disabled</h3>
<Snippet code={`<InputArea label="Notes" disabled />`} lang="svelte" />
<h3>Auto Resize</h3>
<p><code>autoResize</code> grows with content. <code>minRows</code> sets the lower bound and <code>maxRows</code> caps the height; content beyond the cap scrolls.</p>
<Snippet code={resize} lang="svelte" />
<ComponentExample code={resize} controlled>
  <InputArea label="Description" autoResize minRows={3} maxRows={8} placeholder="Type multiple lines..." />
</ComponentExample>
<h3>Bare InputArea</h3>
<Snippet code={`<InputArea aria-label="Internal notes" placeholder="Add notes..." />`} lang="svelte" />
<h3>Optional Field</h3>
<Snippet code={`<InputArea label="Details" required={false} />`} lang="svelte" />
<h3>Label with Tooltip</h3>
<Snippet code={`<InputArea label="Token" labelTooltip="Keep this value private" />`} lang="svelte" />
<h3>Rich Content Label</h3>
<Snippet code={`<InputArea>\n  {#snippet label()}\n    <span>Project <strong>description</strong></span>\n  {/snippet}\n</InputArea>`} lang="svelte" />

<h2>API Reference</h2>
<PropsTable component="InputArea" />

<h2>Accessibility</h2>
<p>A label associates with the generated or supplied control ID. Description and visible error messages use matching <code>aria-describedby</code> IDs. Description-only usage is supported. Bare textareas must provide an accessible name with <code>aria-label</code> or <code>aria-labelledby</code>.</p>
<p>Deprecated <code>variant="error"</code> and missing accessible-name warnings are development-only.</p>
