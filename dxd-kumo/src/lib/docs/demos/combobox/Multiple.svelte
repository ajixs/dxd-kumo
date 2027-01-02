<script>
  import { Button, Combobox, Text } from '@dxd/kumo';

  const bots = [
    { value: 'googlebot', label: 'Googlebot', author: 'Google' },
    { value: 'bingbot', label: 'Bingbot', author: 'Microsoft' },
    { value: 'yandexbot', label: 'YandexBot', author: 'Yandex' },
    { value: 'duckduckbot', label: 'DuckDuckBot', author: 'DuckDuckGo' },
    { value: 'baiduspider', label: 'Baiduspider', author: 'Baidu' },
    { value: 'slurp', label: 'Yahoo Slurp', author: 'Yahoo' },
    { value: 'applebot', label: 'Applebot', author: 'Apple' },
    { value: 'facebookbot', label: 'Facebookbot', author: 'Meta' },
    { value: 'twitterbot', label: 'Twitterbot', author: 'X' },
    { value: 'linkedinbot', label: 'LinkedInBot', author: 'LinkedIn' },
    { value: 'pinterestbot', label: 'Pinterest', author: 'Pinterest' },
    { value: 'discordbot', label: 'Discordbot', author: 'Discord' },
    { value: 'slackbot', label: 'Slackbot', author: 'Slack' },
    { value: 'telegrambot', label: 'TelegramBot', author: 'Telegram' },
    { value: 'whatsapp', label: 'WhatsApp', author: 'Meta' },
    { value: 'semrushbot', label: 'SemrushBot', author: 'Semrush' },
    { value: 'ahrefsbot', label: 'AhrefsBot', author: 'Ahrefs' },
    { value: 'mj12bot', label: 'MJ12bot', author: 'Majestic' },
    { value: 'dotbot', label: 'DotBot', author: 'Moz' },
    { value: 'petalbot', label: 'PetalBot', author: 'Huawei' },
  ];

  let botValue = $state([]);
</script>

<div class="flex w-full max-w-[490px] flex-wrap items-start gap-2">
  <Combobox
    items={bots}
    bind:value={botValue}
    isItemEqualToValue={(a, b) => a.value === b.value}
    multiple
  >
    <Combobox.TriggerMultipleWithInput class="w-full max-w-[400px] min-w-0 flex-1" aria-label="Select bots" placeholder="Select bots">
      {#snippet renderItem(selected)}
        <Combobox.Chip value={selected}>{selected.label}</Combobox.Chip>
      {/snippet}
    </Combobox.TriggerMultipleWithInput>
    <Combobox.Content class="max-h-[200px] overflow-y-auto">
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}
          <Combobox.Item value={item}>
            <div class="flex gap-2">
              <Text>{item.label}</Text>
              <Text variant="secondary">{item.author}</Text>
            </div>
          </Combobox.Item>
        {/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
  <Button variant="primary">Submit</Button>
</div>
