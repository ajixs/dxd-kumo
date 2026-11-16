<script>
  import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
  import AutocompleteInputGroup from '../src/lib/custom/AutocompleteInputGroup.svelte';
  import AutocompleteContent from '../src/lib/custom/AutocompleteContent.svelte';
  import AutocompleteList from '../src/lib/custom/AutocompleteList.svelte';

  let { size = 'base' } = $props();
</script>

<Autocomplete items={['Apple', 'Banana']}>
  <AutocompleteInputGroup {size} placeholder="p" />
  <AutocompleteContent><AutocompleteList /></AutocompleteContent>
</Autocomplete>
