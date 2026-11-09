<script>
  // Toast with only a description (mirrors ToastDescriptionOnlyDemo).
  import { Toasty, useKumoToastManager } from '@dxd/kumo/components/toast';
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
