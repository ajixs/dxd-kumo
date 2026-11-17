<script>
  import { cn } from '../../utils/cn.js';
  import { getContext, untrack } from 'svelte';
  import { uniqueId } from './field-variants.js';

  /**
   * Switch.Legend — a caption for `Switch.Group`.
   *
   * Rendered in place, inside the group's items container. Because that makes
   * the <legend> a grandchild rather than a child of the <fieldset>, HTML does
   * not treat it as the fieldset's caption, so the legend registers its id with
   * the group and the fieldset names itself through `aria-labelledby`.
   */
  const SWITCH_GROUP_CONTEXT = 'kumo-switch-group-context';

  let { children, className } = $props();

  const ctx = getContext(SWITCH_GROUP_CONTEXT);
  const entryId = uniqueId('switch-legend-entry');

  if (ctx?.registerLegend) {
    untrack(() => ctx.registerLegend({ id: entryId }));
  }
</script>

<legend id={entryId} class={cn('text-base font-medium text-kumo-default', className)}>
  {@render children?.()}
</legend>
