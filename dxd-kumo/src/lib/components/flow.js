// Granular entry point for the Flow compound, mirroring the pattern of the
// other ported compounds: `import { Flow } from '@dxd/kumo/components/flow'`.
// Re-exports the compound namespace so the dotted API stays intact at both
// entry points.
import Flow from '../custom/flow-compound.js';
import FlowDiagram from '../custom/Flow.svelte';
import FlowNode from '../custom/FlowNode.svelte';
import FlowParallel from '../custom/FlowParallel.svelte';
import FlowList from '../custom/FlowList.svelte';
import FlowAnchor from '../custom/FlowAnchor.svelte';

export {
  Flow,
  FlowDiagram as Root,
  FlowNode as Node,
  FlowParallel as Parallel,
  FlowList as List,
  FlowAnchor as Anchor,
};
export {
  flowVariants,
  KUMO_FLOW_VARIANTS,
  KUMO_FLOW_DEFAULT_VARIANTS,
  KUMO_FLOW_WRAPPER_CLASSES,
  KUMO_FLOW_CONTENT_CLASSES,
  KUMO_FLOW_NODE_CLASSES,
  KUMO_FLOW_CONNECTORS_CLASSES,
  KUMO_FLOW_DISABLED_CONNECTOR_CLASSES,
} from '../custom/flow-variants.js';
