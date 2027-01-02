<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import ComboboxBasic from './demos/combobox/Basic.svelte';
  import ComboboxSizes from './demos/combobox/Sizes.svelte';
  import ComboboxSizesInside from './demos/combobox/SizesInside.svelte';
  import ComboboxSearchableInside from './demos/combobox/SearchableInside.svelte';
  import ComboboxSearchableSelect from './demos/combobox/SearchableSelect.svelte';
  import ComboboxCreateItems from './demos/combobox/CreateItems.svelte';
  import ComboboxCustomTrigger from './demos/combobox/CustomTrigger.svelte';
  import ComboboxGrouped from './demos/combobox/Grouped.svelte';
  import ComboboxMultiple from './demos/combobox/Multiple.svelte';
  import ComboboxWithField from './demos/combobox/WithField.svelte';
  import ComboboxDisabled from './demos/combobox/Disabled.svelte';
  import ComboboxDisabledItems from './demos/combobox/DisabledItems.svelte';
  import ComboboxErrorState from './demos/combobox/ErrorState.svelte';
  import basicComboboxCode from './demos/combobox/Basic.svelte?raw';
  import sizesCode from './demos/combobox/Sizes.svelte?raw';
  import sizesInsideCode from './demos/combobox/SizesInside.svelte?raw';
  import searchableInsideCode from './demos/combobox/SearchableInside.svelte?raw';
  import searchableSelectCode from './demos/combobox/SearchableSelect.svelte?raw';
  import createItemsCode from './demos/combobox/CreateItems.svelte?raw';
  import customTriggerCode from './demos/combobox/CustomTrigger.svelte?raw';
  import groupedCode from './demos/combobox/Grouped.svelte?raw';
  import multipleCode from './demos/combobox/Multiple.svelte?raw';
  import objectCode from './demos/combobox/WithField.svelte?raw';
  import disabledCode from './demos/combobox/Disabled.svelte?raw';
  import disabledItemsCode from './demos/combobox/DisabledItems.svelte?raw';
  import errorCode from './demos/combobox/ErrorState.svelte?raw';

  const usageCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cantaloupe', 'Cherry',
  ];

  let value = $state(null);
<\/script>

<Combobox items={fruits} bind:value>
  <Combobox.TriggerInput placeholder="Select a fruit" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;
  const collectionsCode = `import { Combobox } from '@dxd/kumo';

// Module scope: derive stable values and labels from application objects
const fruits = Combobox.createItems(
  [
    { id: 'apple', label: 'Apple' },
    { id: 'banana', label: 'Banana' },
  ],
  { getValue: (fruit) => fruit.id, getLabel: (fruit) => fruit.label },
);

// Runtime data: memoize createItems() with the source data as its dependency.`;
  const filterCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'cs', label: 'Čeština' },
    { value: 'de', label: 'Deutsch' },
  ];

  // Filter on an object property, keeping the built-in accent-insensitive match.
  const { contains } = Combobox.useFilter();
  const filter = (item, query) => contains(item.label, query);

  let value = $state(null);
<\/script>

