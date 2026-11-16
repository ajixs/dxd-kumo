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
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="Accept terms" />`;

  const defaultCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="Enable notifications" />`;

  const checkedCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="I agree" defaultChecked />`;

  const indeterminateCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="Select all" indeterminate />`;

  const labelFirstCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="Remember me" controlFirst={false} />`;

  const disabledCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="Disabled option" disabled />`;

  const errorCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox label="Invalid option" variant="error" />`;

  const groupCode = `<script>
  import { Checkbox } from '@dxd/kumo';

  let preferences = $state(['email']);
<\/script>

<Checkbox.Group
  legend="Email preferences"
  description="Choose how you'd like to receive updates"
  bind:value={preferences}
>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
  <Checkbox.Item value="push" label="Push notifications" />
</Checkbox.Group>`;

  const groupErrorCode = `<script>
  import { Checkbox } from '@dxd/kumo';
<\/script>

<Checkbox.Group
  legend="Required preferences"
  error="Please select at least one notification method"
  value={[]}
>
  <Checkbox.Item value="email" label="Email" variant="error" />
  <Checkbox.Item value="sms" label="SMS" variant="error" />
</Checkbox.Group>`;

  const cardCode = `<script>
  import { Checkbox } from '@dxd/kumo';

  let scanTargets = $state(['gateway']);
<\/script>

<Checkbox.Group
  legend="Where should this profile scan?"
  appearance="card"
  bind:value={scanTargets}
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
</Checkbox.Group>`;

  const cardHorizontalCode = `<script>
  import { Checkbox } from '@dxd/kumo';

  let scanTargets = $state(['gateway']);
<\/script>

<Checkbox.Group
  legend="Where should this profile scan?"
  appearance="card"
  orientation="horizontal"
  bind:value={scanTargets}
>
  <Checkbox.Item value="gateway" label="Web traffic" description="Uploads and downloads through Gateway HTTP policies." />
  <Checkbox.Item value="ai" label="AI prompts" description="Prompts sent to AI apps, and the responses they return." />
  <Checkbox.Item value="casb" label="SaaS and cloud storage" description="Files stored in connected apps and cloud accounts." />
  <Checkbox.Item value="email" label="Outbound email" description="Email leaving your organization." />
</Checkbox.Group>`;

  const srOnlyCode = `<script>
  import { Checkbox } from '@dxd/kumo';

  let preferences = $state(['email']);
<\/script>

<Checkbox.Group bind:value={preferences}>
  <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
  <Checkbox.Item value="push" label="Push notifications" />
</Checkbox.Group>`;

  const customLegendCode = `<script>
  import { Checkbox } from '@dxd/kumo';

  let preferences = $state(['email']);
<\/script>

<Checkbox.Group bind:value={preferences}>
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

<h2>Examples</h2>

<h3>Default</h3>
<p>
  Checkbox with built-in label. The label automatically displays in a horizontal
  layout (checkbox before label).
</p>
<ComponentExample code={defaultCode} controlled>
  <Checkbox label="Enable notifications" bind:checked={defaultChecked} />
</ComponentExample>

<h3>Checked</h3>
<ComponentExample code={checkedCode} controlled>
  <Checkbox label="I agree" bind:checked={checkedDemo} />
</ComponentExample>

<h3>Indeterminate</h3>
<p>Used for "select all" patterns when some but not all items are selected.</p>
<ComponentExample code={indeterminateCode} controlled>
  <Checkbox label="Select all" bind:indeterminate={indeterminateDemo} />
</ComponentExample>

<h3>Label First Layout</h3>
<p>Use <code>controlFirst={false}</code> to place the label before the checkbox.</p>
<ComponentExample code={labelFirstCode} controlled>
  <Checkbox label="Remember me" controlFirst={false} bind:checked={labelFirstChecked} />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode} controlled>
  <Checkbox label="Disabled option" disabled />
</ComponentExample>

<h3>Error</h3>
<p>
  Error variant provides visual styling (red ring). For error messages, use
  Checkbox.Group.
</p>
<ComponentExample code={errorCode} controlled>
  <Checkbox label="Invalid option" variant="error" />
</ComponentExample>

<h3>Checkbox Group</h3>
<p>
  Group multiple checkboxes with a legend, description, and shared error
  messages. Uses Checkbox.Group and Checkbox.Item.
</p>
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
<p>
  Show validation errors at the group level. Error replaces description when
  present.
</p>
<ComponentExample code={groupErrorCode} controlled>
  <Checkbox.Group
    legend="Required preferences"
    error="Please select at least one notification method"
    value={[]}
  >
    <Checkbox.Item value="email" label="Email" variant="error" />
    <Checkbox.Item value="sms" label="SMS" variant="error" />
  </Checkbox.Group>
</ComponentExample>

<h3>Checkbox Card</h3>
<p>
  Use <code>appearance="card"</code> on the group to display each option as a
  selectable row of a single card, separated by dividers. Combine with the
  <code>description</code> prop on each item for richer content. Card items place
  the checkbox after the label unless <code>controlFirst</code> is set.
</p>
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
<p>
  Combine <code>appearance="card"</code> with <code>orientation="horizontal"</code>
  to lay the options out in two columns within the same card.
</p>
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
<p>
  Use <code>Checkbox.Legend</code> with <code>class="sr-only"</code> to keep the
  legend accessible to screen readers while hiding it visually. This is useful
  when the group is already labeled by a parent <code>Field</code> or heading, and
  showing the legend would create a redundant label.
</p>
<ComponentExample code={srOnlyCode} controlled>
  <Checkbox.Group bind:value={srOnlyPrefs}>
    <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
    <Checkbox.Item value="email" label="Email notifications" />
    <Checkbox.Item value="sms" label="SMS notifications" />
    <Checkbox.Item value="push" label="Push notifications" />
  </Checkbox.Group>
</ComponentExample>

<h3>Custom Legend Styling</h3>
<p>
  <code>Checkbox.Legend</code> accepts <code>class</code> for full control over
  legend presentation. Use it instead of the <code>legend</code> string prop when
  you need custom typography, colors, or layout.
</p>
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
  Checkbox.Group uses semantic <code>&lt;fieldset&gt;</code> and
  <code>&lt;legend&gt;</code> elements for proper grouping announcement.
</p>
