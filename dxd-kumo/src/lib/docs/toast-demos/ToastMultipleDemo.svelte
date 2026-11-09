<script>
  // Multiple stacked toasts (mirrors ToastMultipleDemo).
  import Toasty from '../../custom/Toasty.svelte';
import WithToastManager from './WithToastManager.svelte';
  import Button from '../../custom/Button.svelte';
</script>

<Toasty>
  <WithToastManager>
    {#snippet children(toastManager)}
    <Button
      onclick={() => {
        toastManager.add({
          title: 'First toast',
          description: 'This is the first notification.',
        });
        setTimeout(() => {
          toastManager.add({
            title: 'Second toast',
            description: 'This is the second notification.',
          });
        }, 500);
        setTimeout(() => {
          toastManager.add({
            title: 'Third toast',
            description: 'This is the third notification.',
          });
        }, 1000);
      }}
    >
      Show multiple toasts
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
