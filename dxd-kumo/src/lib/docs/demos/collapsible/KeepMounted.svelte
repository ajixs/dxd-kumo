<script>
  import { Collapsible, Input, Text } from '@dxd/kumo';

  let open = $state(true);
</script>

<Collapsible class="w-full" bind:open={open}>
  <Collapsible.DefaultTrigger>Edit details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel keepMounted>
    <Text>
      Type something below, then collapse and re-open — your input is preserved because the panel
      stays mounted.
    </Text>
    <Input label="Name" placeholder="Type here…" />
  </Collapsible.DefaultPanel>
</Collapsible>
