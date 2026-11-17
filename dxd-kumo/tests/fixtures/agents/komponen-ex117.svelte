<script>
  import { Button, Toasty, useKumoToastManager } from '@dxd/kumo';

  const toastManager = useKumoToastManager();
</script>

<Button
  onclick={() =>
    toastManager.add({ title: 'Settings saved', description: 'Changes apply immediately.' })}
>
  Save
</Button>

<Toasty />
