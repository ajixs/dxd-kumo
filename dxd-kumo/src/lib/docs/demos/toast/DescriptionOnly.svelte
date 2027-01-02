<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        description: 'Your changes have been saved successfully.',
      })
    }
  >
    Description only
  </Button>
</Toasty>
