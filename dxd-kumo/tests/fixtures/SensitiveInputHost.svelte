<script>
  // Host for the SensitiveInput audit: mask/reveal, description/error wiring and
  // the four sizes.
  import { SensitiveInput } from '../../src/lib/custom/index.js';

  let {
    mode = 'single',
    label = undefined,
    description = undefined,
    error = undefined,
    defaultValue = 'my-secret-key',
    value = undefined,
    disabled = false,
    readOnly = false,
  } = $props();
</script>

{#if mode === 'sizes'}
  <SensitiveInput label="xs size" size="xs" defaultValue="secret-api-key-123" />
  <SensitiveInput label="sm size" size="sm" defaultValue="secret-api-key-123" />
  <SensitiveInput label="base size" defaultValue="secret-api-key-123" />
  <SensitiveInput label="lg size" size="lg" defaultValue="secret-api-key-123" />
{:else if value !== undefined}
  <SensitiveInput {label} {value} {description} {error} {disabled} {readOnly} />
{:else}
  <SensitiveInput
    {label}
    {defaultValue}
    {description}
    {error}
    {disabled}
    {readOnly}
  />
{/if}
