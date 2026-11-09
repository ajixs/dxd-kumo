// Flow variants — 1:1 port of the class strings used across upstream
// `flow/diagram.tsx`, `flow/node.tsx` and `flow/connectors.tsx`.
//
// Upstream Flow has no cva-style variant maps (it is a structural component),
// so this module exposes the exact class strings used by each part plus the
// `orientation` variant axis of the node list, under the conventional
// `KUMO_FLOW_*` naming so the docs registry and tests can reference them.

/** Classes for the canvas wrapper element. */
export const KUMO_FLOW_WRAPPER_CLASSES = 'group isolate grow overflow-hidden';

/** Classes for the positioned content element. */
export const KUMO_FLOW_CONTENT_CLASSES = 'relative mx-auto';

/** Classes for the default styled node element. */
export const KUMO_FLOW_NODE_CLASSES =
  'absolute cursor-default rounded-md bg-kumo-base px-3 py-2 shadow ring ring-kumo-line';

/** Classes for the connectors SVG element. */
export const KUMO_FLOW_CONNECTORS_CLASSES = 'overflow-visible text-kumo-placeholder';

/** Class applied to disabled connectors (both nodes greyed out). */
export const KUMO_FLOW_DISABLED_CONNECTOR_CLASSES = 'opacity-40';

/** Flow orientation variant definitions (node list axis). */
export const KUMO_FLOW_VARIANTS = {
  orientation: {
    horizontal: {
      classes: '',
      description: 'Nodes progress left-to-right (default)',
    },
    vertical: {
      classes: 'flex flex-col',
      description: 'Nodes progress top-to-bottom',
    },
  },
};

export const KUMO_FLOW_DEFAULT_VARIANTS = {
  orientation: 'horizontal',
};

/**
 * Returns the merged node-list classes for a given orientation, mirroring the
 * upstream inline composition `cn("ml-0 list-none", vertical && "flex flex-col")`.
 */
export function flowVariants({
  orientation = KUMO_FLOW_DEFAULT_VARIANTS.orientation,
} = {}) {
  const axis = KUMO_FLOW_VARIANTS.orientation[orientation]?.classes ?? '';
  return {
    list: axis ? `ml-0 list-none ${axis}` : 'ml-0 list-none',
  };
}
