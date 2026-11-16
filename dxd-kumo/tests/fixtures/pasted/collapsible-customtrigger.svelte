<script>
  import { Button, Collapsible } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open={open}>
  <Collapsible.Trigger>
    {#snippet render(props)}
      <Button variant="secondary" size="sm" {...props}>
        {open ? 'Hide details' : 'Show details'}
      </Button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Panel class="mt-3 rounded-lg bg-kumo-tint p-4">
    Custom styled panel content.
  </Collapsible.Panel>
</Collapsible.Root>
