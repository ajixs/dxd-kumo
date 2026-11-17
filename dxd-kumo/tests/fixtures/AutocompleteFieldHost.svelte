<script>
  // Host for the Autocomplete audit: the "With Field" shape, which is the case where
  // the label/id association broke.
  import { Autocomplete } from '../../src/lib/custom/autocomplete-compound.js';

  const fruits = ['Apple', 'Apricot', 'Avocado'];
  let value = $state('');
</script>

<Autocomplete
  bind:value
  items={fruits}
  label="Language"
  description="Start typing to filter languages"
>
  <Autocomplete.InputGroup placeholder="Search a language…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
