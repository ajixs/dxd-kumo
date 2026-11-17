<script>
  // FlowDoc — documentation page for the Flow compound component.
  // Follows the EmptyDoc / TableOfContentsDoc pattern: ComponentExample +
  // Snippet + PropsTable, with examples ported from the upstream flow.mdx.
  import Flow from '../custom/flow-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Flow } from '@dxd/kumo';`;
  const granularCode = `import { Flow } from '@dxd/kumo/components/flow';`;

  const usageCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow>
  <Flow.Node>Step 1</Flow.Node>
  <Flow.Node>Step 2</Flow.Node>
  <Flow.Node>Step 3</Flow.Node>
</Flow>`;

  // Hero + Parallel Branches: nested Flow.List inside Flow.Parallel.
  const parallelCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow>
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel>
    <Flow.List>
      <Flow.Node>Branch A1</Flow.Node>
      <Flow.Node>Branch A2</Flow.Node>
    </Flow.List>
    <Flow.Node>Branch B</Flow.Node>
    <Flow.Node>Branch C</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const verticalCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow orientation="vertical">
  <Flow.Node>Step 1</Flow.Node>
  <Flow.Node>Step 2</Flow.Node>
  <Flow.Node>Step 3</Flow.Node>
</Flow>`;

  const verticalParallelCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow orientation="vertical" align="center">
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Branch A</Flow.Node>
    <Flow.Node>Branch B</Flow.Node>
    <Flow.Node>Branch C</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const customStylingCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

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
</Flow>`;

  const complexCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow>
  <Flow.Parallel>
    <Flow.Node>HTTP Trigger</Flow.Node>
    <Flow.Node>Cron Trigger</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Process Request</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Log Analytics</Flow.Node>
    <Flow.Node>Update Cache</Flow.Node>
    <Flow.Node>Send Notification</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Complete</Flow.Node>
</Flow>`;

  const anchorCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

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
</Flow>`;

  const centeredCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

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
</Flow>`;

  const panningCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow class="rounded-lg border border-kumo-hairline">
  <Flow.Node>Start</Flow.Node>
  <Flow.Node>Authenticate</Flow.Node>
  <Flow.Node>Validate</Flow.Node>
  <Flow.Node>Transform</Flow.Node>
  <Flow.Node>Process</Flow.Node>
  <Flow.Node>Store</Flow.Node>
  <Flow.Node>Notify</Flow.Node>
  <Flow.Node>Log</Flow.Node>
  <Flow.Node>Complete</Flow.Node>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const disabledCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow>
  <Flow.Node>Request</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Primary Handler</Flow.Node>
    <Flow.Node disabled>Backup Handler (disabled)</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Response</Flow.Node>
</Flow>`;

  const parallelAlignCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow>
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel align="end">
    <Flow.Node>Short</Flow.Node>
    <Flow.Node>Medium Length</Flow.Node>
    <Flow.Node>Very Long Node Name</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const nestedListCode = `<script>
    import { Flow } from '@dxd/kumo';
  <\/script>

<Flow>
  <Flow.Parallel>
    <Flow.List>
      <Flow.Node>Client Users</Flow.Node>
      <Flow.Node>Engineering Team Access</Flow.Node>
    </Flow.List>
    <Flow.List>
      <Flow.Parallel>
        <Flow.Node>All Authenticated Users</Flow.Node>
        <Flow.Node>Client Users</Flow.Node>
        <Flow.Node>Site Users</Flow.Node>
      </Flow.Parallel>
      <Flow.Node>Contractor Access</Flow.Node>
    </Flow.List>
  </Flow.Parallel>
  <Flow.Node>Destinations</Flow.Node>
