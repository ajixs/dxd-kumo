/**
 * Checkbox compound namespace — 1:1 port of upstream `packages/kumo/src/components/checkbox/index.ts`.
 *
 * Export shape mirrors Base UI's Object.assign surface so that
  * `<Checkbox.Group>`, `<Checkbox.Item>` and `<Checkbox.Legend>` resolve at
  * compile time. Three entry points are available (compound, named import, granular
  * barrel) with no behavioral difference.
 */
import CheckboxRoot from './Checkbox.svelte';
import CheckboxItem from './CheckboxItem.svelte';
import CheckboxGroup from './CheckboxGroup.svelte';
import CheckboxLegend from './CheckboxLegend.svelte';

const Checkbox = Object.assign(CheckboxRoot, {
  Item: CheckboxItem,
  Group: CheckboxGroup,
  Legend: CheckboxLegend,
});
export { Checkbox };
export default Checkbox;
