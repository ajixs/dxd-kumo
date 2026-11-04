<script>
  import { cn } from '../../utils/cn.js';

  let {
    value = 0,
    min = 0,
    max = 100,
    variant = 'primary',
    label,
    icon,
    customValue,
    showValue = true,
    class: klass = '',
    className = '',
    trackClassName = '',
    indicatorClassName = '',
    ...rest
  } = $props();

  const indicatorVariants = {
    primary: 'from-kumo-brand via-kumo-brand to-kumo-brand',
    success: 'from-kumo-success via-kumo-success to-kumo-success',
    warning: 'from-kumo-warning via-kumo-warning to-kumo-warning',
    error: 'from-kumo-danger via-kumo-danger to-kumo-danger',
    info: 'from-kumo-info via-kumo-info to-kumo-info',
    neutral: 'from-kumo-badge-neutral via-kumo-badge-neutral to-kumo-badge-neutral',
  };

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
    <span class="flex items-center gap-1.5 text-xs text-kumo-subtle">
      {#if icon}
        <span class="meter-label-icon flex size-3.5 shrink-0 items-center justify-center [&>svg]:size-3.5" aria-hidden="true">
          {@render icon()}
        </span>
      {/if}
      {effectiveLabel}
    </span>
    {#if customValue}
      <span class="text-sm font-medium text-kumo-default tabular-nums">{customValue}</span>
    {:else if showValue}
      <span class="text-sm font-medium text-kumo-default tabular-nums">{Math.round(percentage)}%</span>
    {/if}
  </div>
  <div class={cn('relative h-2 w-full overflow-hidden rounded-full bg-kumo-fill', trackClassName)}>
    <div
      class={cn(
        'absolute inset-y-0 left-0 rounded-full bg-linear-to-r transition-[width] duration-300 ease-out',
        indicatorVariants[variant] ?? indicatorVariants.primary,
        indicatorClassName,
      )}
      style={`width:${percentage}%`}
    ></div>
  </div>
</div>
