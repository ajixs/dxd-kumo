<script>
  // Toast with only a description (mirrors ToastDescriptionOnlyDemo).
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
          description: 'Your changes have been saved successfully.',
        })
      }
    >
      Description only
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
