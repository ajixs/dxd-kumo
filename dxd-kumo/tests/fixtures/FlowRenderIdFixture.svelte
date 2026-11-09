<script>
  import { Flow } from '../../src/lib/custom/flow-compound.js';
</script>

<Flow>
  <Flow.Node id="render-custom-id">
    {#snippet render({ props, ref })}
      <li use:ref {...props} data-testid="custom-render">Custom</li>
    {/snippet}
  </Flow.Node>
</Flow>
