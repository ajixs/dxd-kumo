<script>
  // AutocompleteContent — popup dropdown Autocomplete.
  // Parity upstream: bg-kumo-control, rounded-lg, shadow, ring, max-h 24rem.
  import { cn } from '../../utils/cn.js';

  let { className = '', children } = $props();
</script>

<div
  role="listbox"
  class={cn(
    'flex flex-col',
    'max-h-[min(var(--available-height,24rem),24rem)] min-w-[var(--anchor-width,auto)]',
    'py-1.5',
    'bg-kumo-control text-kumo-default',
    'rounded-lg shadow-lg ring ring-kumo-line',
    'outline-none',
    className,
  )}
  data-kumo-component="Autocomplete"
  data-kumo-part="content"
>
  {@render children?.()}
</div>
