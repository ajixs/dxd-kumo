<script>
  import ComponentExample from '../../src/lib/docs/ComponentExample.svelte';
  import Label from '../../src/lib/custom/Label.svelte';
  import InputGroup from '../../src/lib/custom/InputGroup.svelte';
  import InputGroupButton from '../../src/lib/custom/InputGroupButton.svelte';
</script>

<div>
  <ComponentExample code={`import { Button } from '@dxd/kumo';`} lang="js" editable={false} preview={false} />

  <Label for="x" tooltip="We'll use this to send you updates">Email</Label>

  <InputGroup aria-label="Search">
    <InputGroupButton tooltip="Clear search" aria-label="Clear search">x</InputGroupButton>
  </InputGroup>
</div>
