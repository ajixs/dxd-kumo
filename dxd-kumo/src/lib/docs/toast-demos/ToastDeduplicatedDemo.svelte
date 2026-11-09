<script>
  // Reuses a stable ID so repeated triggers bump one toast instead of
  // adding copies.
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() =>
      toastManager.add({
        id: 'deduplicated-toast',
        title: 'Connection lost',
        description:
          'Click again: this toast bumps instead of stacking a copy.',
      })
    }
  >
    Show same toast
  </Button>
</Toasty>
