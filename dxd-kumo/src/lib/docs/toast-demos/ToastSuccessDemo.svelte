<script>
  // Success toast with green accent border and check icon.
  import Toasty from '../../custom/Toasty.svelte';
import WithToastManager from './WithToastManager.svelte';
  import Button from '../../custom/Button.svelte';
</script>

<Toasty>
  <WithToastManager>
    {#snippet children(toastManager)}
    <Button
      variant="primary"
      onclick={() =>
        toastManager.add({
          title: 'Deployed successfully',
          description: 'Your Worker is now live.',
          variant: 'success',
        })
      }
    >
      Deploy Worker
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
