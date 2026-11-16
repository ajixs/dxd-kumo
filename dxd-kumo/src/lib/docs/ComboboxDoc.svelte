<script>
  import { Combobox } from '../custom/index.js';
  import Button from '../custom/Button.svelte';
  import Text from '../custom/Text.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const fruits = ['Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry', 'Cantaloupe', 'Cherry',
    'Coconut', 'Cranberry', 'Date', 'Dragon Fruit', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew',
    'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit',
    'Peach', 'Pear', 'Persimmon', 'Pineapple', 'Plum', 'Pomegranate', 'Raspberry', 'Starfruit',
    'Strawberry', 'Tangerine', 'Watermelon'];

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

  const databases = [
    { value: 'postgres', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mariadb', label: 'MariaDB' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'redis', label: 'Redis' },
    { value: 'sqlite', label: 'SQLite' },
    { value: 'cassandra', label: 'Apache Cassandra' },
    { value: 'dynamodb', label: 'Amazon DynamoDB' },
    { value: 'cockroachdb', label: 'CockroachDB' },
    { value: 'clickhouse', label: 'ClickHouse' },
    { value: 'd1', label: 'Cloudflare D1' },
    { value: 'turso', label: 'Turso' },
  ];

  const databasesWithDisabled = [
    { value: 'postgres', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mariadb', label: 'MariaDB', disabled: true, reason: 'Beta' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'cassandra', label: 'Apache Cassandra', disabled: true, reason: 'Coming soon' },
    { value: 'redis', label: 'Redis' },
    { value: 'd1', label: 'Cloudflare D1' },
  ];

  // createItems(): parity upstream Combobox.createItems()
  const fruitItems = Combobox.createItems(
    [
      { id: 'apple', name: 'Apple' },
      { id: 'banana', name: 'Banana' },
      { id: 'cherry', name: 'Cherry' },
      { id: 'date', name: 'Date' },
      { id: 'elderberry', name: 'Elderberry' },
      { id: 'fig', name: 'Fig' },
      { id: 'grape', name: 'Grape' },
    ],
    { getValue: (fruit) => fruit.id, getLabel: (fruit) => fruit.name },
  );

  const bots = [
    { value: 'googlebot', label: 'Googlebot', author: 'Google' },
    { value: 'bingbot', label: 'Bingbot', author: 'Microsoft' },
    { value: 'yandexbot', label: 'YandexBot', author: 'Yandex' },
    { value: 'duckduckbot', label: 'DuckDuckBot', author: 'DuckDuckGo' },
    { value: 'baiduspider', label: 'Baiduspider', author: 'Baidu' },
    { value: 'slackbot', label: 'Slackbot', author: 'Slack' },
    { value: 'telegrambot', label: 'TelegramBot', author: 'Telegram' },
    { value: 'discordbot', label: 'Discordbot', author: 'Discord' },
  ];

  const servers = [
    { group: 'Asia', items: [
      { value: 'japan', label: 'Japan' },
      { value: 'china', label: 'China' },
      { value: 'singapore', label: 'Singapore' },
      { value: 'india', label: 'India' },
      { value: 'thailand', label: 'Thailand' },
    ]},
    { group: 'Europe', items: [
      { value: 'germany', label: 'Germany' },
      { value: 'france', label: 'France' },
      { value: 'uk', label: 'United Kingdom' },
      { value: 'netherlands', label: 'Netherlands' },
    ]},
    { group: 'North America', items: [
      { value: 'us-east', label: 'United States (East)' },
      { value: 'us-west', label: 'United States (West)' },
      { value: 'canada', label: 'Canada' },
    ]},
  ];

  const serverItems = servers.flatMap((g) => g.items);

  // Demonstrates Combobox.useFilter() on an object property (parity upstream).
  const { contains } = Combobox.useFilter();
  const languageFilter = (item, query) => contains(item.label, query);

  let fruitValue = $state(null);
  let dbValue = $state(null);
  let disabledItemValue = $state(null);
  let createItemsValue = $state(null);
  let botValue = $state([]);
  let serverValue = $state(null);
  let errorValue = $state(null);
  let insideValue = $state(languages[0]);
  let selectValue = $state(null);
  let customTriggerValue = $state(languages[0]);
  let smValue = $state(null);
  let baseValue = $state(null);
  let smInsideValue = $state(languages[0]);
  let baseInsideValue = $state(languages[1]);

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

  const objectCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const databases = [
    { value: 'postgres', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'd1', label: 'Cloudflare D1' },
  ];

  let dbValue = $state(null);
<\/script>

<Combobox
  items={databases}
  bind:value={dbValue}
  label="Database"
  description="Select your preferred database"
>
  <Combobox.TriggerInput placeholder="Select database" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const multipleCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const bots = [
    { value: 'googlebot', label: 'Googlebot', author: 'Google' },
    { value: 'bingbot', label: 'Bingbot', author: 'Microsoft' },
    { value: 'yandexbot', label: 'YandexBot', author: 'Yandex' },
  ];

  let botValue = $state([]);
<\/script>

<Combobox
  items={bots}
  bind:value={botValue}
  isItemEqualToValue={(a, b) => a.value === b.value}
  multiple
>
  <Combobox.TriggerMultipleWithInput placeholder="Select bots">
    {#snippet renderItem(selected)}
      <Combobox.Chip value={selected}>{selected.label}</Combobox.Chip>
    {/snippet}
  </Combobox.TriggerMultipleWithInput>
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const groupedCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const servers = [
    { group: 'Asia', items: [
      { value: 'japan', label: 'Japan' },
      { value: 'singapore', label: 'Singapore' },
    ]},
    { group: 'Europe', items: [
      { value: 'germany', label: 'Germany' },
      { value: 'uk', label: 'United Kingdom' },
    ]},
  ];

  const serverItems = servers.flatMap((g) => g.items);

  let serverValue = $state(null);
<\/script>

<Combobox items={serverItems} bind:value={serverValue}>
  <Combobox.TriggerInput placeholder="Select server" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List items={servers}>
      {#snippet children(group)}
        <Combobox.Group items={group.items}>
          <Combobox.GroupLabel>{group.group}</Combobox.GroupLabel>
          <Combobox.Collection items={group.items}>
            {#snippet children(item)}
              <Combobox.Item value={item}>{item.label}</Combobox.Item>
            {/snippet}
          </Combobox.Collection>
        </Combobox.Group>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const searchableInsideCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'es', label: 'Español', emoji: '🇪🇸' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
  ];

  let insideValue = $state(languages[0]);
<\/script>

<Combobox items={languages} bind:value={insideValue}>
  <Combobox.TriggerValue class="w-[200px]" />
  <Combobox.Content>
    <Combobox.Input placeholder="Search languages" />
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const searchableSelectCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'es', label: 'Español', emoji: '🇪🇸' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
  ];

  let selectValue = $state(null);
<\/script>

<Combobox items={languages} bind:value={selectValue}>
  <Combobox.TriggerValue class="w-[200px]" placeholder="Select a language" />
  <Combobox.Content>
    <Combobox.Input placeholder="Search languages" />
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const createItemsCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = Combobox.createItems(
    [
      { id: 'apple', name: 'Apple' },
      { id: 'banana', name: 'Banana' },
    ],
    { getValue: (fruit) => fruit.id, getLabel: (fruit) => fruit.name },
  );

  let fruitValue = $state(null);
<\/script>

<Combobox items={fruits} bind:value={fruitValue}>
  <Combobox.TriggerInput placeholder="Select a fruit" />
  <Combobox.Content>
    <Combobox.List>
      {#snippet children(fruit)}
        <Combobox.Item value={fruit}>{fruit.name}</Combobox.Item>
      {/snippet}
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

  const customTriggerCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'cs', label: 'Čeština', emoji: '🇨🇿' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'es', label: 'Español', emoji: '🇪🇸' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
  ];

  let customTriggerValue = $state(languages[0]);
<\/script>

<Combobox items={languages} bind:value={customTriggerValue}>
  <Combobox.Trigger class="h-8 gap-2 rounded-md px-2.5 text-sm hover:bg-kumo-tint">
    <Combobox.Value />
    <Combobox.Icon />
  </Combobox.Trigger>
  <Combobox.Content>
    <Combobox.Input placeholder="Search languages" />
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const disabledItemsCode = `<script>
  import { Combobox, Text } from '@dxd/kumo';

  const databasesWithDisabled = [
    { value: 'postgres', label: 'PostgreSQL' },
    { value: 'mariadb', label: 'MariaDB', disabled: true, reason: 'Beta' },
    { value: 'cassandra', label: 'Apache Cassandra', disabled: true, reason: 'Coming soon' },
    { value: 'redis', label: 'Redis' },
  ];

  let disabledItemValue = $state(null);
<\/script>

<Combobox items={databasesWithDisabled} bind:value={disabledItemValue}>
  <Combobox.TriggerInput placeholder="Select database" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item} disabled={item.disabled}>
          <span>
            {item.label}
            {#if item.reason}
              <Text variant="secondary" size="xs" as="span"> — {item.reason}</Text>
            {/if}
          </span>
        </Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const sizesCode = `<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cantaloupe', 'Cherry',
  ];

  let smValue = $state(null);
<\/script>

<!-- xs, sm, base (default), lg -->
<Combobox size="sm" items={fruits.slice(0, 8)} bind:value={smValue}>
  <Combobox.TriggerInput placeholder="Small (sm)" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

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
  <div class="flex flex-wrap items-center gap-4">
    <Combobox size="sm" items={fruits.slice(0, 8)} bind:value={smValue}>
      <Combobox.TriggerInput placeholder="Small (sm)" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
    <Combobox size="base" items={fruits.slice(0, 8)} bind:value={baseValue}>
      <Combobox.TriggerInput placeholder="Base (default)" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<p>The same size variants with <code>TriggerValue</code> and a search input inside the popup.</p>
<ComponentExample>
  <div class="flex flex-wrap items-center gap-4">
    <Combobox size="sm" items={languages} bind:value={smInsideValue}>
      <Combobox.TriggerValue class="w-[160px]" />
      <Combobox.Content>
        <Combobox.Input placeholder="Search" />
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
    <Combobox size="base" items={languages} bind:value={baseInsideValue}>
      <Combobox.TriggerValue class="w-[180px]" />
      <Combobox.Content>
        <Combobox.Input placeholder="Search" />
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Searchable Item (Inside)</h3>
<p>Use <code>TriggerValue</code> for the closed trigger and <code>Combobox.Input</code> for the search field inside the popup.</p>
<ComponentExample code={searchableInsideCode}>
  <div class="w-full max-w-xs">
    <Combobox items={languages} bind:value={insideValue}>
      <Combobox.TriggerValue class="w-[200px]" />
      <Combobox.Content>
        <Combobox.Input placeholder="Search languages" />
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Searchable Select with Placeholder</h3>
<p><code>TriggerValue</code> with a <code>placeholder</code> behaves like a searchable Select: the placeholder stays until a value is chosen.</p>
<ComponentExample code={searchableSelectCode}>
  <div class="w-full max-w-xs">
    <Combobox items={languages} bind:value={selectValue}>
      <Combobox.TriggerValue class="w-[200px]" placeholder="Select a language" />
      <Combobox.Content>
        <Combobox.Input placeholder="Search languages" />
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Object Item Collections</h3>
<p><code>Combobox.createItems()</code> derives stable selection values and labels from application objects while keeping the source object available to the row renderer.</p>
<ComponentExample code={createItemsCode}>
  <div class="w-full max-w-xs">
    <Combobox items={fruitItems} bind:value={createItemsValue} label="Fruit (collection)">
      <Combobox.TriggerInput placeholder="Select a fruit" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(fruit)}
            <Combobox.Item value={fruit}>{fruit.name}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
    {#if createItemsValue}
      <p class="mt-2 text-xs text-kumo-subtle">value: {JSON.stringify(createItemsValue)}</p>
    {/if}
  </div>
</ComponentExample>

<h3>Custom Trigger</h3>
<p>Use <code>Combobox.Trigger</code> to replace the input-like trigger with your own element. Pair it with <code>Combobox.Value</code> for the label and <code>Combobox.Icon</code> for the caret.</p>
<ComponentExample code={customTriggerCode}>
  <div class="w-full max-w-xs">
    <Combobox items={languages} bind:value={customTriggerValue}>
      <Combobox.Trigger class="h-8 gap-2 rounded-md px-2.5 text-sm hover:bg-kumo-tint">
        <Combobox.Value />
        <Combobox.Icon />
      </Combobox.Trigger>
      <Combobox.Content>
        <Combobox.Input placeholder="Search languages" />
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>{item.emoji} {item.label}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Grouped</h3>
<p>Group rows with <code>Combobox.Group</code>, <code>GroupLabel</code>, and <code>Collection</code>. Filtering applies inside each group.</p>
<ComponentExample code={groupedCode}>
  <div class="w-full max-w-xs">
    <Combobox items={serverItems} bind:value={serverValue} label="Server location">
      <Combobox.TriggerInput placeholder="Select server" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List items={servers}>
          {#snippet children(group)}
            <Combobox.Group items={group.items}>
              <Combobox.GroupLabel>{group.group}</Combobox.GroupLabel>
              <Combobox.Collection items={group.items}>
                {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
              </Combobox.Collection>
            </Combobox.Group>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Multiple</h3>
<p>Set <code>multiple</code> to select several values. Chips render inside the trigger and each has a remove button.</p>
<ComponentExample code={multipleCode}>
  <div class="w-full max-w-md">
    <Combobox
      items={bots}
      bind:value={botValue}
      isItemEqualToValue={(a, b) => a.value === b.value}
      multiple
    >
      <Combobox.TriggerMultipleWithInput placeholder="Select bots">
        {#snippet renderItem(selected)}
          <Combobox.Chip value={selected}>{selected.label}</Combobox.Chip>
        {/snippet}
      </Combobox.TriggerMultipleWithInput>
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>
              <div class="flex items-center gap-2">
                <span>{item.label}</span>
                <span class="text-xs text-kumo-subtle">{item.author}</span>
              </div>
            </Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
    {#if botValue.length > 0}
      <p class="mt-2 text-xs text-kumo-subtle">Selected: {JSON.stringify(botValue.map((v) => v.label))}</p>
    {/if}
  </div>
</ComponentExample>

<h3>With Field</h3>
<p>Add label and description using the built-in Field wrapper.</p>
<ComponentExample code={objectCode}>
  <div class="w-full max-w-xs">
    <Combobox
      items={databases}
      bind:value={dbValue}
      label="Database"
      description="Select your preferred database"
    >
      <Combobox.TriggerInput placeholder="Select database" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
    {#if dbValue}
      <p class="mt-2 text-xs text-kumo-subtle">value: {JSON.stringify(dbValue)}</p>
    {/if}
  </div>
</ComponentExample>

<h3>Disabled</h3>
<p>Pass <code>disabled</code> to block interaction. Works with both <code>TriggerInput</code> and <code>TriggerValue</code>.</p>
<ComponentExample>
  <div class="w-full max-w-xs">
    <Combobox items={fruits.slice(0, 8)} value="Apple" label="Fruit" disabled>
      <Combobox.TriggerInput placeholder="Select fruit" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Disabled Items</h3>
<p>Pass <code>disabled</code> to an individual <code>Combobox.Item</code> to make it non-selectable. Disabled rows are muted and skipped during keyboard navigation.</p>
<ComponentExample code={disabledItemsCode}>
  <div class="w-full max-w-xs">
    <Combobox items={databasesWithDisabled} bind:value={disabledItemValue}>
      <Combobox.TriggerInput placeholder="Select database" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item} disabled={item.disabled}>
              <span>
                {item.label}
                {#if item.reason}
                  <Text variant="secondary" size="xs" as="span"> — {item.reason}</Text>
                {/if}
              </span>
            </Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Error State</h3>
<p>Display validation errors with the <code>error</code> prop.</p>
<ComponentExample>
  <div class="w-full max-w-xs">
    <Combobox
      items={databases}
      bind:value={errorValue}
      label="Database"
      error={{ message: 'Please select a database', match: true }}
    >
      <Combobox.TriggerInput placeholder="Select database" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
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
