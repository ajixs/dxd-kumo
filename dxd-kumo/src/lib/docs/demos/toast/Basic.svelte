<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'Toast created',
        description: 'This is a toast notification.',
      })
    }
  >
    Show toast
  </Button>
</Toasty>
