<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import RadioBasic from './demos/radio/Basic.svelte';
  import RadioDefault from './demos/radio/Default.svelte';
  import RadioHorizontal from './demos/radio/Horizontal.svelte';
  import RadioSegmented from './demos/radio/Segmented.svelte';
  import RadioDefaultAndSegmented from './demos/radio/DefaultAndSegmented.svelte';
  import RadioDisabledSegmented from './demos/radio/DisabledSegmented.svelte';
  import RadioCustomLegend from './demos/radio/CustomLegend.svelte';
  import RadioLongLabels from './demos/radio/LongLabels.svelte';
  import RadioWithDescription from './demos/radio/WithDescription.svelte';
  import RadioControlPosition from './demos/radio/ControlPosition.svelte';
  import RadioCard from './demos/radio/Card.svelte';
  import RadioCardControlLeft from './demos/radio/CardControlLeft.svelte';
  import RadioRichLabel from './demos/radio/RichLabel.svelte';
  import RadioHorizontalCard from './demos/radio/HorizontalCard.svelte';
  import RadioWithError from './demos/radio/WithError.svelte';
  import RadioDisabled from './demos/radio/Disabled.svelte';
  import RadioSrOnly from './demos/radio/SrOnly.svelte';
  import RadioCustomLegendStyling from './demos/radio/CustomLegendStyling.svelte';
  import RadioTypedValues from './demos/radio/TypedValues.svelte';
  import basicCode from './demos/radio/Basic.svelte?raw';
  import defaultCode from './demos/radio/Default.svelte?raw';
  import horizontalCode from './demos/radio/Horizontal.svelte?raw';
  import segmentedCode from './demos/radio/Segmented.svelte?raw';
  import defaultAndSegmentedCode from './demos/radio/DefaultAndSegmented.svelte?raw';
  import disabledSegmentedCode from './demos/radio/DisabledSegmented.svelte?raw';
  import customLegendCode from './demos/radio/CustomLegend.svelte?raw';
  import longLabelsCode from './demos/radio/LongLabels.svelte?raw';
  import withDescriptionCode from './demos/radio/WithDescription.svelte?raw';
  import controlPositionCode from './demos/radio/ControlPosition.svelte?raw';
  import cardCode from './demos/radio/Card.svelte?raw';
  import cardControlLeftCode from './demos/radio/CardControlLeft.svelte?raw';
  import richLabelCode from './demos/radio/RichLabel.svelte?raw';
  import horizontalCardCode from './demos/radio/HorizontalCard.svelte?raw';
  import withErrorCode from './demos/radio/WithError.svelte?raw';
  import disabledCode from './demos/radio/Disabled.svelte?raw';
  import srOnlyCode from './demos/radio/SrOnly.svelte?raw';
  import customLegendStylingCode from './demos/radio/CustomLegendStyling.svelte?raw';
  import typedValuesCode from './demos/radio/TypedValues.svelte?raw';

  const installationCode = `import { Radio } from "@dxd/kumo";`;
  const granularCode = `import { Radio } from "@dxd/kumo/components/radio";`;

  const usageCode = `<script>
  import { Radio } from "@dxd/kumo";
  let value = $state("email");
<\/script>

<Radio.Group legend="Notification preference" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
  <Radio.Item label="Push notification" value="push" />
</Radio.Group>`;
</script>

<h1 id="radio">Radio</h1>

<p>
  Radio groups let users select a single option from a set of mutually exclusive
  choices. Each option is built on a <code>role</code> control, grouped inside a
  semantic <code>fieldset</code> with an associated <code>legend</code> so the
  group has an accessible name.
</p>

<ComponentExample code={basicCode} controlled>
  <RadioBasic />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={installationCode} />

<h3>Granular</h3>
<Snippet code={granularCode} />

<h2>Usage</h2>

<p>Radio groups support three appearances:</p>
<ul>
  <li><strong>Default</strong> — vertical list with labels next to each radio.</li>
  <li><strong>Segmented</strong> — compact side-by-side buttons for short, mutually exclusive options.</li>
  <li><strong>Card</strong> — card-style options with labels, descriptions, and selection highlighting.</li>
</ul>

<h2>Examples</h2>

<h3>Default (Vertical)</h3>
<p>Radio groups display vertically by default. Each radio has a label displayed to its right.</p>
<ComponentExample code={defaultCode} controlled>
  <RadioDefault />
</ComponentExample>

<h3>Horizontal</h3>
<p>Use <code>orientation="horizontal"</code> for inline layouts. Items wrap when there isn't enough space.</p>
<ComponentExample code={horizontalCode} controlled>
  <RadioHorizontal />
</ComponentExample>

<h3>Segmented</h3>
<p>Use <code>appearance="segmented"</code> for inline, compact options. Items do not wrap, so architect accordingly.</p>
<ComponentExample code={segmentedCode} controlled>
  <RadioSegmented />
</ComponentExample>

<h4>Should this be segmented?</h4>
<p>
  Use the segmented appearance only when the group is small, labels are short,
  and the control fits on one line. Use the default appearance for longer labels,
  descriptive choices, large option sets, or narrow layouts.
</p>
<p>
  Use the <a href="#tabs">Tabs</a> component when selection changes which content
  panel is displayed.
</p>

<h3>Default and segmented</h3>
<p>The appearance changes presentation only. Both examples represent the same mutually exclusive values.</p>
<ComponentExample code={defaultAndSegmentedCode} controlled>
  <RadioDefaultAndSegmented />
