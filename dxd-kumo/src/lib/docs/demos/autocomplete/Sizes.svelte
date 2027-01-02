<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry',
    'Blueberry', 'Cantaloupe', 'Cherry', 'Coconut', 'Cranberry',
  ];

  let valueXs = $state('');
  let valueSm = $state('');
  let valueBase = $state('');
  let valueLg = $state('');
</script>

<div class="flex flex-wrap items-center gap-4">
  <Autocomplete bind:value={valueXs} items={fruits}>
    <Autocomplete.InputGroup size="xs" aria-label="Extra small size" placeholder="xs" />
    <Autocomplete.Content>
      <Autocomplete.List />
    </Autocomplete.Content>
  </Autocomplete>
  <Autocomplete bind:value={valueSm} items={fruits}>
    <Autocomplete.InputGroup size="sm" aria-label="Small size" placeholder="sm" />
    <Autocomplete.Content>
      <Autocomplete.List />
    </Autocomplete.Content>
  </Autocomplete>
  <Autocomplete bind:value={valueBase} items={fruits}>
    <Autocomplete.InputGroup size="base" aria-label="Base size" placeholder="base (default)" />
    <Autocomplete.Content>
      <Autocomplete.List />
    </Autocomplete.Content>
  </Autocomplete>
  <Autocomplete bind:value={valueLg} items={fruits}>
    <Autocomplete.InputGroup size="lg" aria-label="Large size" placeholder="lg" />
    <Autocomplete.Content>
      <Autocomplete.List />
    </Autocomplete.Content>
  </Autocomplete>
</div>
