<script>
  import { Collapsible, Input } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>Edit details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel keepMounted>
    <Input label="Name" placeholder="Type here…" />
  </Collapsible.DefaultPanel>
</Collapsible.Root>
