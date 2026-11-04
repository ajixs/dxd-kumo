<script>
  import { cn } from '../../utils/cn.js';

  let {
    value = 0,
    min = 0,
    max = 100,
    label,
    customValue,
    showValue = true,
    class: klass = '',
    className = '',
    trackClassName = '',
    indicatorClassName = '',
    ...rest
  } = $props();

  const effectiveLabel = $derived(label?.trim() || 'Meter');
  const clamped = $derived(Math.min(max, Math.max(min, Number(value) || 0)));
  const percentage = $derived(
    max === min ? 0 : ((clamped - min) / (max - min)) * 100,
  );

  $effect(() => {
    if (import.meta.env.DEV && !label?.trim()) {
      console.warn('[Kumo Meter]: `label` is required for an accessible name.');
    }
  });
</script>

<div
  class={cn('flex w-full flex-col gap-2', klass, className)}
  role="meter"
  aria-label={effectiveLabel}
  aria-valuemin={min}
  aria-valuemax={max}
  aria-valuenow={clamped}
  {...rest}
>
  <div class="flex items-center justify-between gap-4">
    <span class="text-xs text-kumo-subtle">{effectiveLabel}</span>
    {#if customValue}
      <span class="text-sm font-medium text-kumo-default tabular-nums">{customValue}</span>
    {:else if showValue}
      <span class="text-sm font-medium text-kumo-default tabular-nums">{Math.round(percentage)}%</span>
    {/if}
  </div>
  <div class={cn('relative h-2 w-full overflow-hidden rounded-full bg-kumo-fill', trackClassName)}>
    <div
      class={cn(
        'absolute inset-y-0 left-0 rounded-full bg-kumo-brand transition-[width] duration-300 ease-out',
        indicatorClassName,
      )}
      style={`width:${percentage}%`}
    ></div>
  </div>
</div>
