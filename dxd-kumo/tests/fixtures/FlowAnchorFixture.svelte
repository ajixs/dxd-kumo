<script>
  import { Flow } from '../../src/lib/custom/flow-compound.js';
</script>

<Flow>
  <Flow.Node>
    {#snippet render({ props, children, ref })}
      <li use:ref {...props}>
        <Flow.Anchor type="end">
          <div>my-worker</div>
        </Flow.Anchor>
        <Flow.Anchor type="start">
          <div>Bindings</div>
        </Flow.Anchor>
      </li>
    {/snippet}
  </Flow.Node>
</Flow>
