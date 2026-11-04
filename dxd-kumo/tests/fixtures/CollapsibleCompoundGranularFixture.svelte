<script>
  // Fixture for the compound (namespace) API exported from the granular
  // entry point, mirroring the custom-trigger / keepMounted docs snippets.
  import { Collapsible } from '@dxd/kumo/components/collapsible';

  let { open = $bindable(false), onTriggerClick = undefined } = $props();
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger onclick={() => onTriggerClick?.('render')}>
    {#snippet render(props)}
      <button data-testid="compound-custom-trigger" {...props}>
        Compound custom trigger
      </button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Panel keepMounted class="mt-3 rounded-lg bg-kumo-tint p-4">
    Compound custom panel content
  </Collapsible.Panel>
</Collapsible.Root>
