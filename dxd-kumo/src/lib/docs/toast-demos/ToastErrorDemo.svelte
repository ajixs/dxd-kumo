<script>
  // Error toast with red accent border and warning-octagon icon.
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'Deployment failed',
        description: 'Unable to connect to the server.',
        variant: 'error',
      })
    }
  >
    Show error toast
  </Button>
</Toasty>
