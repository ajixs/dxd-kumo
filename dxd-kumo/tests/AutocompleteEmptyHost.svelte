<script>
  // Test host: Autocomplete dengan Empty part (compound usage).
  import Autocomplete from '../src/lib/custom/autocomplete-compound.js';

  let { items, placeholder = '', emptyText = 'No fruits found.' } = $props();
  let value = $state('');
</script>

<Autocomplete {items} bind:value>
  <Autocomplete.InputGroup {placeholder} />
  <Autocomplete.Content>
    <Autocomplete.List />
    <Autocomplete.Empty>{emptyText}</Autocomplete.Empty>
  </Autocomplete.Content>
</Autocomplete>
