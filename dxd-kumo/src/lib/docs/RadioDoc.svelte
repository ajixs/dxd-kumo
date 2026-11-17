<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { Radio } from '../custom/radio-compound.js';
  import Badge from '../custom/Badge.svelte';

  // Demo state — one controlled group per upstream demo that owns a value.
  let heroValue = $state('email');
  let defaultAccount = $state('personal');
  let horizontalSize = $state('md');
  let segmentedDuration = $state('1');
  let descriptionShipping = $state('standard');
  let cardPlan = $state('free');
  let cardControlLeft = $state('free');
  let richLabelValue = $state('pro');
  let cardHorizontalValue = $state('free');
  let srOnlyPaths = $state('all');
  let legendEmail = $state('email');
  let typedPageSize = $state(10);
  let typedTheme = $state('system');

  const installationCode = `import { Radio } from "@dxd/kumo";`;
  const granularCode = `import { Radio } from "@dxd/kumo/components/radio";`;

  const basicCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("email");
<\/script>

<Radio.Group legend="Notification preference" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
  <Radio.Item label="Push notification" value="push" />
</Radio.Group>`;

  const usageCode = `<script>
  import { Radio } from "@dxd/kumo";
  let value = $state("email");
<\/script>

<Radio.Group legend="Notification preference" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
  <Radio.Item label="Push notification" value="push" />
</Radio.Group>`;

  const defaultCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("personal");
<\/script>

<Radio.Group legend="Account type" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item label="Personal" value="personal" />
  <Radio.Item label="Business" value="business" />
  <Radio.Item label="Enterprise" value="enterprise" />
</Radio.Group>`;

  const horizontalCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("md");
<\/script>

<Radio.Group
  legend="Size"
  orientation="horizontal"
  value={value}
  onValueChange={(v) => (value = v)}
>
  <Radio.Item label="Small" value="sm" size="sm" />
  <Radio.Item label="Medium" value="md" size="base" />
  <Radio.Item label="Large" value="lg" size="lg" />
</Radio.Group>`;

  const segmentedCode = `<script>
  import { Radio } from "@dxd/kumo";

  let duration = $state("1");
<\/script>

<Radio.Group
  appearance="segmented"
  legend="Duration preset"
  value={duration}
  onValueChange={(v) => (duration = v)}
>
  <Radio.Item label="1h" value="1" />
  <Radio.Item label="12h" value="12" />
  <Radio.Item label="24h" value="24" />
</Radio.Group>`;

  const defaultAndSegmentedCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<div class="flex flex-wrap gap-8">
  <Radio.Group legend="Default appearance" orientation="horizontal" defaultValue="1">
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
  <Radio.Group appearance="segmented" legend="Segmented appearance" defaultValue="1">
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
</div>`;

  const disabledSegmentedCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<div class="flex flex-wrap gap-8">
  <Radio.Group appearance="segmented" legend="Disabled group" defaultValue="12" disabled>
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
  <Radio.Group appearance="segmented" legend="Disabled item" defaultValue="1">
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" disabled />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
</div>`;

  const customLegendCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<Radio.Group appearance="segmented" defaultValue="automatic">
  <Radio.Legend class="text-sm font-normal text-kumo-subtle">Configuration mode</Radio.Legend>
  <Radio.Item label="Automatic" value="automatic" />
  <Radio.Item label="Manual" value="manual" />
</Radio.Group>`;

  const longLabelsCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<div class="w-48 max-w-full">
  <Radio.Group appearance="segmented" legend="Processing preference" defaultValue="automatic">
    <Radio.Item label="Automatic processing" value="automatic" />
    <Radio.Item label="Manual configuration" value="manual" />
  </Radio.Group>
</div>`;

  const withDescriptionCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("standard");
<\/script>

<Radio.Group
  legend="Shipping method"
  description="Choose how you'd like to receive your order"
  value={value}
  onValueChange={(v) => (value = v)}
>
  <Radio.Item label="Standard (5-7 days)" value="standard" />
  <Radio.Item label="Express (2-3 days)" value="express" />
  <Radio.Item label="Overnight" value="overnight" />
</Radio.Group>`;

  const controlPositionCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<Radio.Group legend="Preferences" controlPosition="end" defaultValue="a">
  <Radio.Item label="Label before radio" value="a" />
  <Radio.Item label="Another option" value="b" />
