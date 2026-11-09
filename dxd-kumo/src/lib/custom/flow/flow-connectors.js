// =============================================================================
// Flow connectors — 1:1 port of upstream `packages/kumo/src/components/flow/connectors.tsx`.
//
// `createRoundedPath` is the pure SVG-path serializer (unit-tested in
// `tests/flow.test.js`), extracted from the rendering so it stays DOM-free and
// matches the upstream path strings byte-for-byte. The SVG/React element
// rendering lives in the Svelte components under `src/lib/custom/flow/`.
// =============================================================================

/** Maximum vertical/horizontal distance between anchor points where the line
 *  would render as straight. Below this number, the line is drawn straight. */
export const FLAT_THRESHOLD = 2;

/**
 * Builds a rounded SVG path between two anchor points.
 *
 * @param {{ x1, y1, x2, y2 }} points
 * @param {{ cornerRadius?, midOffset?, arrowheadOffset?, isBottom?, single?, orientation? }} [opts]
 */
export function createRoundedPath(
  { x1, y1, x2, y2 },
  {
    cornerRadius: maxCornerRadius = 8,
    midOffset = 32,
    arrowheadOffset = 8,
    isBottom = false,
    single = false,
    orientation = "vertical",
  } = {},
) {
  /**
   * Cap the corner radius to half the vertical/horizontal distance between the
   * anchor points so the line still looks smooth even in small gaps.
   */
  const cornerRadius = Math.min(
    maxCornerRadius,
    Math.abs(orientation === "horizontal" ? (y2 - y1) / 2 : (x2 - x1) / 2),
  );
  if (orientation === "horizontal") {
    if (Math.abs(y2 - y1) <= FLAT_THRESHOLD)
      return `M ${x1} ${y1} L ${x2 - arrowheadOffset} ${y2}`;

    // Horizontal orientation: horizontal → vertical → horizontal
    // When single=true: vertical segment near endpoint for smooth S-curve
    // When single=false (junction exists):
    //   - isBottom=false (incoming): junction at start, turn near x1
    //   - isBottom=true (outgoing): junction at end, turn near x2
    const verticalX = single || isBottom ? x2 - midOffset : x1 + midOffset;
    const isGoingRight = x2 > x1;
    const horizontalSign = isGoingRight ? 1 : -1;
    const isGoingDown = y2 > y1;
    const verticalSign = isGoingDown ? 1 : -1;

    // First horizontal segment stops before the first corner
    const firstHorizontalEnd = verticalX - horizontalSign * cornerRadius;
    // Vertical segment starts after the first corner
    const verticalStart = y1 + verticalSign * cornerRadius;
    // Vertical segment stops before the second corner
    const verticalEnd = y2 - verticalSign * cornerRadius;
    // Second horizontal segment starts after the second corner
    const secondHorizontalStart = verticalX + horizontalSign * cornerRadius;
    // Path ends before the arrowhead (on x-axis)
    const pathEndX = x2 - horizontalSign * arrowheadOffset;

    const bottomCurveCommands = [
      `L ${firstHorizontalEnd} ${y1}`,
      `Q ${verticalX} ${y1} ${verticalX} ${verticalStart}`,
      single
        ? `L ${verticalX} ${verticalEnd} Q ${verticalX} ${y2} ${secondHorizontalStart} ${y2}`
        : `L ${verticalX} ${y2}`,
    ];

    const topCurveCommands = [
      single
        ? `L ${firstHorizontalEnd} ${y1} Q ${verticalX} ${y1} ${verticalX} ${verticalStart}`
        : `L ${verticalX} ${y1}`,
      `L ${verticalX} ${verticalEnd}`,
      `Q ${verticalX} ${y2} ${secondHorizontalStart} ${y2}`,
    ];

    const commands = [
      `M ${x1} ${y1}`,
      ...(isBottom ? bottomCurveCommands : topCurveCommands),
      `L ${pathEndX} ${y2}`,
    ];

    return commands.join(" ");
  }

  if (Math.abs(x2 - x1) <= FLAT_THRESHOLD)
    return `M ${x1} ${y1} L ${x2} ${y2 - arrowheadOffset}`;

  // Vertical orientation: vertical → horizontal → vertical
  // When single=true: horizontal segment near endpoint for smooth S-curve
  // When single=false (junction exists):
  //   - isBottom=false (incoming): junction at start, turn near y1
  //   - isBottom=true (outgoing): junction at end, turn near y2
  const horizontalY = single || isBottom ? y2 - midOffset : y1 + midOffset;
  const isGoingRight = x2 > x1;
  const horizontalSign = isGoingRight ? 1 : -1;
  const isGoingDown = y2 > y1;
  const verticalSign = isGoingDown ? 1 : -1;

  // First vertical segment stops before the first corner (going down)
  const firstVerticalEnd = horizontalY - cornerRadius;
  // Horizontal segment starts after the first corner
  const horizontalStart = x1 + horizontalSign * cornerRadius;
  // Horizontal segment stops before the second corner
  const horizontalEnd = x2 - horizontalSign * cornerRadius;
  // Second vertical segment starts after the second corner (going down)
  const secondVerticalStart = horizontalY + cornerRadius;
  // Path ends before the arrowhead
  const pathEndY = y2 - verticalSign * arrowheadOffset;

  const bottomCurveCommands = [
    `L ${x1} ${firstVerticalEnd}`,
    `Q ${x1} ${horizontalY} ${horizontalStart} ${horizontalY}`,
    single
      ? `L ${horizontalEnd} ${horizontalY} Q ${x2} ${horizontalY} ${x2} ${secondVerticalStart}`
      : `L ${x2} ${horizontalY}`,
  ];

  const topCurveCommands = [
    single
      ? `L ${x1} ${firstVerticalEnd} Q ${x1} ${horizontalY} ${horizontalStart} ${horizontalY}`
      : `L ${x1} ${horizontalY}`,
    `L ${horizontalEnd} ${horizontalY}`,
    `Q ${x2} ${horizontalY} ${x2} ${secondVerticalStart}`,
  ];

  const commands = [
    `M ${x1} ${y1}`, // Move the cursor to the starting point
    ...(isBottom ? bottomCurveCommands : topCurveCommands),
    `L ${x2} ${pathEndY}`, // Draw the final line to the end point
  ];

  return commands.join(" ");
}

// =============================================================================
// FlowConnectors helpers
// =============================================================================

/**
 * Builds the connector list from computed edges, node positions, and measured
 * node sizes — no DOM rect lookups needed.
 *
 * Horizontal edges connect source right-center to target left-center.
 * Vertical edges connect source bottom-center to target top-center.
 *
 * @param {{ edges, nodePositions, nodes, orientation }} param
 * @returns {Array<{x1,y1,x2,y2,disabled,fromId,toId,single}>}
 */
export function buildConnectors({ edges, nodePositions, nodes, orientation }) {
  const connectors = [];

  for (const [fromId, toId] of edges) {
    const fromPos = nodePositions[fromId];
    const toPos = nodePositions[toId];
    const fromNode = nodes[fromId];
    const toNode = nodes[toId];

    if (!fromPos || !toPos || !fromNode || !toNode) continue;

    const connector =
      orientation === "vertical"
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

    connectors.push({
      ...connector,
      disabled: fromNode.disabled || toNode.disabled,
      fromId,
      toId,
      single: true,
    });
  }

  return connectors;
}
