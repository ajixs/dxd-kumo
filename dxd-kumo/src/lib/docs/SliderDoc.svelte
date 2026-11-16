<script>
  import Slider from '../custom/Slider.svelte';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const basicCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider label="Volume" min={0} max={100} defaultValue={40} />`;
  const barrelCode = `import { Slider } from '@dxd/kumo';`;
  const granularCode = `import { Slider } from '@dxd/kumo/components/slider';`;
  const usageCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider min={0} max={100} defaultValue={50} />`;
  const rangeCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider min={0} max={100} defaultValue={[25, 75]} />`;
  const stepCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider min={0} max={5} step={1} defaultValue={2} />`;
  const formattedCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider
  label="Sampling rate"
  min={0}
  max={1}
  step={0.05}
  defaultValue={0.25}
  format={{ style: 'percent' }}
/>`;
  const sizesCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider label="Small" size="sm" defaultValue={30} />
<Slider label="Base" defaultValue={30} />`;
  const controlledCode = `<script>
  import { Slider } from '@dxd/kumo';

  let value = $state(50);
  function setValue(v) {
    value = typeof v === 'number' ? v : v[0];
  }
<\/script>

<Slider min={0} max={100} value={value} onValueChange={(v) => setValue(v)} />`;
  const disabledCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider label="Locked" defaultValue={70} disabled />`;
  const apiCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider
  min={0}
  max={100}
  step={1}
  defaultValue={50}
  size="base"
  orientation="horizontal"
  disabled={false}
  onValueChange={(value) => console.log(value)}
/>`;

  let controlledValue = $state(50);
  let controlledOnChange = (v) => {
    controlledValue = typeof v === 'number' ? v : v[0];
  };
</script>

{#snippet sliderIcon()}
  <Icon name="slider-horizontal" size={14} />
{/snippet}

<h1>Slider</h1>
<p>A numeric slider with a single or dual-thumb control for picking a value or range within a bounded track.</p>

<ComponentExample code={basicCode}>
  <div class="slider-demo">
    <Slider label="Volume" min={0} max={100} defaultValue={40} />
  </div>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic Slider</h3>
<p>A single thumb with the current value shown in a badge above it and the minimum and maximum at either end of the track.</p>
<ComponentExample code={basicCode}>
  <div class="slider-demo">
    <Slider label="Volume" min={0} max={100} defaultValue={40} />
  </div>
</ComponentExample>

<h3>Range</h3>
<p>Pass an array to <code>value</code> or <code>defaultValue</code> to render one thumb per value.</p>
<ComponentExample code={rangeCode}>
  <div class="slider-demo">
    <Slider label="Price range" min={0} max={100} defaultValue={[25, 75]} />
  </div>
</ComponentExample>

<h3>Custom Range and Step</h3>
<p>Set <code>min</code>, <code>max</code>, and <code>step</code> to constrain the values the slider can snap to.</p>
<ComponentExample code={stepCode}>
  <div class="slider-demo">
    <Slider label="Match count" min={0} max={5} step={1} defaultValue={2} />
  </div>
</ComponentExample>

<h3>Formatted Values</h3>
<p><code>format</code> takes <code>Intl.NumberFormat</code> options and applies to the value badges above each thumb.</p>
<ComponentExample code={formattedCode}>
  <div class="slider-demo">
    <Slider
      label="Sampling rate"
      min={0}
      max={1}
      step={0.05}
      defaultValue={0.25}
      format={{ style: 'percent' }}
    />
  </div>
</ComponentExample>

<h3>Sizes</h3>
<p>Use <code>size="sm"</code> for dense layouts.</p>
<ComponentExample code={sizesCode}>
  <div class="slider-stack">
    <Slider label="Small" size="sm" defaultValue={30} />
    <Slider label="Base" defaultValue={30} />
  </div>
</ComponentExample>

<h3>Controlled</h3>
<p>Pass <code>value</code> and <code>onValueChange</code> to control the slider from the outside.</p>
<ComponentExample code={controlledCode}>
  <div class="slider-demo">
    <Slider
      label="Brightness"
      min={0}
      max={100}
      value={controlledValue}
      onValueChange={controlledOnChange}
    />
    <p class="slider-readout">Brightness: {controlledValue}%</p>
  </div>
</ComponentExample>

<h3>Disabled</h3>
<p>A disabled slider shows the track and thumb in a reduced-opacity style and does not respond to interaction.</p>
<ComponentExample code={disabledCode}>
  <div class="slider-demo">
    <Slider label="Locked" defaultValue={70} disabled />
  </div>
</ComponentExample>

<h2>Accessibility</h2>
<ul>
  <li>
    Each thumb is a native range input, so arrow keys, <code>Page Up</code>/<code>Page
    Down</code>, and <code>Home</code>/<code>End</code> work by default.
  </li>
  <li>
    <code>label</code> names the slider and its thumb. Without a visible label, pass
    <code>aria-label</code>.
  </li>
  <li>
    The value badges and range labels are hidden from assistive technology, because each
    thumb already announces its formatted value.
  </li>
</ul>

<h2>API Reference</h2>
<PropsTable component="Slider" />

<style>
  .slider-demo,
  .slider-stack {
    width: min(100%, 18rem);
  }
  .slider-stack {
    display: grid;
    gap: 1.25rem;
  }
  .slider-readout {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-color-kumo-muted, #666);
  }
</style>

