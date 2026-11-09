<script>
  // Resolves the toast manager inside the <Toasty> subtree. Svelte context is
  // only available to descendants of the provider, so a demo's trigger button
  // must be created through this wrapper (mirrors upstream, where the trigger
  // is a child component rendered inside <Toasty>).
  import { useKumoToastManager } from '../../custom/toast-manager.svelte.js';

  let { children } = $props();

  const manager = useKumoToastManager();
</script>

{@render children?.(manager)}
