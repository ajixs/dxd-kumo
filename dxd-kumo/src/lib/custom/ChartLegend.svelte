<script>
  // ChartLegend — 1:1 port of upstream
  // packages/kumo/src/components/chart/Legend.tsx.
  //
  // Upstream exposes `ChartLegend.SmallItem` and `ChartLegend.LargeItem`.
  // In Svelte the two variants are selected with the `variant` prop:
  //   <ChartLegend variant="large" name="Requests" ... />
  //   <ChartLegend variant="small" name="Requests" ... />
  import SkeletonLine from './SkeletonLine.svelte';
  import { cn } from '../../utils/cn.js';

  let {
    /** Layout variant: "large" (stacked, large value) or "small" (inline). */
    variant = 'small',
    /** Series name shown as a label */
    name = undefined,
    /** Hex color string for the series indicator dot */
    color = undefined,
    /** Formatted value string to display */
    value = undefined,
    /** Optional unit label shown after the value (e.g. "ms", "%") */
    unit = undefined,
    /** When `true`, renders the item at 50% opacity to indicate a deselected state */
    inactive = false,
    /** When `true`, renders animated skeleton placeholders instead of content */
    loading = false,
    /** Fired when a pointer enters the legend item */
    onPointerEnter = undefined,
    /** Fired when a pointer leaves the legend item */
    onPointerLeave = undefined,
    /** Fired when the legend item is clicked */
    onClick = undefined,
    className = '',
    class: klass = '',
  } = $props();

  function onInteractiveKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    event.currentTarget.click();
  }

  const itemClass = $derived(
    variant === 'large'
      ? 'inline-flex min-w-42 flex-col gap-2 py-2'
      : 'inline-flex h-4 items-center gap-2',
  );
</script>

{#if loading}
  {#if variant === 'large'}
    <div aria-hidden="true" class={cn(itemClass, className, klass)}>
      <div class="flex items-center gap-2">
        <span class="inline-block size-2 rounded-full bg-kumo-fill" />
        <SkeletonLine class="h-3 w-[8ch]" />
      </div>
      <SkeletonLine class="h-5 w-[5ch]" />
    </div>
  {:else}
    <div aria-hidden="true" class={cn(itemClass, className, klass)}>
      <span class="inline-block size-2 rounded-full bg-kumo-fill" />
      <SkeletonLine class="h-3 w-[5ch]" />
      <SkeletonLine class="h-3 w-[3ch]" />
    </div>
  {/if}
{:else}
  <!--
    aria-pressed is a deliberate addition. The item already behaves like a button
    (role, tabindex, Enter/Space handling) and activating it changes which series
    are shown, but the only signal was `opacity-50` on the other items — invisible
    to a screen reader. Upstream has the same gap (chart/Legend.tsx:85). Measured
    in the browser: activating P99 dims P95/P75/P50 to opacity 0.5 and announces
    nothing. `aria-pressed={!inactive}` states it — and only for interactive
    items, because a static legend entry has no state to report.
  -->
  <div
    role="button"
    tabindex={onClick ? 0 : -1}
    aria-pressed={onClick ? !inactive : undefined}
    class={cn(itemClass, onClick ? 'cursor-pointer' : '', className, klass)}
    onpointerenter={onPointerEnter}
    onpointerleave={onPointerLeave}
    onclick={onClick}
    onkeydown={onClick ? onInteractiveKeyDown : undefined}
  >
    {#if variant === 'large'}
      <div class="flex items-center gap-2">
        <span
          class={cn('inline-block size-2 rounded-full', inactive ? 'opacity-50' : '')}
          style="background-color: {color}"
        />
        <span class={cn('text-xs', inactive ? 'opacity-50' : '')}>
          {name}
        </span>
      </div>
      <div class="flex items-baseline gap-0.5">
        <span
          class={cn('text-lg leading-none font-medium', inactive ? 'opacity-50' : '')}
        >
          {value}
        </span>
        {#if unit}
          <span
            class={cn('text-xs leading-none text-kumo-subtle', inactive ? 'opacity-50' : '')}
          >
            {unit}
          </span>
        {/if}
      </div>
    {:else}
      <span
        class={cn('inline-block size-2 rounded-full', inactive ? 'opacity-50' : '')}
        style="background-color: {color}"
      />
      <span class={cn('text-xs', inactive ? 'opacity-50' : '')}>{name}</span>
      <span class={cn('text-xs font-medium', inactive ? 'opacity-50' : '')}>
        {value}
      </span>
    {/if}
  </div>
{/if}
