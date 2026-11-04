// Compound (namespace) export: `<Collapsible.Root|Trigger|Panel|DefaultTrigger|DefaultPanel>`.
// The same imports keep the flat named exports below intact.
import Collapsible from '../custom/collapsible-compound.js';
import CollapsibleTrigger from '../custom/CollapsibleTrigger.svelte';
import CollapsiblePanel from '../custom/CollapsiblePanel.svelte';
import CollapsibleDefaultTrigger from '../custom/CollapsibleDefaultTrigger.svelte';
import CollapsibleDefaultPanel from '../custom/CollapsibleDefaultPanel.svelte';

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
  CollapsibleDefaultTrigger,
  CollapsibleDefaultPanel,
};
// Backwards-compatible alias for the raw panel part.
export { default as CollapsibleContent } from '../custom/CollapsiblePanel.svelte';
export { KUMO_COLLAPSIBLE_VARIANTS, KUMO_COLLAPSIBLE_DEFAULT_VARIANTS } from '../custom/collapsible-variants.js';
