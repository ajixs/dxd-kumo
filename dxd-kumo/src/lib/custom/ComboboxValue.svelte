<script>
  // ComboboxValue — port dari upstream Combobox.Value (ComboboxBase.Value).
  // Menampilkan label value terpilih tanpa memasang Trigger; dipakai untuk
  // custom trigger (`<Combobox.Trigger>` + `<Combobox.Value>`).
  //
  // Divergensi: bits-ui 2.20.3 tidak mengekspor `Value`, jadi label diambil
  // dari context root (selectedLabel). `children` (bila ada) menang, sama
  // seperti render-prop upstream.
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
