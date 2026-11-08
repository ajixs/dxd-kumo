// Autocomplete compound namespace untuk import granular.
import AutocompleteRoot from './Autocomplete.svelte';
import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
import AutocompleteContent from './AutocompleteContent.svelte';
import AutocompleteList from './AutocompleteList.svelte';
import AutocompleteItem from './AutocompleteItem.svelte';

export const Autocomplete = Object.assign(AutocompleteRoot, {
  InputGroup: AutocompleteInputGroup,
  Content: AutocompleteContent,
  List: AutocompleteList,
  Item: AutocompleteItem,
});

export default Autocomplete;