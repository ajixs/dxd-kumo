// combobox-items.js — parity upstream `Combobox.createItems()` (combobox.tsx).
// Upstream builds a Collection: source array + getValue/getLabel, used by the Root
// so value/label stay stable while the original object stays available to the renderer.

/**
 * Build a collection descriptor from application objects.
 *
 * @template T
 * @param {T[]} items source objects
 * @param {{ getValue: (item: T) => unknown, getLabel: (item: T) => unknown }} options
 * @returns {{ rawItems: T[], getValue: (item: T) => unknown, getLabel: (item: T) => unknown, getItemValue: (item: T) => unknown, getItemLabel: (item: T) => unknown }}
 */
export function createItems(items, { getValue, getLabel } = {}) {
  if (!Array.isArray(items)) {
    throw new TypeError('createItems: items must be an array');
  }
  if (typeof getValue !== 'function' || typeof getLabel !== 'function') {
    throw new TypeError('createItems: getValue and getLabel must be functions');
  }
  return {
    rawItems: items,
    getValue,
    getLabel,
    // Alternative name alias (some upstream versions use getItemValue/Label).
    getItemValue: getValue,
    getItemLabel: getLabel,
  };
}
