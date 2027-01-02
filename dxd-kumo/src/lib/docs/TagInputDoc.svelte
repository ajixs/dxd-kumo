<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import TagInputBasic from './demos/tag-input/Basic.svelte';
  import TagInputUnrestricted from './demos/tag-input/Unrestricted.svelte';
  import TagInputLimited from './demos/tag-input/Limited.svelte';
  import TagInputForm from './demos/tag-input/Form.svelte';
  import TagInputReadOnly from './demos/tag-input/ReadOnly.svelte';
  import TagInputLocalization from './demos/tag-input/Localization.svelte';
  import basicTagCode from './demos/tag-input/Basic.svelte?raw';
  import unrestrictedCode from './demos/tag-input/Unrestricted.svelte?raw';
  import limitedCode from './demos/tag-input/Limited.svelte?raw';
  import formCode from './demos/tag-input/Form.svelte?raw';
  import readOnlyCode from './demos/tag-input/ReadOnly.svelte?raw';
  import localizationExampleCode from './demos/tag-input/Localization.svelte?raw';


  const usageCode = `<script>
  import { TagInput } from '@dxd/kumo';

  let tags = $state([]);

  function setTags(next) {
    tags = next;
  }
<\/script>

<TagInput\n  label="Labels"\n  value={tags}\n  onValueChange={setTags}\n  placeholder="Add a label"\n/>`;
  const localizationCode = `<script>
  import { TagInput } from '@dxd/kumo';
<\/script>

<TagInput\n  label="Etiquetas"\n  labels={{\n    input: 'Agregar etiqueta',\n    removeValue: (value) => \`Eliminar \${value}\`,\n    invalidValue: (value) => \`\${value} no es valido.\`,\n    maxValuesReached: (maxValues) => \`Maximo de \${maxValues} etiquetas.\`,\n  }}\n/>`;

</script>

<h1>Tag Input</h1>
<p>A creatable multi-value input for values that do not come from a predefined option list.</p>

<ComponentExample code={basicTagCode}>
  <TagInputBasic />
</ComponentExample>

<h2>Installation</h2>
<Snippet code={`import { TagInput } from '@dxd/kumo';`} lang="js" />

<h2>Usage</h2>
<p>Use <code>value</code> with <code>onValueChange</code> to control the tags. Use <code>defaultValue</code> for uncontrolled usage.</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>
<h3>Unrestricted values</h3>
<ComponentExample code={unrestrictedCode}>
  <TagInputUnrestricted />
</ComponentExample>

<h3>Maximum values</h3>
<ComponentExample code={limitedCode}>
  <TagInputLimited />
</ComponentExample>

<h3>Forms</h3>
<p>
  Set <code>name</code> to submit each tag as a separate form value, so
  <code>FormData.getAll(name)</code> returns the tags. Text still in the input
  becomes a tag when focus leaves it, so clicking a submit button includes it.
  <code>required</code> passes once there's at least one tag.
</p>
<ComponentExample code={formCode}>
  <TagInputForm />
</ComponentExample>

<h3>Read-only</h3>
<p>
  <code>readOnly</code> shows the tags and keeps the input focusable, but tags
  can't be added or removed. Like a native read-only input, it's skipped by form
  validation, even when <code>required</code> is set.
</p>
<ComponentExample code={readOnlyCode}>
  <TagInputReadOnly />
</ComponentExample>



<h3>Localization</h3>
<ComponentExample code={localizationExampleCode}>
  <TagInputLocalization />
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