<script>
  // Host for the Input audit: exercises the Field wrapper, bare input, error and
  // description wiring, the password-manager opt-out and the four sizes.
  import { Input } from '../../src/lib/custom/index.js';

  let {
    label = undefined,
    description = undefined,
    error = undefined,
    required = undefined,
    disabled = false,
    bare = false,
    controlled = false,
    passwordManagerIgnore = false,
    allSizes = false,
  } = $props();

  let value = $state('');
</script>

{#if allSizes}
  <Input size="xs" label="Extra Small" placeholder="Extra small input" />
  <Input size="sm" label="Small" placeholder="Small input" />
  <Input label="Base" placeholder="Base input (default)" />
  <Input size="lg" label="Large" placeholder="Large input" />
{:else if bare}
  <Input placeholder="Search..." aria-label="Search products" />
{:else if controlled}
  <Input
    {label}
    placeholder="Type something..."
    description={value ? `Value: ${value}` : 'Receives the value directly'}
    {value}
    oninput={(e) => (value = e.target.value)}
  />
{:else}
  <Input
    {label}
    {description}
    {error}
    {required}
    {disabled}
    {passwordManagerIgnore}
    placeholder="you@example.com"
  />
{/if}
