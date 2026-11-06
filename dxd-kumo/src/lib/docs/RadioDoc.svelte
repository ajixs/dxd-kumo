<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { Radio } from '../custom/radio-compound.js';
import Badge from '../custom/Badge.svelte';

  let defaultValue = $state('email');
  let cardValue = $state('pro');
  let configurationValue = $state('automatic');
  let typedValue = $state(25);

  const installationCode = `import { Radio } from "@dxd/kumo";`;
  const granularCode = `import { Radio } from "@dxd/kumo/components/radio";`;
  const usageCode =
`import { Radio } from "@dxd/kumo";

<Radio.Group legend="Notification preference" value={value} onValueChange={(v) => setValue(v)}>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
  <Radio.Item label="Push notification" value="push" />
</Radio.Group>`;
  const horizontalCode = `<Radio.Group legend="Choose a plan" appearance="card" orientation="horizontal">...</Radio.Group>`;
  const segmentedCode = `<Radio.Group legend="Chart refresh rate" appearance="segmented">...</Radio.Group>`;
  const defaultAndSegmentedCode = `Two groups side by side: one default, one segmented.`;
  const disabledSegmentedCode = `<Radio.Group legend="Chart refresh rate" appearance="segmented" disabled>...</Radio.Group>`;
  const customLegendCode = `<Radio.Group appearance="segmented"><Radio.Legend>...</Radio.Legend>...</Radio.Group>`;
  const longLabelsCode = `Default appearance wraps long labels automatically.`;
  const withDescriptionCode = `Appearance="card" with a description under each option.`;
  const controlPositionCode = `controlPosition="end" moves the radio after the label.`;
  const cardCode = `<Radio.Group appearance="card">...</Radio.Group>`;
  const cardControlLeftCode = `controlPosition="start" on a card.`;
  const richLabelCode = `<Radio.Item>{#snippet label()}...</Radio.Item>`;
  const horizontalCardCode = `Horizontal card layout.`;
  const withErrorCode = `error prop on the group paints a danger ring on items.`;
  const disabledCode = `disabled disables the entire group.`;
  const srOnlyCode = `Radio.Legend with class="sr-only" hides the label visually but keeps it for screen readers.`;
  const customLegendStylingCode = `Radio.Legend accepts class for custom styling.`;
  const typedValuesCode = `value and defaultValue accept any type, including numbers.`;
</script>

<h2 id="radio">Radio</h2>

<p>
  Radio groups let users select a single option from a set of mutually exclusive
  choices. Each option is built on a <code>role</code> control, grouped inside a
  semantic <code>fieldset</code> with an associated <code>legend</code> so the
  group has an accessible name.
</p>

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
<ComponentExample code={usageCode}>
  <Radio.Group legend="Notification preference" value={defaultValue} onValueChange={(v) => (defaultValue = v)}>
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
    <Radio.Item label="Push notification" value="push" />
  </Radio.Group>
</ComponentExample>

<h3>Horizontal</h3>
<ComponentExample code={horizontalCode}>
  <Radio.Group legend="Choose a plan" appearance="card" orientation="horizontal" defaultValue="free">
    <Radio.Item description="For personal or hobby projects that aren't business-critical." value="free" label="Free" />
    <Radio.Item description="For professional websites that aren't business-critical." value="pro" label="Pro" />
    <Radio.Item label="Business" description="For small businesses operating online." value="business" />
    <Radio.Item description="For mission-critical applications that are core to your business." value="contract" label="Contract" />
  </Radio.Group>
</ComponentExample>

<h3>Segmented</h3>
<ComponentExample code={segmentedCode}>
  <Radio.Group legend="Chart refresh rate" appearance="segmented" defaultValue="1h">
    <Radio.Item label="1h" value="1h" />
    <Radio.Item label="6h" value="6h" />
    <Radio.Item label="12h" value="12h" />
    <Radio.Item label="24h" value="24h" />
  </Radio.Group>
</ComponentExample>

<h3>Default and segmented</h3>
<ComponentExample code={defaultAndSegmentedCode}>
  <div>
    <Radio.Group legend="Select a time range" defaultValue="24h">
      <Radio.Item label="1h" value="1h" />
      <Radio.Item label="6h" value="6h" />
      <Radio.Item label="12h" value="12h" />
      <Radio.Item label="24h" value="24h" />
    </Radio.Group>
    <Radio.Group legend="Select a time range" appearance="segmented" defaultValue="6h">
      <Radio.Item label="1h" value="1h" />
      <Radio.Item label="6h" value="6h" />
      <Radio.Item label="12h" value="12h" />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>Disabled segmented controls</h3>
<ComponentExample code={disabledSegmentedCode}>
  <Radio.Group legend="Chart refresh rate" appearance="segmented" disabled defaultValue="12h">
    <Radio.Item label="1h" value="1h" />
    <Radio.Item label="12h" value="12h" />
    <Radio.Item label="24h" value="24h" />
  </Radio.Group>
</ComponentExample>

<h3>Segmented with a custom legend</h3>
<ComponentExample code={customLegendCode}>
  <Radio.Group appearance="segmented" value={configurationValue} onValueChange={(v) => (configurationValue = v)}>
    <Radio.Legend class="text-sm font-normal text-kumo-subtle">Configuration mode</Radio.Legend>
    <Radio.Item label="Automatic" value="automatic" />
    <Radio.Item label="Manual" value="manual" />
  </Radio.Group>
</ComponentExample>

