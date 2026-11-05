<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import DropdownMenuIcon from './DropdownMenuIcon.svelte';
  import { DROPDOWN_MENU_ROW_CLASSES, dropdownVariants } from './dropdown-variants.js';

  let { children, href, icon = undefined, inset = false, variant = 'default', class: klass = '', ...rest } = $props();
  const itemClass = $derived(cn(DROPDOWN_MENU_ROW_CLASSES, 'text-inherit no-underline', inset && 'pl-8', dropdownVariants({ variant }), klass));
</script>

{#snippet linkChild(iProps)}
  <a {...iProps.props} {href} class={itemClass} data-kumo-component="DropdownMenu" data-kumo-part="link-item">
    <DropdownMenuIcon {icon} />
    {@render children?.()}
  </a>
{/snippet}

<BitsMenu.Item {...rest} child={linkChild} />