</Radio.Group>`;

  const cardCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("free");
<\/script>

<Radio.Group legend="Choose a plan" appearance="card" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item
    label="Free"
    description="For personal or hobby projects that aren't business-critical."
    value="free"
  />
  <Radio.Item
    label="Pro"
    description="For professional websites that aren't business-critical."
    value="pro"
  />
  <Radio.Item label="Business" description="For small businesses operating online." value="business" />
  <Radio.Item
    label="Contract"
    description="For mission-critical applications that are core to your business."
    value="contract"
  />
</Radio.Group>`;

  const cardControlLeftCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("free");
<\/script>

<Radio.Group
  legend="Choose a plan"
  appearance="card"
  controlPosition="start"
  value={value}
  onValueChange={(v) => (value = v)}
>
  <Radio.Item
    label="Free"
    description="For personal or hobby projects that aren't business-critical."
    value="free"
  />
  <Radio.Item
    label="Pro"
    description="For professional websites that aren't business-critical."
    value="pro"
  />
</Radio.Group>`;

  const richLabelCode = `<script>
  import { Badge, Radio } from "@dxd/kumo";

  let value = $state("free");
<\/script>

<Radio.Group legend="Choose a plan" appearance="card" value={value} onValueChange={(v) => (value = v)}>
  <Radio.Item description="For personal or hobby projects." value="free">
    {#snippet label()}
      <span class="flex items-center gap-2">Free <Badge variant="neutral">$0</Badge></span>
    {/snippet}
  </Radio.Item>
</Radio.Group>`;

  const horizontalCardCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("free");
<\/script>

<Radio.Group
  legend="Choose a plan"
  appearance="card"
  orientation="horizontal"
  value={value}
  onValueChange={(v) => (value = v)}
>
  <Radio.Item label="Free" description="For personal or hobby projects that aren't business-critical." value="free" />
  <Radio.Item label="Pro" description="For professional websites that aren't business-critical." value="pro" />
  <Radio.Item label="Business" description="For small businesses operating online." value="business" />
  <Radio.Item label="Contract" description="For mission-critical applications that are core to your business." value="contract" />
</Radio.Group>`;

  const withErrorCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<Radio.Group legend="Payment method" error="Please select a payment method to continue">
  <Radio.Item label="Credit Card" value="card" variant="error" />
  <Radio.Item label="PayPal" value="paypal" variant="error" />
</Radio.Group>`;

  const disabledCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<Radio.Group legend="Disabled group" disabled defaultValue="a">
  <Radio.Item label="Option A" value="a" />
  <Radio.Item label="Option B" value="b" />
</Radio.Group>`;

  const srOnlyCode = `<script>
  import { Radio } from "@dxd/kumo";
<\/script>

<Radio.Group defaultValue="all">
  <Radio.Legend class="sr-only">Paths</Radio.Legend>
  <Radio.Item label="Allow all paths" value="all" />
  <Radio.Item label="Restrict to specific paths" value="specific" />
</Radio.Group>`;

  const customLegendStylingCode = `<script>
  import { Radio } from "@dxd/kumo";

  let value = $state("email");
<\/script>

<Radio.Group value={value} onValueChange={(v) => (value = v)}>
  <Radio.Legend class="text-sm font-normal text-kumo-subtle">Notification preference</Radio.Legend>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
  <Radio.Item label="Push notification" value="push" />
</Radio.Group>`;

  const typedValuesCode = `<script>
  import { Radio } from "@dxd/kumo";

  let pageSize = $state(10);
<\/script>

<Radio.Group legend="Items per page" value={pageSize} onValueChange={(v) => (pageSize = v)}>
  <Radio.Item label="10" value={10} />
  <Radio.Item label="25" value={25} />
  <Radio.Item label="50" value={50} />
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
  <Radio.Group
    legend="Notification preference"
    value={heroValue}
    onValueChange={(v) => (heroValue = v)}
  >
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
    <Radio.Item label="Push notification" value="push" />
  </Radio.Group>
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
  <Radio.Group legend="Account type" value={defaultAccount} onValueChange={(v) => (defaultAccount = v)}>
    <Radio.Item label="Personal" value="personal" />
    <Radio.Item label="Business" value="business" />
    <Radio.Item label="Enterprise" value="enterprise" />
  </Radio.Group>
</ComponentExample>

<h3>Horizontal</h3>
<p>Use <code>orientation="horizontal"</code> for inline layouts. Items wrap when there isn't enough space.</p>
<ComponentExample code={horizontalCode} controlled>
  <Radio.Group
    legend="Size"
    orientation="horizontal"
    value={horizontalSize}
    onValueChange={(v) => (horizontalSize = v)}
  >
    <Radio.Item label="Small" value="sm" />
    <Radio.Item label="Medium" value="md" />
    <Radio.Item label="Large" value="lg" />
  </Radio.Group>
</ComponentExample>

<h3>Segmented</h3>
<p>Use <code>appearance="segmented"</code> for inline, compact options. Items do not wrap, so architect accordingly.</p>
<ComponentExample code={segmentedCode} controlled>
  <Radio.Group
    appearance="segmented"
    legend="Duration preset"
    value={segmentedDuration}
    onValueChange={(v) => (segmentedDuration = v)}
  >
    <Radio.Item label="1h" value="1" />
    <Radio.Item label="12h" value="12" />
    <Radio.Item label="24h" value="24" />
  </Radio.Group>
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
  <div class="flex flex-wrap gap-8">
    <Radio.Group legend="Default appearance" orientation="horizontal" defaultValue="1">
      <Radio.Item label="1h" value="1" />
      <Radio.Item label="12h" value="12" />
      <Radio.Item label="24h" value="24" />
    </Radio.Group>
    <Radio.Group appearance="segmented" legend="Segmented appearance" defaultValue="1">
      <Radio.Item label="1h" value="1" />
      <Radio.Item label="12h" value="12" />
      <Radio.Item label="24h" value="24" />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>Disabled segmented controls</h3>
<p>Segmented groups support disabling the whole group or an individual option.</p>
<ComponentExample code={disabledSegmentedCode} controlled>
  <div class="flex flex-wrap gap-8">
    <Radio.Group appearance="segmented" legend="Disabled group" defaultValue="12" disabled>
      <Radio.Item label="1h" value="1" />
      <Radio.Item label="12h" value="12" />
      <Radio.Item label="24h" value="24" />
    </Radio.Group>
    <Radio.Group appearance="segmented" legend="Disabled item" defaultValue="1">
      <Radio.Item label="1h" value="1" />
      <Radio.Item label="12h" value="12" disabled />
      <Radio.Item label="24h" value="24" />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>Segmented with a custom legend</h3>
<p><code>Radio.Legend</code> remains outside the segmented surface and provides the group's accessible name.</p>
<ComponentExample code={customLegendCode} controlled>
  <Radio.Group appearance="segmented" defaultValue="automatic">
    <Radio.Legend class="text-sm font-normal text-kumo-subtle">Configuration mode</Radio.Legend>
    <Radio.Item label="Automatic" value="automatic" />
    <Radio.Item label="Manual" value="manual" />
  </Radio.Group>
</ComponentExample>

<h3>Long labels and narrow layouts</h3>
<p>Segmented controls keep their intrinsic width and do not wrap, shrink, or truncate their items. Choose the default appearance when translated labels or a narrow container prevent the group from fitting on one line.</p>
<ComponentExample code={longLabelsCode} controlled>
  <div class="w-48 max-w-full">
    <Radio.Group appearance="segmented" legend="Processing preference" defaultValue="automatic">
      <Radio.Item label="Automatic processing" value="automatic" />
      <Radio.Item label="Manual configuration" value="manual" />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>With Description</h3>
<p>Add helper text below the radio items using the <code>description</code> prop.</p>
<ComponentExample code={withDescriptionCode} controlled>
  <Radio.Group
    legend="Shipping method"
    description="Choose how you'd like to receive your order"
    value={descriptionShipping}
    onValueChange={(v) => (descriptionShipping = v)}
  >
    <Radio.Item label="Standard (5-7 days)" value="standard" />
    <Radio.Item label="Express (2-3 days)" value="express" />
    <Radio.Item label="Overnight" value="overnight" />
  </Radio.Group>
</ComponentExample>

<h3>Control Position</h3>
<p>Use <code>controlPosition="end"</code> to place labels before radio buttons.</p>
<ComponentExample code={controlPositionCode} controlled>
  <Radio.Group legend="Preferences" controlPosition="end" defaultValue="a">
    <Radio.Item label="Label before radio" value="a" />
    <Radio.Item label="Another option" value="b" />
  </Radio.Group>
</ComponentExample>

<h3>Radio Card</h3>
<p>Use <code>appearance="card"</code> on the group to display each option as a selectable row of a single card, separated by dividers. Combine with the <code>description</code> prop on each item for richer content.</p>
<ComponentExample code={cardCode} controlled>
  <Radio.Group legend="Choose a plan" appearance="card" value={cardPlan} onValueChange={(v) => (cardPlan = v)}>
    <Radio.Item
      label="Free"
      description="For personal or hobby projects that aren't business-critical."
      value="free"
    />
    <Radio.Item
      label="Pro"
      description="For professional websites that aren't business-critical."
      value="pro"
    />
    <Radio.Item label="Business" description="For small businesses operating online." value="business" />
    <Radio.Item
      label="Contract"
      description="For mission-critical applications that are core to your business."
      value="contract"
    />
  </Radio.Group>
</ComponentExample>

<h3>Radio Card (Control on the Left)</h3>
<p>Use <code>controlPosition="start"</code> on a card radio group to place the radio control on the left of the label and description.</p>
<ComponentExample code={cardControlLeftCode} controlled>
  <Radio.Group
    legend="Choose a plan"
    appearance="card"
    controlPosition="start"
    value={cardControlLeft}
    onValueChange={(v) => (cardControlLeft = v)}
  >
    <Radio.Item
      label="Free"
      description="For personal or hobby projects that aren't business-critical."
      value="free"
    />
    <Radio.Item
      label="Pro"
      description="For professional websites that aren't business-critical."
      value="pro"
    />
  </Radio.Group>
</ComponentExample>

<h3>Rich Label Content</h3>
<p>The <code>label</code> prop on <code>Radio.Item</code> accepts a snippet, so you can embed icons, badges, or other markup alongside the text.</p>
<ComponentExample code={richLabelCode} controlled>
  <Radio.Group legend="Choose a plan" appearance="card" value={richLabelValue} onValueChange={(v) => (richLabelValue = v)}>
    <Radio.Item description="For personal or hobby projects." value="free">
      {#snippet label()}
        <span class="flex items-center gap-2">Free <Badge variant="neutral">$0</Badge></span>
      {/snippet}
    </Radio.Item>
    <Radio.Item description="For professional websites." value="pro">
      {#snippet label()}
        <span class="flex items-center gap-2">Pro <Badge variant="primary">Popular</Badge></span>
      {/snippet}
    </Radio.Item>
  </Radio.Group>
</ComponentExample>

<h3>Radio Card (Horizontal)</h3>
<p>Combine <code>appearance="card"</code> with <code>orientation="horizontal"</code> to lay the options out in two columns within the same card.</p>
<ComponentExample code={horizontalCardCode} controlled>
  <Radio.Group
    legend="Choose a plan"
    appearance="card"
    orientation="horizontal"
    value={cardHorizontalValue}
    onValueChange={(v) => (cardHorizontalValue = v)}
  >
    <Radio.Item
      label="Free"
      description="For personal or hobby projects that aren't business-critical."
      value="free"
    />
    <Radio.Item
      label="Pro"
      description="For professional websites that aren't business-critical."
      value="pro"
    />
    <Radio.Item label="Business" description="For small businesses operating online." value="business" />
    <Radio.Item
      label="Contract"
      description="For mission-critical applications that are core to your business."
      value="contract"
    />
  </Radio.Group>
</ComponentExample>

<h3>With Error</h3>
<p>Show validation errors at the group level using the <code>error</code> prop.</p>
<ComponentExample code={withErrorCode} controlled>
  <div class="grid grid-cols-2 gap-6">
    <Radio.Group legend="Payment method" error="Please select a payment method to continue">
      <Radio.Item label="Credit Card" value="card" variant="error" />
      <Radio.Item label="PayPal" value="paypal" variant="error" />
    </Radio.Group>
    <Radio.Group legend="Payment method" appearance="card" error="Please select a payment method to continue">
      <Radio.Item
        label="Credit Card"
        description="Pay with Visa, Mastercard, American Express, or Elo."
        value="card"
        variant="error"
      />
      <Radio.Item
        label="PayPal"
        description="Pay with your PayPal account."
        value="paypal"
        variant="error"
      />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>Disabled</h3>
<p>Disable the entire group or individual items.</p>
<ComponentExample code={disabledCode} controlled>
  <div class="grid grid-cols-2 gap-6">
    <Radio.Group legend="Disabled group" disabled defaultValue="a">
      <Radio.Item label="Option A" value="a" />
      <Radio.Item label="Option B" value="b" />
    </Radio.Group>
    <Radio.Group legend="Individual disabled" defaultValue="available">
      <Radio.Item label="Available" value="available" />
      <Radio.Item label="Unavailable" value="unavailable" disabled />
    </Radio.Group>
    <Radio.Group legend="Disabled card group" appearance="card" disabled defaultValue="a">
      <Radio.Item label="Option A" description="This option is disabled." value="a" />
      <Radio.Item label="Option B" description="This option is disabled." value="b" />
    </Radio.Group>
    <Radio.Group legend="Individual disabled card" appearance="card" defaultValue="available">
      <Radio.Item label="Available" description="This option can be selected." value="available" />
      <Radio.Item
        label="Unavailable"
        description="This option is not available."
        value="unavailable"
        disabled
      />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<p>Use <code>Radio.Legend</code> with <code>class="sr-only"</code> to keep the legend accessible to screen readers while hiding it visually. This is useful when the radio group is already labeled by a parent <code>Field</code> or heading, and showing the legend would create a redundant label.</p>
<ComponentExample code={srOnlyCode} controlled>
  <Radio.Group value={srOnlyPaths} onValueChange={(v) => (srOnlyPaths = v)}>
    <Radio.Legend class="sr-only">Paths</Radio.Legend>
    <Radio.Item label="Allow all paths" value="all" />
    <Radio.Item label="Restrict to specific paths" value="specific" />
  </Radio.Group>
</ComponentExample>

<h3>Custom Legend Styling</h3>
<p><code>Radio.Legend</code> accepts <code>class</code> for full control over legend presentation. Use it instead of the <code>legend</code> string prop when you need custom typography, colors, or layout.</p>
<ComponentExample code={customLegendStylingCode} controlled>
  <Radio.Group value={legendEmail} onValueChange={(v) => (legendEmail = v)}>
    <Radio.Legend class="text-sm font-normal text-kumo-subtle">Notification preference</Radio.Legend>
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
    <Radio.Item label="Push notification" value="push" />
  </Radio.Group>
</ComponentExample>

<h3>Typed Values</h3>
<p><code>value</code> keeps whatever type you give it. Passing a number to <code>Radio.Item</code> and <code>Radio.Group</code> gives you a number back from <code>onValueChange</code>, not a string, so you do not have to parse it. The reference implementation needs a TypeScript type parameter for this; Svelte has no generics, and the component round-trips the original value for you.</p>
<ComponentExample code={typedValuesCode} controlled>
  <div class="grid grid-cols-2 gap-6">
    <Radio.Group legend="Items per page" value={typedPageSize} onValueChange={(v) => (typedPageSize = v)}>
      <Radio.Item label="10" value={10} />
      <Radio.Item label="25" value={25} />
      <Radio.Item label="50" value={50} />
    </Radio.Group>
    <Radio.Group legend="Theme" value={typedTheme} onValueChange={(v) => (typedTheme = v)}>
      <Radio.Item label="Light" value="light" />
      <Radio.Item label="Dark" value="dark" />
      <Radio.Item label="System" value="system" />
    </Radio.Group>
  </div>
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
