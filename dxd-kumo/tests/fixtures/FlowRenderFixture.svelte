<script>
  // Custom node rendering via the `render` snippet: two nodes — a plain dot and
  // a styled label. Mirrors the upstream "renders custom elements via the
  // render prop" and "preserves custom className" tests.
  import { Flow } from '../../src/lib/custom/flow-compound.js';
</script>

<Flow>
  <Flow.Node>
    {#snippet render({ props, ref })}
      <li
        use:ref
        {...props}
        data-testid="custom-circle"
        class="size-4 rounded-full bg-kumo-hairline"
      ></li>
    {/snippet}
  </Flow.Node>
  <Flow.Node>
    {#snippet render({ props, children, ref })}
      <li
        use:ref
        {...props}
        data-testid="custom-label"
        class="rounded-lg bg-kumo-contrast px-3 py-2 font-medium text-kumo-inverse"
      >
        {@render children()}
      </li>
    {/snippet}
    my-worker
  </Flow.Node>
</Flow>
