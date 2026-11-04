<script>
  import Meter from '../custom/Meter.svelte';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const basicCode = `<Meter label="Storage used" value={65} />`;
  const barrelCode = `import { Meter } from '@dxd/kumo';`;
  const granularCode = `import { Meter } from '@dxd/kumo/components/meter';`;
  const usageCode = `<Meter label="Storage used" value={65} />`;
  const variantsCode = `<Meter label="Primary" value={65} variant="primary" />
<Meter label="Success" value={65} variant="success" />
<Meter label="Warning" value={65} variant="warning" />
<Meter label="Error" value={65} variant="error" />
<Meter label="Info" value={65} variant="info" />
<Meter label="Neutral" value={65} variant="neutral" />`;
  const iconedCode = `<Meter label="CPU usage" value={72} variant="info" icon={meterIcon} />`;
  const customValueCode = `<Meter label="API requests" value={75} customValue="750 / 1,000" />`;
  const hiddenValueCode = `<Meter label="Progress" value={40} showValue={false} />`;
  const fullCode = `<Meter label="Quota reached" value={100} />`;
  const lowCode = `<Meter label="Memory usage" value={15} />`;
</script>

{#snippet meterIcon()}
  <Icon name="gear" size={14} />
{/snippet}

<h1>Meter</h1>
<p>A progress and percentage meter for displaying numeric values within a known range.</p>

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

<h3>Variants</h3>
<p>Local semantic variants change the indicator color while preserving the same meter behavior.</p>
<ComponentExample code={variantsCode}>
  <div class="meter-stack">
    <Meter label="Primary" value={65} variant="primary" />
    <Meter label="Success" value={65} variant="success" />
    <Meter label="Warning" value={65} variant="warning" />
    <Meter label="Error" value={65} variant="error" />
    <Meter label="Info" value={65} variant="info" />
    <Meter label="Neutral" value={65} variant="neutral" />
  </div>
</ComponentExample>

<h3>Iconed Meter</h3>
<p>Pass an icon snippet to display contextual information beside the meter label.</p>
<ComponentExample code={iconedCode}>
  <div class="meter-demo"><Meter label="CPU usage" value={72} variant="info" icon={meterIcon} /></div>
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
  .meter-demo,
  .meter-stack {
    width: min(100%, 32rem);
  }
  .meter-stack {
    display: grid;
    gap: 1.25rem;
  }
</style>
