<script>
  import { Popover, Button } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="secondary">Open legacy Content</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-72">
    <Popover.Title>Compatibility mode</Popover.Title>
    <Popover.Description>
      This legacy wrapper fades in without scaling or transforming.
    </Popover.Description>
  </Popover.Content>
</Popover.Root>
