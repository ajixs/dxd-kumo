<script>
  import { untrack } from 'svelte';
  import Page from './Page.svelte';
  import { Switch } from '@dxd/kumo/components/switch';
  import { Button } from '@dxd/kumo/components/button';

  let { title, caption, options, onsave, density = 'default', class: klass = '' } = $props();
  let saved = $state(untrack(() => Object.fromEntries(options.map(o => [o.key, !!o.checked]))));
  let values = $state({ ...untrack(() => saved) });
  const dirty = $derived(options.some(o => values[o.key] !== saved[o.key]));
  let pending = $state(false);
  let result = $state('');
  async function save() {
    if (!dirty || pending || !onsave) return;
    pending = true;
    result = '';
    try {
      await onsave({ ...values });
      saved = { ...values };
      result = 'saved';
    } catch { result = 'error'; }
    finally { pending = false; }
  }
</script>

<Page {title} {caption} {density} class={klass}>
  <div aria-busy={pending} class="settings" data-kumo-zone="preferences">
    {#each options as option (option.key)}
      <div class="row">
        <div><strong>{option.label}</strong><p>{option.description}</p></div>
        <Switch aria-label={option.label} bind:checked={values[option.key]}
          onCheckedChange={() => result = ''} disabled={pending || option.disabled || !onsave} />
      </div>
    {:else}<p>Belum ada pengaturan.</p>{/each}
    {#if options.length && onsave}
      <div class="actions" data-kumo-zone="actions" data-kumo-ui="actions">
        <Button data-kumo-control="button" disabled={!dirty || pending} onclick={() => { values = { ...saved }; result = ''; }}>Batal</Button>
        <Button data-kumo-control="button" data-kumo-ui="primary" variant="primary" disabled={!dirty || pending} loading={pending} onclick={save}>Simpan</Button>
      </div>
    {/if}
    {#if pending}<p role="status">Menyimpan pengaturan…</p>{/if}
    {#if result === 'saved' && !dirty}<p role="status">Pengaturan tersimpan.</p>{/if}
    {#if result === 'error'}<p role="alert">Pengaturan belum tersimpan. Coba lagi.</p>{/if}
  </div>
</Page>

<style>
  .settings { max-width: 42rem; }
  .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 1rem; border-top: 1px solid var(--color-kumo-line); padding-block: var(--kumo-fields); }
  strong { font-weight: 600; }
  p { color: var(--text-color-kumo-subtle); margin-top: 0.25rem; }
  .actions { display: flex; gap: 0.5rem; justify-content: end; padding-top: var(--kumo-fields); border-top: 1px solid var(--color-kumo-line); }
  .settings[aria-busy="false"] p[role="status"] { color: var(--text-color-kumo-success); }
  p[role="alert"] { color: var(--text-color-kumo-danger); }
</style>
