<script>
  // AutocompleteItem — item opsi dropdown Autocomplete.
  // Parity upstream: grid 1fr+16px, highlight bg, check icon saat selected.
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  // Context opsional: part bisa dirender tanpa Root (fixture test).
  const ctx = getContext('kumo-autocomplete') ?? {};

  let { value, className = '', children } = $props();

  function handleSelect(event) {
    event.stopPropagation();
    ctx.handleValueChange?.(value);
  }

  const selected = $derived(ctx.inputValue?.current === value);
</script>

<div
  role="option"
  aria-selected={selected ? 'true' : 'false'}
  data-kumo-component="Autocomplete"
  data-kumo-part="item"
  class={cn(
    'group mx-1.5 grid cursor-pointer grid-cols-[1fr_16px] gap-2 rounded px-2 py-1.5 text-base',
    'data-highlighted:bg-kumo-tint data-selected:font-medium',
    className,
  )}
  onclick={handleSelect}
>
  <div class="col-start-1">{@render children?.()}</div>
  <span class="col-start-2 hidden items-center group-data-selected:flex" data-selected={selected || undefined}>
    {#if selected}
      <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56A8,8,0,0,1,45.66,138.34L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
      </svg>
    {/if}
  </span>
</div>
