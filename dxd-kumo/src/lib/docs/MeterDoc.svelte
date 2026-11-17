<script>
  import Meter from '../custom/Meter.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const basicCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="Storage used" value={65} />`;
  const barrelCode = `import { Meter } from '@dxd/kumo';`;
  const granularCode = `import { Meter } from '@dxd/kumo/components/meter';`;
  const usageCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="Storage used" value={65} />`;
  const customValueCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="API requests" value={75} customValue="750 / 1,000" />`;
  const hiddenValueCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="Progress" value={40} showValue={false} />`;
  const fullCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="Quota reached" value={100} />`;
  const lowCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="Memory usage" value={15} />`;
</script>

<h1>Meter</h1>
<p>A progress/percentage meter component for displaying numeric values within a known range.</p>

<ComponentExample code={basicCode}>
  <div class="meter-demo"><Meter label="Storage used" value={65} /></div>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic Meter</h3>
<p>The default meter displays a label and percentage value.</p>
<ComponentExample code={basicCode}>
  <div class="meter-demo"><Meter label="Storage used" value={65} /></div>
</ComponentExample>

<h3>Custom Value Display</h3>
<p>Use <code>customValue</code> to show a custom string instead of the percentage.</p>
<ComponentExample code={customValueCode}>
  <div class="meter-demo"><Meter label="API requests" value={75} customValue="750 / 1,000" /></div>
</ComponentExample>

<h3>Hidden Value</h3>
<p>Set <code>showValue={false}</code> to hide the value display.</p>
<ComponentExample code={hiddenValueCode}>
  <div class="meter-demo"><Meter label="Progress" value={40} showValue={false} /></div>
</ComponentExample>

<h3>Full Meter</h3>
<p>A meter at 100% capacity.</p>
<ComponentExample code={fullCode}>
  <div class="meter-demo"><Meter label="Quota reached" value={100} /></div>
</ComponentExample>

<h3>Low Value</h3>
<p>A meter with a low value.</p>
<ComponentExample code={lowCode}>
  <div class="meter-demo"><Meter label="Memory usage" value={15} /></div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Meter" />

<style>
  .meter-demo {
    width: min(100%, 32rem);
  }
</style>
