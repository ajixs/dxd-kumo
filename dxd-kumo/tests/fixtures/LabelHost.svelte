<script>
  // Host for the Label audit: optional indicator, tooltip, rich snippet label
  // and the standalone Label variants.
  import { Checkbox, Input, Label, Switch } from '../../src/lib/custom/index.js';

  let { mode = 'optional' } = $props();
</script>

{#snippet richLabel()}
  <span>
    I agree to the <strong>Terms of Service</strong>
  </span>
{/snippet}

{#if mode === 'optional'}
  <Input label="Phone Number" required={false} placeholder="+1 555-0000" />
{:else if mode === 'tooltip'}
  <Input label="API Key" labelTooltip="Find this in your dashboard" placeholder="sk_live_..." />
{:else if mode === 'richCheckbox'}
  <Checkbox label={richLabel} />
{:else if mode === 'richSwitch'}
  <Switch label={richLabel} />
{:else if mode === 'standalone'}
  <div class="flex flex-col gap-3">
    <Label>Default</Label>
    <Label showOptional>Optional</Label>
    <Label tooltip="Important field">With Tooltip</Label>
  </div>
{:else if mode === 'customOptional'}
  <Label showOptional optionalLabel="(opsional)">Nama</Label>
{/if}
