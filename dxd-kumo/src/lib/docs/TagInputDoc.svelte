<script>
  import TagInput from '../custom/TagInput.svelte';
  import Button from '../custom/Button.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  let recipients = $state(['ava@cloudflare.com']);
  let topics = $state([]);

  const usageCode = `<script>
  import { TagInput } from '@dxd/kumo';

  let tags = $state([]);

  function setTags(next) {
    tags = next;
  }
<\/script>

<TagInput\n  label="Labels"\n  value={tags}\n  onValueChange={setTags}\n  placeholder="Add a label"\n/>`;
  const unrestrictedCode = `<script>
  import { TagInput } from '@dxd/kumo';
<\/script>

<TagInput\n  defaultValue={['frontend', 'priority']}\n  label="Labels"\n  description="Accepts any non-empty value."\n  placeholder="Add a label"\n/>`;
  const limitedCode = `<script>
  import { TagInput } from '@dxd/kumo';
<\/script>

<TagInput\n  defaultValue={['alpha']}\n  label="Access groups"\n  maxValues={3}\n  description="A maximum of three groups."\n  placeholder="Type a group name"\n/>`;
  const formCode = `<script>
  import { TagInput } from '@dxd/kumo';

  let topics = $state([]);

  function setTopics(next) {
    topics = next;
  }

  function handleSubmit(event) {
    event.preventDefault();
  }
<\/script>

<form onsubmit={handleSubmit}>\n  <TagInput name="topics" value={topics} onValueChange={setTopics} label="Topics" />\n  <button type="submit">Submit</button>\n</form>`;
  const readOnlyCode = `<script>
  import { TagInput } from '@dxd/kumo';
<\/script>

<TagInput\n  readOnly\n  defaultValue={['billing', 'dns', 'workers']}\n  label="Assigned teams"\n/>`;
  const localizationExampleCode = `<script>
  import { TagInput } from '@dxd/kumo';
<\/script>

<TagInput\n  defaultValue={['uno']}\n  label="Etiquetas"\n  labels={{\n    input: 'Agregar etiqueta',\n    removeValue: (value) => \`Eliminar \${value}\`,\n    invalidValue: (value) => \`\${value} no es valido.\`,\n    maxValuesReached: (maxValues) => \`Maximo de \${maxValues} etiquetas.\`,\n  }}\n  maxValues={3}\n  placeholder="Agregar una etiqueta"\n/>`;
  const localizationCode = `<script>
  import { TagInput } from '@dxd/kumo';
<\/script>

<TagInput\n  label="Etiquetas"\n  labels={{\n    input: 'Agregar etiqueta',\n    removeValue: (value) => \`Eliminar \${value}\`,\n    invalidValue: (value) => \`\${value} no es valido.\`,\n    maxValuesReached: (maxValues) => \`Maximo de \${maxValues} etiquetas.\`,\n  }}\n/>`;

  function submitForm(event) {
    event.preventDefault();
    // Tag values are managed via onValueChange so docs state stays in sync;
    // the form must not override or provide a static value.
  }
</script>

<h1>Tag Input</h1>
<p>A creatable multi-value input for values that do not come from a predefined option list.</p>

<h2>Installation</h2>
<Snippet code={`import { TagInput } from '@dxd/kumo';`} lang="js" />

<h2>Usage</h2>
<p>Use <code>value</code> with <code>onValueChange</code> to control the tags. Use <code>defaultValue</code> for uncontrolled usage.</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>
<h3>Unrestricted values</h3>
<ComponentExample code={unrestrictedCode}>
  <div class="w-full max-w-md">
    <TagInput
      defaultValue={['frontend', 'priority']}
      label="Labels"
      description="Accepts any non-empty value."
      placeholder="Add a label"
    />
  </div>
</ComponentExample>

<h3>Maximum values</h3>
<ComponentExample code={limitedCode}>
  <div class="w-full max-w-md">
    <TagInput
      defaultValue={['alpha']}
      label="Access groups"
      maxValues={3}
      description="A maximum of three groups."
      placeholder="Type a group name"
    />
  </div>
</ComponentExample>

<h3>Forms</h3>
<p>
  Set <code>name</code> to submit each tag as a separate form value, so
  <code>FormData.getAll(name)</code> returns the tags. Text still in the input
  becomes a tag when focus leaves it, so clicking a submit button includes it.
  <code>required</code> passes once there's at least one tag.
</p>
<ComponentExample code={formCode}>
  <form class="flex w-full max-w-md flex-col gap-3" onsubmit={submitForm}>
    <TagInput
      name="topics"
      required
      label="Topics"
      description="Add at least one topic, then submit."
      placeholder="Add a topic"
      value={topics}
      onValueChange={(next) => (topics = next)}
    />
      <Button type="submit" variant="primary">Submit</Button>
      {#if topics.length > 0}<code class="text-sm text-kumo-subtle">topics: {JSON.stringify(topics)}</code>{/if}
  </form>
</ComponentExample>

<h3>Read-only</h3>
<p>
  <code>readOnly</code> shows the tags and keeps the input focusable, but tags
  can't be added or removed. Like a native read-only input, it's skipped by form
  validation, even when <code>required</code> is set.
</p>
<ComponentExample code={readOnlyCode}>
  <div class="w-full max-w-md">
    <TagInput readOnly defaultValue={['billing', 'dns', 'workers']} label="Assigned teams" description="Managed by your organization's administrator." />
  </div>
</ComponentExample>



<h3>Localization</h3>
<ComponentExample code={localizationExampleCode}>
  <div class="w-full max-w-md">
    <TagInput
      defaultValue={['uno']}
      label="Etiquetas"
      labels={{
        input: 'Agregar etiqueta',
        removeValue: (value) => `Eliminar ${value}`,
        invalidValue: (value) => `${value} no es valido.`,
        maxValuesReached: (maxValues) => `Maximo de ${maxValues} etiquetas.`,
      }}
      maxValues={3}
      placeholder="Agregar una etiqueta"
    />
  </div>
</ComponentExample>

<h2>Behavior</h2>
<p>
  Press Enter, comma, or Tab to create a tag. Blur also commits the current value. Pasting comma- or newline-separated text inserts it into the current text at the cursor, then creates each value synchronously. Pasting text without a separator works like a normal paste. Duplicate values are ignored.
</p>

<h2>Localization</h2>
<p>
  Use <code>labels</code> to translate all TagInput-generated text: the fallback input name, tag removal action, invalid-value feedback, and maximum-value feedback.
</p>
<Snippet code={localizationCode} lang="svelte" />

<h2>API Reference</h2>
<PropsTable component="TagInput" />