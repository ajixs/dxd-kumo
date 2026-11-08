<script>
  // Group separator for Autocomplete.
  import { cn } from '../../utils/cn.js';

  let { className = '' } = $props();
</script>

<div
  data-kumo-component="Autocomplete"
  data-kumo-part="separator"
  class={cn('mx-0 my-1 h-px bg-kumo-line', className)}
></div>
