<script>
  // Info toast with blue accent border and info icon.
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'New version available',
        description: 'Kumo v4.2 includes performance improvements.',
        variant: 'info',
      })
    }
  >
    Show info toast
  </Button>
</Toasty>
