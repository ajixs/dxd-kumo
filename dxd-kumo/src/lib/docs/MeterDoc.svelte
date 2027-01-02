<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import MeterBasicMeter from './demos/meter/BasicMeter.svelte';
  import MeterCustomValue from './demos/meter/CustomValue.svelte';
  import MeterHiddenValue from './demos/meter/HiddenValue.svelte';
  import MeterFullMeter from './demos/meter/FullMeter.svelte';
  import MeterLowValue from './demos/meter/LowValue.svelte';
  import basicCode from './demos/meter/BasicMeter.svelte?raw';
  import customValueCode from './demos/meter/CustomValue.svelte?raw';
  import hiddenValueCode from './demos/meter/HiddenValue.svelte?raw';
  import fullCode from './demos/meter/FullMeter.svelte?raw';
  import lowCode from './demos/meter/LowValue.svelte?raw';

  const barrelCode = `import { Meter } from '@dxd/kumo';`;
  const granularCode = `import { Meter } from '@dxd/kumo/components/meter';`;
  const usageCode = `<script>
  import { Meter } from '@dxd/kumo';
<\/script>

<Meter label="Storage used" value={65} />`;
</script>

<h1>Meter</h1>
<p>A progress/percentage meter component for displaying numeric values within a known range.</p>

<ComponentExample code={basicCode}>
  <MeterBasicMeter />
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
  <MeterBasicMeter />
</ComponentExample>

<h3>Custom Value Display</h3>
<p>Use <code>customValue</code> to show a custom string instead of the percentage.</p>
<ComponentExample code={customValueCode}>
  <MeterCustomValue />
</ComponentExample>

<h3>Hidden Value</h3>
<p>Set <code>showValue={false}</code> to hide the value display.</p>
<ComponentExample code={hiddenValueCode}>
  <MeterHiddenValue />
</ComponentExample>

<h3>Full Meter</h3>
<p>A meter at 100% capacity.</p>
<ComponentExample code={fullCode}>
  <MeterFullMeter />
</ComponentExample>

<h3>Low Value</h3>
<p>A meter with a low value.</p>
<ComponentExample code={lowCode}>
  <MeterLowValue />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Meter" />
