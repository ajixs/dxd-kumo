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

  const usageCode = `<Flow>
  <Flow.Node>Step 1</Flow.Node>
  <Flow.Node>Step 2</Flow.Node>
  <Flow.Node>Step 3</Flow.Node>
</Flow>`;

  const sequentialCode = `<Flow>
  <Flow.Node>Request</Flow.Node>
  <Flow.Node>Validate</Flow.Node>
  <Flow.Node>Respond</Flow.Node>
</Flow>`;

  const parallelCode = `<Flow>
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Branch A</Flow.Node>
    <Flow.Node>Branch B</Flow.Node>
    <Flow.Node>Branch C</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const verticalCode = `<Flow orientation="vertical">
  <Flow.Node>Step 1</Flow.Node>
  <Flow.Node>Step 2</Flow.Node>
  <Flow.Node>Step 3</Flow.Node>
</Flow>`;

  const customStylingCode = `<Flow>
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

  const centeredCode = `<Flow align="center">
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Branch A</Flow.Node>
    <Flow.Node>Branch B</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const disabledCode = `<Flow>
  <Flow.Node>Request</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Primary Handler</Flow.Node>
    <Flow.Node disabled>Backup Handler</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Response</Flow.Node>
</Flow>`;

  const complexCode = `<Flow>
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

  const panningCode = `<Flow class="rounded-lg border border-kumo-hairline">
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

  const parallelAlignCode = `<Flow>
  <Flow.Node>Start</Flow.Node>
  <Flow.Parallel align="end">
    <Flow.Node>Short</Flow.Node>
    <Flow.Node>Medium Length</Flow.Node>
    <Flow.Node>Very Long Node Name</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>End</Flow.Node>
</Flow>`;

  const anchorCode = `<Flow>
  <Flow.Node>
    {#snippet render({ props, ref })}
      <li use:ref {...props} class="grid gap-1 px-3 py-2">
        <Flow.Anchor type="start">
          <span class="text-xs text-kumo-subtle">start</span>
        </Flow.Anchor>
        <span>my-worker</span>
        <Flow.Anchor type="end">
          <span class="text-xs text-kumo-subtle">end</span>
        </Flow.Anchor>
      </li>
    {/snippet}
  </Flow.Node>
</Flow>`;
</script>

<h1>Flow</h1>
<p>A diagram builder for rendering directed flow diagrams: sequential steps, parallel branches, and nested groups, with SVG connectors drawn between measured nodes. Pan and scroll the canvas when the diagram overflows its container.</p>

<ComponentExample code={usageCode}>
  <Flow>
    <Flow.Node>Step 1</Flow.Node>
    <Flow.Node>Step 2</Flow.Node>
    <Flow.Node>Step 3</Flow.Node>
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

<h3>Sequential</h3>
<p>Adjacent nodes connect in order.</p>
<ComponentExample code={sequentialCode}>
  <Flow>
    <Flow.Node>Request</Flow.Node>
    <Flow.Node>Validate</Flow.Node>
    <Flow.Node>Respond</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Parallel</h3>
<p>A node adjacent to a parallel group connects to every branch, and every branch connects to the following node.</p>
<ComponentExample code={parallelCode}>
  <Flow>
    <Flow.Node>Start</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Branch A</Flow.Node>
      <Flow.Node>Branch B</Flow.Node>
      <Flow.Node>Branch C</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Vertical</h3>
<p>Nodes progress top-to-bottom when <code>orientation="vertical"</code> is set.</p>
<ComponentExample code={verticalCode}>
  <div class="h-64">
    <Flow orientation="vertical">
      <Flow.Node>Step 1</Flow.Node>
      <Flow.Node>Step 2</Flow.Node>
      <Flow.Node>Step 3</Flow.Node>
    </Flow>
  </div>
</ComponentExample>

<h3>Custom Node Styling</h3>
<p>Swap the default node element with a <code>render</code> snippet. The snippet is called with props, children, and a ref action: spread the props onto your element and apply the ref action so the node can measure itself.</p>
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

<h3>Centered</h3>
<p>Parallel branches can be centered with <code>align="center"</code>.</p>
<ComponentExample code={centeredCode}>
  <Flow align="center">
    <Flow.Node>Start</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Branch A</Flow.Node>
      <Flow.Node>Branch B</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>End</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Complex Flow</h3>
<p>Parallel groups and sequential nodes compose into multi-stage diagrams.</p>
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

<h3>Disabled Nodes</h3>
<p>Set <code>disabled</code> on a node to grey it and its connectors.</p>
<ComponentExample code={disabledCode}>
  <Flow>
    <Flow.Node>Request</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Primary Handler</Flow.Node>
      <Flow.Node disabled>Backup Handler</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>Response</Flow.Node>
  </Flow>
</ComponentExample>

<h3>Custom Anchor Points</h3>
<p>Use <code>Flow.Anchor</code> inside a node to attach connectors at specific offsets rather than the node's edge center.</p>
<ComponentExample code={anchorCode}>
  <Flow>
    <Flow.Node>
      {#snippet render({ props, ref })}
        <li use:ref {...props} class="grid gap-1 px-3 py-2">
          <Flow.Anchor type="start">
            <span class="text-xs text-kumo-subtle">start</span>
          </Flow.Anchor>
          <span>my-worker</span>
          <Flow.Anchor type="end">
            <span class="text-xs text-kumo-subtle">end</span>
          </Flow.Anchor>
        </li>
      {/snippet}
    </Flow.Node>
  </Flow>
</ComponentExample>

<h3>Panning Large Diagrams</h3>
<p>When a diagram exceeds its container, Flow automatically enables panning. Drag to pan the viewport, or use the scroll wheel. Scrollbars appear on hover to indicate available scroll area.</p>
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

<h3>Parallel Node Alignment</h3>
<p>Use the <code>align</code> prop on <code>Flow.Parallel</code> to right-align each branch to the widest branch.</p>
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

<h2>Compound Components</h2>
<p>Flow is a compound component. The root is <code>Flow</code> (a.k.a. <code>Flow.Root</code>); the parts are <code>Flow.Node</code>, <code>Flow.Parallel</code>, <code>Flow.List</code>, and <code>Flow.Anchor</code>. Nested <code>Flow.List</code> inside <code>Flow.Parallel</code> produces sequential branches.</p>

<h2 id="flow-api">API Reference</h2>
<PropsTable component="Flow" />

<h3>Flow.Node</h3>
<PropsTable component="Flow.Node" />

<h3>Flow.Parallel</h3>
<PropsTable component="Flow.Parallel" />

<h3>Flow.List</h3>
<PropsTable component="Flow.List" />

<h3>Flow.Anchor</h3>
<PropsTable component="Flow.Anchor" />
