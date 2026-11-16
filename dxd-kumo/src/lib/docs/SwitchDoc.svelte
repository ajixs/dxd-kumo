<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { Switch } from '../custom/switch-compound.js';

  // demo state
  let basicOn = $state(false);
  let offOn = $state(false);
  let onOn = $state(true);
  let neutralOn = $state(false);
  let neutralOff = $state(false);
  let neutralOnState = $state(true);
  let neutralDisabledOn = $state(false);
  let defOff = $state(false);
  let defOn = $state(true);
  let neuOff = $state(false);
  let neuOn = $state(true);
  let smOn = $state(true);
  let baseOn = $state(true);
  let lgOn = $state(true);
  let customIdOn = $state(false);
  let emailOn = $state(false);
  let smsOn = $state(false);
  let pushOn = $state(false);
  let srEmailOn = $state(false);
  let srSmsOn = $state(false);
  let srPushOn = $state(false);
  let cuEmailOn = $state(false);
  let cuSmsOn = $state(false);
  let cuPushOn = $state(false);

  const barrelCode = `import { Switch } from '@dxd/kumo';`;
  const granularCode = `import { Switch } from '@dxd/kumo/components/switch';`;

  const usageCode = `<script>
  import { Switch } from '@dxd/kumo';

  let checked = $state(false);
<\/script>

<Switch checked={checked} onCheckedChange={(val) => (checked = val)} />`;

  const heroCode = `<script>
  import { Switch } from '@dxd/kumo';

  let checked = $state(false);
<\/script>

<Switch label="Switch" bind:checked />`;

  const offCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<Switch label="Switch" checked={false} />`;
  const onCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<Switch label="Switch" checked={true} />`;
  const disabledCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<Switch label="Disabled" checked={false} disabled />`;
  const neutralCode = `<script>
  import { Switch } from '@dxd/kumo';

  let checked = $state(false);
<\/script>

<Switch label="Neutral switch" variant="neutral" bind:checked />`;
  const neutralStatesCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<div class="flex flex-col gap-4">
  <Switch label="Neutral off" variant="neutral" checked={false} />
  <Switch label="Neutral on" variant="neutral" checked={true} />
  <Switch label="Neutral disabled" variant="neutral" checked={false} disabled />
</div>`;
  const variantsCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<div class="grid grid-cols-2 gap-x-8 gap-y-4">
  <Switch label="Default off" checked={false} />
  <Switch label="Default on" checked={true} />
  <Switch label="Neutral off" variant="neutral" checked={false} />
  <Switch label="Neutral on" variant="neutral" checked={true} />
</div>`;
  const sizesCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<div class="flex flex-col gap-4">
  <Switch label="Small" size="sm" checked={true} />
  <Switch label="Base (default)" size="base" checked={true} />
  <Switch label="Large" size="lg" checked={true} />
</div>`;
  const customIdCode = `<script>
  import { Switch } from '@dxd/kumo';

  let checked = $state(false);
<\/script>

<Switch
  id="my-custom-switch"
  label="Custom ID"
  bind:checked
/>`;
  const groupCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<Switch.Group legend="Notification settings">
  <Switch.Item label="Email notifications" />
  <Switch.Item label="SMS notifications" />
  <Switch.Item label="Push notifications" />
</Switch.Group>`;
  const srOnlyCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<Switch.Group>
  <Switch.Legend class="sr-only">Notification settings</Switch.Legend>
  <Switch.Item label="Email notifications" />
  <Switch.Item label="SMS notifications" />
  <Switch.Item label="Push notifications" />
</Switch.Group>`;
  const legendCustomCode = `<script>
  import { Switch } from '@dxd/kumo';
<\/script>

<Switch.Group>
  <Switch.Legend class="text-sm font-normal text-kumo-subtle">
    Notification settings
  </Switch.Legend>
  <Switch.Item label="Email notifications" />
  <Switch.Item label="SMS notifications" />
  <Switch.Item label="Push notifications" />
</Switch.Group>`;
</script>

<h1>Switch</h1>
<p>A two-state button that can be either on or off.</p>

<ComponentExample code={heroCode} controlled>
  <Switch label="Switch" bind:checked={basicOn} />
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
<ComponentExample code={offCode} controlled>
  <Switch label="Switch" bind:checked={offOn} />
</ComponentExample>

