<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'New version available',
        description: 'Kumo v4.2 includes performance improvements.',
        variant: 'info',
      })
    }
  >
    Show info toast
  </Button>
</Toasty>
