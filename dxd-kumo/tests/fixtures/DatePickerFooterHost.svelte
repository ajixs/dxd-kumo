<script>
  // Host for the footer-snippet assertion: `footer` is a snippet prop, so it
  // cannot be passed through `render(Component, { props })` as plain data.
  import DatePicker from '../../src/lib/custom/DatePicker.svelte';

  let range = $state(undefined);
</script>

<DatePicker mode="range" bind:selected={range} min={3} max={7}>
  {#snippet footer()}
    <span class="text-xs text-kumo-subtle">Select 3-7 nights</span>
  {/snippet}
</DatePicker>