</Flow>`;
</script>

<h1>Flow</h1>
<p>A diagram builder for rendering directed flow diagrams: sequential steps, parallel branches, and nested groups, with SVG connectors drawn between measured nodes. Pan and scroll the canvas when the diagram overflows its container.</p>

<ComponentExample code={parallelCode}>
  <Flow>
    <Flow.Node>Start</Flow.Node>
    <Flow.Parallel>
      <Flow.List>
        <Flow.Node>Branch A1</Flow.Node>
        <Flow.Node>Branch A2</Flow.Node>
      </Flow.List>
      <Flow.Node>Branch B</Flow.Node>
      <Flow.Node>Branch C</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Sequential Flow</h3>
<p>A simple linear flow with nodes connected in sequence.</p>
<ComponentExample code={usageCode}>
  <Flow>
    <Flow.Node>Step 1</Flow.Node>
    <Flow.Node>Step 2</Flow.Node>
    <Flow.Node>Step 3</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Parallel Branches</h3>
<p>Use <code>Flow.Parallel</code> to create branching paths that run in parallel.</p>
<ComponentExample code={parallelCode}>
  <Flow>
    <Flow.Node>Start</Flow.Node>
    <Flow.Parallel>
      <Flow.List>
        <Flow.Node>Branch A1</Flow.Node>
        <Flow.Node>Branch A2</Flow.Node>
      </Flow.List>
      <Flow.Node>Branch B</Flow.Node>
      <Flow.Node>Branch C</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Vertical Orientation</h3>
<p>
  Set <code>orientation="vertical"</code> to lay nodes out top-to-bottom instead of the
  default left-to-right. Connectors, parallel branches, and <code>align</code> all adapt
  to the vertical axis.
</p>
<ComponentExample code={verticalCode}>
  <Flow orientation="vertical">
    <Flow.Node>Step 1</Flow.Node>
    <Flow.Node>Step 2</Flow.Node>
    <Flow.Node>Step 3</Flow.Node>
  </Flow>
</ComponentExample>
<p>
  Parallel branches work the same way in vertical flows. In this orientation
  <code>align</code> controls horizontal alignment of nodes.
</p>
<ComponentExample code={verticalParallelCode}>
  <Flow orientation="vertical" align="center">
    <Flow.Node>Start</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Branch A</Flow.Node>
      <Flow.Node>Branch B</Flow.Node>
      <Flow.Node>Branch C</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Custom Node Styling</h3>
<p>
  Use the <code>render</code> prop to completely customize node appearance. The render prop
  accepts a React element that will be used instead of the default styled node.
</p>
<ComponentExample code={customStylingCode}>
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
</ComponentExample>

<h3>Centered Alignment</h3>
<p>
  Use the <code>align</code> prop to vertically center nodes. This is useful when nodes
  have different heights.
</p>
<ComponentExample code={centeredCode}>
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
</ComponentExample>

<h3>Complex Flow</h3>
<p>Combine sequential and parallel nodes to build complex workflows.</p>
<ComponentExample code={complexCode}>
  <Flow>
    <Flow.Parallel>
      <Flow.Node>HTTP Trigger</Flow.Node>
      <Flow.Node>Cron Trigger</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>Process Request</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Log Analytics</Flow.Node>
      <Flow.Node>Update Cache</Flow.Node>
      <Flow.Node>Send Notification</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>Complete</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Custom Anchor Points</h3>
<p>
  By default, connectors attach to the center of each node. Use <code>Flow.Anchor</code>
  with its <code>render</code> prop to specify custom attachment points. The <code>type</code> prop
  controls whether the anchor serves as a <code>"start"</code> point (where connectors
  leave) or <code>"end"</code> point (where connectors arrive).
</p>
<ComponentExample code={anchorCode}>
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
</ComponentExample>

<h3>Panning Large Diagrams</h3>
<p>
  When a diagram exceeds its container, Flow automatically enables panning. Drag
  to pan the viewport, or use the scroll wheel. Scrollbars appear on hover to
  indicate available scroll area.
</p>
<ComponentExample code={panningCode}>
  <Flow class="rounded-lg border border-kumo-hairline">
    <Flow.Node>Start</Flow.Node>
    <Flow.Node>Authenticate</Flow.Node>
    <Flow.Node>Validate</Flow.Node>
    <Flow.Node>Transform</Flow.Node>
    <Flow.Node>Process</Flow.Node>
    <Flow.Node>Store</Flow.Node>
    <Flow.Node>Notify</Flow.Node>
    <Flow.Node>Log</Flow.Node>
    <Flow.Node>Complete</Flow.Node>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Disabled Nodes</h3>
<p>
  Use the <code>disabled</code> prop on a node to visually indicate it's inactive.
  Connectors linking to disabled nodes are rendered with reduced opacity.
</p>
<!--
  The prose above reads as if the node itself dims. Measured in the browser: the
  disabled node has no data-disabled, no aria-disabled and opacity 1 — it looks
  exactly like an enabled node. Upstream is identical (node.tsx passes `disabled`
  to the store for the connector calculation and never reflects it in the DOM).
  What the page promises in its second sentence IS real: the two connectors
  touching the disabled node get class opacity-40 and computed opacity 0.4, while
  the other two stay at 1. Say which half happens, so nobody debugs a missing
  style that was never applied.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">What actually changes:</strong> the node itself
  <em>does not</em> look different — no dimming, no <code>aria-disabled</code>, no
  <code>data-disabled</code>. Only the <strong>connectors</strong> that touch it dim, to
  <code>opacity-40</code>. If you need the node to look inactive, style it yourself:
  <pre class="mt-3 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>&lt;Flow.Node disabled class="opacity-50"&gt;Backup&lt;/Flow.Node&gt;</code></pre>
</div>
<ComponentExample code={disabledCode}>
  <Flow>
    <Flow.Node>Request</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Primary Handler</Flow.Node>
      <Flow.Node disabled>Backup Handler (disabled)</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>Response</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Parallel Node Alignment</h3>
<p>
  Use the
  <code>align</code> prop on
  <code>Flow.Parallel</code>
  to control how nodes with different widths are aligned. Use
  <code>"start"</code>
  (default) to align left, or
  <code>"end"</code> to align
  right.
</p>
<ComponentExample code={parallelAlignCode}>
  <Flow>
    <Flow.Node>Start</Flow.Node>
    <Flow.Parallel align="end">
      <Flow.Node>Short</Flow.Node>
      <Flow.Node>Medium Length</Flow.Node>
      <Flow.Node>Very Long Node Name</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h2>Other Examples</h2>

<h3>Nested Node Lists in Parallel</h3>
<p>
  Use <code>Flow.List</code> inside <code>Flow.Parallel</code> to create parallel branches
  where each branch contains a sequence of connected nodes.
</p>
<ComponentExample code={nestedListCode}>
  <Flow>
    <Flow.Parallel>
      <Flow.List>
        <Flow.Node>Client Users</Flow.Node>
        <Flow.Node>Engineering Team Access</Flow.Node>
      </Flow.List>
      <Flow.List>
        <Flow.Parallel>
          <Flow.Node>All Authenticated Users</Flow.Node>
          <Flow.Node>Client Users</Flow.Node>
          <Flow.Node>Site Users</Flow.Node>
        </Flow.Parallel>
        <Flow.Node>Contractor Access</Flow.Node>
      </Flow.List>
    </Flow.Parallel>
    <Flow.Node>Destinations</Flow.Node>
  </Flow>
</ComponentExample>

<h2>Components</h2>
<p>Flow is a compound component. The root is <code>Flow</code> (a.k.a. <code>Flow.Root</code>); the parts are <code>Flow.Node</code>, <code>Flow.Parallel</code>, <code>Flow.List</code>, and <code>Flow.Anchor</code>. Nested <code>Flow.List</code> inside <code>Flow.Parallel</code> produces sequential branches.</p>

<h3>Flow</h3>
<p>The root container for flow diagrams. Provides panning and scrolling for large diagrams.</p>
<PropsTable component="Flow" />

<h3>Flow.Node</h3>
<PropsTable component="Flow.Node" />

<h3>Flow.Anchor</h3>
<PropsTable component="Flow.Anchor" />

<h3>Flow.Parallel</h3>
<PropsTable component="Flow.Parallel" />

<h3>Flow.List</h3>
<PropsTable component="Flow.List" />
