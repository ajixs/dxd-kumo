<script>
  // AutocompleteList — container scrollable untuk item list.
  // Parity upstream: min-h-0 flex-1 overflow-y-auto scroll-pt/pb-2.
  import { cn } from '../../utils/cn.js';

  let { className = '', children } = $props();
</script>

<div
  data-kumo-component="Autocomplete"
  data-kumo-part="list"
  class={cn(
    'min-h-0 flex-1 scroll-pt-2 scroll-pb-2 overflow-y-auto overscroll-contain',
    className,
  )}
>
  {@render children?.()}
</div>
