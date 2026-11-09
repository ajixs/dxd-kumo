<script>
  import { Flow } from '../../src/lib/custom/flow-compound.js';
</script>

<Flow>
  <Flow.Parallel>
    <Flow.List>
      <Flow.Parallel>
        <Flow.Node>Inner Branch A</Flow.Node>
        <Flow.Node>Inner Branch B</Flow.Node>
      </Flow.Parallel>
      <Flow.Node>After Inner Parallel</Flow.Node>
    </Flow.List>
  </Flow.Parallel>
  <Flow.Node>Final</Flow.Node>
</Flow>
