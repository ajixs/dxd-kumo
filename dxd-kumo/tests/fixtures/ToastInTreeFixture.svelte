<script>
  // Fixture exercising in-tree toast dispatch via useKumoToastManager().
  import { Toasty } from '@dxd/kumo/components/toast';
  import ToastTrigger from './ToastTrigger.svelte';
</script>

<Toasty>
  <ToastTrigger />
</Toasty>