<h3>Long labels and narrow layouts</h3>
<ComponentExample code={longLabelsCode}>
  <Radio.Group legend="Which tool do you want to see?" defaultValue="google-analytics">
    <Radio.Item label="Google Analytics" value="google-analytics" />
    <Radio.Item label="Google Search Console" value="google-search-console" />
  </Radio.Group>
</ComponentExample>

<h3>With Description</h3>
<ComponentExample code={withDescriptionCode}>
  <Radio.Group legend="Choose a plan" appearance="card" defaultValue="free">
    <Radio.Item label="Free" description="For personal or hobby projects that aren't business-critical." value="free" />
    <Radio.Item label="Pro" description="For professional websites that aren't business-critical." value="pro" />
  </Radio.Group>
</ComponentExample>

<h3>Control Position</h3>
<ComponentExample code={controlPositionCode}>
  <Radio.Group legend="Configure your notification preferences" controlPosition="end" defaultValue="a">
    <Radio.Item label="Receive all notifications instantly" value="a" />
    <Radio.Item label="Daily digest of notifications" value="b" />
    <Radio.Item label="Weekly summary of notifications" value="c" />
    <Radio.Item label="Receive only important notifications" value="d" />
  </Radio.Group>
</ComponentExample>

<h3>Radio Card</h3>
<ComponentExample code={cardCode}>
  <Radio.Group legend="Choose a plan" appearance="card" defaultValue="free">
    <Radio.Item label="Free" description="For personal or hobby projects that aren't business-critical." value="free" />
    <Radio.Item label="Pro" description="For professional websites that aren't business-critical." value="pro" />
  </Radio.Group>
</ComponentExample>

<h3>Radio Card (Control on the Left)</h3>
<ComponentExample code={cardControlLeftCode}>
  <Radio.Group legend="Choose a plan" appearance="card" controlPosition="start" defaultValue="free">
    <Radio.Item label="Free" description="For personal or hobby projects that aren't business-critical." value="free" />
    <Radio.Item label="Pro" description="For professional websites that aren't business-critical." value="pro" />
  </Radio.Group>
</ComponentExample>

<h3>Rich Label Content</h3>
<ComponentExample code={richLabelCode}>
  <Radio.Group legend="Choose a plan" appearance="card" value={cardValue} onValueChange={(v) => (cardValue = v)}>
    <Radio.Item description="For personal or hobby projects." value="free">
      {#snippet label()}
        <span class="flex items-center gap-2">Free<Badge variant="neutral">$0</Badge></span>
      {/snippet}
    </Radio.Item>
    <Radio.Item description="For professional websites." value="pro">
      {#snippet label()}
        <span class="flex items-center gap-2">Pro<Badge variant="primary">Popular</Badge></span>
      {/snippet}
    </Radio.Item>
  </Radio.Group>
</ComponentExample>

<h3>Radio Card (Horizontal)</h3>
<ComponentExample code={horizontalCardCode}>
  <Radio.Group legend="Choose a custom image type" appearance="card" orientation="horizontal" defaultValue="png">
    <Radio.Item label="PNG" value="png" />
    <Radio.Item label="JPEG" value="jpeg" />
    <Radio.Item label="WebP" value="webp" />
  </Radio.Group>
</ComponentExample>

<h3>With Error</h3>
<ComponentExample code={withErrorCode}>
  <div>
    <Radio.Group legend="Payment method" error="Please select a payment method to continue" defaultValue="card">
      <Radio.Item label="Credit Card" value="card" />
      <Radio.Item label="PayPal" value="paypal" />
    </Radio.Group>
    <Radio.Group legend="Payment method" appearance="card" error="Please select a payment method to continue" defaultValue="card">
      <Radio.Item label="Credit Card" description="Price: USD." value="card" />
      <Radio.Item label="PayPal" description="U.S. customers only." value="paypal" />
    </Radio.Group>
  </div>
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode}>
  <Radio.Group legend="Notification preference" defaultValue="email" disabled>
    <Radio.Item label="Email" value="email" />
    <Radio.Item label="SMS" value="sms" />
    <Radio.Item label="Push notification" value="push" />
  </Radio.Group>
</ComponentExample>

<h3>Visually Hidden Legend</h3>
<ComponentExample code={srOnlyCode}>
  <Radio.Group defaultValue="all">
    <Radio.Legend class="sr-only">Paths</Radio.Legend>
    <Radio.Item label="Allow all paths" value="all" />
    <Radio.Item label="Restrict to specific paths" value="specific" />
  </Radio.Group>
</ComponentExample>

<h3>Custom Legend Styling</h3>
<ComponentExample code={customLegendStylingCode}>
  <Radio.Group defaultValue="receive">
    <Radio.Legend class="text-sm font-normal text-kumo-subtle">Which notifications would you like to receive?</Radio.Legend>
    <Radio.Item label="Receive all notifications" value="receive" />
    <Radio.Item label="Receive only important notifications" value="important" />
    <Radio.Item label="Receive no notifications" value="none" />
  </Radio.Group>
</ComponentExample>

<h3>Typed Values</h3>
<ComponentExample code={typedValuesCode}>
  <Radio.Group legend="Chart size" value={typedValue} onValueChange={(v) => (typedValue = v)}>
    <Radio.Item label="Small (10px)" value={10} />
    <Radio.Item label="Medium (25px)" value={25} />
    <Radio.Item label="Large (50px)" value={50} />
  </Radio.Group>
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
  group has an accessible name. Each individual option is a <code>role="radio"</code>
  button, improving compatibility with assistive technologies. When relying on the
  component for visual representation, use the <code>sr-only</code> class on
  <code>Radio.Legend</code> to visually hide the label while keeping it available
  to screen readers.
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
