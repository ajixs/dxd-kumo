<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        id: 'deduplicated-toast',
        title: 'Connection lost',
        description:
          'Click again: this toast bumps instead of stacking a copy.',
      })
    }
  >
    Show same toast
  </Button>
</Toasty>
