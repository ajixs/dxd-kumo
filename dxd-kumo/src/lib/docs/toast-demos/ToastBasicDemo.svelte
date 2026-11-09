<script>
  // Basic toast with title and description (mirrors ToastBasicDemo).
  import { Toasty, useKumoToastManager } from '@dxd/kumo/components/toast';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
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
