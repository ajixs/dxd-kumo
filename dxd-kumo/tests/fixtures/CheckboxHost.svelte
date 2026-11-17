<script>
  // Host for the Checkbox audit: single checkbox states plus the four group
  // labelling shapes (legend prop, Legend child, error, description).
  import Checkbox from '../../src/lib/custom/checkbox-compound.js';

  let {
    mode = 'single',
    label = 'Accept terms',
    checked = undefined,
    indeterminate = undefined,
    disabled = false,
  } = $props();

  let groupValue = $state([]);
</script>

{#if mode === 'single'}
  <Checkbox {label} {checked} {indeterminate} {disabled} />
{:else if mode === 'legend-prop'}
  <Checkbox.Group legend="Preferences" bind:value={groupValue}>
    <Checkbox.Item value="email" label="Email" />
    <Checkbox.Item value="sms" label="SMS" />
  </Checkbox.Group>
{:else if mode === 'legend-child'}
  <Checkbox.Group bind:value={groupValue}>
    <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
    <Checkbox.Item value="email" label="Email" />
    <Checkbox.Item value="sms" label="SMS" />
  </Checkbox.Group>
{:else if mode === 'group-error'}
  <Checkbox.Group
    legend="Required preferences"
    error="Please select at least one notification method"
    value={[]}
  >
    <Checkbox.Item value="email" label="Email" />
    <Checkbox.Item value="sms" label="SMS" />
  </Checkbox.Group>
{:else if mode === 'group-description'}
  <Checkbox.Group legend="Preferences" description="Pick one or more" bind:value={groupValue}>
    <Checkbox.Item value="email" label="Email" />
    <Checkbox.Item value="sms" label="SMS" />
  </Checkbox.Group>
{:else if mode === 'group-both'}
  <Checkbox.Group legend="Preferences" description="Pick one or more" error="Required" value={[]}>
    <Checkbox.Item value="email" label="Email" />
    <Checkbox.Item value="sms" label="SMS" />
  </Checkbox.Group>
{/if}
