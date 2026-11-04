<script>
  import InputGroup from '../../src/lib/custom/InputGroup.svelte';
  import InputGroupInput from '../../src/lib/custom/InputGroupInput.svelte';
  import InputGroupAddon from '../../src/lib/custom/InputGroupAddon.svelte';
  import InputGroupButton from '../../src/lib/custom/InputGroupButton.svelte';
  import InputGroupSuffix from '../../src/lib/custom/InputGroupSuffix.svelte';
  import Icon from '../../src/lib/custom/Icon.svelte';

  let {
    size = 'base',
    label = null,
    description = null,
    error = null,
    withAddon = true,
    withSuffix = false,
    buttonVariant = 'ghost',
  } = $props();
</script>

<InputGroup {size} {label} {description} {error}>
  {#if withAddon}
    <InputGroupAddon>
      <Icon name="magnifying-glass" />
      {#if buttonVariant === 'ghost'}
        <InputGroupButton tooltip="Search"><Icon name="magnifying-glass" /></InputGroupButton>
      {/if}
    </InputGroupAddon>
  {/if}
  <InputGroupInput placeholder="you@example.com" />
  {#if buttonVariant !== 'ghost'}
    <InputGroupButton variant={buttonVariant}>Action</InputGroupButton>
  {/if}
  {#if withSuffix}
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  {/if}
</InputGroup>
