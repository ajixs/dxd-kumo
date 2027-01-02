<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);
  let errorMsg = $state('');

  const setOpen = (value) => (open = value);

  async function handleDelete() {
    isDeleting = true;
    try {
      // Replace with your own delete request, e.g. await deleteZone('example.com').
      await new Promise((resolve) => setTimeout(resolve, 1000));
      errorMsg = 'Something went wrong';
    } finally {
      isDeleting = false;
    }
  }
</script>

<Button variant="destructive" onclick={() => (open = true)}>
  Delete Zone
</Button>

<DeleteResource
  open={open}
  onOpenChange={setOpen}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  isDeleting={isDeleting}
  errorMessage={errorMsg}
/>
