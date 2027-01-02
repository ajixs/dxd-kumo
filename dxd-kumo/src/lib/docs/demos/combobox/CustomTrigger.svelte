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

  let customTriggerValue = $state(languages[0]);
</script>

<Combobox items={languages} bind:value={customTriggerValue}>
  <Combobox.Trigger class="h-8 gap-2 rounded-md px-2.5 text-sm hover:bg-kumo-tint">
    <Combobox.Value>
      {customTriggerValue.emoji} {customTriggerValue.label}
    </Combobox.Value>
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
