<script module>
  // Maps — named exports `BubbleMap` and `ChoroplethMap`, 1:1 with upstream
  // packages/kumo/src/components/chart/Maps.tsx. The two map chart components
  // each live in their own file (BubbleMap.svelte / ChoroplethMap.svelte) and
  // are re-exported here under the upstream names so a single import path
  // mirrors the upstream `Maps` module.
  export { default as BubbleMap } from './BubbleMap.svelte';
  export { default as ChoroplethMap } from './ChoroplethMap.svelte';
</script>
