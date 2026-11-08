<script>
  import { Autocomplete } from '../custom/index.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  // Demo data — parity AutocompleteDemo.tsx upstream.
  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry', 'Cantaloupe', 'Cherry', 'Coconut',
    'Cranberry', 'Date', 'Dragon Fruit', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew', 'Kiwi', 'Lemon',
    'Lime', 'Lychee', 'Mango', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit', 'Peach', 'Pear', 'Pineapple',
    'Plum', 'Raspberry', 'Strawberry', 'Watermelon',
  ];

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'es', label: 'Español', emoji: '🪇' },
    { value: 'it', label: 'Italiano', emoji: '🇮🇹' },
    { value: 'pt', label: 'Português', emoji: '🇵🇹' },
    { value: 'nl', label: 'Nederlands', emoji: '🇳🇱' },
    { value: 'sv', label: 'Svenska', emoji: '🇸🇪' },
    { value: 'ja', label: '日本語', emoji: '🇯🇵' },
  ];

  const countries = [
    { code: 'us', label: 'United States' },
    { code: 'gb', label: 'United Kingdom' },
    { code: 'de', label: 'Germany' },
    { code: 'fr', label: 'France' },
    { code: 'jp', label: 'Japan' },
    { code: 'cn', label: 'China' },
    { code: 'in', label: 'India' },
    { code: 'br', label: 'Brazil' },
    { code: 'ca', label: 'Canada' },
    { code: 'au', label: 'Australia' },
    { code: 'mx', label: 'Mexico' },
    { code: 'kr', label: 'South Korea' },
    { code: 'it', label: 'Italy' },
    { code: 'es', label: 'Spain' },
    { code: 'nl', label: 'Netherlands' },
    { code: 'se', label: 'Sweden' },
    { code: 'no', label: 'Norway' },
    { code: 'pl', label: 'Poland' },
    { code: 'ar', label: 'Argentina' },
    { code: 'za', label: 'South Africa' },
  ];

  const servers = [
    {
      value: 'North America',
      items: [
        { label: 'US East (Virginia)', value: 'us-east-1' },
        { label: 'US West (Oregon)', value: 'us-west-2' },
        { label: 'Canada (Central)', value: 'ca-central-1' },
      ],
    },
    {
      value: 'Europe',
      items: [
        { label: 'EU West (Ireland)', value: 'eu-west-1' },
        { label: 'EU Central (Frankfurt)', value: 'eu-central-1' },
        { label: 'EU North (Stockholm)', value: 'eu-north-1' },
      ],
    },
    {
      value: 'Asia Pacific',
      items: [
        { label: 'AP Southeast (Singapore)', value: 'ap-southeast-1' },
        { label: 'AP Northeast (Tokyo)', value: 'ap-northeast-1' },
        { label: 'AP South (Mumbai)', value: 'ap-south-1' },
      ],
    },
  ];

  const barrelCode = `import { Autocomplete } from '@dxd/kumo';`;
  const granularCode = `import { Autocomplete } from '@dxd/kumo/components/autocomplete';`;
  const basicCode = `<Autocomplete items={fruits}>
  <Autocomplete.InputGroup placeholder="Search fruits…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {(item) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
    </Autocomplete.List>
    <Autocomplete.Empty>No fruits found.</Autocomplete.Empty>
  </Autocomplete.Content>
</Autocomplete>`;
  const controlledCode = `<Autocomplete
  items={fruits}
  value={value}
  onValueChange={(v) => setValue(v)}
>
  <Autocomplete.InputGroup placeholder="Type a fruit…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {(item) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;
  const withFieldCode = `<Autocomplete
  items={languages}
  label="Language"
  description="Start typing to filter languages"
  filter={filter}
>
  <Autocomplete.InputGroup placeholder="Search a language…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {(item) => (
        <Autocomplete.Item value={item}>
          {item.emoji} {item.label}
        </Autocomplete.Item>
      )}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;
  const errorCode = `<Autocomplete
  items={countries}
  label="Country"
  error={{ message: 'Please select a valid country', match: true }}
  filter={filter}
>
  <Autocomplete.InputGroup placeholder="Search countries…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {(item) => (
        <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
      )}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;
  const groupedCode = `<Autocomplete items={servers} label="Location">
  <Autocomplete.InputGroup placeholder="Select region…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {servers.map((group) => (
        <Autocomplete.Group key={group.value} items={group.items}>
          <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
          <Autocomplete.Collection>
            {(item) => (
              <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
            )}
          </Autocomplete.Collection>
        </Autocomplete.Group>
      ))}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;
  const sizesCode = `<Autocomplete items={fruits} size="xs" placeholder="xs" />
<Autocomplete items={fruits} size="sm" placeholder="sm" />
<Autocomplete items={fruits} size="base" placeholder="base (default)" />
<Autocomplete items={fruits} size="lg" placeholder="lg" />`;
  const filteringCode = `const { contains } = Autocomplete.useFilter();

const filter = useCallback(
  (item: Language, query: string) => contains(item.label, query),
  [contains],
);

<Autocomplete items={languages} filter={filter}>
  <Autocomplete.InputGroup />
  <Autocomplete.Content>
    <Autocomplete.List>
      {(item) => <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>}
    </Autocomplete.List>
    <Autocomplete.Empty>No results found.</Autocomplete.Empty>
  </Autocomplete.Content>
</Autocomplete>`;

  // Per-demo state (not shared across demos).
  let controlledValue = $state('');
  let withFieldValue = $state('');
  let errorValue = $state('');
  let groupedValue = $state('');
  let sizeValueXs = $state('');
  let sizeValueSm = $state('');
  let sizeValueBase = $state('');
  let sizeValueLg = $state('');

  // Filter: case-insensitive contains on item.label (parity with upstream useFilter).
  const languageFilter = (item, query) => contains(item.label, query);

  function contains(text, query) {
    return String(text).toLowerCase().includes(String(query).toLowerCase());
  }
