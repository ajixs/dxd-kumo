<script>
  // Host for the InputArea audit: Field wrapper, bare textarea, error and
  // description wiring, rows, auto resize and a controlled value.
  import { InputArea } from '../../src/lib/custom/index.js';

  let {
    label = undefined,
    description = undefined,
    error = undefined,
    required = undefined,
    disabled = false,
    bare = false,
    controlled = false,
    rows = undefined,
    autoResize = false,
    minRows = 1,
    maxRows = undefined,
  } = $props();

  let value = $state('');
</script>

{#if bare}
  <InputArea rows={3} placeholder="Add notes..." aria-label="Internal notes" />
{:else if controlled}
  <InputArea {label} bind:value placeholder="Type..." />
{:else}
  <InputArea
    {label}
    {description}
    {error}
    {required}
    {disabled}
    {rows}
    {autoResize}
    {minRows}
    {maxRows}
    placeholder="Enter a description..."
  />
{/if}
