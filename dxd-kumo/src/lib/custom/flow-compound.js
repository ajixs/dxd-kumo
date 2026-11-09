// Compound (namespace) surface for the Flow family, so both entry points —
// `import { Flow } from '@dxd/kumo'` and
// `import { Flow } from '@dxd/kumo/components/flow'` — expose the documented
// dotted API used by the docs page and fixtures:
//
//   <Flow orientation="horizontal">
//     <Flow.Node>Step 1</Flow.Node>
//     <Flow.Parallel>
//       <Flow.Node>Branch A</Flow.Node>
//       <Flow.Node>Branch B</Flow.Node>
//     </Flow.Parallel>
//     <Flow.Node>Step 3</Flow.Node>
//   </Flow>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (renderable as `<Flow>`), with the parts attached as static members. Member
// access in markup (`<Flow.Node>`) resolves to those members at compile time.

import FlowDiagram from './Flow.svelte';
import FlowNode from './FlowNode.svelte';
import FlowParallel from './FlowParallel.svelte';
import FlowList from './FlowList.svelte';
import FlowAnchor from './FlowAnchor.svelte';
import {
  KUMO_FLOW_VARIANTS,
  KUMO_FLOW_DEFAULT_VARIANTS,
  flowVariants,
} from './flow-variants.js';

const Flow = Object.assign(FlowDiagram, {
  Root: FlowDiagram,
  Node: FlowNode,
  Parallel: FlowParallel,
  List: FlowList,
  Anchor: FlowAnchor,
});

// Display names matching the upstream `displayName` values asserted by the
// ported unit tests.
Flow.Node.displayName = 'Flow.Node';
Flow.Anchor.displayName = 'Flow.Anchor';
Flow.Parallel.displayName = 'Flow.Parallel';
Flow.List.displayName = 'Flow.List';
Flow.displayName = 'Flow';

export default Flow;
export { Flow };
export {
  FlowDiagram as Root,
  FlowNode as Node,
  FlowParallel as Parallel,
  FlowList as List,
  FlowAnchor as Anchor,
};
export { FlowDiagram, FlowNode, FlowParallel, FlowList, FlowAnchor };
export { KUMO_FLOW_VARIANTS, KUMO_FLOW_DEFAULT_VARIANTS, flowVariants };
