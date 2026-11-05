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
import Separator from './DropdownMenuSeparator.svelte';
import Label from './DropdownMenuLabel.svelte';
import RadioGroup from './DropdownMenuRadioGroup.svelte';
import RadioItem from './DropdownMenuRadioItem.svelte';

const DropdownMenu = Object.assign(Root, {
  Root,
  Trigger,
  Content,
  Item,
  LinkItem,
  CheckboxItem,
  Sub,
  SubTrigger,
  SubContent,
  Separator,
  Group: BitsMenu.Group,
  Label,
  RadioGroup,
  RadioItem,
});

export default DropdownMenu;
export {
  Root,
  Trigger,
  Content,
  Item,
  LinkItem,
  CheckboxItem,
  Sub,
  SubTrigger,
  SubContent,
  Separator,
  Label,
  RadioGroup,
  RadioItem,
};
export const Group = BitsMenu.Group;
