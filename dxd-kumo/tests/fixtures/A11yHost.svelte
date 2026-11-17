<script>
  // Host for the Accessibility audit: the three controls the page names.
  import { Checkbox, Field, Input } from '../../src/lib/custom/index.js';
</script>

<Field label="Worker name" description="Lowercase letters only">
  <Input placeholder="my-worker" />
</Field>

<Checkbox label="Enable logging" />
