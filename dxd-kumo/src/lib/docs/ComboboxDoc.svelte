<script>
  import { Combobox } from '../custom/index.js';
  import Button from '../custom/Button.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const fruits = ['Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry', 'Cantaloupe', 'Cherry',
    'Coconut', 'Cranberry', 'Date', 'Dragon Fruit', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew',
    'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit',
    'Peach', 'Pear', 'Persimmon', 'Pineapple', 'Plum', 'Pomegranate', 'Raspberry', 'Starfruit',
    'Strawberry', 'Tangerine', 'Watermelon'];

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

  let fruitValue = $state(null);
  let dbValue = $state(null);
  let botValue = $state([]);
  let serverValue = $state(null);
  let errorValue = $state(null);

  const usageCode = `<Combobox items={fruits} value={value} onValueChange={setValue}>
  <Combobox.TriggerInput placeholder="Select a fruit" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;

  const objectCode = `<Combobox
  items={databases}
  value={dbValue}
  onValueChange={setDbValue}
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

  const multipleCode = `<Combobox
  items={bots}
  value={botValue}
  onValueChange={setBotValue}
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

  const groupedCode = `<Combobox items={serverItems} value={value} onValueChange={setValue}>
  <Combobox.TriggerInput placeholder="Select server" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List items={servers}>
      {#snippet children(group)}
        <Combobox.Group items={group.items} label={group.group}>
          {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
        </Combobox.Group>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>`;
</script>

<h1>Combobox</h1>
<p>A searchable select with built-in filtering, object values, and multi-select chips.</p>

<h2>Installation</h2>
<Snippet code={`import { Combobox } from '@dxd/kumo';`} lang="js" />

<h2>Usage</h2>
<p>Pass <code>items</code> and drive selection with <code>value</code> / <code>onValueChange</code>. Items may be strings or objects with <code>value</code> and <code>label</code>.</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample>
  <div class="w-full max-w-xs">
    <Combobox items={fruits} bind:value={fruitValue} label="Fruit">
      <Combobox.TriggerInput placeholder="Select or type to search" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Object values</h3>
<p>Items can be objects; values round-trip as the original object when <code>isItemEqualToValue</code> matches.</p>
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

<h3>Multiple with chips</h3>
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

<h3>Grouped items</h3>
<p>Group rows with <code>Combobox.Group</code>, passing <code>items</code> and <code>label</code> per group. Filtering applies inside each group.</p>
<ComponentExample code={groupedCode}>
  <div class="w-full max-w-xs">
    <Combobox items={serverItems} bind:value={serverValue} label="Server location">
      <Combobox.TriggerInput placeholder="Select server" />
      <Combobox.Content>
        <Combobox.Empty />
        <Combobox.List items={servers}>
          {#snippet children(group)}
            <Combobox.Group items={group.items} label={group.group}>
              {#snippet children(item)}<Combobox.Item value={item}>{item.label}</Combobox.Item>{/snippet}
            </Combobox.Group>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h3>Error state</h3>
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

<h3>Disabled</h3>
<ComponentExample>
  <div class="w-full max-w-xs">
    <Combobox items={fruits.slice(0, 8)} value="Apple" label="Fruit" disabled>
      <Combobox.TriggerInput placeholder="Select fruit" />
      <Combobox.Content>
        <Combobox.List>
          {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  </div>
</ComponentExample>

<h2>Parts</h2>
<ul>
  <li><code>TriggerInput</code> — input with clear button and dropdown caret (search outside the popup).</li>
  <li><code>TriggerValue</code> — button trigger showing the selected value (search inside the popup).</li>
  <li><code>TriggerMultipleWithInput</code> — multi-select trigger with inline chips and input.</li>
  <li><code>Content</code> — portal popup with placement and collision handling.</li>
  <li><code>List</code> — scrollable viewport; iterates filtered items and passes each to its snippet.</li>
  <li><code>Item</code> — option row with a check indicator when selected.</li>
  <li><code>Empty</code> — message shown when the filter matches nothing.</li>
  <li><code>Chip</code> — selected chip with a remove button.</li>
  <li><code>Group</code> / <code>GroupLabel</code> — grouped rows with a heading and separators.</li>
</ul>

<h2>Behavior</h2>
<p>
  Typing filters the list with a case-insensitive substring match by default; pass <code>filter</code> to change it or <code>filter={null}</code> to disable filtering. Arrow keys move the highlight, Enter selects, Escape closes. Clicking the caret or the input opens the popup.
</p>

<h2>API Reference</h2>
<PropsTable component="Combobox" />
