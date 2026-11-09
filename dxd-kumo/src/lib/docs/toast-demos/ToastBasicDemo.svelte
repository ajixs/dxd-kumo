<script>
  // Basic toast with title and description (mirrors ToastBasicDemo).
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
          title: 'Toast created',
          description: 'This is a toast notification.',
        })
      }
    >
      Show toast
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
