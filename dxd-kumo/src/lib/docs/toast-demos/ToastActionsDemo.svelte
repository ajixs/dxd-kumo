<script>
  // Toast with action buttons (mirrors ToastActionsDemo).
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
          title: 'Need help?',
          description: 'Get assistance with your deployment.',
          actions: [
            {
              children: 'Support',
              variant: 'secondary',
              onclick: () => console.log('Support clicked'),
            },
            {
              children: 'Ask AI',
              variant: 'primary',
              onclick: () => console.log('Ask AI clicked'),
            },
          ],
        })
      }
    >
      Show with actions
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
