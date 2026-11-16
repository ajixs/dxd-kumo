<script>
  import { Collapsible } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>What is Kumo?</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    <p>Kumo is Cloudflare's new design system.</p>
  </Collapsible.DefaultPanel>
</Collapsible.Root>
