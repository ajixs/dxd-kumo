<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Banana'];
  let value = $state('');
</script>

<Autocomplete bind:value items={fruits}>
  <Autocomplete.InputGroup placeholder="Search fruit…" />
  <Autocomplete.Content>
    <Autocomplete.Empty>No fruits found</Autocomplete.Empty>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
