<script>
  // Toast with only a title (mirrors ToastTitleOnlyDemo).
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() =>
      toastManager.add({
        title: 'Settings saved',
      })
    }
  >
    Title only
  </Button>
</Toasty>
