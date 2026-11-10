<script>
  import { Tooltip } from 'bits-ui';
  import { setContext } from 'svelte';

  /**
   * Groups multiple tooltips so that after the first tooltip has been shown,
   * switching to another skips the open delay. Place it once at your app root
   * or layout — not around each individual `Tooltip`.
   */
  let {
    delayDuration = 700,
    skipDelayDuration = 300,
    disableClosingTrigger = false,
    disableHoverableContent = false,
    children,
  } = $props();

  // Marks this subtree as having an explicit provider so that `Tooltip` does
  // not inject its own (which would defeat the delay grouping).
  setContext('kumo-tooltip-provider', true);
</script>

<Tooltip.Provider
  {delayDuration}
  {skipDelayDuration}
  {disableClosingTrigger}
  {disableHoverableContent}
>
  {@render children?.()}
</Tooltip.Provider>
