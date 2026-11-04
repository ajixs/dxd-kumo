<script>
  import Input from '../../src/lib/custom/Input.svelte';

  let value = $state('initial');
</script>

<Input aria-label="Bound input" bind:value />
<output data-testid="input-value">{value}</output>
