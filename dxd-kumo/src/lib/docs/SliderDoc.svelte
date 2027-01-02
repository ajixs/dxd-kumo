<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import SliderBasic from './demos/slider/Basic.svelte';
  import SliderRange from './demos/slider/Range.svelte';
  import SliderStep from './demos/slider/Step.svelte';
  import SliderFormatted from './demos/slider/Formatted.svelte';
  import SliderSizes from './demos/slider/Sizes.svelte';
  import SliderControlled from './demos/slider/Controlled.svelte';
  import SliderDisabled from './demos/slider/Disabled.svelte';
  import basicCode from './demos/slider/Basic.svelte?raw';
  import rangeCode from './demos/slider/Range.svelte?raw';
  import stepCode from './demos/slider/Step.svelte?raw';
  import formattedCode from './demos/slider/Formatted.svelte?raw';
  import sizesCode from './demos/slider/Sizes.svelte?raw';
  import controlledCode from './demos/slider/Controlled.svelte?raw';
  import disabledCode from './demos/slider/Disabled.svelte?raw';

  const barrelCode = `import { Slider } from '@dxd/kumo';`;
  const granularCode = `import { Slider } from '@dxd/kumo/components/slider';`;
  const usageCode = `<script>
  import { Slider } from '@dxd/kumo';
<\/script>

<Slider min={0} max={100} defaultValue={50} />`;
</script>

<h1>Slider</h1>
<p>A numeric slider with a single or dual-thumb control for picking a value or range within a bounded track.</p>

<ComponentExample code={basicCode}>
  <SliderBasic />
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
  <SliderBasic />
</ComponentExample>

<h3>Range</h3>
<p>Pass an array to <code>value</code> or <code>defaultValue</code> to render one thumb per value.</p>
<ComponentExample code={rangeCode}>
  <SliderRange />
</ComponentExample>

<h3>Custom Range and Step</h3>
<p>Set <code>min</code>, <code>max</code>, and <code>step</code> to constrain the values the slider can snap to.</p>
<ComponentExample code={stepCode}>
  <SliderStep />
</ComponentExample>

<h3>Formatted Values</h3>
<p><code>format</code> takes <code>Intl.NumberFormat</code> options and applies to the value badges above each thumb.</p>
<ComponentExample code={formattedCode}>
  <SliderFormatted />
</ComponentExample>

<h3>Sizes</h3>
<p>Use <code>size="sm"</code> for dense layouts.</p>
<ComponentExample code={sizesCode}>
  <SliderSizes />
</ComponentExample>

<h3>Controlled</h3>
<p>Pass <code>value</code> and <code>onValueChange</code> to control the slider from the outside.</p>
<ComponentExample code={controlledCode}>
  <SliderControlled />
</ComponentExample>

<h3>Disabled</h3>
<p>A disabled slider shows the track and thumb in a reduced-opacity style and does not respond to interaction.</p>
<ComponentExample code={disabledCode}>
  <SliderDisabled />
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
