<script>
  import { cn } from '../../utils/cn.js';
  import { setContext, untrack } from 'svelte';

  const SWITCH_GROUP_CONTEXT = 'kumo-switch-group-context';

  let {
    legend,
    children,
    error,
    description,
    disabled = false,
    controlFirst = true,
    className,
  } = $props();

  // Init-time snapshot only — untrack keeps the prop out of the reactive graph.
  untrack(() => setContext(SWITCH_GROUP_CONTEXT, { controlFirst }));
</script>

<fieldset class={cn('flex flex-col gap-4', className)} disabled={disabled}>
  {#if legend}
    <legend class="text-base font-medium text-kumo-default">{legend}</legend>
  {/if}
  <div class="flex flex-col gap-2">
    {@render children?.()}
  </div>
  {#if error}
    <p class="text-sm text-kumo-danger">{error}</p>
  {/if}
  {#if description}
    <p class="text-sm text-kumo-subtle">{description}</p>
  {/if}
</fieldset>
