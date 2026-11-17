<script>
  import { Badge } from '../../src/lib/custom/index.js';
  let { variant = 'success' } = $props();
</script>

<Badge appearance="dot" {variant}>Label</Badge>
