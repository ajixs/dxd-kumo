<script>
  import Icon from './Icon.svelte';
  import { isComponent, unwrapLazyElement } from '../../utils/unwrap-lazy-element.js';

  let { icon = undefined } = $props();
</script>

{#if icon}
  <span data-kumo-part="icon" class="inline-flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
    {#if typeof icon === 'string'}
      <Icon name={icon} size={16} />
    {:else if isComponent(unwrapLazyElement(icon))}
      {@const IconComponent = icon}
      <IconComponent />
    {:else}
      {@render icon?.()}
    {/if}
  </span>
{/if}
