<script>
  import { Button, Collapsible, Input } from '@dxd/kumo';

  let open = $state(true);
</script>

<Collapsible class="w-full" bind:open={open}>
  <Collapsible.DefaultTrigger>Contact settings</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel keepMounted>
    <form class="flex max-w-sm flex-col gap-4" onsubmit={(event) => event.preventDefault()}>
      <Input label="Email" placeholder="user@example.com" type="email" />
      <Input label="Team name" placeholder="Design engineering" />
      <Button type="submit">Save settings</Button>
    </form>
  </Collapsible.DefaultPanel>
</Collapsible>
