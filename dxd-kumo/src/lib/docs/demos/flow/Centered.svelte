<script>
    import { Flow } from '@dxd/kumo';
  </script>

<Flow align="center">
  <Flow.Node>
    {#snippet render({ props, ref })}
      <li use:ref {...props} class="size-4 rounded-full bg-kumo-hairline"></li>
    {/snippet}
  </Flow.Node>
  <Flow.Node>my-worker</Flow.Node>
  <Flow.Node>
    {#snippet render({ props, ref })}
      <li use:ref {...props} class="rounded-md bg-kumo-base px-3 py-6 shadow ring ring-kumo-hairline">
        Taller node
      </li>
    {/snippet}
  </Flow.Node>
</Flow>
