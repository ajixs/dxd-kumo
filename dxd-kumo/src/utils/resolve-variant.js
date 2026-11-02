/**
 * Safely resolve a variant config, falling back to a known-good default
 * when the key doesn't match (port of Kumo `resolveVariant`).
 */
export function resolveVariant(variants, key, fallback) {
  if (key != null && Object.prototype.hasOwnProperty.call(variants, key)) {
    return variants[key];
  }
  return variants[fallback];
}
