<script>
  import { Autocomplete } from '@dxd/kumo';

  const languages = ['Czech', 'Danish', 'Dutch'];
  let value = $state('');
</script>

<Autocomplete
  bind:value
  items={languages}
  label="Language"
  description="Start typing to filter languages"
  required
>
  <Autocomplete.InputGroup placeholder="Search a language…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
