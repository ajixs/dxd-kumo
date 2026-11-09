<script>
  // Reuses a stable ID so repeated triggers bump one toast instead of
  // adding copies.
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
          id: 'deduplicated-toast',
          title: 'Connection lost',
          description:
            'Click again: this toast bumps instead of stacking a copy.',
        })
      }
    >
      Show same toast
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
