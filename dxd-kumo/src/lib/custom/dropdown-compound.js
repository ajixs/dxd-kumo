import { DropdownMenu as BitsMenu } from 'bits-ui';
import Root from './DropdownMenu.svelte';
import Trigger from './DropdownMenuTrigger.svelte';
import Content from './DropdownMenuContent.svelte';
import Item from './DropdownMenuItem.svelte';
import LinkItem from './DropdownMenuLinkItem.svelte';
import CheckboxItem from './DropdownMenuCheckboxItem.svelte';
import Sub from './DropdownMenuSub.svelte';
import SubTrigger from './DropdownMenuSubTrigger.svelte';
import SubContent from './DropdownMenuSubContent.svelte';
import Portal from './DropdownMenuPortal.svelte';
import Positioner from './DropdownMenuPositioner.svelte';
import Popup from './DropdownMenuPopup.svelte';
import Separator from './DropdownMenuSeparator.svelte';
import Label from './DropdownMenuLabel.svelte';
import RadioGroup from './DropdownMenuRadioGroup.svelte';
import RadioItem from './DropdownMenuRadioItem.svelte';
import RadioItemIndicator from './DropdownMenuRadioItemIndicator.svelte';
import Shortcut from './DropdownMenuShortcut.svelte';

const DropdownMenu = Object.assign(Root, {
  Root,
  Trigger,
  Portal,
  Positioner,
  Popup,
  Sub,
  SubTrigger,
  SubContent,
  Content,
  Item,
  LinkItem,
  CheckboxItem,
  Separator,
  Group: BitsMenu.Group,
  Label,
  RadioGroup,
  RadioItem,
  RadioItemIndicator,
  Shortcut,
});

export default DropdownMenu;
export {
  Root,
  Trigger,
  Portal,
  Positioner,
  Popup,
  Sub,
  SubTrigger,
  SubContent,
  Content,
  Item,
  LinkItem,
  CheckboxItem,
  Separator,
  Label,
  RadioGroup,
  RadioItem,
  RadioItemIndicator,
  Shortcut,
};
export const Group = BitsMenu.Group;
