<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'Rate limit warning',
        description: "You're approaching your API quota.",
        variant: 'warning',
      })
    }
  >
    Show warning toast
  </Button>
</Toasty>
