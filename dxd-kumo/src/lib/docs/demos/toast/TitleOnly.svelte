<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'Settings saved',
      })
    }
  >
    Title only
  </Button>
</Toasty>
