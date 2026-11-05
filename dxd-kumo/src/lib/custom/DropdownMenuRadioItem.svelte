<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import DropdownMenuIcon from './DropdownMenuIcon.svelte';
  import Icon from './Icon.svelte';
  import { DROPDOWN_MENU_ROW_CLASSES } from './dropdown-variants.js';

  let { children, value, icon = undefined, inset = false, class: klass = '', ...rest } = $props();
  const itemClass = $derived(cn(DROPDOWN_MENU_ROW_CLASSES, inset && 'pl-8', klass));
</script>

{#snippet radioChild(iProps)}
  <div {...iProps.props} class={itemClass} data-kumo-component="DropdownMenu" data-kumo-part="radio-item">
    <DropdownMenuIcon {icon} />
    {@render children?.()}
    {#if iProps.checked}<Icon name="check" size={16} class="ml-auto" />{/if}
  </div>
{/snippet}

<BitsMenu.RadioItem {value} child={radioChild} {...rest} />
