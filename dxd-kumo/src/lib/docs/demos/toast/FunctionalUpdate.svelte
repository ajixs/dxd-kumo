<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() => {
      const id = toastManager.add({
        id: 'functional-update',
        title: 'Deploying Worker',
        description: 'Uploading your changes.',
        variant: 'info',
        data: { deployment: 'in progress' },
      });

      setTimeout(() => {
        toastManager.update(id, (toast) => ({
          title: 'Worker deployed',
          description: `Deployment was ${toast.data.deployment}.`,
          variant: 'success',
        }));
      }, 1200);
    }}
  >
    Deploy Worker
  </Button>
</Toasty>
