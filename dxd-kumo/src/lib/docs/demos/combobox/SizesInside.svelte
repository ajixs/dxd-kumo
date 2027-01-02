<script>
  import { Combobox } from '@dxd/kumo';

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

  let xsValue = $state(languages[0]);
  let smValue = $state(languages[1]);
  let baseValue = $state(languages[2]);
  let lgValue = $state(languages[3]);
</script>

<div class="flex flex-wrap items-center gap-4">
  <Combobox size="xs" items={languages} bind:value={xsValue}>
    <Combobox.TriggerValue class="w-[140px]" />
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
  <Combobox size="sm" items={languages} bind:value={smValue}>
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
  <Combobox size="base" items={languages} bind:value={baseValue}>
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
  <Combobox size="lg" items={languages} bind:value={lgValue}>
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
