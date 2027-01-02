<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import SwitchBasic from './demos/switch/Basic.svelte';
  import SwitchOn from './demos/switch/On.svelte';
  import SwitchDisabled from './demos/switch/Disabled.svelte';
  import SwitchVariants from './demos/switch/Variants.svelte';
  import SwitchNeutral from './demos/switch/Neutral.svelte';
  import SwitchNeutralStates from './demos/switch/NeutralStates.svelte';
  import SwitchSizes from './demos/switch/Sizes.svelte';
  import SwitchCustomId from './demos/switch/CustomId.svelte';
  import SwitchGroupDemo from './demos/switch/Group.svelte';
  import SwitchHiddenLegend from './demos/switch/HiddenLegend.svelte';
  import SwitchCustomLegend from './demos/switch/CustomLegend.svelte';
  import basicCode from './demos/switch/Basic.svelte?raw';
  import onCode from './demos/switch/On.svelte?raw';
  import disabledCode from './demos/switch/Disabled.svelte?raw';
  import variantsCode from './demos/switch/Variants.svelte?raw';
  import neutralCode from './demos/switch/Neutral.svelte?raw';
  import neutralStatesCode from './demos/switch/NeutralStates.svelte?raw';
  import sizesCode from './demos/switch/Sizes.svelte?raw';
  import customIdCode from './demos/switch/CustomId.svelte?raw';
  import groupCode from './demos/switch/Group.svelte?raw';
  import srOnlyCode from './demos/switch/HiddenLegend.svelte?raw';
  import legendCustomCode from './demos/switch/CustomLegend.svelte?raw';

  const barrelCode = `import { Switch } from '@dxd/kumo';`;
  const granularCode = `import { Switch } from '@dxd/kumo/components/switch';`;

  const usageCode = `<script>
  import { Switch } from '@dxd/kumo';

  let checked = $state(false);
<\/script>

<Switch checked={checked} onCheckedChange={(val) => (checked = val)} />`;
</script>

<h1>Switch</h1>
<p>A two-state button that can be either on or off.</p>

<ComponentExample code={basicCode} controlled>
  <SwitchBasic />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Off State</h3>
<ComponentExample code={basicCode} controlled>
  <SwitchBasic />
</ComponentExample>

<h3>On State</h3>
<ComponentExample code={onCode} controlled>
  <SwitchOn />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode} controlled>
  <SwitchDisabled />
</ComponentExample>

<h3>Variants</h3>
<p>
  The Switch supports two variants: <code>default</code> (blue when on) and <code>neutral</code>
  (monochrome). Both use a squircle shape.
</p>
<ComponentExample code={variantsCode} controlled>
  <SwitchVariants />
</ComponentExample>

<h3>Neutral Variant</h3>
<p>
  The neutral variant uses monochrome colors and a squircle shape, ideal for
  subtle, less prominent toggles.
</p>
<ComponentExample code={neutralCode} controlled>
  <SwitchNeutral />
</ComponentExample>

<h3>Neutral States</h3>
<ComponentExample code={neutralStatesCode} controlled>
  <SwitchNeutralStates />
</ComponentExample>

<h3>Sizes</h3>
<p>Three sizes available: <code>sm</code>, <code>base</code> (default), and <code>lg</code>.</p>
<ComponentExample code={sizesCode} controlled>
  <SwitchSizes />
</ComponentExample>

<h3>Custom ID</h3>
<p>
  When a custom <code>id</code> is provided, clicking the label still toggles the switch.
  The <code>id</code> is forwarded to the switch so the label's <code>for</code> stays in sync.
</p>
<ComponentExample code={customIdCode} controlled>
  <SwitchCustomId />
</ComponentExample>

<h3>Switch Group</h3>
<p>
  Group related switches with <code>Switch.Group</code>. Provides a shared legend,
  description, and error message for the group.
</p>
<ComponentExample code={groupCode} controlled>
  <SwitchGroupDemo />
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<p>
  Use <code>Switch.Legend</code> with <code>class="sr-only"</code> to keep the legend accessible
  to screen readers while hiding it visually. This is useful when the group is
  already labeled by a parent <code>Field</code> or heading, and showing the legend would
  create a redundant label.
</p>
<ComponentExample code={srOnlyCode} controlled>
  <SwitchHiddenLegend />
</ComponentExample>

<h3>Custom Legend Styling</h3>
<p>
  <code>Switch.Legend</code> accepts <code>class</code> for full control over legend presentation.
  Use it instead of the <code>legend</code> string prop when you need custom typography,
  colors, or layout.
</p>
<ComponentExample code={legendCustomCode} controlled>
  <SwitchCustomLegend />
</ComponentExample>

<h2>API Reference</h2>

<h3>Switch</h3>
<p>Individual switch toggle with built-in label.</p>
<PropsTable component="Switch" />

<h3>Switch.Group</h3>
<p>
  Container for multiple switches with legend, description, and error support.
</p>
<PropsTable component="Switch.Group" />

<h3>Switch.Legend</h3>
<p>
  Composable legend sub-component for Switch.Group. Accepts <code>class</code> for full
  styling control (e.g. <code>class="sr-only"</code> to visually hide). Use instead of
  the <code>legend</code> string prop when you need custom legend styling.
</p>
<PropsTable component="Switch.Legend" />

<h3>Switch.Item</h3>
<p>Individual switch within Switch.Group.</p>
<PropsTable component="Switch.Item" />
