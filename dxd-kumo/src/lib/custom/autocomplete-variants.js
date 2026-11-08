// Autocomplete variants — parity upstream KUMO_AUTOCOMPLETE_VARIANTS.
import { KUMO_INPUT_VARIANTS, KUMO_INPUT_DEFAULT_VARIANTS } from './input-variants.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_AUTOCOMPLETE_VARIANTS = {
  size: KUMO_INPUT_VARIANTS.size,
};

export const KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS = {
  size: 'base',
};

export function autocompleteVariants({ size = KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS.size } = {}) {
  return resolveVariant(KUMO_INPUT_VARIANTS.size, size, KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS.size).classes;
}

// Alias singkat untuk internal.
export const KUMO_AC_DEFAULT_VARIANTS = KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS;
