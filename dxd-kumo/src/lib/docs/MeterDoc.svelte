<script>
  import Meter from '../custom/Meter.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
</script>
<h1>Meter</h1>
<p>Progress bar showing a measured value within a known range, such as quota usage.</p>
<ComponentExample code={`<Meter label="Storage used" value={65} />\n<Meter label="API requests" value={75} customValue="750 / 1,000" />`}>
  <div class="meter-examples"><Meter label="Storage used" value={65} /><Meter label="API requests" value={75} customValue="750 / 1,000" /></div>
</ComponentExample>
<h2>API Reference</h2>
<PropsTable component="Meter" />
<style>.meter-examples { display:grid; gap:1.25rem; width:min(100%, 32rem); }</style>
