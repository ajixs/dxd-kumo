<script>
  import Input from '../custom/Input.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Input } from '@dxd/kumo';`;
  const granularCode = `import { Input } from '@dxd/kumo/components/input';`;
  const fieldUsageCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="Email"
  placeholder="you@example.com"
  description="We'll never share your email"
/>`;
  const bareUsageCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input placeholder="Search..." aria-label="Search products" />`;
  const labelDescCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="Username"
  placeholder="Choose a username"
  description="3-20 characters, alphanumeric only"
/>`;
  const errorStringCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="Email"
  placeholder="you@example.com"
  value="invalid-email"
  error="Please enter a valid email address"
/>`;
  const errorObjectCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="Password"
  type="password"
  value="short"
  error={ { message: "Password must be at least 8 characters", match: "tooShort" }}
  minlength={8}
/>`;
  const sizesCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input size="xs" label="Extra Small" placeholder="Extra small input" />
<Input size="sm" label="Small" placeholder="Small input" />
<Input label="Base" placeholder="Base input (default)" />
<Input size="lg" label="Large" placeholder="Large input" />`;
  const disabledCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input label="Email" placeholder="you@example.com" disabled />`;
  const optionalCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input label="Middle Name" required={false} placeholder="Optional" />`;
  const labelTooltipCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="API Key"
  labelTooltip="Find this in your dashboard under Settings > API Keys"
  placeholder="sk_live_..."
/>`;
  const reactNodeLabelCode = `<script>
  import { Input } from "@dxd/kumo";
<\/script>

