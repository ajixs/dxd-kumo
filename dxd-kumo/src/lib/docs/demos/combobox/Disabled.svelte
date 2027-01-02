<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cantaloupe', 'Cherry',
  ];

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'de', label: 'Deutsch', emoji: '🇩🇪' },
    { value: 'fr', label: 'Français', emoji: '🇫🇷' },
    { value: 'ja', label: '日本語', emoji: '🇯🇵' },
    { value: 'ko', label: '한국어', emoji: '🇰🇷' },
  ];
</script>

<div class="flex flex-wrap items-start gap-4">
  <Combobox items={fruits} value="Apple" disabled>
    <Combobox.TriggerInput class="w-[200px]" aria-label="Select fruit" placeholder="Select fruit" />
    <Combobox.Content>
      <Combobox.Empty />
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>

  <Combobox items={languages} value={languages[0]} disabled>
    <Combobox.TriggerValue class="w-[200px]" />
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
