export default {
  "description": "Directional process diagram with sequential and parallel branches, SVG connectors, and an optional pannable canvas.",
  "props": [
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "default": "\"horizontal\"",
      "description": "Direction of the flow."
    },
    {
      "name": "canvas",
      "type": "boolean",
      "default": "true",
      "description": "Whether to render the pannable canvas wrapper with scrollbars and pan gestures."
    },
    {
      "name": "align",
      "type": "\"start\" | \"end\" | \"center\"",
      "default": "\"start\"",
      "description": "Cross-axis alignment of nodes."
    },
    {
      "name": "padding",
      "type": "{ x?: number, y?: number }",
      "default": "{ x: 16, y: 64 }",
      "description": "Padding around the diagram content within the canvas."
    },
    {
      "name": "onOverflowChange",
      "type": "(overflow: { x: boolean, y: boolean }) => void",
      "default": "—",
      "description": "Callback fired when the diagram overflows the canvas on either axis."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Flow content: Flow.Node, Flow.Parallel, Flow.List, Flow.Anchor."
    }
  ]
};
