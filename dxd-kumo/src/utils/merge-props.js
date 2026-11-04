/**
 * Small mergeProps helper (same contract as bits-ui/svelte-toolbelt's
 * `mergeProps`, trimmed to what Kumo needs):
 * - composes `on*` event handlers so caller and primitive handlers both run
 *   exactly once, caller handler first;
 * - last object wins for everything else, so primitive accessibility props
 *   (aria-*, data-state, type, ...) always override caller rest values;
 * - `class` is left alone — Kumo components merge it themselves with `cn()`.
 */

function isEventHandler(key) {
  return key.length > 2 && key.startsWith('on') && key[2] === key[2].toLowerCase();
}

export function composeHandlers(...handlers) {
  return (...args) => {
    for (const handler of handlers) handler?.(...args);
  };
}

export function mergeProps(...objects) {
  const result = { ...objects[0] };
  for (let i = 1; i < objects.length; i++) {
    const props = objects[i];
    if (!props) continue;
    for (const key of Object.keys(props)) {
      const a = result[key];
      const b = props[key];
      if (typeof a === 'function' && typeof b === 'function' && isEventHandler(key)) {
        result[key] = composeHandlers(a, b);
      } else {
        result[key] = b !== undefined ? b : a;
      }
    }
  }
  return result;
}
