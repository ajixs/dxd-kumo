<script>
  import { Select } from '@dxd/kumo';

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'fr', label: 'French', emoji: '🇫🇷' },
    { value: 'de', label: 'German', emoji: '🇩🇪' },
    { value: 'es', label: 'Spanish', emoji: '🇪🇸' },
    { value: 'it', label: 'Italian', emoji: '🇮🇹' },
    { value: 'pt', label: 'Portuguese', emoji: '🇵🇹' },
  ];

  let value = $state(languages[0]);
</script>

<div class="grid gap-5">
  <Select
    label="Language"
    class="w-full max-w-[200px]"
    renderValue={(v) => `${v.emoji} ${v.label}`}
    value={value}
    onValueChange={(v) => (value = v)}
  >
    {#each languages as language (language.value)}
      <Select.Option value={language}>
        {language.emoji} {language.label}
      </Select.Option>
    {/each}
  </Select>
</div>
