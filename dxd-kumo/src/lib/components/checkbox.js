/** Checkbox granular barrel — 1:1 port of the granular output of
 *  upstream `packages/kumo/src/components/checkbox/index.ts`.
 *
 *  Export shape: `Checkbox` (the compound namespace) and the primitives
 *  `Checkbox.Item`, `Checkbox.Group`, `Checkbox.Legend`.
 */
import CheckboxRoot from '../custom/Checkbox.svelte';
import CheckboxItem from '../custom/CheckboxItem.svelte';
import CheckboxGroup from '../custom/CheckboxGroup.svelte';
import CheckboxLegend from '../custom/CheckboxLegend.svelte';

const Checkbox = Object.assign(CheckboxRoot, {
  Item: CheckboxItem,
  Group: CheckboxGroup,
  Legend: CheckboxLegend,
});

export { Checkbox, CheckboxItem, CheckboxGroup, CheckboxLegend };
