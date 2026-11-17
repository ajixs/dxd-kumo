<script>
  import { Button } from '../../src/lib/custom/index.js';
  let { disabled = false, loading = false } = $props();
</script>

<Button title="Create a new Worker" {disabled} {loading}>Deploy</Button>
