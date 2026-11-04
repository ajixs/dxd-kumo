<script>
  import InputArea from '../../src/lib/custom/InputArea.svelte';

  let value = $state('initial');
  let autoResize = $state(true);
</script>

<button type="button" onclick={() => (autoResize = !autoResize)}>Toggle resize</button>
<InputArea aria-label="Bound textarea" bind:value {autoResize} minRows={2} maxRows={4} />
<output data-testid="textarea-value">{value}</output>
