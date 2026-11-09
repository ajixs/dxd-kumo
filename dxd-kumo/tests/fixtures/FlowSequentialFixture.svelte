<script>
  import { Flow } from '../../src/lib/custom/flow-compound.js';

  let { orientation = 'horizontal' } = $props();
</script>

<Flow {orientation}>
  <Flow.Node>Step 1</Flow.Node>
  <Flow.Node>Step 2</Flow.Node>
  <Flow.Node>Step 3</Flow.Node>
</Flow>
