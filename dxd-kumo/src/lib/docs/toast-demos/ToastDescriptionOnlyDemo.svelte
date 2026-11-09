<script>
  // Toast with only a description (mirrors ToastDescriptionOnlyDemo).
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() =>
      toastManager.add({
        description: 'Your changes have been saved successfully.',
      })
    }
  >
    Description only
  </Button>
</Toasty>
