<script>
  // Custom content toast (mirrors ToastCustomContentDemo). Svelte renders
  // custom content through a snippet instead of a React node.
  import { Toasty, useKumoToastManager } from '@dxd/kumo/components/toast';
  import Button from '../../custom/Button.svelte';
  import Icon from '../../custom/Icon.svelte';
  import Link from '../../custom/link-compound.js';

  const toastManager = useKumoToastManager();
</script>

<Toasty>
  <Button
    onclick={() =>
      toastManager.add({
        timeout: 0,
        content: () => (
          <div class="flex items-center gap-2">
            <Icon name="check-circle" class="h-4 w-4 text-kumo-success" />
            <span><Link href="/">my-first-worker</Link> created!</span>
          </div>
        ),
      })
    }
  >
    Show custom content
  </Button>
</Toasty>
