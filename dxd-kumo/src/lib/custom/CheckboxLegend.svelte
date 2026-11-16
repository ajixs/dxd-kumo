<script>
  import { getContext, untrack, onMount } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { CHECKBOX_CONTEXT_KEY } from './checkbox-variants.js';
  import { uniqueId } from './field-variants.js';

  /**
   * Checkbox.Legend — 1:1 port of upstream `CheckboxLegend`.
   *
   * A composable sub-component for labeling a Checkbox.Group. Inside
   * Checkbox.Group it registers itself through context ONCE (untracked —
   * reading/writing `legends` inside a tracked effect would loop forever)
   * and renders above the items container; standalone it renders in place.
   */
  let { children, className = undefined, class: klass = undefined } = $props();

  const ctx = getContext(CHECKBOX_CONTEXT_KEY);
  const entryId = uniqueId('checkbox-legend-entry');

  let unregister = undefined;

  if (ctx) {
    const entry = { id: entryId, klass: className ?? klass, children };
    unregister = untrack(() => ctx.registerLegend(entry));
  }

  onMount(() => () => unregister?.());
</script>

{#if !ctx}
  <legend class={cn('text-base font-medium text-kumo-default', className, klass)}>
    {@render children?.()}
  </legend>
{/if}
