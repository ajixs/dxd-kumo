<script>
  // FlowDoc — documentation page for the Flow compound component.
  // Follows the EmptyDoc / TableOfContentsDoc pattern: ComponentExample +
  // Snippet + PropsTable, with examples ported from the upstream flow.mdx.
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import FlowUsage from './demos/flow/Usage.svelte';
  import FlowParallel from './demos/flow/Parallel.svelte';
  import FlowVertical from './demos/flow/Vertical.svelte';
  import FlowVerticalParallel from './demos/flow/VerticalParallel.svelte';
  import FlowCustomStyling from './demos/flow/CustomStyling.svelte';
  import FlowComplex from './demos/flow/Complex.svelte';
  import FlowAnchor from './demos/flow/Anchor.svelte';
  import FlowCentered from './demos/flow/Centered.svelte';
  import FlowPanning from './demos/flow/Panning.svelte';
  import FlowDisabled from './demos/flow/Disabled.svelte';
  import FlowParallelAlign from './demos/flow/ParallelAlign.svelte';
  import FlowNestedList from './demos/flow/NestedList.svelte';
  import usageCode from './demos/flow/Usage.svelte?raw';
  import parallelCode from './demos/flow/Parallel.svelte?raw';
  import verticalCode from './demos/flow/Vertical.svelte?raw';
  import verticalParallelCode from './demos/flow/VerticalParallel.svelte?raw';
  import customStylingCode from './demos/flow/CustomStyling.svelte?raw';
  import complexCode from './demos/flow/Complex.svelte?raw';
  import anchorCode from './demos/flow/Anchor.svelte?raw';
  import centeredCode from './demos/flow/Centered.svelte?raw';
  import panningCode from './demos/flow/Panning.svelte?raw';
  import disabledCode from './demos/flow/Disabled.svelte?raw';
  import parallelAlignCode from './demos/flow/ParallelAlign.svelte?raw';
  import nestedListCode from './demos/flow/NestedList.svelte?raw';

  const barrelCode = `import { Flow } from '@dxd/kumo';`;
  const granularCode = `import { Flow } from '@dxd/kumo/components/flow';`;


  // Hero + Parallel Branches: nested Flow.List inside Flow.Parallel.










</script>

<h1>Flow</h1>
<p>A diagram builder for rendering directed flow diagrams: sequential steps, parallel branches, and nested groups, with SVG connectors drawn between measured nodes. Pan and scroll the canvas when the diagram overflows its container.</p>

<ComponentExample code={parallelCode}>
  <FlowParallel />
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
  <FlowUsage />
</ComponentExample>

<h3>Parallel Branches</h3>
<p>Use <code>Flow.Parallel</code> to create branching paths that run in parallel.</p>
<ComponentExample code={parallelCode}>
  <FlowParallel />
</ComponentExample>

<h3>Vertical Orientation</h3>
<p>
  Set <code>orientation="vertical"</code> to lay nodes out top-to-bottom instead of the
  default left-to-right. Connectors, parallel branches, and <code>align</code> all adapt
  to the vertical axis.
</p>
<ComponentExample code={verticalCode}>
  <FlowVertical />
</ComponentExample>
<p>
  Parallel branches work the same way in vertical flows. In this orientation
  <code>align</code> controls horizontal alignment of nodes.
</p>
<ComponentExample code={verticalParallelCode}>
  <FlowVerticalParallel />
</ComponentExample>

<h3>Custom Node Styling</h3>
<p>
  Use the <code>render</code> prop to completely customize node appearance. The render prop
  accepts a React element that will be used instead of the default styled node.
</p>
<ComponentExample code={customStylingCode}>
  <FlowCustomStyling />
</ComponentExample>

<h3>Centered Alignment</h3>
<p>
  Use the <code>align</code> prop to vertically center nodes. This is useful when nodes
  have different heights.
</p>
<ComponentExample code={centeredCode}>
  <FlowCentered />
</ComponentExample>

<h3>Complex Flow</h3>
<p>Combine sequential and parallel nodes to build complex workflows.</p>
<ComponentExample code={complexCode}>
  <FlowComplex />
</ComponentExample>

<h3>Custom Anchor Points</h3>
<p>
  By default, connectors attach to the center of each node. Use <code>Flow.Anchor</code>
  with its <code>render</code> prop to specify custom attachment points. The <code>type</code> prop
  controls whether the anchor serves as a <code>"start"</code> point (where connectors
  leave) or <code>"end"</code> point (where connectors arrive).
</p>
<ComponentExample code={anchorCode}>
  <FlowAnchor />
</ComponentExample>

<h3>Panning Large Diagrams</h3>
<p>
  When a diagram exceeds its container, Flow automatically enables panning. Drag
  to pan the viewport, or use the scroll wheel. Scrollbars appear on hover to
  indicate available scroll area.
</p>
<ComponentExample code={panningCode}>
  <FlowPanning />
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
  <FlowDisabled />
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
  <FlowParallelAlign />
</ComponentExample>

<h2>Other Examples</h2>

<h3>Nested Node Lists in Parallel</h3>
<p>
  Use <code>Flow.List</code> inside <code>Flow.Parallel</code> to create parallel branches
  where each branch contains a sequence of connected nodes.
</p>
<ComponentExample code={nestedListCode}>
  <FlowNestedList />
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
