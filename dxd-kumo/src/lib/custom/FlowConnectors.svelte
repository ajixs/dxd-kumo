<script>
  // FlowConnectors — 1:1 port of upstream `flow/connectors.tsx` (FlowConnectors
  // + Connectors). Draws every edge as an SVG path using only computed
  // positions and measured node sizes — no DOM rect lookups. Absolutely
  // positioned by Flow to overlay the entire diagram.
  import { generateNodeId } from './flow-state.svelte.js';
  import { createRoundedPath } from './flow-connectors.js';

  let { edges = [], nodePositions = {}, nodes = {}, orientation = 'vertical' } = $props();

  const markerId = generateNodeId('kumo-flow-marker');

  // Build the connector list from edges + positions + measured sizes.
  const connectors = $derived.by(() => {
    const list = [];

    for (const [fromId, toId] of edges) {
      const fromPos = nodePositions[fromId];
      const toPos = nodePositions[toId];
      const fromNode = nodes[fromId];
      const toNode = nodes[toId];

      if (!fromPos || !toPos || !fromNode || !toNode) continue;

      const connector =
        orientation === 'vertical'
          ? {
              // bottom edge of the source node to top edge of target node.
              x1: fromPos.x + fromNode.width / 2,
              y1: fromPos.y + fromNode.height,
              x2: toPos.x + toNode.width / 2,
              y2: toPos.y,
            }
          : {
              // right edge of the source node; Y uses anchor midpoint when available.
              x1: fromPos.x + fromNode.width,
              y1: fromPos.y + (fromNode.startAnchorOffset ?? fromNode.height / 2),
              // left edge of the target node; Y uses anchor midpoint when available.
              x2: toPos.x,
              y2: toPos.y + (toNode.endAnchorOffset ?? toNode.height / 2),
            };

      list.push({
        ...connector,
        disabled: fromNode.disabled || toNode.disabled,
        fromId,
        toId,
        single: true,
      });
    }

    // Disabled connectors render first (below active ones).
    list.sort((a, b) => {
      if (a.disabled && !b.disabled) return -1;
      if (!a.disabled && b.disabled) return 1;
      return 0;
    });

    return list;
  });
</script>

<svg
  width="100%"
  height="100%"
  overflow="visible"
  aria-hidden="true"
  class="overflow-visible text-kumo-placeholder"
>
  <defs>
    <marker
      id={markerId}
      markerWidth="8"
      markerHeight="8"
      refX="0"
      refY="4"
      orient="auto"
      markerUnits="userSpaceOnUse"
    >
      <path
        d="M 0,1.5 Q 0,0 1.5,0 Q 3.5,1 5.8,3.2 Q 6.5,4 5.8,4.8 Q 3.5,7 1.5,8 Q 0,8 0,6.5 Z"
        fill="currentColor"
        stroke="none"
      />
    </marker>
  </defs>
  {#each connectors as connector, index (connector.fromId + '-' + connector.toId)}
    {@const path = createRoundedPath(connector, {
      isBottom: connector.isBottom,
      single: connector.single,
      orientation,
    })}
    {@const pathId = connector.fromId && connector.toId ? `${connector.fromId}-${connector.toId}` : `path-${index}`}
    <g class={connector.disabled ? 'opacity-40' : undefined}>
      <!-- SVG attribute names are case-sensitive: `stroke-width` and
           `marker-end` must be written as hyphenated literals. Svelte does not
           lowercase camelCase names on SVG elements, so `strokeWidth` /
           `markerEnd` land in the DOM as unknown attributes and the browser
           ignores them (1px lines, no arrowheads). -->
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        marker-end={`url(#${markerId})`}
        data-index={index}
        data-testid={pathId}
      />
    </g>
  {/each}
</svg>
