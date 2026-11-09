<script>
  // Info toast with blue accent border and info icon.
  import { Toasty, useKumoToastManager } from '@dxd/kumo/components/toast';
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
