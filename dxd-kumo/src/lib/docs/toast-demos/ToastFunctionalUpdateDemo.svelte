<script>
  // Demonstrates updating a toast from its current state.
  import Toasty from '../../custom/Toasty.svelte';
import WithToastManager from './WithToastManager.svelte';
  import Button from '../../custom/Button.svelte';
</script>

<Toasty>
  <WithToastManager>
    {#snippet children(toastManager)}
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
    {/snippet}
  </WithToastManager>
</Toasty>
