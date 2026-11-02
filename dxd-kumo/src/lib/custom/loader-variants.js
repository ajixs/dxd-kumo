import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_LOADER_VARIANTS = {
  size: { sm: { value: 16 }, base: { value: 24 }, lg: { value: 32 } }
};
export const KUMO_LOADER_DEFAULT_VARIANTS = { size: 'base' };

export function loaderVariants({ size = KUMO_LOADER_DEFAULT_VARIANTS.size } = {}) {
  if (typeof size === 'number') return size;
  return resolveVariant(KUMO_LOADER_VARIANTS.size, size, KUMO_LOADER_DEFAULT_VARIANTS.size).value;
}
