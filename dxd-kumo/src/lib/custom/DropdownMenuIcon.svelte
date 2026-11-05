<script>
  import Icon from './Icon.svelte';

  let { icon = undefined } = $props();
</script>

{#if icon}
  <span data-kumo-part="icon" class="inline-flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
    {#if typeof icon === 'string'}
      <Icon name={icon} size={16} />
    {:else}
      {@render icon?.()}
    {/if}
  </span>
{/if}
