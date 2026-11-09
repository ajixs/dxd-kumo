<script>
  // Child of <Toasty> that dispatches via useKumoToastManager() (Svelte
  // context is only available to descendants of the provider).
  import { useKumoToastManager } from '@dxd/kumo/components/toast';
  import Button from '../../src/lib/custom/Button.svelte';

  const toasts = useKumoToastManager();
</script>

<Button
  data-testid="in-tree-add"
  onclick={() =>
    toasts.add({
      id: 'in-tree-dupe',
      title: 'Repeated toast',
      timeout: 0,
    })
  }
>
  Show repeated toast
</Button>
