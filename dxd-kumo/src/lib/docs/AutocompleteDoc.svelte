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

  // parity demos/data/languages.ts upstream
  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'es', label: 'Español', emoji: '🇪🇸' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
    { value: 'it', label: 'Italiano', emoji: '🇮🇹' },
    { value: 'pt-BR', label: 'Português (Brasil)', emoji: '🇧🇷' },
    { value: 'pt-PT', label: 'Português (Portugal)', emoji: '🇵🇹' },
    { value: 'sv', label: 'Svenska', emoji: '🇸🇪' },
    { value: 'vi', label: 'Tiếng Việt', emoji: '🇻🇳' },
    { value: 'tr', label: 'Türkçe', emoji: '🇹🇷' },
    { value: 'ru', label: 'Русский', emoji: '🇷🇺' },
    { value: 'ja', label: '日本語', emoji: '🇯🇵' },
    { value: 'ko', label: '한국어', emoji: '🇰🇷' },
    { value: 'zh-Hans', label: '简体中文', emoji: '🇨🇳' },
    { value: 'zh-Hant', label: '繁體中文', emoji: '🇹🇼' },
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

  const basicCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry'];
<\/script>

<Autocomplete items={fruits}>
  <Autocomplete.InputGroup placeholder="Search fruits…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>`;

  const controlledCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry'];

  let value = $state('');
<\/script>

<Autocomplete items={fruits} bind:value>
  <Autocomplete.InputGroup placeholder="Type a fruit…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>`;

  const withFieldCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const { contains } = Autocomplete.useFilter();
  const filter = (item, query) => contains(item.label, query);

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'ja', label: '日本語', emoji: '🇯🇵' },
  ];
<\/script>

<Autocomplete
  items={languages}
  label="Language"
  description="Start typing to filter languages"
  {filter}
>
  <Autocomplete.InputGroup placeholder="Search a language…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {#snippet render(item)}
        <Autocomplete.Item value={item}>{item.emoji} {item.label}</Autocomplete.Item>
      {/snippet}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;

  const errorCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const { contains } = Autocomplete.useFilter();
  const filter = (item, query) => contains(item.label, query);

  const countries = [
    { code: 'us', label: 'United States' },
    { code: 'gb', label: 'United Kingdom' },
    { code: 'de', label: 'Germany' },
  ];
<\/script>

<Autocomplete
  items={countries}
  label="Country"
  error={{ message: 'Please enter a valid country', match: true }}
  {filter}
>
  <Autocomplete.InputGroup placeholder="Search countries…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {#snippet render(item)}
        <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
      {/snippet}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;

  const groupedCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const servers = [
    {
      value: 'North America',
      items: [
        { label: 'US East (Virginia)', value: 'us-east-1' },
        { label: 'US West (Oregon)', value: 'us-west-2' },
      ],
    },
    {
      value: 'Europe',
      items: [
        { label: 'EU West (Ireland)', value: 'eu-west-1' },
      ],
    },
  ];
<\/script>

