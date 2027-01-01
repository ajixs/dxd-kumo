<script>
  import AppShell from '@dxd/kumo/layouts/app-shell';
  import { Button } from '@dxd/kumo/components/button';
  import { Icon } from '@dxd/kumo/components/icon';
  import { Link } from '@dxd/kumo/components/link';
  import { Select } from '@dxd/kumo/components/select';
  import { Badge } from '@dxd/kumo/components/badge';
  import ViewTabs from '@dxd/kumo/patterns/tabs';
  import InteractionLab from './InteractionLab.svelte';
  import Demo from '../examples/RequirementsDemo.svelte';

  import entries from './catalog.json';

  const samples = import.meta.glob('./samples/*.svelte', { eager: true, import: 'default' });
  const sources = import.meta.glob('./samples/*.svelte', { query: '?raw', eager: true, import: 'default' });
  const catalog = entries.map(entry => ({
    ...entry, href: '#/' + entry.slug,
    example: samples['./samples/' + entry.name + '.svelte'],
    code: sources['./samples/' + entry.name + '.svelte']
  }));
  const modes = [{ value: 'preview', label: 'Pratinjau' }, { value: 'code', label: 'Kode Svelte' }];
  const frames = [
    { value: 'auto', label: 'Otomatis' }, { value: '390', label: 'HP · 390 px' }, { value: '768', label: 'Tablet · 768 px' }
  ];
  let hash = $state(location.hash);
  let dark = $state(true);
  let tab = $state('preview');
  let density = $state('default');
  const densities = ['compact','default','comfortable'].map(value => ({value,label:value[0].toUpperCase()+value.slice(1)}));
  let width = $state('auto');
  let feedback = $state('');
  let codeBlock = $state();
  const page = $derived(catalog.find(entry => hash === entry.href || hash === '#/full/' + entry.slug) ?? catalog[0]);
  const full = $derived(hash.startsWith('#/full/'));
  const demo = $derived(['#kebutuhan', '#tugas', '#aktivitas'].includes(hash));
  const Sample = $derived(page.example);
  $effect(() => {
    if (!demo) document.documentElement.dataset.mode = dark ? 'dark' : 'light';
  });
  function navigate() {
    hash = location.hash;
    tab = 'preview';
    feedback = '';
    window.scrollTo(0, 0);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(page.code);
      feedback = 'Kode tersalin';
    } catch {
      if (!codeBlock) return;
      const range = document.createRange();
      range.selectNodeContents(codeBlock);
      const selected = window.getSelection();
      selected.removeAllRanges();
      selected.addRange(range);
      feedback = 'Kode dipilih. Gunakan Salin di perangkat.';
    }
  }
</script>

<svelte:window onhashchange={navigate} />
<svelte:head><title>{page.label} · Galeri DXD Kumo</title></svelte:head>

