<script>
  import { Collapsible } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>Show details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    Content with border-left accent styling.
  </Collapsible.DefaultPanel>
</Collapsible.Root>
