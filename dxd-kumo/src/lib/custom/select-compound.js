import SelectRoot from './Select.svelte';
import SelectOption from './SelectOption.svelte';
import SelectGroup from './SelectGroup.svelte';
import SelectGroupLabel from './SelectGroupLabel.svelte';
import SelectSeparator from './SelectSeparator.svelte';

const Select = Object.assign(SelectRoot, {
  Option: SelectOption,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
});

export { Select, SelectOption, SelectGroup, SelectGroupLabel, SelectSeparator };
export default Select;
export {
  selectVariants,
  KUMO_SELECT_VARIANTS,
  KUMO_SELECT_DEFAULT_VARIANTS,
  KUMO_SELECT_TRIGGER_ICONS,
} from './select-variants.js';