{#snippet theme()}
  <Button aria-label={dark ? 'Tema terang' : 'Tema gelap'} shape="square" variant="ghost" onclick={() => dark = !dark}>
    <Icon name={dark ? 'sun' : 'moon'} size={19} />
  </Button>
{/snippet}

{#if demo}
  <div class="back"><Link href="#/requirements"><Icon name="arrow-left" /> Galeri template</Link></div>
  <Demo />
{:else if hash === '#/interactions'}
  <div class="back"><Link href="#/resource-table"><Icon name="arrow-left" /> Galeri template</Link>{@render theme()}</div>
  <main><InteractionLab /></main>
{:else if full}
  <div class="back"><Link href={page.href} aria-label="Galeri template"><Icon name="arrow-left" /> <span>Galeri<span class="long"> template</span></span></Link>
    <div class="tools"><Select aria-label="Kepadatan" items={densities} bind:value={density} />{@render theme()}</div>
  </div>
  <main><Sample {density} /></main>
  <div class="back"><Link href="#/interactions">Uji interaksi <Icon name="arrow-right" /></Link></div>
{:else}
  <AppShell title="Galeri template" items={catalog} current={page.href}>
    {#snippet brand(expanded)}
      <div class="brand">
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" aria-hidden="true">
          <rect width="28" height="28" rx="8" fill="var(--color-kumo-brand)"/>
          <!-- kumo-allow KUMO08: Garis putih merupakan bagian dari logo DXD Kumo. -->
          <path d="M6.5 9.5 14 5.8l7.5 3.7L14 13.3zM6.5 14l7.5 3.8 7.5-3.8M6.5 18.5l7.5 3.8 7.5-3.8" stroke="white" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
        {#if expanded}DXD Kumo{/if}
      </div>
    {/snippet}
    {#snippet tools()}
      <span class="version"><Badge variant="secondary">Svelte 5</Badge></span>
      {@render theme()}
    {/snippet}
    {#snippet footer()}
      <div class="foot">{catalog.length} template · M4<br/>Data demo bersifat sementara.</div>
    {/snippet}
    <div class="gallery">
      <div class="intro">
        <h1>{page.label}</h1>
        <p>{page.description}</p>
        {#if page.slug === 'requirements'}
          <Link href="#kebutuhan">Buka demo M3 dengan aksi lengkap <Icon name="arrow-right"/></Link>
        {/if}
      </div>
      <ViewTabs label="Mode galeri" items={modes} bind:value={tab}>
        {#snippet panel(mode)}
          {#if mode === 'preview'}
            <div class="controls">
              <span class="sizes">
                <Select size="sm" aria-label="Lebar pratinjau" items={frames} bind:value={width} />
              </span>
              <Link variant="plain" href={'#/full/' + page.slug}>Layar penuh <Icon name="arrow-square-out" /></Link>
            </div>
            <div class="stage">
              <div class="preview" style:max-width={width === 'auto' ? '100%' : width + 'px'}>
                <Sample />
              </div>
            </div>
          {:else}
            <div class="controls">
              <strong>{page.name}.svelte</strong>
              <Button size="sm" onclick={copy}><Icon name="copy" /> Salin kode</Button>
            </div>
            {#if feedback}<p role="status">{feedback}</p>{/if}
            <pre aria-label="Contoh kode"><code bind:this={codeBlock}>{page.code}</code></pre>
            <p>Gunakan paket @dxd/kumo M14 dengan CSS Kumo. Ganti data contoh dan hubungkan callback ke API aplikasi.</p>
          {/if}
        {/snippet}
      </ViewTabs>
      <div class="path"><Icon name="package" /> <code>@dxd/kumo/templates/{page.slug}</code></div>
    </div>
  </AppShell>
{/if}

<style>
  :global(body) { margin: 0; background: var(--color-kumo-base); color: var(--text-color-kumo-default); font: 0.875rem/1.5 var(--font-sans, system-ui); }
  .brand, .controls, .back, .path { display: flex; align-items: center; gap: 0.625rem; }
  .brand { padding-inline: 0.125rem; font-size: 1rem; font-weight: 650; white-space: nowrap; }
  .foot, .path { font-size: 0.75rem; color: var(--text-color-kumo-subtle); }
  .foot { padding: 0.625rem; }
  .tools { display: flex; gap: 0.5rem; align-items: center; }
  .tools :global([data-kumo-component="Select"]) { width: 8.25rem; }
  @media (max-width: 23rem) { .long { display: none; } }
  .back { flex-wrap: wrap; padding: 0.75rem 1rem; justify-content: space-between; border-bottom: 1px solid var(--color-kumo-line); }
  .gallery { margin-inline: auto; max-width: 76rem; padding: 1.5rem 1.5rem 2rem; min-width: 0; }
  .intro { margin-bottom: 1rem; }
  h1 { margin: 0; font-size: 1.5rem; line-height: 1.35; font-weight: 600; }
  p { margin: 0.375rem 0; color: var(--text-color-kumo-subtle); font-weight: 400; }
  .controls { justify-content: space-between; flex-wrap: wrap; margin-bottom: 1rem; font-size: 0.8125rem; }
  .stage { border-radius: 0.75rem; background: var(--color-kumo-overlay); }
  .preview, pre { border: 1px solid var(--color-kumo-line); border-radius: 0.75rem; background: var(--color-kumo-base); }
  .preview { margin-inline: auto; font-weight: 400; }
  .path { margin-top: 1rem; overflow-wrap: anywhere; }
  pre { padding: 1rem; overflow: auto; font-size: 0.8125rem; line-height: 1.75; background: var(--color-kumo-overlay); font-weight: 400; }
  @media(max-width: 48rem) {
    .gallery { padding: 1.25rem 1rem; }
    h1 { font-size: 1.25rem; }
  }
  @media(max-width: 34rem) {
    .sizes, .version { display: none; }
    .controls { margin-bottom: 0.75rem; }
    .controls:has(.sizes) { justify-content: end; }
    .stage { margin-inline: -1rem; }
    .preview { border-inline: none; border-radius: 0; }
    pre { font-size: 0.75rem; }
  }
</style>
