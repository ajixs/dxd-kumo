<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { Checkbox } from '../custom/checkbox-compound.js';

  // Demo state — one controlled value per upstream demo that owns state.
  let basicChecked = $state(false);
  let defaultChecked = $state(false);
  let checkedDemo = $state(true);
  let indeterminateDemo = $state(true);
  let labelFirstChecked = $state(false);
  let groupPrefs = $state(['email']);
  let cardPrefs = $state(['gateway']);
  let cardHorizontalPrefs = $state(['gateway']);
  let srOnlyPrefs = $state(['email']);
  let customLegendPrefs = $state(['email']);

  const installationCode = `import { Checkbox } from "@dxd/kumo";`;
  const granularCode = `import { Checkbox } from "@dxd/kumo/components/checkbox";`;

  const usageCode = `<script>
  import { Checkbox } from "@dxd/kumo";
<\/script>

<Checkbox label="Accept terms" />`;

  const defaultCode = `<Checkbox label="Enable notifications" />`;

  const checkedCode = `<Checkbox label="I agree" defaultChecked />`;

  const indeterminateCode = `<Checkbox label="Select all" indeterminate />`;

  const labelFirstCode = `<Checkbox label="Remember me" controlFirst={false} />`;

  const disabledCode = `<Checkbox label="Disabled option" disabled />`;

  const errorCode = `<Checkbox label="Invalid option" variant="error" />`;

  const groupCode = `<Checkbox.Group
  legend="Email preferences"
  description="Choose how you'd like to receive updates"
  bind:value
>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
  <Checkbox.Item value="push" label="Push notifications" />
</Checkbox.Group>`;

  const groupErrorCode = `<Checkbox.Group
  legend="Required preferences"
  error="Please select at least one notification method"
  defaultValue={[]}
>
  <Checkbox.Item value="email" label="Email" variant="error" />
  <Checkbox.Item value="sms" label="SMS" variant="error" />
</Checkbox.Group>`;

  const cardCode = `<Checkbox.Group legend="Where should this profile scan?" appearance="card" bind:value>
  <Checkbox.Item
    value="gateway"
    label="Web traffic"
    description="Uploads and downloads through Gateway HTTP policies."
  />
  <Checkbox.Item
    value="ai"
    label="AI prompts"
    description="Prompts sent to AI apps, and the responses they return."
  />
  <Checkbox.Item
    value="casb"
    label="SaaS and cloud storage"
    description="Files stored in connected apps and cloud accounts."
  />
  <Checkbox.Item
    value="email"
    label="Outbound email"
    description="Email leaving your organization."
  />
</Checkbox.Group>`;

  const cardHorizontalCode = `<Checkbox.Group
  legend="Where should this profile scan?"
  appearance="card"
  orientation="horizontal"
  bind:value
>
  <Checkbox.Item value="gateway" label="Web traffic" description="Uploads and downloads through Gateway HTTP policies." />
  <Checkbox.Item value="ai" label="AI prompts" description="Prompts sent to AI apps, and the responses they return." />
  <Checkbox.Item value="casb" label="SaaS and cloud storage" description="Files stored in connected apps and cloud accounts." />
  <Checkbox.Item value="email" label="Outbound email" description="Email leaving your organization." />
</Checkbox.Group>`;

  const srOnlyCode = `<Checkbox.Group bind:value>
  <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
  <Checkbox.Item value="push" label="Push notifications" />
</Checkbox.Group>`;

  const customLegendCode = `<Checkbox.Group bind:value>
  <Checkbox.Legend class="text-sm font-normal text-kumo-subtle">Notification preferences</Checkbox.Legend>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
  <Checkbox.Item value="push" label="Push notifications" />
</Checkbox.Group>`;
</script>

<h1 id="checkbox">Checkbox</h1>

<ComponentExample code={usageCode} controlled>
  <Checkbox label="Accept terms and conditions" bind:checked={basicChecked} />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={installationCode} />

<h3>Granular</h3>
<Snippet code={granularCode} />

<h2>Usage</h2>

<p>
  A control that allows the user to toggle between checked and not checked.
  Single checkboxes take a <code>label</code> prop and render it in a horizontal
  layout; groups compose <code>Checkbox.Item</code> children under a shared
  legend so the fieldset has an accessible name.
</p>

<h2>Examples</h2>

<h3>Default</h3>
<p>Checkbox with built-in label. The label automatically displays in a horizontal layout.</p>
<ComponentExample code={defaultCode} controlled>
  <Checkbox label="Enable notifications" bind:checked={defaultChecked} />
</ComponentExample>

<h3>Checked</h3>
<ComponentExample code={checkedCode} controlled>
  <Checkbox label="I agree" bind:checked={checkedDemo} />
</ComponentExample>

<h3>Indeterminate</h3>
<ComponentExample code={indeterminateCode} controlled>
  <Checkbox label="Select all" bind:indeterminate={indeterminateDemo} />
</ComponentExample>

<h3>Label First Layout</h3>
<ComponentExample code={labelFirstCode} controlled>
  <Checkbox label="Remember me" controlFirst={false} bind:checked={labelFirstChecked} />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode} controlled>
  <Checkbox label="Disabled option" disabled />
