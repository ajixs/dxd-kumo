<script>
  // Toast with only a title (mirrors ToastTitleOnlyDemo).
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
          title: 'Settings saved',
        })
      }
    >
      Title only
    </Button>
    {/snippet}
  </WithToastManager>
</Toasty>
