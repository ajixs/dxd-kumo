<script>
  // SkeletonLine — 1:1 port of upstream
  // packages/kumo/src/components/loader/skeleton-line.tsx.
  //
  // Upstream: width/duration/delay are randomized once per mount via useMemo,
  // snapshotted from the props (min/max). The CSS vars --skeleton-width,
  // --shimmer-duration, --shimmer-delay are consumed by .skeleton-line in
  // app.css (port of kumo-binding.css:230-266). blockHeight wraps the line
  // with flex items-center so the skeleton block is as tall as the content.
  import { cn } from '../../utils/cn.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';
  import {
    KUMO_SKELETON_LINE_VARIANTS,
    KUMO_SKELETON_LINE_DEFAULT_VARIANTS,
  } from './skeleton-line-variants.js';

  /** Variant definitions mapping variant names to their root classes. */

  let {
    variant = 'default',
    minWidth = 30,
    maxWidth = 100,
    minDuration = 1.3,
    maxDuration = 1.7,
    minDelay = 0,
    maxDelay = 0.5,
    blockHeight = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  // Upstream: useMemo keyed on [minWidth, maxWidth, minDuration,
  // maxDuration, minDelay, maxDelay] — re-randomized when the props change.
  const metrics = $derived.by(() => {
    void minWidth; void maxWidth; void minDuration; void maxDuration;
    void minDelay; void maxDelay;
    const width = Math.floor(Math.random() * (maxWidth - minWidth + 1) + minWidth);
    const duration = (Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2);
    const delay = (Math.random() * (maxDelay - minDelay) + minDelay).toFixed(2);
    return { width, duration, delay };
  });

  const rootClasses = $derived(
    resolveVariant(KUMO_SKELETON_LINE_VARIANTS.variant, variant, 'default').classes,
  );

  const lineStyle = $derived(
    `--skeleton-width: ${metrics.width}%; --shimmer-duration: ${metrics.duration}s; --shimmer-delay: ${metrics.delay}s;`,
  );
</script>

{#snippet line()}
  {#if variant === 'sketch'}
    <div class={cn(rootClasses, klass, className)} style={lineStyle} data-variant="sketch" {...rest}>
      <!-- Fill with the same sliding highlight as the default variant. The
           8px radius clamps to a pill on short lines. -->
      <div class="absolute inset-0 overflow-hidden rounded-lg bg-kumo-recessed">
        <div
          class="absolute inset-0 animate-[shimmer_var(--shimmer-duration,1.5s)_var(--shimmer-delay,0s)_infinite_ease-in-out] bg-linear-to-r from-transparent via-kumo-contrast/8 to-transparent motion-reduce:animate-none"
        ></div>
      </div>
      <!-- Construction strokes along each edge, 4px past every corner. -->
      <div class="absolute bg-kumo-fill -inset-x-1 top-0 h-px"></div>
      <div class="absolute bg-kumo-fill -inset-x-1 bottom-0 h-px"></div>
      <div class="absolute bg-kumo-fill -inset-y-1 left-0 w-px"></div>
      <div class="absolute bg-kumo-fill -inset-y-1 right-0 w-px"></div>
      <!-- Rounded outline, last so it sits above the strokes. -->
      <div class="absolute inset-0 rounded-lg border border-kumo-interact"></div>
    </div>
  {:else}
    <div class={cn(rootClasses, klass, className)} style={lineStyle} {...rest}></div>
  {/if}
{/snippet}

{#if blockHeight !== undefined}
  {@const height = typeof blockHeight === 'number' ? `${blockHeight}px` : blockHeight}
  <div class="flex items-center" style="height: {height}">
    {@render line()}
  </div>
{:else}
  {@render line()}
{/if}
