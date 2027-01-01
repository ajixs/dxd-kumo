<script>
  import { tick } from 'svelte';
  import { Dialog } from '@dxd/kumo/components/dialog';
  import { Button } from '@dxd/kumo/components/button';
  import { DropdownMenu } from '@dxd/kumo/components/dropdown';

  let { label, items, class: klass = '' } = $props();
  const actions = $derived(items.filter(item => !item.hidden && typeof item.run === 'function'));
  const id = $props.id();
  let selected = $state.raw(null);
  let open = $state(false);
  let pending = $state(false);
  let failed = $state(false);
  let queued;
  let trigger;
  let fallback;
  function choose(action) {
    if (pending || action.disabled) return;
    failed = false;
    if (!action.danger) return action.run();
    trigger = document.querySelector('[data-kumo-trigger="'+CSS.escape(id)+'"]');
    const area = trigger?.closest('[data-kumo-frame]') ?? document;
    fallback = area.querySelector('[data-kumo-zone="toolbar"] input') ?? area.querySelector('h1');
    queued = action;
  }
  const available = $derived(selected && actions.find(a=>a.id===selected.id && a.danger && !a.disabled));
  async function confirmAction() {
    if (pending || !available) return;
    pending = true;
    failed = false;
    try {
      await available.run();
      open = false;
      await tick();
      if (!trigger?.isConnected && fallback?.isConnected) {
        if (fallback.matches('h1')) fallback.tabIndex = -1;
        fallback.focus();
      }
    } catch { failed = true; }
    finally { pending = false; }
  }
  function closed(value) {
    if (!value) {
      selected = null;
      trigger?.focus();
    }
  }
</script>

{#if actions.length}
  <DropdownMenu.Root onOpenChangeComplete={opened => {
    if (!opened && queued) { selected = queued; queued = null; open = true; }
  }}>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} data-kumo-trigger={id} data-kumo-control="menu" data-kumo-ui="menu" class={klass} variant="ghost" shape="square" aria-label={label}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <circle cx="4" cy="10" r="1.5"/><circle cx="10" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/>
          </svg>
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end" aria-label={label}>
      {#each actions as action, i (action.id)}
        {#if i > 0 && action.danger && !actions[i - 1].danger}
          <DropdownMenu.Separator />
        {/if}
        <DropdownMenu.Item disabled={!!action.disabled} variant={action.danger ? 'danger' : 'default'}
          onSelect={() => choose(action)}>
          <span>{action.label}</span>
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/if}

{#if selected}
  <Dialog.Root role="alertdialog" bind:open={() => open, value => { if (!pending) open = value; }}
    onOpenChangeComplete={closed}>
    <Dialog class="p-4">
      <div class="confirm" aria-busy={pending}>
        <Dialog.Title>{selected.label}?</Dialog.Title>
        <Dialog.Description>{selected.confirm || label + '. Pastikan tindakan ini memang diperlukan.'}</Dialog.Description>
        {#if failed}<p role="alert">Tindakan gagal. Coba lagi atau batalkan.</p>{/if}
        {#if pending}<p role="status">Memproses…</p>{/if}
        <div class="choices">
          <Dialog.Close disabled={pending}>
            {#snippet render({props})}<Button {...props} disabled={pending}>Batal</Button>{/snippet}
          </Dialog.Close>
          <Button variant="destructive" loading={pending} disabled={pending || !available}
            onclick={confirmAction}>{selected.label}</Button>
        </div>
      </div>
    </Dialog>
  </Dialog.Root>
{/if}

<style>
  .confirm { display: grid; gap: 0.75rem; overflow-wrap: anywhere; }
  .choices { display: flex; flex-wrap: wrap; justify-content: end; gap: 0.5rem; }
  .choices :global(button) { max-width: 100%; white-space: normal; height: auto; min-height: 2.25rem; }
  p[role="alert"] { color: var(--text-color-kumo-danger); }
  span { max-width: min(18rem, 65vw); white-space: normal; overflow-wrap: anywhere; }
</style>
