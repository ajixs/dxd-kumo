<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import SensitiveInputBasic from './demos/sensitive-input/Basic.svelte';
  import SensitiveInputSizes from './demos/sensitive-input/Sizes.svelte';
  import SensitiveInputControlled from './demos/sensitive-input/Controlled.svelte';
  import SensitiveInputStates from './demos/sensitive-input/States.svelte';
  import basicInputCode from './demos/sensitive-input/Basic.svelte?raw';
  import sizesCode from './demos/sensitive-input/Sizes.svelte?raw';
  import controlledCode from './demos/sensitive-input/Controlled.svelte?raw';
  import statesCode from './demos/sensitive-input/States.svelte?raw';


  const barrelCode = `import { SensitiveInput } from '@dxd/kumo';`;
  const granularCode = `import { SensitiveInput } from '@dxd/kumo/components/sensitive-input';`;
  const usageCode = `<script>
  import { SensitiveInput } from '@dxd/kumo';
<\/script>

<SensitiveInput label="Secret" defaultValue="my-secret-key" />`;




</script>

<h1>Sensitive Input</h1>
<p>A masked input for sensitive values like API keys and passwords. Click to reveal.</p>

<ComponentExample code={basicInputCode}>
  <SensitiveInputBasic />
</ComponentExample>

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
  <SensitiveInputSizes />
</ComponentExample>

<h2>Controlled</h2>
<p>Use controlled mode for full control over the input value.</p>
<ComponentExample code={controlledCode}>
  <SensitiveInputControlled />
</ComponentExample>

<h2>States</h2>
<p>Various input states including error, disabled, read-only, and with description.</p>
<ComponentExample code={statesCode}>
  <SensitiveInputStates />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="SensitiveInput" />
