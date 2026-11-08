<script>
  // SkeletonLine — 1:1 port dari upstream
  // packages/kumo/src/components/loader/skeleton-line.tsx.
  //
  // Upstream: width/duration/delay di-random sekali per mount via useMemo,
  // di-snapshot dari props (min/max). CSS vars --skeleton-width,
  // --shimmer-duration, --shimmer-delay dikonsumsi .skeleton-line di
  // app.css (port kumo-binding.css:230-266). blockHeight membungkus line
  // dengan flex items-center agar skeleton block se-tinggi konten.
  import { cn } from '../../utils/cn.js';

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

  // Upstream: useMemo keyed pada [minWidth, maxWidth, minDuration,
  // maxDuration, minDelay, maxDelay] — re-random saat props berubah.
  const metrics = $derived.by(() => {
    void minWidth; void maxWidth; void minDuration; void maxDuration;
    void minDelay; void maxDelay;
    const width = Math.floor(Math.random() * (maxWidth - minWidth + 1) + minWidth);
    const duration = (Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2);
    const delay = (Math.random() * (maxDelay - minDelay) + minDelay).toFixed(2);
    return { width, duration, delay };
  });
</script>

{#if blockHeight !== undefined}
  {@const height = typeof blockHeight === 'number' ? `${blockHeight}px` : blockHeight}
  <div class="flex items-center" style="height: {height}">
    <div
      class={cn('skeleton-line', klass, className)}
      style="--skeleton-width: {metrics.width}%; --shimmer-duration: {metrics.duration}s; --shimmer-delay: {metrics.delay}s;"
      {...rest}
    ></div>
  </div>
{:else}
  <div
    class={cn('skeleton-line', klass, className)}
    style="--skeleton-width: {metrics.width}%; --shimmer-duration: {metrics.duration}s; --shimmer-delay: {metrics.delay}s;"
    {...rest}
  ></div>
{/if}
