<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import CheckboxUsage from './demos/checkbox/Usage.svelte';
  import CheckboxDefault from './demos/checkbox/Default.svelte';
  import CheckboxChecked from './demos/checkbox/Checked.svelte';
  import CheckboxIndeterminate from './demos/checkbox/Indeterminate.svelte';
  import CheckboxLabelFirst from './demos/checkbox/LabelFirst.svelte';
  import CheckboxDisabled from './demos/checkbox/Disabled.svelte';
  import CheckboxError from './demos/checkbox/Error.svelte';
  import CheckboxGroup from './demos/checkbox/Group.svelte';
  import CheckboxGroupError from './demos/checkbox/GroupError.svelte';
  import CheckboxCard from './demos/checkbox/Card.svelte';
  import CheckboxCardHorizontal from './demos/checkbox/CardHorizontal.svelte';
  import CheckboxSrOnly from './demos/checkbox/SrOnly.svelte';
  import CheckboxCustomLegend from './demos/checkbox/CustomLegend.svelte';
  import usageCode from './demos/checkbox/Usage.svelte?raw';
  import defaultCode from './demos/checkbox/Default.svelte?raw';
  import checkedCode from './demos/checkbox/Checked.svelte?raw';
  import indeterminateCode from './demos/checkbox/Indeterminate.svelte?raw';
  import labelFirstCode from './demos/checkbox/LabelFirst.svelte?raw';
  import disabledCode from './demos/checkbox/Disabled.svelte?raw';
  import errorCode from './demos/checkbox/Error.svelte?raw';
  import groupCode from './demos/checkbox/Group.svelte?raw';
  import groupErrorCode from './demos/checkbox/GroupError.svelte?raw';
  import cardCode from './demos/checkbox/Card.svelte?raw';
  import cardHorizontalCode from './demos/checkbox/CardHorizontal.svelte?raw';
  import srOnlyCode from './demos/checkbox/SrOnly.svelte?raw';
  import customLegendCode from './demos/checkbox/CustomLegend.svelte?raw';

  const installationCode = `import { Checkbox } from "@dxd/kumo";`;
  const granularCode = `import { Checkbox } from "@dxd/kumo/components/checkbox";`;
</script>

<h1 id="checkbox">Checkbox</h1>

<ComponentExample code={usageCode} controlled>
  <CheckboxUsage />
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
  <CheckboxDefault />
</ComponentExample>

<h3>Checked</h3>
<ComponentExample code={checkedCode} controlled>
  <CheckboxChecked />
</ComponentExample>

<h3>Indeterminate</h3>
<p>Used for "select all" patterns when some but not all items are selected.</p>
<ComponentExample code={indeterminateCode} controlled>
  <CheckboxIndeterminate />
</ComponentExample>

<h3>Label First Layout</h3>
<p>Use <code>controlFirst={false}</code> to place the label before the checkbox.</p>
<ComponentExample code={labelFirstCode} controlled>
  <CheckboxLabelFirst />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode} controlled>
  <CheckboxDisabled />
</ComponentExample>

<h3>Error</h3>
<p>
  Error variant provides visual styling (red ring). For error messages, use
  Checkbox.Group.
</p>
<ComponentExample code={errorCode} controlled>
  <CheckboxError />
</ComponentExample>

<h3>Checkbox Group</h3>
<p>
  Group multiple checkboxes with a legend, description, and shared error
  messages. Uses Checkbox.Group and Checkbox.Item.
</p>
<ComponentExample code={groupCode} controlled>
  <CheckboxGroup />
</ComponentExample>

<h3>Checkbox Group with Error</h3>
<p>
  Show validation errors at the group level. Error replaces description when
  present.
</p>
<ComponentExample code={groupErrorCode} controlled>
  <CheckboxGroupError />
</ComponentExample>

<h3>Checkbox Card</h3>
<p>
  Use <code>appearance="card"</code> on the group to display each option as a
  selectable row of a single card, separated by dividers. Combine with the
  <code>description</code> prop on each item for richer content. Card items place
  the checkbox after the label unless <code>controlFirst</code> is set.
</p>
<ComponentExample code={cardCode} controlled>
  <CheckboxCard />
</ComponentExample>

<h3>Checkbox Card (Horizontal)</h3>
<p>
  Combine <code>appearance="card"</code> with <code>orientation="horizontal"</code>
  to lay the options out in two columns within the same card.
</p>
<ComponentExample code={cardHorizontalCode} controlled>
  <CheckboxCardHorizontal />
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<p>
  Use <code>Checkbox.Legend</code> with <code>class="sr-only"</code> to keep the
  legend accessible to screen readers while hiding it visually. This is useful
  when the group is already labeled by a parent <code>Field</code> or heading, and
  showing the legend would create a redundant label.
</p>
<ComponentExample code={srOnlyCode} controlled>
  <CheckboxSrOnly />
</ComponentExample>

<h3>Custom Legend Styling</h3>
<p>
  <code>Checkbox.Legend</code> accepts <code>class</code> for full control over
  legend presentation. Use it instead of the <code>legend</code> string prop when
  you need custom typography, colors, or layout.
</p>
<ComponentExample code={customLegendCode} controlled>
  <CheckboxCustomLegend />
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
