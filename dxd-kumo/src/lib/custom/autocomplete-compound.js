// Autocomplete compound namespace for granular imports.
import AutocompleteRoot from './Autocomplete.svelte';
import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
import AutocompleteContent from './AutocompleteContent.svelte';
import AutocompleteList from './AutocompleteList.svelte';
import AutocompleteItem from './AutocompleteItem.svelte';
import AutocompleteGroupLabel from './AutocompleteGroupLabel.svelte';
import AutocompleteGroup from './AutocompleteGroup.svelte';
import AutocompleteSeparator from './AutocompleteSeparator.svelte';
import AutocompleteEmpty from './AutocompleteEmpty.svelte';
import AutocompleteCollection from './AutocompleteCollection.svelte';
import { useFilter } from './combobox-filter.js';

export const Autocomplete = Object.assign(AutocompleteRoot, {
  InputGroup: AutocompleteInputGroup,
  Content: AutocompleteContent,
  List: AutocompleteList,
  Item: AutocompleteItem,
  GroupLabel: AutocompleteGroupLabel,
  Group: AutocompleteGroup,
  Separator: AutocompleteSeparator,
  Empty: AutocompleteEmpty,
  // Parity upstream `Collection: AutocompleteBase.Collection`.
  Collection: AutocompleteCollection,
  // Parity upstream `useFilter: AutocompleteBase.useFilter` — the docs teach
  // `const { contains } = Autocomplete.useFilter()`, so it must exist.
  useFilter,
});

export default Autocomplete;
