<script>
  import { Autocomplete } from '@dxd/kumo';

  const { contains } = Autocomplete.useFilter();
  const filter = (item, query) => contains(item.label, query);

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

  let value = $state('');
</script>

<div class="w-80">
  <Autocomplete
    items={languages}
    bind:value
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
  </Autocomplete>
</div>
