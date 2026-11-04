<script>
  import { cn } from '../../utils/cn.js';
  import LayerCard from './LayerCard.svelte';
  import { surfaceVariants } from './surface-variants.js';

  let {
    color = 'primary',
    children,
    render = undefined,
    class: klass = '',
    ...rest
  } = $props();
</script>

<LayerCard
  {render}
  class={cn('overflow-visible rounded-none', surfaceVariants({ color }), klass)}
  data-surface-color={color}
  data-deprecated="surface"
  {...rest}
>
  {#if children}
    {@render children?.()}
  {/if}
</LayerCard>
