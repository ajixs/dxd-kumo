<script>
  // Fixture exercising the Toasty provider for the vitest suite.
  import { Toasty } from '@dxd/kumo/components/toast';
  import Button from '../../src/lib/custom/Button.svelte';

  let { manager } = $props();
</script>

<Toasty toastManager={manager}>
  <Button
    data-testid="add-basic"
    onclick={() =>
      manager.add({
        title: 'Toast created',
        description: 'This is a toast notification.',
      })
    }
  >
    Show toast
  </Button>
</Toasty>
