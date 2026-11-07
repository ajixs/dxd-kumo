/** Select granular barrel — 1:1 port dari upstream
 *  packages/kumo/src/components/select/index.ts.
 *
 *  Export shape: `Select` (compound namespace) dan parts
 *  `Select.Option`, `Select.Group`, `Select.GroupLabel`, `Select.Separator`.
 */
import SelectRoot from '../custom/Select.svelte';
import SelectOption from '../custom/SelectOption.svelte';
import SelectGroup from '../custom/SelectGroup.svelte';
import SelectGroupLabel from '../custom/SelectGroupLabel.svelte';
import SelectSeparator from '../custom/SelectSeparator.svelte';

const Select = Object.assign(SelectRoot, {
  Option: SelectOption,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
});

export { Select, SelectOption, SelectGroup, SelectGroupLabel, SelectSeparator };
export {
  selectVariants,
  KUMO_SELECT_VARIANTS,
  KUMO_SELECT_DEFAULT_VARIANTS,
  KUMO_SELECT_TRIGGER_ICONS,
} from '../custom/select-variants.js';
