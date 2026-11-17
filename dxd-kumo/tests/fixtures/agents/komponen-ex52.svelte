<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);
  let errorMsg = $state('');

  async function handleDelete() {
    errorMsg = '';
    isDeleting = true;
    try {
      const res = await fetch('/api/zones/example.com', { method: 'DELETE' });
      if (!res.ok) throw new Error('request failed');
      open = false;
    } catch {
      errorMsg = 'Something went wrong';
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
  {errorMsg}
/>
