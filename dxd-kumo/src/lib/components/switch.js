/** Switch granular barrel — 1:1 port of the granular output of
 *  upstream `packages/kumo/src/components/switch/index.ts`.
 *
 *  Export shape: `Switch` (the compound namespace) and the primitives
 *  `Switch.Item`, `Switch.Group`, `Switch.Legend`.
 */
import SwitchRoot from '../custom/Switch.svelte';
import SwitchItem from '../custom/SwitchItem.svelte';
import SwitchGroup from '../custom/SwitchGroup.svelte';
import SwitchLegend from '../custom/SwitchLegend.svelte';

const Switch = Object.assign(SwitchRoot, {
  Item: SwitchItem,
  Group: SwitchGroup,
  Legend: SwitchLegend,
});

export { Switch, SwitchItem, SwitchGroup, SwitchLegend };
