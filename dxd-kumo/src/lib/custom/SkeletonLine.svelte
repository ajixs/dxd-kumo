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
  /** Variant definitions mapping variant names to their root classes. */

  let {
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

  const lineStyle = $derived(
    `--skeleton-width: ${metrics.width}%; --shimmer-duration: ${metrics.duration}s; --shimmer-delay: ${metrics.delay}s;`,
  );

  /** Upstream wraps the line in `.skeleton-line`; the shape is driven by
      --skeleton-width via CSS in app.css. */
  const rootClasses = 'skeleton-line';
</script>

{#snippet line()}
    <div class={cn(rootClasses, klass, className)} style={lineStyle} {...rest}></div>
{/snippet}

{#if blockHeight !== undefined}
  {@const height = typeof blockHeight === 'number' ? `${blockHeight}px` : blockHeight}
  <div class="flex items-center" style="height: {height}">
    {@render line()}
  </div>
{:else}
  {@render line()}
{/if}
