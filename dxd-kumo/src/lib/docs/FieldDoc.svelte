<script>
  import Field from '../custom/Field.svelte';
  import Input from '../custom/Input.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Field } from '@dxd/kumo';`;
  const granularCode = `import {
  Field,
  normalizeFieldError,
  fieldVariants,
  KUMO_FIELD_VARIANTS,
  KUMO_FIELD_DEFAULT_VARIANTS,
} from '@dxd/kumo/components/field';`;
  const usageCode = `<script>
  import { Field, Input } from "@dxd/kumo";
<\/script>

<Field label="Email" description="Used for account notifications.">
  <Input placeholder="you@example.com" />
</Field>`;
  const optionalCode = `<script>
  import { Field, Input } from '@dxd/kumo';
<\/script>

<Field label="Phone" required={false}>
  <Input placeholder="+1 555-0000" />
</Field>`;
  const descriptionCode = `<script>
  import { Field, Input } from '@dxd/kumo';
<\/script>

<Field description="We'll only use this for account recovery.">
  <Input aria-label="Recovery phone" placeholder="+1 555-0000" />
</Field>`;
  const structuredErrorCode = `<script>
  import { Field, Input } from '@dxd/kumo';

  const error = {
    message: 'Email is required',
    match: 'valueMissing',
  };
<\/script>

<Field label="Email" {error} description="Used for notifications.">
  <Input required />
</Field>`;
  const layoutCode = `<script>
  import { Field, Input } from '@dxd/kumo';
<\/script>

<Field fieldId="notifications" label="Notifications" controlFirst>
  <input id="notifications" type="checkbox" />
</Field>

<Field hideLabel description="The child supplies its own accessible label.">
  <Input aria-label="Search" />
</Field>`;
  const tooltipCode = `<script>
  import { Field, Input } from '@dxd/kumo';
<\/script>

<Field label="Email" labelTooltip="We'll use this to send you updates">
  <Input placeholder="you@example.com" />
</Field>`;
</script>

<h1>Field</h1>
<p>Form field wrapper with label, description, and validation error display around any control.</p>

<ComponentExample code={usageCode} controlled>
  <Field label="Email" description="Used for account notifications.">
    <Input placeholder="you@example.com" />
  </Field>
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Optional</h3>
<ComponentExample code={optionalCode} controlled>
  <Field label="Phone" required={false}>
    <Input placeholder="+1 555-0000" />
  </Field>
</ComponentExample>

<h3>Description</h3>
<p>A description can render without a label; Field keeps its wrapper so layout and context remain available.</p>
<ComponentExample code={descriptionCode} controlled>
  <Field description="We'll only use this for account recovery.">
    <Input aria-label="Recovery phone" placeholder="+1 555-0000" />
  </Field>
</ComponentExample>

<h3>Structured errors</h3>
<p>
  Pass a structured error with a boolean match or a browser <code>ValidityState</code> key. A string error is
  also accepted as a local convenience and always matches. When an error object exists, the description is
  hidden even when <code>match</code> is false.
</p>
<Snippet code={structuredErrorCode} lang="svelte" />

<h3>Layout and labels</h3>
<p>
  Use <code>controlFirst</code> for checkbox and switch layouts that place the control before the label. Use
  <code>hideLabel</code> only when the wrapped control already has an accessible name.
</p>
<Snippet code={layoutCode} lang="svelte" />

<h3>Label Tooltip</h3>
<ComponentExample code={tooltipCode} controlled>
  <Field label="Email" labelTooltip="We'll use this to send you updates">
    <Input placeholder="you@example.com" />
  </Field>
</ComponentExample>

<h2>Accessibility</h2>
<p>
  Field shares its field ID, description ID, error ID, and active <code>aria-describedby</code> value through
  Svelte context. Kumo controls consume that context so the native label points to the actual control and the
  visible description or matching error is announced. Custom controls should consume the same context or set
  matching <code>id</code> and <code>aria-describedby</code> attributes explicitly.
</p>
<p>
  Validity-key matching checks the first native <code>input</code>, <code>select</code>, or <code>textarea</code>
  in the Field after mount and on input, change, and invalid events.
</p>

<h2>API Reference</h2>
<PropsTable component="Field" />
