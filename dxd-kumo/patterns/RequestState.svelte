<script>
  import { Button } from '@dxd/kumo/components/button';

  let { loading = false, error = '', empty = false, emptyText = 'Belum ada data.',
    onretry, children, class: klass = '' } = $props();
  let retrying = $state(false);
  let retryFailed = $state(false);
  async function retry() {
    if (retrying || loading || !onretry) return;
    retrying = true;
    retryFailed = false;
    try { await onretry(); }
    catch { retryFailed = true; }
    finally { retrying = false; }
  }
</script>

{#if loading || retrying}
  <div class={klass} data-kumo-request="loading">
    <p role="status">Memuat data…</p>
  </div>
{:else if error}
  <div class={klass} data-kumo-request="error">
    <p role="alert">{retryFailed ? 'Data masih belum dapat dimuat.' : typeof error === 'string' ? error : 'Data tidak dapat dimuat.'}</p>
    {#if onretry}<Button data-kumo-control="button" onclick={retry}>Coba lagi</Button>{/if}
  </div>
{:else if empty}
  <p class={klass} data-kumo-request="empty" role="status">{emptyText}</p>
{:else}
  {@render children?.()}
{/if}

<style>
  [data-kumo-request] { overflow-wrap: anywhere; }
  [data-kumo-request="error"] { display: grid; gap: 0.75rem; justify-items: start; }
  p { margin: 0; color: var(--text-color-kumo-subtle); }
  p[role="alert"] { color: var(--text-color-kumo-danger); }
</style>
