<script>
  import { cn } from '../../utils/cn.js';

  let {
    value = 0,
    customValue,
    label,
    showValue = true,
    className = '',
    class: klass = '',
    trackClassName = '',
    indicatorClassName = '',
    ...rest
  } = $props();

  const clamped = $derived(Math.min(100, Math.max(0, Number(value) || 0)));
  const percentage = $derived(clamped);
</script>

<div
  class={cn('flex w-full flex-col gap-2', className, klass)}
  role="meter"
  aria-label={label}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-valuenow={clamped}
  {...rest}
>
  <div class="flex items-center justify-between gap-4">
    <span class="text-xs text-kumo-subtle">{label}</span>
    {#if customValue}
      <span class="text-sm font-medium text-kumo-default tabular-nums">{customValue}</span>
    {:else if showValue}
      <span class="text-sm font-medium text-kumo-default tabular-nums">{Math.round(percentage)}%</span>
    {/if}
  </div>
  <div class={cn('relative h-2 w-full overflow-hidden rounded-full bg-kumo-fill', trackClassName)}>
    <div
      class={cn(
        'absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-kumo-brand via-kumo-brand to-kumo-brand transition-[width] duration-300 ease-out',
        indicatorClassName,
      )}
      style={`width:${percentage}%`}
    ></div>
  </div>
</div>
