<script>
  // Demonstrates updating a toast from its current state.
  import Toasty from '../../custom/Toasty.svelte';
import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';
  import Button from '../../custom/Button.svelte';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() => {
      const id = toastManager.add({
        id: 'functional-update',
        title: 'Deploying Worker',
        description: 'Uploading your changes.',
        variant: 'info',
        data: { deployment: 'in progress' },
      });

      setTimeout(() => {
        toastManager.update(id, (toast) => ({
          title: 'Worker deployed',
          description: `Deployment was ${toast.data.deployment}.`,
          variant: 'success',
        }));
      }, 1200);
    }}
  >
    Deploy Worker
  </Button>
</Toasty>
