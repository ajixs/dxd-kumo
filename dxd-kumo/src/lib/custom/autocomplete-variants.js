// Autocomplete variants — parity dengan React KUMO_AUTOCOMPLETE_VARIANTS
import { KUMO_INPUT_VARIANTS, KUMO_INPUT_DEFAULT_VARIANTS } from './input-variants.js';
import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_AUTOCOMPLETE_VARIANTS = {
  size: KUMO_INPUT_VARIANTS.size,
};

export const KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS = {
  size: 'base',
};

/** Autocomplete classnames: size variant only (matches Input component) */
export function autocompleteVariants({ size = 'base' } = {}) {
  return cn(
    resolveVariant(
      KUMO_INPUT_VARIANTS.size,
      size,
      KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS.size,
    ).classes,
  );
}