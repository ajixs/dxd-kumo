<script>
  import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
  import AutocompleteInputGroup from '../src/lib/custom/AutocompleteInputGroup.svelte';
  import AutocompleteContent from '../src/lib/custom/AutocompleteContent.svelte';
  import AutocompleteList from '../src/lib/custom/AutocompleteList.svelte';
  import AutocompleteEmpty from '../src/lib/custom/AutocompleteEmpty.svelte';
</script>

<Autocomplete items={['Apple', 'Banana']} open={true}>
  <AutocompleteInputGroup placeholder="p" />
  <AutocompleteContent>
    <AutocompleteEmpty>Nothing matches that.</AutocompleteEmpty>
    <AutocompleteList />
  </AutocompleteContent>
</Autocomplete>
