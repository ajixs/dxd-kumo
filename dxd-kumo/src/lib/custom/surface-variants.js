// Variants for Surface component (deprecated wrapper around LayerCard)

import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_SURFACE_VARIANTS = {
  color: {
    primary: { classes: '', description: 'Primary surface color' },
    secondary: { classes: '', description: 'Secondary surface color' },
  },
};

export const KUMO_SURFACE_DEFAULT_VARIANTS = {
  color: 'primary',
};

export function surfaceVariants({ color = KUMO_SURFACE_DEFAULT_VARIANTS.color } = {}) {
  return resolveVariant(
    KUMO_SURFACE_VARIANTS.color,
    color,
    KUMO_SURFACE_DEFAULT_VARIANTS.color
  ).classes;
}