</script>

<h1>Autocomplete</h1>
<p>A free-form text input with an optional filtered suggestion list. Unlike Combobox, the value is not constrained to the items list.</p>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>When to use</h2>
<p>Use Autocomplete when the input accepts free-form text but suggestions speed up entry:</p>
<ul>
  <li>The user may type any value, not just values from the list</li>
  <li>You want to offer likely completions from a known set</li>
  <li>The list of suggestions is small enough to scan quickly</li>
</ul>
<p>If the value must match an item exactly, use <code>Combobox</code> or <code>Select</code> instead.</p>

<h2>Basic</h2>
<ComponentExample code={basicCode}>
  <div class="autocomplete-demo">
    <Autocomplete items={fruits}>
      <Autocomplete.InputGroup placeholder="Search fruits…" />
      <Autocomplete.Content>
        <Autocomplete.List />
        <Autocomplete.Empty>No fruits found.</Autocomplete.Empty>
      </Autocomplete.Content>
    </Autocomplete>
  </div>
</ComponentExample>

<h2>Controlled</h2>
<p>The value is controlled — <code>{'{value}'}</code> and <code>{'{onValueChange}'}</code> keep the text in sync with app state.</p>
<ComponentExample code={controlledCode}>
  <div class="autocomplete-demo">
    <Autocomplete items={fruits} bind:value={controlledValue}>
      <Autocomplete.InputGroup placeholder="Type a fruit…" />
      <Autocomplete.Content>
        <Autocomplete.List />
      </Autocomplete.Content>
    </Autocomplete>
    {#if controlledValue}
      <p class="value-readout">
        Value: <span class="font-medium text-kumo-default">{controlledValue}</span>
      </p>
    {/if}
  </div>
</ComponentExample>

<h2>With Field</h2>
<p>Wrap dengan <code>{'{label}'}</code>, <code>{'{description}'}</code>, dan custom <code>{'{filter}'}</code>.</p>
<ComponentExample code={withFieldCode}>
  <div class="autocomplete-demo">
    <Autocomplete
      items={languages}
      bind:value={withFieldValue}
      label="Language"
      description="Start typing to filter languages"
      filter={languageFilter}
    >
      <Autocomplete.InputGroup placeholder="Search a language…" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {#snippet render(item)}
            <Autocomplete.Item value={item}>{item.emoji} {item.label}</Autocomplete.Item>
          {/snippet}
        </Autocomplete.List>
        <Autocomplete.Empty>No results found.</Autocomplete.Empty>
      </Autocomplete.Content>
    </Autocomplete>
  </div>
</ComponentExample>

<h2>Error State</h2>
<ComponentExample code={errorCode}>
  <div class="autocomplete-demo">
    <Autocomplete
      items={countries}
      bind:value={errorValue}
      label="Country"
      error={{ message: 'Please select a valid country', match: true }}
      filter={languageFilter}
    >
      <Autocomplete.InputGroup placeholder="Search countries…" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {#snippet render(item)}
            <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
          {/snippet}
        </Autocomplete.List>
        <Autocomplete.Empty>No results found.</Autocomplete.Empty>
      </Autocomplete.Content>
    </Autocomplete>
  </div>
</ComponentExample>

<h2>Grouped</h2>
<p>Group items dengan <code>{'Autocomplete.Group'}</code> + <code>{'Autocomplete.GroupLabel'}</code>.</p>
<ComponentExample code={groupedCode}>
  <div class="autocomplete-demo">
    <Autocomplete items={servers} bind:value={groupedValue} label="Location">
      <Autocomplete.InputGroup placeholder="Select region…" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {#each servers as group (group.value)}
            <Autocomplete.Group>
              <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
              {#each group.items as item (item.value)}
                <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
              {/each}
            </Autocomplete.Group>
          {/each}
        </Autocomplete.List>
        <Autocomplete.Empty>No results found.</Autocomplete.Empty>
      </Autocomplete.Content>
    </Autocomplete>
  </div>
</ComponentExample>

<h2>Sizes</h2>
<ComponentExample code={sizesCode}>
  <div class="autocomplete-demo">
    <Autocomplete size="xs" bind:value={sizeValueXs} placeholder="xs" items={fruits.slice(0, 10)} />
    <Autocomplete size="sm" bind:value={sizeValueSm} placeholder="sm" items={fruits.slice(0, 10)} />
    <Autocomplete size="base" bind:value={sizeValueBase} placeholder="base (default)" items={fruits.slice(0, 10)} />
    <Autocomplete size="lg" bind:value={sizeValueLg} placeholder="lg" items={fruits.slice(0, 10)} />
  </div>
</ComponentExample>

<h2>Filtering</h2>
<p>
  Kontrol filter lewat prop <code>{'{filter}'}</code> — misalnya <code>{'contains'}</code> dari
  <code>{'Autocomplete.useFilter()'}</code>. Set <code>{'filter={null}'}</code> untuk mematikan filtering.
</p>
<Snippet code={filteringCode} />

<h2>API Reference</h2>
<PropsTable component="Autocomplete" />

<style>
  .autocomplete-demo {
    display: grid;
    gap: 1.25rem;
  }

  .value-readout {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--kumo-subtle);
  }
</style>
