<script>
  // Host for the Autocomplete audit: no `label`, so no Field wrapper. The input must
  // keep bits-ui's own generated id and must not gain a stray aria-describedby.
  import { Autocomplete } from '../../src/lib/custom/autocomplete-compound.js';

  const fruits = ['Apple', 'Apricot', 'Avocado'];
  let value = $state('');
</script>

<Autocomplete bind:value items={fruits}>
  <Autocomplete.InputGroup placeholder="Search fruits…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
