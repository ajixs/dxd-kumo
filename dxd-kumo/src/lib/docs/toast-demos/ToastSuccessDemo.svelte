<script>
  // Success toast with green accent border and check icon.
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    variant="primary"
    onclick={() =>
      toastManager.add({
        title: 'Deployed successfully',
        description: 'Your Worker is now live.',
        variant: 'success',
      })
    }
  >
    Deploy Worker
  </Button>
</Toasty>