<Autocomplete items={servers}>
  <Autocomplete.InputGroup placeholder="Select region…" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {#each servers as group (group.value)}
        <Autocomplete.Group items={group.items}>
          <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
          <Autocomplete.Collection>
            {#snippet render(item)}
              <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
            {/snippet}
          </Autocomplete.Collection>
        </Autocomplete.Group>
      {/each}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>`;

  const sizesCode = `<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry'];
<\/script>

<Autocomplete items={fruits.slice(0, 10)}>
  <Autocomplete.InputGroup size="xs" placeholder="xs" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
<Autocomplete items={fruits.slice(0, 10)}>
  <Autocomplete.InputGroup size="sm" placeholder="sm" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
<Autocomplete items={fruits.slice(0, 10)}>
  <Autocomplete.InputGroup size="base" placeholder="base (default)" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
<Autocomplete items={fruits.slice(0, 10)}>
  <Autocomplete.InputGroup size="lg" placeholder="lg" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>`;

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

  // Per-demo state (not shared across demos).
  let controlledValue = $state('');
  let withFieldValue = $state('');
  let errorValue = $state('');
  let groupedValue = $state('');
  let sizeValueXs = $state('');
  let sizeValueSm = $state('');
  let sizeValueBase = $state('');
  let sizeValueLg = $state('');

  // Upstream demos use `Autocomplete.useFilter()` so object-item filtering keeps
  // the built-in case- AND accent-insensitive matching (Intl.Collator semantics).
  // A plain toLowerCase().includes() is NOT equivalent: it fails
  // "cestina" -> "Čeština", which the languages list is full of.
  const { contains } = Autocomplete.useFilter();
  const languageFilter = (item, query) => contains(item.label, query);
  const countryFilter = (item, query) => contains(item.label, query);
</script>

<h1>Autocomplete</h1>
<p>A free-form text input with an optional filtered suggestion list. Unlike Combobox, the value is not constrained to the items list.</p>

<!-- Hero (upstream autocomplete.mdx renders AutocompleteDemo at the top, no heading) -->
<ComponentExample code={basicCode}>
  <Autocomplete items={fruits}>
    <Autocomplete.InputGroup placeholder="Search fruits…" />
    <Autocomplete.Content>
      <Autocomplete.List />
    </Autocomplete.Content>
  </Autocomplete>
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
  <div class="flex w-80 flex-col gap-3">
    <Autocomplete
      items={fruits}
      bind:value={controlledValue}
    >
      <Autocomplete.InputGroup placeholder="Type a fruit…" />
      <Autocomplete.Content>
        <Autocomplete.List />
      </Autocomplete.Content>
    </Autocomplete>
    {#if controlledValue}
      <p class="text-sm text-kumo-subtle">
        Value: <span class="font-medium text-kumo-default">{controlledValue}</span>
      </p>
    {/if}
  </div>
</ComponentExample>

<h2>With Field</h2>
<p>Add <code>label</code>, <code>description</code>, and <code>required</code> to enable the built-in Field wrapper.</p>
<ComponentExample code={withFieldCode}>
  <div class="w-80">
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
      </Autocomplete.Content>
    </Autocomplete>
  </div>
</ComponentExample>

<h2>Error State</h2>
<p>Display validation errors with the <code>error</code> prop.</p>
<ComponentExample code={errorCode}>
  <div class="w-80">
    <Autocomplete
      items={countries}
      bind:value={errorValue}
      label="Country"
      error={{ message: 'Please enter a valid country', match: true }}
      filter={countryFilter}
    >
      <Autocomplete.InputGroup placeholder="Search countries…" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {#snippet render(item)}
            <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
          {/snippet}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete>
  </div>
</ComponentExample>

<h2>Grouped</h2>
<p>Group items into categories using <code>Autocomplete.Group</code> and <code>Autocomplete.GroupLabel</code>.</p>
<ComponentExample code={groupedCode}>
  <Autocomplete items={servers} bind:value={groupedValue}>
    <Autocomplete.InputGroup placeholder="Select region…" />
    <Autocomplete.Content>
      <Autocomplete.List>
        {#each servers as group (group.value)}
          <Autocomplete.Group items={group.items}>
            <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
            <Autocomplete.Collection>
              {#snippet render(item)}
                <Autocomplete.Item value={item}>{item.label}</Autocomplete.Item>
              {/snippet}
            </Autocomplete.Collection>
          </Autocomplete.Group>
        {/each}
      </Autocomplete.List>
    </Autocomplete.Content>
  </Autocomplete>
</ComponentExample>

<h2>Sizes</h2>
<p>
  The <code>size</code> prop on <code>Autocomplete.InputGroup</code> supports four variants
  matching the Input component: <code>xs</code>, <code>sm</code>, <code>base</code>
  (default), and <code>lg</code>.
</p>
<ComponentExample code={sizesCode}>
  <div class="flex flex-wrap items-center gap-4">
    <Autocomplete bind:value={sizeValueXs} items={fruits.slice(0, 10)}>
      <Autocomplete.InputGroup size="xs" placeholder="xs" />
      <Autocomplete.Content>
        <Autocomplete.List />
      </Autocomplete.Content>
    </Autocomplete>
    <Autocomplete bind:value={sizeValueSm} items={fruits.slice(0, 10)}>
      <Autocomplete.InputGroup size="sm" placeholder="sm" />
      <Autocomplete.Content>
        <Autocomplete.List />
      </Autocomplete.Content>
    </Autocomplete>
    <Autocomplete bind:value={sizeValueBase} items={fruits.slice(0, 10)}>
      <Autocomplete.InputGroup size="base" placeholder="base (default)" />
      <Autocomplete.Content>
        <Autocomplete.List />
      </Autocomplete.Content>
    </Autocomplete>
    <Autocomplete bind:value={sizeValueLg} items={fruits.slice(0, 10)}>
      <Autocomplete.InputGroup size="lg" placeholder="lg" />
      <Autocomplete.Content>
        <Autocomplete.List />
      </Autocomplete.Content>
    </Autocomplete>
  </div>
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
