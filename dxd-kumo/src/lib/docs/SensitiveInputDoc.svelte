<script>
  import SensitiveInput from '../custom/SensitiveInput.svelte';
  import Button from '../custom/Button.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';


  const barrelCode = `import { SensitiveInput } from '@dxd/kumo';`;
  const granularCode = `import { SensitiveInput } from '@dxd/kumo/components/sensitive-input';`;
  const usageCode = `<script>
  import { SensitiveInput } from '@dxd/kumo';
<\/script>

<SensitiveInput label="Secret" defaultValue="my-secret-key" />`;

  const sizesCode = `<script>
  import { SensitiveInput } from '@dxd/kumo';
<\/script>

<SensitiveInput size="xs" label="xs size" defaultValue="secret-api-key-123" />
<SensitiveInput size="sm" label="sm size" defaultValue="secret-api-key-123" />
<SensitiveInput size="base" label="base size" defaultValue="secret-api-key-123" />
<SensitiveInput size="lg" label="lg size" defaultValue="secret-api-key-123" />`;

  const controlledCode = `<script>
  import { SensitiveInput } from '@dxd/kumo';

  let value = $state('');
<\/script>

<SensitiveInput
  label="Controlled Secret"
  value={value}
  onValueChange={(v) => (value = v)}
/>`;

  const statesCode = `<script>
  import { SensitiveInput } from '@dxd/kumo';
<\/script>

<SensitiveInput label="Error State" variant="error" defaultValue="invalid-key" error="This API key is not valid" />
<SensitiveInput label="Disabled" defaultValue="cannot-edit" disabled />
<SensitiveInput label="Read-only" defaultValue="view-only-secret-key" readOnly />
<SensitiveInput label="With Description" defaultValue="my-secret-value" description="Keep this value secure and don't share it" />`;

  let controlledValue = $state('my-secret-value');
</script>

<h1>Sensitive Input</h1>
<p>A masked input for sensitive values like API keys and passwords. Click to reveal.</p>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Sizes</h2>
<p>SensitiveInput supports multiple sizes to fit different contexts.</p>
<ComponentExample code={sizesCode}>
  <div class="sensitive-stack">
    {#each ['xs', 'sm', 'base', 'lg'] as size}
      <div class="sensitive-size-row">
        <span class="sensitive-size-label">{size}</span>
        <SensitiveInput label="{size} size" {size} defaultValue="secret-api-key-123" />
      </div>
    {/each}
  </div>
</ComponentExample>

<h2>Controlled</h2>
<p>Use controlled mode for full control over the input value.</p>
<ComponentExample code={controlledCode}>
  <div class="w-80 sensitive-stack">
    <SensitiveInput
      label="Controlled Secret"
      value={controlledValue}
      onValueChange={(v) => (controlledValue = v)}
    />
    <div class="sensitive-readout">
      Current value: <code>{controlledValue}</code>
    </div>
    <div class="sensitive-actions">
      <Button
        variant="primary"
        size="sm"
        onclick={() => (controlledValue = 'new-secret-' + Date.now())}
      >
        Change value
      </Button>
      <Button variant="secondary" size="sm" onclick={() => (controlledValue = '')}>
        Clear
      </Button>
    </div>
  </div>
</ComponentExample>

<h2>States</h2>
<p>Various input states including error, disabled, read-only, and with description.</p>
<ComponentExample code={statesCode}>
  <div class="w-80 sensitive-stack">
    <SensitiveInput
      label="Error State"
      variant="error"
      defaultValue="invalid-key"
      error="This API key is not valid"
    />
    <SensitiveInput label="Disabled" defaultValue="cannot-edit" disabled />
    <SensitiveInput label="Read-only" defaultValue="view-only-secret-key" readOnly />
    <SensitiveInput
      label="With Description"
      defaultValue="my-secret-value"
      description="Keep this value secure and don't share it"
    />
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="SensitiveInput" />

<style>
  .sensitive-stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .sensitive-size-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .sensitive-size-label {
    width: 3rem;
    font-size: 0.875rem;
    color: var(--kumo-subtle, #666);
  }
  .sensitive-readout {
    font-size: 0.875rem;
    color: var(--kumo-subtle, #666);
  }
  .sensitive-actions {
    display: flex;
    gap: 0.5rem;
  }
</style>
