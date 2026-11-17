<script>
  import Switch from '../../src/lib/custom/Switch.svelte';
  let onOn = $state(true);
</script>

<Switch label="Switch" bind:checked={onOn} />
<p data-testid="v">{String(onOn)}</p>
