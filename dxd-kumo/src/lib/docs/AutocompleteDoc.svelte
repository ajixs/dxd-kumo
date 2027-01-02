<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import AutocompleteBasic from './demos/autocomplete/Basic.svelte';
  import AutocompleteControlled from './demos/autocomplete/Controlled.svelte';
  import AutocompleteWithField from './demos/autocomplete/WithField.svelte';
  import AutocompleteErrorState from './demos/autocomplete/ErrorState.svelte';
  import AutocompleteGrouped from './demos/autocomplete/Grouped.svelte';
  import AutocompleteSizes from './demos/autocomplete/Sizes.svelte';
  import basicCode from './demos/autocomplete/Basic.svelte?raw';
  import controlledCode from './demos/autocomplete/Controlled.svelte?raw';
  import withFieldCode from './demos/autocomplete/WithField.svelte?raw';
  import errorCode from './demos/autocomplete/ErrorState.svelte?raw';
  import groupedCode from './demos/autocomplete/Grouped.svelte?raw';
  import sizesCode from './demos/autocomplete/Sizes.svelte?raw';

  const barrelCode = `import { Autocomplete } from '@dxd/kumo';`;
  const granularCode = `import { Autocomplete } from '@dxd/kumo/components/autocomplete';`;
  const filteringCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const { contains } = Autocomplete.useFilter();
  const filter = (item, query) => contains(item.label, query);

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'ja', label: '日本語', emoji: '🇯🇵' },
  ];
<\/script>

<Autocomplete items={languages} {filter}>
  <Autocomplete.InputGroup placeholder="Search a language…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {#snippet render(item)}
        <Autocomplete.Item value={item}>{item.emoji} {item.label}</Autocomplete.Item>
      {/snippet}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;

  const filteringNullCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const results = [
    { value: 'us-east-1', label: 'US East (Virginia)' },
    { value: 'eu-west-1', label: 'EU West (Ireland)' },
  ];
<\/script>

<Autocomplete items={results} filter={null}>
  <Autocomplete.InputGroup placeholder="Search regions…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>`;
</script>


<h1>Autocomplete</h1>
<p>A free-form text input with an optional filtered suggestion list. Unlike Combobox, the value is not constrained to the items list.</p>

<!-- Hero (upstream autocomplete.mdx renders AutocompleteDemo at the top, no heading) -->
<ComponentExample code={basicCode}>
  <AutocompleteBasic />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>When to use</h2>
<p>
  Use <code>Autocomplete</code> when the input value can be free-form text and suggestions
  are optional hints. Use <code>Combobox</code> instead when the selected value must come
  from the predefined list.
</p>

<h2>Controlled</h2>
<p>Pass <code>value</code> and <code>onValueChange</code> for controlled usage.</p>
<ComponentExample code={controlledCode}>
  <AutocompleteControlled />
</ComponentExample>

<h2>With Field</h2>
<p>Add <code>label</code>, <code>description</code>, and <code>required</code> to enable the built-in Field wrapper.</p>
<ComponentExample code={withFieldCode}>
  <AutocompleteWithField />
</ComponentExample>

<h2>Error State</h2>
<p>Display validation errors with the <code>error</code> prop.</p>
<ComponentExample code={errorCode}>
  <AutocompleteErrorState />
</ComponentExample>

<h2>Grouped</h2>
<p>Group items into categories using <code>Autocomplete.Group</code> and <code>Autocomplete.GroupLabel</code>.</p>
<ComponentExample code={groupedCode}>
  <AutocompleteGrouped />
</ComponentExample>

<h2>Sizes</h2>
<p>
  The <code>size</code> prop on <code>Autocomplete.InputGroup</code> supports four variants
  matching the Input component: <code>xs</code>, <code>sm</code>, <code>base</code>
  (default), and <code>lg</code>.
</p>
<ComponentExample code={sizesCode}>
  <AutocompleteSizes />
</ComponentExample>

<h2>Filtering</h2>
<p>
  Filtering is case- and accent-insensitive by default, powered by
  <code>Intl.Collator</code> under the hood. For string items, no custom
  <code>filter</code> is needed.
</p>
<p>
  When filtering on a property of object items, use <code>Autocomplete.useFilter()</code>
  to preserve the built-in accent-insensitive matching:
</p>
<Snippet code={filteringCode} lang="svelte" />
<p>
  To disable filtering entirely (e.g. when results come from a server), pass
  <code>filter={'{null}'}</code>:
</p>
<Snippet code={filteringNullCode} lang="svelte" />

<h2>API Reference</h2>

<h3>Autocomplete</h3>
<p>Root component. Wraps all sub-components and manages state.</p>
<PropsTable component="Autocomplete" />

<h3>Autocomplete.InputGroup</h3>
<p>
  Self-contained input wrapper that renders the text input, clear button, and dropdown
  trigger together.
</p>
<PropsTable component="Autocomplete.InputGroup" />

<h3>Autocomplete.Content</h3>
<p>Dropdown popup container. Wraps Portal, Positioner, and Popup.</p>
<PropsTable component="Autocomplete.Content" />

<h3>Autocomplete.Item</h3>
<p>Individual suggestion item in the list.</p>
<PropsTable component="Autocomplete.Item" />

<h3>Additional Sub-components</h3>
<ul>
  <li><code>Autocomplete.List</code> — scrollable list container with render prop</li>
  <li><code>Autocomplete.Group</code> — groups items under a heading</li>
  <li><code>Autocomplete.GroupLabel</code> — heading label for a group</li>
  <li><code>Autocomplete.Collection</code> — item container within a group</li>
  <li><code>Autocomplete.Separator</code> — horizontal divider between items</li>
</ul>
