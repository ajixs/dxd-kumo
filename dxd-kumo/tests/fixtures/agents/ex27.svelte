<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Banana', 'Cherry'];
  let value = $state('');
</script>

<Autocomplete items={fruits} bind:value>
  <Autocomplete.InputGroup placeholder="Search fruit…" />
  <Autocomplete.Content>
    <Autocomplete.Empty>No results</Autocomplete.Empty>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
