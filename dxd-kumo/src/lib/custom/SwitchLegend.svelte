<script>
  import { cn } from '../../utils/cn.js';

  let { children, className } = $props();
</script>

<legend class={cn('text-base font-medium text-kumo-default', className)}>
  {@render children?.()}
</legend>
