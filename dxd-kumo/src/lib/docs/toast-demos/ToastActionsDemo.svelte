<script>
  // Toast with action buttons (mirrors ToastActionsDemo).
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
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
