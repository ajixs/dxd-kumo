<script>
  // Host for the charts audit: a single interactive legend item.
  import ChartLegend from '../../src/lib/custom/ChartLegend.svelte';

  let {
    inactive = false,
    withOnClick = true,
  } = $props();

  const onClick = withOnClick ? () => {} : undefined;
</script>

<ChartLegend
  label="P99"
  value="124 ms"
  color="#F6821F"
  {inactive}
  {onClick}
/>
