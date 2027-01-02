<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);

  const setOpen = (value) => (open = value);

  async function handleDelete() {
    isDeleting = true;
    try {
      // Replace with your own delete request, e.g. await deleteZone('example.com').
      await new Promise((resolve) => setTimeout(resolve, 1000));
      open = false;
    } finally {
      isDeleting = false;
    }
  }
</script>

<Button variant="destructive" onclick={() => (open = true)}>
  Delete Worker
</Button>

<DeleteResource
  open={open}
  onOpenChange={setOpen}
  resourceType="Worker"
  resourceName="api-gateway-worker"
  onDelete={handleDelete}
  isDeleting={isDeleting}
/>
