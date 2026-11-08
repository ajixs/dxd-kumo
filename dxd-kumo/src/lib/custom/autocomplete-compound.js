// Autocomplete compound namespace untuk import granular.
import AutocompleteRoot from './Autocomplete.svelte';
import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
import AutocompleteContent from './AutocompleteContent.svelte';
import AutocompleteList from './AutocompleteList.svelte';
import AutocompleteItem from './AutocompleteItem.svelte';
import AutocompleteGroupLabel from './AutocompleteGroupLabel.svelte';
import AutocompleteGroup from './AutocompleteGroup.svelte';
import AutocompleteSeparator from './AutocompleteSeparator.svelte';
import AutocompleteEmpty from './AutocompleteEmpty.svelte';

export const Autocomplete = Object.assign(AutocompleteRoot, {
  InputGroup: AutocompleteInputGroup,
  Content: AutocompleteContent,
  List: AutocompleteList,
  Item: AutocompleteItem,
  GroupLabel: AutocompleteGroupLabel,
  Group: AutocompleteGroup,
  Separator: AutocompleteSeparator,
  Empty: AutocompleteEmpty,
});

export default Autocomplete;
