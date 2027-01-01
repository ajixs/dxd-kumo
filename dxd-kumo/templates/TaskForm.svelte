<script>
  import { untrack } from 'svelte';
  import Page from './Page.svelte';
  import { Input, InputArea } from '@dxd/kumo/components/input';
  import { Select } from '@dxd/kumo/components/select';
  import { Button } from '@dxd/kumo/components/button';
  let { title, caption, initial = {}, owners = [], onsave, density = 'default', class: klass = '' } = $props();
  const defaults = () => ({ name: '', owner: owners[0]?.value ?? '', notes: '', ...initial });
  let draft = $state(untrack(defaults));
  let pending = $state(false);
  let message = $state('');
  let error = $state('');
  function reset() {
    draft = defaults();
    error = message = '';
  }
  async function submit(e) {
    e.preventDefault();
    if (pending || !onsave) return;
    error = message = '';
    if (!draft.name.trim() || !draft.owner) {
      error = 'Lengkapi judul dan pemilik tugas.';
      e.currentTarget.querySelector(draft.name.trim() ? '[role="combobox"]' : 'input')?.focus();
      return;
    }
    pending = true;
    try {
      await onsave({ ...draft, name: draft.name.trim() });
      message = 'Tugas tersimpan.';
    } catch {
      error = 'Tugas belum tersimpan. Coba lagi.';
    } finally { pending = false; }
  }
</script>

<Page {title} {caption} {density} class={klass}>
  <form aria-busy={pending} data-kumo-zone="fields" onsubmit={submit} oninput={() => message = error = ''}>
    <Input data-kumo-control="input" data-kumo-ui="input" label="Judul tugas" required placeholder="Contoh: Verifikasi status" bind:value={draft.name} disabled={pending} />
    <Select data-kumo-control="select" data-kumo-ui="select" label="Pemilik" items={owners} bind:value={draft.owner} disabled={pending}
      onValueChange={() => message = error = ''} />
    <InputArea label="Catatan" rows={4} placeholder="Hasil yang diharapkan" bind:value={draft.notes} disabled={pending} />
    <div class="actions" data-kumo-zone="actions" data-kumo-ui="actions">
      <Button data-kumo-control="button" onclick={reset} disabled={pending}>Atur ulang</Button>
      <Button data-kumo-control="button" type="submit" data-kumo-ui="primary" variant="primary" loading={pending} disabled={pending || !onsave}>Simpan tugas</Button>
    </div>
    {#if pending}<p role="status">Menyimpan tugas…</p>{/if}
    {#if message}<p role="status">{message}</p>{/if}
    {#if error}<p role="alert">{error}</p>{/if}
  </form>
</Page>

<style>
  form { display: grid; gap: var(--kumo-fields); max-width: 36rem; grid-template-columns: minmax(0,1fr); }
  .actions { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: end; border-top: 1px solid var(--color-kumo-line); padding-top: var(--kumo-fields); }
  p { color: var(--text-color-kumo-success); }
  form[aria-busy="true"] p { color: var(--text-color-kumo-subtle); }
  p[role="alert"] { color: var(--text-color-kumo-danger); }
</style>
