<script>
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';

  let { checked = false, children = undefined, class: klass = '', ...rest } = $props();
</script>

<!-- DropdownMenu.RadioItemIndicator — check mark shown for the selected radio item.

     Bits UI 2.20.x has no `Menu.RadioItemIndicator` primitive (the check state
     is exposed on `RadioItem` itself), so this part is a Svelte adaptation: it
     renders the selected check on Kumo's `ml-auto` slot when `checked` is true,
     and `DropdownMenuRadioItem` drives it from the primitive's checked state. -->

{#if checked}
  <span {...rest} data-kumo-part="radio-item-indicator" class={cn('ml-auto inline-flex items-center justify-center text-inherit', klass)}>
    {#if children}
      {@render children?.()}
    {:else}
      <Icon name="check" size={16} />
    {/if}
  </span>
{/if}