</ComponentExample>

<h3>Disabled segmented controls</h3>
<p>Segmented groups support disabling the whole group or an individual option.</p>
<ComponentExample code={disabledSegmentedCode} controlled>
  <RadioDisabledSegmented />
</ComponentExample>

<h3>Segmented with a custom legend</h3>
<p><code>Radio.Legend</code> remains outside the segmented surface and provides the group's accessible name.</p>
<ComponentExample code={customLegendCode} controlled>
  <RadioCustomLegend />
</ComponentExample>

<h3>Long labels and narrow layouts</h3>
<p>Segmented controls keep their intrinsic width and do not wrap, shrink, or truncate their items. Choose the default appearance when translated labels or a narrow container prevent the group from fitting on one line.</p>
<ComponentExample code={longLabelsCode} controlled>
  <RadioLongLabels />
</ComponentExample>

<h3>With Description</h3>
<p>Add helper text below the radio items using the <code>description</code> prop.</p>
<ComponentExample code={withDescriptionCode} controlled>
  <RadioWithDescription />
</ComponentExample>

<h3>Control Position</h3>
<p>Use <code>controlPosition="end"</code> to place labels before radio buttons.</p>
<ComponentExample code={controlPositionCode} controlled>
  <RadioControlPosition />
</ComponentExample>

<h3>Radio Card</h3>
<p>Use <code>appearance="card"</code> on the group to display each option as a selectable row of a single card, separated by dividers. Combine with the <code>description</code> prop on each item for richer content.</p>
<ComponentExample code={cardCode} controlled>
  <RadioCard />
</ComponentExample>

<h3>Radio Card (Control on the Left)</h3>
<p>Use <code>controlPosition="start"</code> on a card radio group to place the radio control on the left of the label and description.</p>
<ComponentExample code={cardControlLeftCode} controlled>
  <RadioCardControlLeft />
</ComponentExample>

<h3>Rich Label Content</h3>
<p>The <code>label</code> prop on <code>Radio.Item</code> accepts a snippet, so you can embed icons, badges, or other markup alongside the text.</p>
<ComponentExample code={richLabelCode} controlled>
  <RadioRichLabel />
</ComponentExample>

<h3>Radio Card (Horizontal)</h3>
<p>Combine <code>appearance="card"</code> with <code>orientation="horizontal"</code> to lay the options out in two columns within the same card.</p>
<ComponentExample code={horizontalCardCode} controlled>
  <RadioHorizontalCard />
</ComponentExample>

<h3>With Error</h3>
<p>Show validation errors at the group level using the <code>error</code> prop.</p>
<ComponentExample code={withErrorCode} controlled>
  <RadioWithError />
</ComponentExample>

<h3>Disabled</h3>
<p>Disable the entire group or individual items.</p>
<ComponentExample code={disabledCode} controlled>
  <RadioDisabled />
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<p>Use <code>Radio.Legend</code> with <code>class="sr-only"</code> to keep the legend accessible to screen readers while hiding it visually. This is useful when the radio group is already labeled by a parent <code>Field</code> or heading, and showing the legend would create a redundant label.</p>
<ComponentExample code={srOnlyCode} controlled>
  <RadioSrOnly />
</ComponentExample>

<h3>Custom Legend Styling</h3>
<p><code>Radio.Legend</code> accepts <code>class</code> for full control over legend presentation. Use it instead of the <code>legend</code> string prop when you need custom typography, colors, or layout.</p>
<ComponentExample code={customLegendStylingCode} controlled>
  <RadioCustomLegendStyling />
</ComponentExample>

<h3>Typed Values</h3>
<p><code>value</code> keeps whatever type you give it. Passing a number to <code>Radio.Item</code> and <code>Radio.Group</code> gives you a number back from <code>onValueChange</code>, not a string, so you do not have to parse it. The reference implementation needs a TypeScript type parameter for this; Svelte has no generics, and the component round-trips the original value for you.</p>
<ComponentExample code={typedValuesCode} controlled>
  <RadioTypedValues />
</ComponentExample>

<h2>API Reference</h2>

<h3>Radio.Group</h3>
<PropsTable component="Radio.Group" />
<h3>Radio.Legend</h3>
<PropsTable component="Radio.Legend" />
<h3>Radio.Item</h3>
<PropsTable component="Radio.Item" />

<h2>Accessibility</h2>

<h3>Semantic HTML</h3>
<p>
  Radio uses a semantic <code>fieldset</code> and <code>legend</code> so the
  group has an accessible name. Each individual option is a
  <code>role="radio"</code> button, improving compatibility with assistive
  technologies. When relying on the component for visual representation, use the
  <code>sr-only</code> class on <code>Radio.Legend</code> to visually hide the
  label while keeping it available to screen readers.
</p>

<h3>Keyboard Navigation</h3>
<p>
  Radio groups support arrow-key navigation within the group. Focus moves between
  items with <code>ArrowLeft</code>/<code>ArrowRight</code> (or
  <code>ArrowUp</code>/<code>ArrowDown</code> in vertical orientation), and
  <code>Space</code> toggles the selection.
</p>

<h3>Screen Readers</h3>
<p>
  Each radio option is announced with its label and the group's legend, providing
  full context for screen reader users. The <code>sr-only</code> class on
  <code>Radio.Legend</code> hides the legend visually while keeping it for screen
  readers.
</p>
