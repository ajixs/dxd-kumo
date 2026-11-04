<script>
  // Fixture for the compound (namespace) API exported from the barrel
  // entry point, mirroring the docs snippets:
  //   <Collapsible.Root bind:open> + DefaultTrigger/DefaultPanel
  import { Collapsible } from '@dxd/kumo';

  let { open = $bindable(false), onStateChange = undefined } = $props();

  // Expose the parent-side bound state so tests can assert two-way binding.
  $effect(() => {
    onStateChange?.(open);
  });
</script>

<Collapsible.Root bind:open>
  <Collapsible.DefaultTrigger>Show details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>Compound panel content</Collapsible.DefaultPanel>
</Collapsible.Root>
