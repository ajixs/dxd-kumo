<script>
  import { cn } from '../../utils/cn.js';

  let {
    value = 0,
    min = 0,
    max = 100,
    customValue,
    label,
    showValue = true,
    className = '',
    class: klass = '',
    trackClassName = '',
    indicatorClassName = '',
    ...rest
  } = $props();

  // `min`/`max` are accepted because upstream's MeterProps extends
  // BaseMeter.Root.Props, which carries them. Without destructuring them here
  // they fell through `...rest` onto the div as literal `min="0" max="200"`
  // HTML attributes — invalid on a div, silently ignored, and the meter still
  // reported aria-valuemax=100 with the bar pinned at 100%.
  const rangeMin = $derived(Number(min) || 0);
  const rangeMax = $derived(Number(max) ?? 100);
  const clamped = $derived(
    Math.min(rangeMax, Math.max(rangeMin, Number(value) || 0))
  );
  // A zero-width range (min === max) would divide by zero and produce NaN%,
  // which collapses the bar. Pin it to full instead.
  const percentage = $derived(
    rangeMax === rangeMin
      ? 100
      : ((clamped - rangeMin) / (rangeMax - rangeMin)) * 100
  );
</script>

<div
  class={cn('flex w-full flex-col gap-2', className, klass)}
  role="meter"
  aria-label={label}
  aria-valuemin={rangeMin}
  aria-valuemax={rangeMax}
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
