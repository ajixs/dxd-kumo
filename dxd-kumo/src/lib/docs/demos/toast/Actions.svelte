<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'Need help?',
        description: 'Get assistance with your deployment.',
        actions: [
          {
            children: 'Support',
            variant: 'secondary',
            onclick: () => console.log('Support clicked'),
          },
          {
            children: 'Ask AI',
            variant: 'primary',
            onclick: () => console.log('Ask AI clicked'),
          },
        ],
      })
    }
  >
    Show with actions
  </Button>
</Toasty>
