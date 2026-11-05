<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import DropdownMenuIcon from './DropdownMenuIcon.svelte';
  import Icon from './Icon.svelte';
  import { DROPDOWN_MENU_ROW_CLASSES } from './dropdown-variants.js';

  let { children, icon = undefined, inset = false, class: klass = '', ...rest } = $props();
  const itemClass = $derived(cn(DROPDOWN_MENU_ROW_CLASSES, 'data-[state=open]:bg-kumo-tint', inset && 'pl-8', klass));
</script>

<BitsMenu.SubTrigger {...rest} data-kumo-component="DropdownMenu" data-kumo-part="submenu-trigger" class={itemClass}>
  <DropdownMenuIcon {icon} />
  {@render children?.()}
  <Icon name="caret-right" size={16} class="ml-auto h-4 w-4" />
</BitsMenu.SubTrigger>
