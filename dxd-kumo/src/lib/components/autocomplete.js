// Granular entry point for the Autocomplete compound, mirroring the upstream
// `@cloudflare/kumo/components/autocomplete` export shape: the namespace plus
// every part as a named export, plus the variant helpers.
import Autocomplete from '../custom/autocomplete-compound.js';
import AutocompleteInputGroup from '../custom/AutocompleteInputGroup.svelte';
import AutocompleteContent from '../custom/AutocompleteContent.svelte';
import AutocompleteList from '../custom/AutocompleteList.svelte';
import AutocompleteItem from '../custom/AutocompleteItem.svelte';
import AutocompleteGroup from '../custom/AutocompleteGroup.svelte';
import AutocompleteGroupLabel from '../custom/AutocompleteGroupLabel.svelte';
import AutocompleteCollection from '../custom/AutocompleteCollection.svelte';
import AutocompleteSeparator from '../custom/AutocompleteSeparator.svelte';
import AutocompleteEmpty from '../custom/AutocompleteEmpty.svelte';
import { useFilter } from '../custom/combobox-filter.js';

export { Autocomplete };
export {
  AutocompleteInputGroup,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteCollection,
  AutocompleteSeparator,
  AutocompleteEmpty,
  useFilter,
};
export {
  autocompleteVariants,
  KUMO_AUTOCOMPLETE_VARIANTS,
  KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS,
} from '../custom/autocomplete-variants.js';
