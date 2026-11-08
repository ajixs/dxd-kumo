<script>
  // Fixture one-way — parity dengan pola demo docs: `selected={value}` satu arah
  // + `onChange` yang meng-update state parent (bukan bind:). Regresi untuk
  // anomali "marker data-selected tidak update saat one-way".
  import DatePicker from '../../src/lib/custom/DatePicker.svelte';

  let {
    mode,
    max = undefined,
    min = undefined,
    initialMonth = undefined,
    presetRange = undefined,
  } = $props();

  let selected = $state(undefined);

  const fmt = (v) => {
    if (!v) return 'none';
    if (mode === 'range') return `${v.from?.toISOString().slice(0, 10) ?? ''}..${v.to?.toISOString().slice(0, 10) ?? ''}`;
    return v.toISOString().slice(0, 10);
  };
</script>

<DatePicker
  {mode}
  {max}
  {min}
  defaultMonth={initialMonth}
  selected={selected}
  onChange={(d) => (selected = d)}
>
</DatePicker>

<!-- Simulasi preset: parent meng-assign selected dari luar (one-way). -->
{#if presetRange}
  <button type="button" data-testid="dp-preset" onclick={() => (selected = presetRange)}>preset</button>
{/if}

<p data-testid="dp-value">{fmt(selected)}</p>
