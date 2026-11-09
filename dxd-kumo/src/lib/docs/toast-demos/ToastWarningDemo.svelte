<script>
  // Warning toast with yellow accent border and warning icon.
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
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
