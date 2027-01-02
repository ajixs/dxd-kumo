<script>
  import { Button, Toasty, createKumoToastManager, Icon, Link } from '@dxd/kumo';

  const toastManager = createKumoToastManager();
</script>

{#snippet toastContent()}
  <div class="flex items-center gap-2">
    <Icon name="check-circle" class="h-4 w-4 text-kumo-success" />
    <span><Link href="/">my-first-worker</Link> created!</span>
  </div>
{/snippet}

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        timeout: 0,
        content: toastContent,
      })
    }
  >
    Show custom content
  </Button>
</Toasty>
