export default {
  "description": "A Sankey diagram component for visualizing flow data between nodes using ECharts.",
  "props": [
    {
      "name": "echarts",
      "type": "typeof echarts",
      "default": "—",
      "description": "The ECharts core instance imported by the consumer, so the consumer controls which ECharts modules are bundled (tree-shaking)."
    },
    {
      "name": "nodes",
      "type": "SankeyNodeData[]",
      "default": "—",
      "description": "Array of nodes in the Sankey diagram."
    },
    {
      "name": "links",
      "type": "SankeyLinkData[]",
      "default": "—",
      "description": "Array of links connecting nodes by index."
    },
    {
      "name": "height",
      "type": "number",
      "default": "400",
      "description": "Height of the chart in pixels."
    },
    {
      "name": "showNodeValues",
      "type": "boolean",
      "default": "true if any node has a value",
      "description": "Show node values above labels."
    },
    {
      "name": "nodeLabelLayout",
      "type": "\"stacked\" | \"inline\"",
      "default": "\"stacked\"",
      "description": "Layout for node labels when showNodeValues is true. \"stacked\" shows the value on top and the name below; \"inline\" shows \"value name\" on a single line (better for small nodes)."
    },
    {
      "name": "formatValue",
      "type": "(value: number) => string",
      "default": "toLocaleString",
      "description": "Format function for node values."
    },
    {
      "name": "tooltipFormatter",
      "type": "(params: SankeyTooltipParams) => string",
      "default": "—",
      "description": "Custom tooltip formatter. Return an HTML string, or an empty string to hide the tooltip."
    },
    {
      "name": "nodeWidth",
      "type": "number",
      "default": "8",
      "description": "Width of each Sankey node bar."
    },
    {
      "name": "nodePadding",
      "type": "number",
      "default": "10",
      "description": "Vertical gap between nodes (mapped to ECharts nodeGap)."
    },
    {
      "name": "showTooltip",
      "type": "boolean",
      "default": "true",
      "description": "Enable the item tooltip."
    },
    {
      "name": "defaultNodeColor",
      "type": "string",
      "default": "—",
      "description": "Default node color when a node has no explicit color; falls back to the categorical palette."
    },
    {
      "name": "left",
      "type": "number | string",
      "default": "—",
      "description": "Left padding of the Sankey layout within the chart container. Accepts a number (px) or percentage string. ECharts default: \"5%\"."
    },
    {
      "name": "right",
      "type": "number | string",
      "default": "—",
      "description": "Right padding of the Sankey layout within the chart container. Accepts a number (px) or percentage string. ECharts default: \"5%\"."
    },
    {
      "name": "linkColor",
      "type": "\"gradient\" | \"gray\"",
      "default": "\"gradient\"",
      "description": "Link fill style: \"gradient\" blends source-to-target colors, \"gray\" uses flat gray."
    },
    {
      "name": "linkOpacity",
      "type": "number",
      "default": "0.5",
      "description": "Opacity of gradient links."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes applied to the chart container."
    },
    {
      "name": "isDarkMode",
      "type": "boolean",
      "default": "—",
      "description": "Initializes ECharts with its built-in dark theme; changing it re-creates the chart instance."
    },
    {
      "name": "onNodeClick",
      "type": "(node: SankeyNodeData) => void",
      "default": "—",
      "description": "Called when a node is clicked; receives the original node data."
    },
    {
      "name": "onLinkClick",
      "type": "(link: SankeyLinkData) => void",
      "default": "—",
      "description": "Called when a link is clicked; receives the original link data with id/isDrillable preserved."
    }
  ]
};
