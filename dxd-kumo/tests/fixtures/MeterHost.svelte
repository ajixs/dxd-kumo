<script>
  // Host for the Meter audit: basic, custom value, hidden value, clamping.
  import { Meter } from '../../src/lib/custom/index.js';

  let { mode = 'basic' } = $props();
</script>

{#if mode === 'basic'}
  <Meter label="Storage used" value={65} />
{:else if mode === 'custom'}
  <Meter label="API requests" value={75} customValue="750 / 1,000" />
{:else if mode === 'hidden'}
  <Meter label="Progress" value={40} showValue={false} />
{:else if mode === 'full'}
  <Meter label="Quota reached" value={100} />
{:else if mode === 'low'}
  <Meter label="Memory usage" value={15} />
{:else if mode === 'over'}
  <Meter label="Over" value={150} />
{:else if mode === 'negative'}
  <Meter label="Negative" value={-20} />
{:else if mode === 'decimal'}
  <Meter label="Decimal" value={33.7} />
{:else if mode === 'stringValue'}
  <Meter label="String" value="42" />
{:else if mode === 'max'}
  <Meter label="Custom range" value={100} max={200} />
{:else if mode === 'range'}
  <Meter label="Custom range" value={100} min={0} max={200} />
{:else if mode === 'offsetRange'}
  <Meter label="Offset" value={30} min={20} max={40} />
{:else if mode === 'zeroRange'}
  <Meter label="Zero range" value={5} min={5} max={5} />
{:else if mode === 'hiddenCustom'}
  <Meter label="Both" value={80} customValue="8 of 10" showValue={false} />
{/if}
