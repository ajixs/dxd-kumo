<script>
  // Basic toast with title and description (mirrors ToastBasicDemo).
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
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
