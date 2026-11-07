<script>
  import SensitiveInput from '../custom/SensitiveInput.svelte';
  import Button from '../custom/Button.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { SensitiveInput } from '@dxd/kumo';`;
  const granularCode = `import { SensitiveInput } from '@dxd/kumo/components/sensitive-input';`;
  const usageCode = `import { SensitiveInput } from '@dxd/kumo';

<SensitiveInput label="Secret" defaultValue="my-secret-key" />`;

  const sizesCode = `<SensitiveInput size="xs" label="xs size" defaultValue="secret-api-key-123" />
<SensitiveInput size="sm" label="sm size" defaultValue="secret-api-key-123" />
<SensitiveInput size="base" label="base size" defaultValue="secret-api-key-123" />
<SensitiveInput size="lg" label="lg size" defaultValue="secret-api-key-123" />`;

  const controlledCode = `<SensitiveInput
  label="Controlled Secret"
  value={value}
  onValueChange={(v) => (value = v)}
/>`;

  const statesCode = `<SensitiveInput label="Error State" variant="error" defaultValue="invalid-key" error="This API key is not valid" />
<SensitiveInput label="Disabled" defaultValue="cannot-edit" disabled />
<SensitiveInput label="Read-only" defaultValue="view-only-secret-key" readOnly />
<SensitiveInput label="With Description" defaultValue="my-secret-value" description="Keep this value secure and don't share it" />`;

  let controlledValue = $state('my-secret-value');
</script>

<h2>Import</h2>
<Snippet code={barrelCode} lang="js" />
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="js" />

<h2>Basic</h2>
<ComponentExample code={`<SensitiveInput label="API Key" defaultValue="my-api-key-value" />`}>
  <div class="sensitive-demo">
    <div class="w-80">
      <SensitiveInput label="API Key" defaultValue="my-api-key-value" />
    </div>
  </div>
</ComponentExample>

<h2>Sizes</h2>
<p>SensitiveInput supports multiple sizes to fit different contexts.</p>
<ComponentExample code={sizesCode}>
  <div class="sensitive-demo">
    <div class="sensitive-stack">
      {#each ['xs', 'sm', 'base', 'lg'] as size}
        <div class="sensitive-size-row">
          <span class="sensitive-size-label">{size}</span>
          <SensitiveInput label="{size} size" {size} defaultValue="secret-api-key-123" />
        </div>
      {/each}
    </div>
  </div>
</ComponentExample>

<h2>Controlled</h2>
<p>Use controlled mode for full control over the input value.</p>
<ComponentExample code={controlledCode}>
  <div class="sensitive-demo">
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
  </div>
</ComponentExample>

<h2>States</h2>
<p>Various input states including error, disabled, read-only, and with description.</p>
<ComponentExample code={statesCode}>
  <div class="sensitive-demo">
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
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="SensitiveInput" />

<style>
  .sensitive-demo {
    display: grid;
    gap: 1.25rem;
  }
  .sensitive-stack {
    display: grid;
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