</ComponentExample>

<h3>Error</h3>
<ComponentExample code={errorCode} controlled>
  <Checkbox label="Invalid option" variant="error" />
</ComponentExample>

<h3>Checkbox Group</h3>
<ComponentExample code={groupCode} controlled>
  <Checkbox.Group
    legend="Email preferences"
    description="Choose how you'd like to receive updates"
    bind:value={groupPrefs}
  >
    <Checkbox.Item value="email" label="Email notifications" />
    <Checkbox.Item value="sms" label="SMS notifications" />
    <Checkbox.Item value="push" label="Push notifications" />
  </Checkbox.Group>
</ComponentExample>

<h3>Checkbox Group with Error</h3>
<ComponentExample code={groupErrorCode} controlled>
  <Checkbox.Group
    legend="Required preferences"
    error="Please select at least one notification method"
    value={[]}
    onValueChange={() => {}}
  >
    <Checkbox.Item value="email" label="Email" variant="error" />
    <Checkbox.Item value="sms" label="SMS" variant="error" />
  </Checkbox.Group>
</ComponentExample>

<h3>Checkbox Card</h3>
<ComponentExample code={cardCode} controlled>
  <Checkbox.Group legend="Where should this profile scan?" appearance="card" bind:value={cardPrefs}>
    <Checkbox.Item
      value="gateway"
      label="Web traffic"
      description="Uploads and downloads through Gateway HTTP policies."
    />
    <Checkbox.Item
      value="ai"
      label="AI prompts"
      description="Prompts sent to AI apps, and the responses they return."
    />
    <Checkbox.Item
      value="casb"
      label="SaaS and cloud storage"
      description="Files stored in connected apps and cloud accounts."
    />
    <Checkbox.Item
      value="email"
      label="Outbound email"
      description="Email leaving your organization."
    />
  </Checkbox.Group>
</ComponentExample>

<h3>Checkbox Card (Horizontal)</h3>
<ComponentExample code={cardHorizontalCode} controlled>
  <Checkbox.Group
    legend="Where should this profile scan?"
    appearance="card"
    orientation="horizontal"
    bind:value={cardHorizontalPrefs}
  >
    <Checkbox.Item
      value="gateway"
      label="Web traffic"
      description="Uploads and downloads through Gateway HTTP policies."
    />
    <Checkbox.Item
      value="ai"
      label="AI prompts"
      description="Prompts sent to AI apps, and the responses they return."
    />
    <Checkbox.Item
      value="casb"
      label="SaaS and cloud storage"
      description="Files stored in connected apps and cloud accounts."
    />
    <Checkbox.Item
      value="email"
      label="Outbound email"
      description="Email leaving your organization."
    />
  </Checkbox.Group>
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<ComponentExample code={srOnlyCode} controlled>
  <Checkbox.Group bind:value={srOnlyPrefs}>
    <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
    <Checkbox.Item value="email" label="Email notifications" />
    <Checkbox.Item value="sms" label="SMS notifications" />
    <Checkbox.Item value="push" label="Push notifications" />
  </Checkbox.Group>
</ComponentExample>

<h3>Custom Legend Styling</h3>
<ComponentExample code={customLegendCode} controlled>
  <Checkbox.Group bind:value={customLegendPrefs}>
    <Checkbox.Legend class="text-sm font-normal text-kumo-subtle">Notification preferences</Checkbox.Legend>
    <Checkbox.Item value="email" label="Email notifications" />
    <Checkbox.Item value="sms" label="SMS notifications" />
    <Checkbox.Item value="push" label="Push notifications" />
  </Checkbox.Group>
</ComponentExample>

<h2>API Reference</h2>

<h3>Checkbox</h3>
<p>Single checkbox component with built-in label and horizontal layout.</p>
<PropsTable component="Checkbox" />

<h3>Checkbox.Group</h3>
<p>Wrapper for multiple checkboxes with legend, description, and error support.</p>
<PropsTable component="Checkbox.Group" />

<h3>Checkbox.Legend</h3>
<p>
  Composable legend sub-component for Checkbox.Group. Accepts <code>class</code>
  for full styling control (e.g. <code>class="sr-only"</code> to visually hide).
  Use instead of the <code>legend</code> string prop when you need custom legend
  styling.
</p>
<PropsTable component="Checkbox.Legend" />

<h3>Checkbox.Item</h3>
<p>Individual checkbox within Checkbox.Group.</p>
<PropsTable component="Checkbox.Item" />

<h2>Accessibility</h2>

<h3>Label Requirement</h3>
<p>
  Single checkboxes require a <code>label</code> prop or <code>aria-label</code>
  for accessibility. Missing labels trigger console warnings in development.
</p>

<h3>Keyboard Navigation</h3>
<p>
  <kbd class="rounded bg-kumo-control px-1.5 py-0.5">Space</kbd> toggles the
  checkbox. <kbd class="rounded bg-kumo-control px-1.5 py-0.5">Tab</kbd> moves
  focus between checkboxes.
</p>

<h3>Screen Readers</h3>
<p>
  Checkbox.Group uses semantic <code>fieldset</code> and <code>legend</code>
  elements for proper grouping announcement.
</p>
