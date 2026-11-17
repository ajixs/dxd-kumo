<script>
  // Host for the InputGroup audit: Field wrapper, bare group, addons, a direct
  // button (hybrid mode), suffix, error and a forwarded role.
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '../../src/lib/custom/index.js';
  import Icon from '../../src/lib/custom/Icon.svelte';

  let {
    label = undefined,
    description = undefined,
    error = undefined,
    disabled = false,
    bare = false,
    withAddon = false,
    withSuffix = false,
    directButton = false,
    role = undefined,
    size = 'base',
  } = $props();
</script>

<InputGroup {label} {description} {error} {disabled} {size} {role}>
  {#if withAddon}
    <InputGroupAddon>
      <Icon name="magnifying-glass" size={18} />
    </InputGroupAddon>
  {/if}
  <InputGroupInput
    placeholder="my-worker"
    aria-label={bare ? 'Search' : undefined}
  />
  {#if withSuffix}
    <InputGroupAddon align="end">
      <span data-slot="input-group-suffix">.workers.dev</span>
    </InputGroupAddon>
  {/if}
  {#if directButton}
    <InputGroupButton variant="secondary">Search</InputGroupButton>
  {/if}
</InputGroup>
