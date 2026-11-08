/** Combobox granular barrel — 1:1 port dari upstream
 *  packages/kumo/src/components/combobox/index.ts.
 *
 *  Export shape: `Combobox` (compound namespace) dan parts
 *  `TriggerInput`, `TriggerValue`, `TriggerMultipleWithInput`, `Content`,
 *  `Item`, `Empty`, `Chip`, `List`, `Group`, `GroupLabel`.
 *
 *  Divergensi dari bits-ui 2.20.3 terdokumentasi di Combobox.svelte.
 */
import ComboboxRoot from '../custom/Combobox.svelte';
import ComboboxTriggerInput from '../custom/ComboboxTriggerInput.svelte';
import ComboboxTriggerValue from '../custom/ComboboxTriggerValue.svelte';
import ComboboxTriggerMultipleWithInput from '../custom/ComboboxTriggerMultipleWithInput.svelte';
import ComboboxContent from '../custom/ComboboxContent.svelte';
import ComboboxItem from '../custom/ComboboxItem.svelte';
import ComboboxEmpty from '../custom/ComboboxEmpty.svelte';
import ComboboxChip from '../custom/ComboboxChip.svelte';
import ComboboxList from '../custom/ComboboxList.svelte';
import ComboboxGroup from '../custom/ComboboxGroup.svelte';
import ComboboxGroupLabel from '../custom/ComboboxGroupLabel.svelte';
import ComboboxInput from '../custom/ComboboxInput.svelte';
import ComboboxValue from '../custom/ComboboxValue.svelte';
import ComboboxIcon from '../custom/ComboboxIcon.svelte';
import ComboboxTrigger from '../custom/ComboboxTrigger.svelte';
import ComboboxCollection from '../custom/ComboboxCollection.svelte';
import { createItems } from '../custom/combobox-items.js';
import { useFilter, contains, startsWith, endsWith } from '../custom/combobox-filter.js';

const Combobox = Object.assign(ComboboxRoot, {
  TriggerInput: ComboboxTriggerInput,
  TriggerValue: ComboboxTriggerValue,
  TriggerMultipleWithInput: ComboboxTriggerMultipleWithInput,
  Content: ComboboxContent,
  Item: ComboboxItem,
  Empty: ComboboxEmpty,
  Chip: ComboboxChip,
  List: ComboboxList,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Input: ComboboxInput,
  Collection: ComboboxCollection,
  Trigger: ComboboxTrigger,
  Value: ComboboxValue,
  Icon: ComboboxIcon,
  createItems,
  useFilter,
});

export {
  Combobox,
  ComboboxTriggerInput,
  ComboboxTriggerValue,
  ComboboxTriggerMultipleWithInput,
  ComboboxContent,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxChip,
  ComboboxList,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxCollection,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxIcon,
  createItems,
  useFilter,
  contains,
  startsWith,
  endsWith,
};
export {
  KUMO_COMBOBOX_VARIANTS,
  KUMO_COMBOBOX_DEFAULT_VARIANTS,
  KUMO_COMBOBOX_TRIGGER_VALUE_ICONS,
  KUMO_COMBOBOX_TRIGGER_INPUT_ICONS,
  KUMO_COMBOBOX_SIZE_MIN_HEIGHT,
  KUMO_COMBOBOX_CHIP,
} from '../custom/combobox-variants.js';
