<script>
  import { Collapsible, Text } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible class="w-full" bind:open={open}>
  <Collapsible.DefaultTrigger>What is Kumo?</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel keepMounted>
    <Text>Kumo is Cloudflare's new design system.</Text>
  </Collapsible.DefaultPanel>
</Collapsible>
