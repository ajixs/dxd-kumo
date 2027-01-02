<script>
    import { Flow } from '@dxd/kumo';
  </script>

<Flow>
  <Flow.Node>Load balancer</Flow.Node>
  <Flow.Node>
    {#snippet render({ props, ref })}
      <li use:ref {...props} class="rounded-lg bg-kumo-overlay shadow-none ring ring-kumo-hairline">
        <Flow.Anchor type="end">
          {#snippet render({ props, ref })}
            <div use:ref {...props} class="flex h-10 items-center px-2.5 text-kumo-subtle">
              my-worker
            </div>
          {/snippet}
        </Flow.Anchor>
        <Flow.Anchor type="start">
          {#snippet render({ props, ref })}
            <div use:ref {...props} class="m-1.5 mt-0 rounded bg-kumo-base px-2 py-1.5 shadow ring ring-kumo-hairline">
              Bindings
              <span class="ml-3 w-5 text-kumo-subtle">2</span>
            </div>
          {/snippet}
        </Flow.Anchor>
      </li>
    {/snippet}
  </Flow.Node>
  <Flow.Parallel>
    <Flow.Node>DATABASE</Flow.Node>
    <Flow.Node>OTHER_SERVICE</Flow.Node>
  </Flow.Parallel>
</Flow>
