<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';
  import { DROPDOWN_MENU_ROW_CLASSES } from './dropdown-variants.js';

  let { children, checked = $bindable(false), class: klass = '', ...rest } = $props();
  const itemClass = $derived(cn(DROPDOWN_MENU_ROW_CLASSES, 'pl-8', klass));
</script>

{#snippet checkboxChild(iProps)}
  <div {...iProps.props} class={itemClass} data-kumo-component="DropdownMenu" data-kumo-part="checkbox-item">
    <span class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center text-inherit">
      {#if iProps.checked}<Icon name="check" size={12} />{/if}
    </span>
    {@render children?.()}
  </div>
{/snippet}

<BitsMenu.CheckboxItem bind:checked child={checkboxChild} {...rest} />
