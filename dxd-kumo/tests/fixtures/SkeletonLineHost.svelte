<script>
  // Host for the SkeletonLine audit: default, width range, height override,
  // blockHeight wrapper and the dead `variant` attribute.
  import { SkeletonLine } from '../../src/lib/custom/index.js';

  let { mode = 'default' } = $props();
</script>

{#if mode === 'default'}
  <SkeletonLine />
{:else if mode === 'widths'}
  <SkeletonLine minWidth={80} maxWidth={100} />
  <SkeletonLine minWidth={60} maxWidth={80} />
  <SkeletonLine minWidth={40} maxWidth={60} />
{:else if mode === 'height'}
  <SkeletonLine class="h-2" />
  <SkeletonLine class="h-4" />
  <SkeletonLine class="h-6" />
  <SkeletonLine class="h-8" />
{:else if mode === 'blockHeightNumber'}
  <SkeletonLine blockHeight={48} />
{:else if mode === 'blockHeightString'}
  <SkeletonLine blockHeight="3rem" />
{:else if mode === 'variant'}
  <SkeletonLine variant="sketch" />
{:else if mode === 'fixedWidth'}
  <SkeletonLine minWidth={50} maxWidth={50} />
{/if}
