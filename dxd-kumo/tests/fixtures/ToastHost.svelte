<script>
  // Host for the Toast audit. Creates a manager explicitly and hands it to
  // `Toasty`, so the test drives the public manager API directly instead of
  // depending on any particular demo button.
  import { Toasty } from '../../src/lib/custom/index.js';
  import { createKumoToastManager } from '../../src/lib/custom/toast-manager.svelte.js';

  const manager = createKumoToastManager();
</script>

<button
  data-testid="add-basic"
  onclick={() =>
    manager.add({ title: 'Toast created', description: 'This is a toast notification.' })}
>
  basic
</button>

<button
  data-testid="add-dedup"
  onclick={() =>
    manager.add({
      id: 'dedup-toast',
      title: 'Connection lost',
      description: 'Click again: this toast bumps instead of stacking a copy.',
    })}
>
  dedup
</button>

<button
  data-testid="add-and-update"
  onclick={() => {
    const id = manager.add({
      id: 'functional-update',
      title: 'Deploying Worker',
      description: 'Uploading your changes.',
      variant: 'info',
      data: { deployment: 'in progress' },
      timeout: 0,
    });
    setTimeout(() => {
      manager.update(id, (toast) => ({
        title: 'Worker deployed',
        description: `Deployment was ${toast.data.deployment}.`,
        variant: 'success',
      }));
    }, 120);
  }}
>
  update
</button>

<button data-testid="clear" onclick={() => manager.removeAll()}>clear</button>

<Toasty toastManager={manager} />