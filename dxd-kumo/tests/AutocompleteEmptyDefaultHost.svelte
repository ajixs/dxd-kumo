<script>
  // Test host: Empty with NO children, so the built-in message is used.
  import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
  import AutocompleteInputGroup from '../src/lib/custom/AutocompleteInputGroup.svelte';
  import AutocompleteContent from '../src/lib/custom/AutocompleteContent.svelte';
  import AutocompleteList from '../src/lib/custom/AutocompleteList.svelte';
  import AutocompleteEmpty from '../src/lib/custom/AutocompleteEmpty.svelte';

  let { items = ['Apple', 'Banana'] } = $props();
</script>

<Autocomplete {items} open={true}>
  <AutocompleteInputGroup placeholder="p" />
  <AutocompleteContent>
    <AutocompleteEmpty />
    <AutocompleteList />
  </AutocompleteContent>
</Autocomplete>
