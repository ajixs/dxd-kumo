<script>
  // Toast with only a title (mirrors ToastTitleOnlyDemo).
  import { Toasty, useKumoToastManager } from '@dxd/kumo/components/toast';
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
