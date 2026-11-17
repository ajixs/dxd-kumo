<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);

  async function handleDelete() {
    isDeleting = true;
    try {
      await fetch('/api/zones/example.com', { method: 'DELETE' });
      open = false;
    } finally {
      isDeleting = false;
    }
  }
</script>

<Button variant="destructive" onclick={() => (open = true)}>Delete Zone</Button>

<DeleteResource
  {open}
  onOpenChange={(value) => (open = value)}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  {isDeleting}
/>
