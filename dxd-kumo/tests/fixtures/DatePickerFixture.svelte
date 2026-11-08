<script>
  // Fixture — host untuk DatePicker interaction tests (mode single/multiple/range,
  // controlled month, caption dropdown).
  import DatePicker from '../../src/lib/custom/DatePicker.svelte';

  let {
    mode,
    max = undefined,
    min = undefined,
    numberOfMonths = 1,
    disabled = undefined,
    fixedWeeks = false,
    captionLayout = 'label',
    startMonth = undefined,
    endMonth = undefined,
    initialSelected = undefined,
    initialMonth = undefined,
    showFooter = false,
  } = $props();

  let selected = $state(initialSelected);
  let month = $state(initialMonth);
  let changes = $state(0);
  let monthChanges = $state(0);

  const fmt = (v) => {
    if (!v) return 'none';
    if (Array.isArray(v)) return v.map((d) => d.toISOString().slice(0, 10)).join(',');
    if (mode === 'range') return `${v.from?.toISOString().slice(0, 10) ?? ''}..${v.to?.toISOString().slice(0, 10) ?? ''}`;
    return v.toISOString().slice(0, 10);
  };
</script>

<DatePicker
  {mode}
  bind:selected
  bind:month
  {max}
  {min}
  {numberOfMonths}
  {disabled}
  {fixedWeeks}
  {captionLayout}
  {startMonth}
  {endMonth}
  onChange={() => (changes += 1)}
  onMonthChange={() => (monthChanges += 1)}
>
  {#snippet footer()}
    {#if showFooter}<span data-testid="dp-footer">{fmt(selected)}</span>{/if}
  {/snippet}
</DatePicker>
<p data-testid="dp-value">{fmt(selected)}</p>
<p data-testid="dp-changes">{changes}</p>
<p data-testid="dp-month-changes">{monthChanges}</p>
