<script>
    import { Flow } from '@dxd/kumo';
  </script>

<Flow>
  <Flow.Node>
    {#snippet render({ props, ref })}
      <li use:ref {...props} class="size-4 rounded-full bg-kumo-hairline"></li>
    {/snippet}
  </Flow.Node>
  <Flow.Node>
    {#snippet render({ props, children, ref })}
      <li use:ref {...props} class="rounded-lg bg-kumo-contrast px-3 py-2 font-medium text-kumo-inverse">
        {@render children()}
      </li>
    {/snippet}
    my-worker
  </Flow.Node>
</Flow>
