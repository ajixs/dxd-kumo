<script>
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { RADIO_CONTEXT_KEY } from './radio-variants.js';

  /**
   * Radio.Legend — 1:1 port of upstream `RadioLegend` (Base UI
   * `Fieldset.Legend`). Renders the group's accessible label with full styling
   * control (`class="sr-only"` hides it visually).
   *
   * Inside a `Radio.Group` the legend registers itself with the group and is
   * rendered above the items container (so a composable legend never lands
   * inside the segmented surface). Standalone, it renders in place.
   */
  let {
    children,
    className = undefined,
    class: klass = undefined,
    ...rest
  } = $props();

  const ctx = getContext(RADIO_CONTEXT_KEY);
  const id = `radio-legend-${Math.random().toString(36).slice(2, 9)}`;
  let registered = false;

  $effect(() => {
    if (!ctx || registered) return;
    registered = true;
    return ctx.registerLegend({ id, klass: cn(className, klass), children });
  });
</script>

{#if !ctx}
  <div class={cn('text-base font-medium text-kumo-default', className, klass)} {...rest}>
    {#if children}
      {@render children()}
    {/if}
  </div>
{/if}
