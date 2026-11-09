<script>
  // Info toast with blue accent border and info icon.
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
          title: 'New version available',
          description: 'Kumo v4.2 includes performance improvements.',
          variant: 'info',
        })
      }
    >
      Show info toast
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
