// Granular entry point for the Autocomplete compound, mirroring the upstream
// `@cloudflare/kumo/components/autocomplete` export shape: the namespace plus
// the variant helpers.
import Autocomplete from '../custom/autocomplete-compound.js';

export { Autocomplete };
export {
  autocompleteVariants,
  KUMO_AUTOCOMPLETE_VARIANTS,
  KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS,
} from '../custom/autocomplete-variants.js';