<Combobox items={languages} {filter} bind:value>
  <Combobox.TriggerInput placeholder="Select a language" />
  <Combobox.Content>
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item.label}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const noFilterCode = `<script>
  import { Combobox } from '@dxd/kumo';

  // Results already come from a server, so filtering is disabled.
  const results = ['US East', 'US West', 'EU West', 'AP South'];

  let value = $state(null);
<\/script>

<Combobox items={results} filter={null} bind:value>
  <Combobox.TriggerInput placeholder="Select region" />
  <Combobox.Content>
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const heightCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const items = ['All records', 'Active', 'Paused', 'Failed'];

  let value = $state(null);
<\/script>

<!-- Cap the popup with any max-h utility:
     max-h-[200px] = 200px, max-h-[500px] = 500px,
     max-h-64 = 256px, max-h-96 = 384px (default) -->
<Combobox {items} bind:value>
  <Combobox.TriggerInput placeholder="Select status" />
  <Combobox.Content class="max-h-[200px]">
    <Combobox.List>
      {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;
</script>


<h1>Combobox</h1>
<p>A searchable select with built-in filtering, object values, and multi-select chips.</p>

<ComponentExample code={basicComboboxCode}>
  <ComboboxBasic />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={`import { Combobox } from '@dxd/kumo';`} lang="js" />
<h3>Granular</h3>
<Snippet code={`import { Combobox } from '@dxd/kumo/components/combobox';`} lang="js" />

<h2>Usage</h2>
<p>Pass <code>items</code> and bind <code>value</code>. Items may be strings, objects with <code>value</code> and <code>label</code>, or a collection from <code>Combobox.createItems</code>.</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Sizes</h3>
<p>The Combobox supports four size variants matching the Input component: <code>xs</code>, <code>sm</code>, <code>base</code> (default), and <code>lg</code>.</p>
<ComponentExample code={sizesCode}>
  <ComboboxSizes />
</ComponentExample>

<p>The same size variants with <code>TriggerValue</code> and a search input inside the popup.</p>
<ComponentExample code={sizesInsideCode}>
  <ComboboxSizesInside />
</ComponentExample>

<h3>Searchable Item (Inside)</h3>
<p>Use <code>TriggerValue</code> for the closed trigger and <code>Combobox.Input</code> for the search field inside the popup.</p>
<ComponentExample code={searchableInsideCode}>
  <ComboboxSearchableInside />
</ComponentExample>

<h3>Searchable Select with Placeholder</h3>
<p><code>TriggerValue</code> with a <code>placeholder</code> behaves like a searchable Select: the placeholder stays until a value is chosen.</p>
<ComponentExample code={searchableSelectCode}>
  <ComboboxSearchableSelect />
</ComponentExample>

<h3>Object Item Collections</h3>
<p><code>Combobox.createItems()</code> derives stable selection values and labels from application objects while keeping the source object available to the row renderer.</p>
<ComponentExample code={createItemsCode}>
  <ComboboxCreateItems />
</ComponentExample>

<h3>Custom Trigger</h3>
<p>Use <code>Combobox.Trigger</code> to replace the input-like trigger with your own element. Pair it with <code>Combobox.Value</code> for the label and <code>Combobox.Icon</code> for the caret.</p>
<ComponentExample code={customTriggerCode}>
  <ComboboxCustomTrigger />
</ComponentExample>

<h3>Grouped</h3>
<p>Group rows with <code>Combobox.Group</code>, <code>GroupLabel</code>, and <code>Collection</code>. Filtering applies inside each group.</p>
<ComponentExample code={groupedCode}>
  <ComboboxGrouped />
</ComponentExample>

<h3>Multiple</h3>
<p>Set <code>multiple</code> to select several values. Chips render inside the trigger and each has a remove button.</p>
<ComponentExample code={multipleCode}>
  <ComboboxMultiple />
</ComponentExample>

<h3>With Field</h3>
<p>Add label and description using the built-in Field wrapper.</p>
<ComponentExample code={objectCode}>
  <ComboboxWithField />
</ComponentExample>

<h3>Disabled</h3>
<p>Pass <code>disabled</code> to block interaction. Works with both <code>TriggerInput</code> and <code>TriggerValue</code>.</p>
<ComponentExample code={disabledCode}>
  <ComboboxDisabled />
</ComponentExample>

<h3>Disabled Items</h3>
<p>Pass <code>disabled</code> to an individual <code>Combobox.Item</code> to make it non-selectable. Disabled rows are muted and skipped during keyboard navigation.</p>
<ComponentExample code={disabledItemsCode}>
  <ComboboxDisabledItems />
</ComponentExample>

<h3>Error State</h3>
<p>Display validation errors with the <code>error</code> prop.</p>
<ComponentExample code={errorCode}>
  <ComboboxErrorState />
</ComponentExample>

<h2>Filtering</h2>
<p>Filtering is case- and accent-insensitive by default. String items need no custom <code>filter</code>.</p>
<p>When filtering on a property of object items, use <code>Combobox.useFilter()</code> to keep the same accent-insensitive matching:</p>
<Snippet code={filterCode} lang="svelte" />
<p>To disable filtering entirely (e.g. when results come from a server), pass <code>filter={null}</code>:</p>
<Snippet code={noFilterCode} lang="svelte" />
<p>Arrow keys move the highlight, Enter selects, and Escape closes the popup. Clicking the caret or the input opens it.</p>

<h2>Object Item Collections</h2>
<p>Use <code>Combobox.createItems()</code> when items are application objects rather than primitive values. It derives stable selection values and labels while keeping the source object available to the list renderer.</p>
<Snippet code={collectionsCode} lang="js" />

<h2>Customizing Dropdown Height</h2>
<p>By default <code>Combobox.Content</code> is capped at <code>24rem</code> (384px) or the available viewport space, whichever is smaller, and scrolls past that.</p>
<p>Pass a class to change the cap:</p>
<Snippet code={heightCode} lang="svelte" />

<h2>API Reference</h2>
<h3>Combobox</h3>
<p>Root component for the searchable select.</p>
<PropsTable component="Combobox" />

<h3>Combobox.Content</h3>
<p>Dropdown container for the list.</p>
<PropsTable component="Combobox.Content" />

<h3>Combobox.Item</h3>
<p>Individual selectable option.</p>
<PropsTable component="Combobox.Item" />

<h3>Additional Sub-components</h3>
<ul>
  <li><code>TriggerInput</code> — input with clear button and dropdown caret (search outside the popup).</li>
  <li><code>TriggerValue</code> — button trigger showing the selected value (search inside the popup).</li>
  <li><code>TriggerMultipleWithInput</code> — multi-select trigger with inline chips and input.</li>
  <li><code>Trigger</code> / <code>Value</code> / <code>Icon</code> — custom trigger with your own element.</li>
  <li><code>Content</code> — portal popup with placement and collision handling.</li>
  <li><code>Input</code> — search input rendered inside the popup.</li>
  <li><code>List</code> — scrollable viewport; iterates filtered items and passes each to its snippet.</li>
  <li><code>Group</code> / <code>GroupLabel</code> / <code>Collection</code> — grouped rows with a heading and separators.</li>
  <li><code>Item</code> — option row with a check indicator when selected.</li>
  <li><code>Empty</code> — message shown when the filter matches nothing.</li>
  <li><code>Chip</code> — selected chip with a remove button.</li>
  <li><code>createItems</code> / <code>useFilter</code> — collection helper and filter matchers.</li>
</ul>
