<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

<Toasty {toastManager}>
  <Button
    onclick={() => {
      toastManager.add({
        title: 'First toast',
        description: 'This is the first notification.',
      });
      setTimeout(() => {
        toastManager.add({
          title: 'Second toast',
          description: 'This is the second notification.',
        });
      }, 500);
      setTimeout(() => {
        toastManager.add({
          title: 'Third toast',
          description: 'This is the third notification.',
        });
      }, 1000);
    }}
  >
    Show multiple toasts
  </Button>
</Toasty>