<Input placeholder="billing@company.com" type="email" required>
  {#snippet label()}
    <span>Email for <strong>billing</strong></span>
  {/snippet}
</Input>`;
  const onChangeCode = `<script>
  import { Input } from "@dxd/kumo";
  let controlledValue = $state("");
<\/script>

<Input
  label="With oninput"
  placeholder="Type something..."
  description={controlledValue ? \`Value: \${controlledValue}\` : "Uses e.target.value"}
  value={controlledValue}
  oninput={(e) => (controlledValue = e.target.value)}
/>`;
  const onValueChangeCode = `<script>
  import { Input } from "@dxd/kumo";
  let controlledValue = $state("");
<\/script>

<Input
  label="With onValueChange"
  placeholder="Type something..."
  description={controlledValue ? \`Value: \${controlledValue}\` : "Receives the value directly"}
  value={controlledValue}
  onValueChange={(v) => (controlledValue = v)}
/>`;
  const bareNoLabelCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input placeholder="Search..." aria-label="Search products" />`;
  const errorNoLabelCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  aria-label="Hostname"
  placeholder="example.com"
  value="not a host"
  error="Please enter a valid hostname"
/>
<Input
  aria-label="Path"
  placeholder="/api/v1/users"
  value="missing-slash"
  error={ { message: "Path must start with /", match: true }}
/>`;
  const typesCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input type="email" label="Email" placeholder="you@example.com" />
<Input type="password" label="Password" placeholder="••••••••" />
<Input type="number" label="Age" placeholder="18" />
<Input type="tel" label="Phone" placeholder="+1 (555) 000-0000" />`;
  const passwordManagerCode = `<script>
  import { Input } from '@dxd/kumo';
<\/script>

<Input
  label="API Key (default)"
  type="password"
  placeholder="sk_live_..."
/>
<Input
  label="API Key (passwordManagerIgnore)"
  type="password"
  placeholder="sk_live_..."
  passwordManagerIgnore
/>`;

  // Two separate values: the onChange and onValueChange demos are independent
  // examples, so sharing one variable made typing in either one rewrite the
  // other's description. Both start empty, matching their snippets.
  let onChangeValue = $state('');
  let onValueChangeValue = $state('');
</script>

<h1>Input</h1>
<p>Text input with optional Field wrapper (label, description, error).</p>

<ComponentExample code={labelDescCode} controlled>
  <Input label="Username" placeholder="Choose a username" description="3-20 characters, alphanumeric only" />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>

<h3>With Built-in Field (Recommended)</h3>
<p>Use the <code>label</code> prop to enable the built-in Field wrapper with label, description, and error support.</p>
<Snippet code={fieldUsageCode} lang="svelte" />

<h3>Bare Input (Custom Layouts)</h3>
<p>For custom form layouts, use Input without <code>label</code>. Must provide <code>aria-label</code> or <code>aria-labelledby</code> for accessibility.</p>
<Snippet code={bareUsageCode} lang="svelte" />

<h2>Examples</h2>

<h3>With Label and Description</h3>
<p>The <code>label</code> prop enables the built-in Field wrapper with automatic vertical layout (label above input).</p>
<ComponentExample code={labelDescCode} controlled>
  <Input label="Username" placeholder="Choose a username" description="3-20 characters, alphanumeric only" />
</ComponentExample>

<h3>With Error (String)</h3>
<p>Pass <code>error</code> as a string for simple error messages. Error styling is automatically applied when the <code>error</code> prop is truthy.</p>
<ComponentExample code={errorStringCode} controlled>
  <Input label="Email" placeholder="you@example.com" value="invalid-email" error="Please enter a valid email address" />
</ComponentExample>

<h3>With Error (Validation Object)</h3>
<p>Pass <code>error</code> as an object with <code>message</code> and <code>match</code> for HTML5 validation. Error shows when field validity matches.</p>
<ComponentExample code={errorObjectCode} controlled>
  <Input label="Password" type="password" value="short" error={ { message: "Password must be at least 8 characters", match: "tooShort" } } minlength={8} placeholder="••••••••" />
</ComponentExample>

<h3>Input Sizes</h3>
<p>Four sizes available: <code>xs</code>, <code>sm</code>, <code>base</code> (default), <code>lg</code>.</p>
<ComponentExample code={sizesCode} controlled>
  <Input size="xs" label="Extra Small" placeholder="Extra small input" />
  <Input size="sm" label="Small" placeholder="Small input" />
  <Input label="Base" placeholder="Base input (default)" />
  <Input size="lg" label="Large" placeholder="Large input" />
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode} controlled>
  <Input label="Email" placeholder="you@example.com" disabled />
</ComponentExample>

<h3>Optional Field</h3>
<p>Set <code>required={false}</code> to show "(optional)" text after the label.</p>
<ComponentExample code={optionalCode} controlled>
  <Input label="Middle Name" required={false} placeholder="Optional" />
</ComponentExample>

<h3>With Label Tooltip</h3>
<p>Use <code>labelTooltip</code> to add an info icon with additional context on hover.</p>
<ComponentExample code={labelTooltipCode} controlled>
  <Input label="API Key" labelTooltip="Find this in your dashboard under Settings > API Keys" placeholder="sk_live_..." />
</ComponentExample>

<h3>ReactNode Label</h3>
<p>The <code>label</code> prop accepts a text string or a snippet for rich formatting.</p>
<ComponentExample code={reactNodeLabelCode} controlled>
  <Input placeholder="billing@company.com" type="email" required>
    {#snippet label()}
      <span>Email for <strong>billing</strong></span>
    {/snippet}
  </Input>
</ComponentExample>

<h3>Controlled with onChange</h3>
<p>The standard Svelte <code>oninput</code> handler receives the full event object. Use <code>e.target.value</code> to get the value.</p>
<ComponentExample code={onChangeCode} controlled>
  <Input label="With oninput" placeholder="Type something..." description={onChangeValue ? `Value: ${onChangeValue}` : 'Uses e.target.value'} value={onChangeValue} oninput={(e) => (onChangeValue = e.target.value)} />
</ComponentExample>

<h3>Controlled with onValueChange</h3>
<p><code>onValueChange</code> is a convenience handler that gives you the string value directly — no event unwrapping needed. The same pattern is used by Select, Combobox, and Radio.Group.</p>
<ComponentExample code={onValueChangeCode} controlled>
  <Input label="With onValueChange" placeholder="Type something..." description={onValueChangeValue ? `Value: ${onValueChangeValue}` : 'Receives the value directly'} value={onValueChangeValue} onValueChange={(v) => (onValueChangeValue = v)} />
</ComponentExample>

<h3>Bare Input (No Label)</h3>
<p>Input without <code>label</code> renders as a bare input. Must provide <code>aria-label</code> for accessibility.</p>
<ComponentExample code={bareNoLabelCode} controlled>
  <Input placeholder="Search..." aria-label="Search products" />
</ComponentExample>

<h3>Error Without Label</h3>
<ComponentExample code={errorNoLabelCode} controlled>
  <Input aria-label="Hostname" placeholder="example.com" value="not a host" error="Please enter a valid hostname" />
  <Input aria-label="Path" placeholder="/api/v1/users" value="missing-slash" error={ { message: "Path must start with /", match: true } } />
</ComponentExample>

<h3>Input Types</h3>
<p>Supports all HTML input types: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>tel</code>, <code>url</code>, etc.</p>
<ComponentExample code={typesCode} controlled>
  <Input type="email" label="Email" placeholder="you@example.com" />
  <Input type="password" label="Password" placeholder="••••••••" />
  <Input type="number" label="Age" placeholder="18" />
  <Input type="tel" label="Phone" placeholder="+1 (555) 000-0000" />
</ComponentExample>

<h3>Password Manager Overlays</h3>
<p>Set <code>passwordManagerIgnore</code> on non-credential inputs that password managers might incorrectly classify as login fields.</p>
<ComponentExample code={passwordManagerCode} controlled>
  <Input label="API Key (default)" type="password" placeholder="sk_live_..." />
  <Input label="API Key (passwordManagerIgnore)" type="password" placeholder="sk_live_..." passwordManagerIgnore />
</ComponentExample>

<h2>API Reference</h2>
<p>Input accepts all standard HTML input attributes plus the following:</p>
<PropsTable component="Input" />

<h3>Validation Error Types</h3>
<p>When using <code>error</code> as an object, the <code>match</code> property corresponds to HTML5 ValidityState values:</p>
<PropsTable component="InputValidationMatch" />

<h2>Accessibility</h2>

<h3>Label Requirement</h3>
<p>Inputs require an accessible name via one of:</p>
<ul>
  <li><code>label</code> prop (recommended)</li>
  <li><code>placeholder</code> + <code>aria-label</code> for bare inputs</li>
  <li><code>aria-labelledby</code> for custom label association</li>
</ul>
<p>Missing accessible names trigger console warnings in development.</p>

<h3>Error Association</h3>
<p>Error messages are automatically associated with the input via ARIA attributes for screen reader announcement.</p>
