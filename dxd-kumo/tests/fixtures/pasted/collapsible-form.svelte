<script>
  import { Button, Collapsible, Input } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>Contact settings</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    <form class="flex max-w-sm flex-col gap-4">
      <Input label="Email" placeholder="user@example.com" type="email" />
      <Input label="Team name" placeholder="Design engineering" />
      <Button type="submit">Save settings</Button>
    </form>
  </Collapsible.DefaultPanel>
</Collapsible.Root>