<h3>On State</h3>
<ComponentExample code={onCode} controlled>
  <Switch label="Switch" bind:checked={onOn} />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode} controlled>
  <Switch label="Disabled" checked={false} disabled />
</ComponentExample>

<h3>Variants</h3>
<p>
  The Switch supports two variants: <code>default</code> (blue when on) and <code>neutral</code>
  (monochrome). Both use a squircle shape.
</p>
<ComponentExample code={variantsCode} controlled>
  <div class="grid grid-cols-2 gap-x-8 gap-y-4">
    <Switch label="Default off" bind:checked={defOff} />
    <Switch label="Default on" bind:checked={defOn} />
    <Switch label="Neutral off" variant="neutral" bind:checked={neuOff} />
    <Switch label="Neutral on" variant="neutral" bind:checked={neuOn} />
  </div>
</ComponentExample>

<h3>Neutral Variant</h3>
<p>
  The neutral variant uses monochrome colors and a squircle shape, ideal for
  subtle, less prominent toggles.
</p>
<ComponentExample code={neutralCode} controlled>
  <Switch label="Neutral switch" variant="neutral" bind:checked={neutralOn} />
</ComponentExample>

<h3>Neutral States</h3>
<ComponentExample code={neutralStatesCode} controlled>
  <div class="flex flex-col gap-4">
    <Switch label="Neutral off" variant="neutral" bind:checked={neutralOff} />
    <Switch label="Neutral on" variant="neutral" bind:checked={neutralOnState} />
    <Switch label="Neutral disabled" variant="neutral" checked={false} disabled />
  </div>
</ComponentExample>

<h3>Sizes</h3>
<p>Three sizes available: <code>sm</code>, <code>base</code> (default), and <code>lg</code>.</p>
<ComponentExample code={sizesCode} controlled>
  <div class="flex flex-col gap-4">
    <Switch label="Small" size="sm" bind:checked={smOn} />
    <Switch label="Base (default)" size="base" bind:checked={baseOn} />
    <Switch label="Large" size="lg" bind:checked={lgOn} />
  </div>
</ComponentExample>

<h3>Custom ID</h3>
<p>
  When a custom <code>id</code> is provided, clicking the label still toggles the switch.
  The <code>id</code> is forwarded to the switch so the label's <code>for</code> stays in sync.
</p>
<ComponentExample code={customIdCode} controlled>
  <Switch id="my-custom-switch" label="Custom ID" bind:checked={customIdOn} />
</ComponentExample>

<h3>Switch Group</h3>
<p>
  Group related switches with <code>Switch.Group</code>. Provides a shared legend,
  description, and error message for the group.
</p>
<ComponentExample code={groupCode} controlled>
  <Switch.Group legend="Notification settings">
    <Switch.Item label="Email notifications" bind:checked={emailOn} />
    <Switch.Item label="SMS notifications" bind:checked={smsOn} />
    <Switch.Item label="Push notifications" bind:checked={pushOn} />
  </Switch.Group>
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<p>
  Use <code>Switch.Legend</code> with <code>class="sr-only"</code> to keep the legend accessible
  to screen readers while hiding it visually. This is useful when the group is
  already labeled by a parent <code>Field</code> or heading, and showing the legend would
  create a redundant label.
</p>
<ComponentExample code={srOnlyCode} controlled>
  <Switch.Group>
    <Switch.Legend class="sr-only">Notification settings</Switch.Legend>
    <Switch.Item label="Email notifications" bind:checked={srEmailOn} />
    <Switch.Item label="SMS notifications" bind:checked={srSmsOn} />
    <Switch.Item label="Push notifications" bind:checked={srPushOn} />
  </Switch.Group>
</ComponentExample>

<h3>Custom Legend Styling</h3>
<p>
  <code>Switch.Legend</code> accepts <code>class</code> for full control over legend presentation.
  Use it instead of the <code>legend</code> string prop when you need custom typography,
  colors, or layout.
</p>
<ComponentExample code={legendCustomCode} controlled>
  <Switch.Group>
    <Switch.Legend class="text-sm font-normal text-kumo-subtle">
      Notification settings
    </Switch.Legend>
    <Switch.Item label="Email notifications" bind:checked={cuEmailOn} />
    <Switch.Item label="SMS notifications" bind:checked={cuSmsOn} />
    <Switch.Item label="Push notifications" bind:checked={cuPushOn} />
  </Switch.Group>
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
