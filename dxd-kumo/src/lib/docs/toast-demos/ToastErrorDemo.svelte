<script>
  // Error toast with red accent border and warning-octagon icon.
  import Toasty from '../../custom/Toasty.svelte';
import WithToastManager from './WithToastManager.svelte';
  import Button from '../../custom/Button.svelte';
</script>

<Toasty>
  <WithToastManager>
    {#snippet children(toastManager)}
    <Button
      onclick={() =>
        toastManager.add({
          title: 'Deployment failed',
          description: 'Unable to connect to the server.',
          variant: 'error',
        })
      }
    >
      Show error toast
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
