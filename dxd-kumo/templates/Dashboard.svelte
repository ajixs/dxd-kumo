<script>
  import Page from './Page.svelte';
  import { Meter } from '@dxd/kumo/components/meter';
  import { Select } from '@dxd/kumo/components/select';
  let { title, caption, loading = false, error, onretry, periods = [], progress = [], density = 'default', class: klass = '' } = $props();
  let choice = $state('');
  const data = $derived(periods.find(p => p.value === choice) ?? periods[0]);
  const days = $derived(data?.days ?? []);
  const total = field => days.reduce((n, d) => n + d[field], 0);
  const peak = $derived(Math.max(1, ...days.flatMap(d => [d.opened, d.done])));
</script>

<Page {title} {caption} {loading} {error} {onretry} {density} class={klass}>
  {#snippet actions()}
    {#if periods.length > 1}
      <Select data-kumo-control="select" data-kumo-ui="select" aria-label="Periode" items={periods.map(({ value, label }) => ({ value, label }))}
        value={data.value} onValueChange={v => choice = v} />
    {:else if data}<small>{data.label}</small>{/if}
  {/snippet}
  {#if days.length}
    <div data-kumo-zone="metrics" class="stats" aria-live="polite">
      <div><small>Masuk</small><strong>{total('opened')}</strong></div>
      <div><small>Selesai</small><strong>{total('done')}</strong></div>
      <div><small>Tersisa</small><strong>{data.remaining}</strong></div>
    </div>
    <div class="split" data-kumo-layout="analysis" data-kumo-zone="analysis">
      <section>
        <h2>Aktivitas tugas</h2>
        <div class="legend"><span>Masuk</span><span>Selesai</span></div>
        <div class="chart">
          {#each days as day}
            <div class="day">
              <div class="bars">
                {#each [day.opened, day.done] as value, i}
                  <div class="bar" class:done={i === 1} style:height={value / peak * 100 + '%'}>
                    <span>{value}</span>
                  </div>
                {/each}
              </div>
              <small>{day.label}</small>
            </div>
          {/each}
        </div>
      </section>
      {#if progress.length}
        <section>
          <h2>Progres saat ini</h2>
          {#each progress as item}
            <div class="meter"><Meter label={item.label} value={item.value} /></div>
          {/each}
        </section>
      {/if}
    </div>
  {:else}<p role="status">Belum ada data untuk periode ini.</p>{/if}
</Page>

<style>
  .stats { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); border-block: 1px solid var(--color-kumo-line); padding-block: var(--kumo-fields); }
  .stats div + div { border-inline-start: 1px solid var(--color-kumo-line); padding-inline-start: clamp(0.5rem, 3cqi, 2rem); }
  small, .legend { font-size: 0.75rem; color: var(--text-color-kumo-subtle); }
  strong { display: block; font-size: clamp(1.375rem, 5cqi, 1.875rem); line-height: 1.25; font-weight: 600; margin-top: 0.25rem; }
  .split { margin-top: var(--gap); }
  h2 { font-weight: 600; font-size: 1rem; margin: 0; }
  .legend { display: flex; gap: 1rem; margin-block: 0.625rem; }
  .legend span::before { content: ''; display: inline-block; width: 0.55rem; height: 0.55rem; border-radius: 2px; margin-right: 0.375rem; background: var(--color-kumo-brand); }
  .legend span + span::before, .bar.done { background: var(--color-kumo-success); }
  .chart { display: flex; padding-top: 1.5rem; }
  .day { flex: 1; min-width: 0; text-align: center; }
  /* kumo-allow KUMO09: Jarak antarbatang grafik disesuaikan dengan lebar kolom hari. */
  .bars { display: flex; height: 9rem; align-items: end; justify-content: center; gap: 0.2rem; border-bottom: 1px solid var(--color-kumo-line); margin-bottom: 0.5rem; }
  .bar { position: relative; background: var(--color-kumo-brand); width: min(30%, 1.25rem); border-radius: 3px 3px 0 0; }
  .bar span { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); font-size: 0.6875rem; line-height: 1.8; }
  .meter { margin-top: var(--kumo-fields); }
  @container page (min-width: 46rem) {
    section + section { border-inline-start: 1px solid var(--color-kumo-line); padding-inline-start: 1.5rem; }
  }
</style>
