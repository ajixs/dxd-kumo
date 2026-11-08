<script>
  // ComboboxValue — port of upstream Combobox.Value (ComboboxBase.Value).
  // Displays the selected value's label without attaching a Trigger; used for
  // custom trigger (`<Combobox.Trigger>` + `<Combobox.Value>`).
  //
  // Divergence: bits-ui 2.20.3 doesn't export `Value`, so the label comes
  // from the root context (selectedLabel). `children` (if present) wins, the
  // same as the upstream render prop.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    placeholder = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
  const hasPlaceholder = $derived(placeholder !== undefined && placeholder !== null);
  const showPlaceholder = $derived(hasPlaceholder && !ctx.selectedLabel);
</script>

<span class={cn('min-w-0 truncate', klass, className)} data-kumo-component="Combobox" data-kumo-part="value" {...rest}>
  {#if children}
    {@render children()}
  {:else if showPlaceholder}
    <span data-placeholder class="text-kumo-placeholder">{placeholder}</span>
  {:else}
    {ctx.selectedLabel}
  {/if}
</span>
