<script>
  // Warning toast with yellow accent border and warning icon.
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
          title: 'Rate limit warning',
          description: "You're approaching your API quota.",
          variant: 'warning',
        })
      }
    >
      Show warning toast
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
