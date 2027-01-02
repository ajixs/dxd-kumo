export default {
  "description": "Low-level wrapper around Apache ECharts. Manages the chart instance lifecycle (init, option updates, event binding, resize observation, disposal) while the consumer supplies the echarts module and full option object.",
  "props": [
    {
      "name": "echarts",
      "type": "typeof echarts",
      "default": "—",
      "description": "The ECharts core module imported by the consumer; passed in so the consumer controls which modules are bundled."
    },
    {
      "name": "options",
      "type": "KumoChartOption",
      "default": "—",
      "description": "ECharts option object passed to chart.setOption(). Tooltip formatter must use dangerousHtmlFormatter."
    },
    {
      "name": "optionUpdateBehavior",
      "type": "SetOptionOpts",
      "default": "{ notMerge: false, lazyUpdate: true }",
      "description": "Second argument to chart.setOption()."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes applied to the chart container div."
    },
    {
      "name": "isDarkMode",
      "type": "boolean",
      "default": "false",
      "description": "Initialises ECharts with its dark theme; changing it re-creates the chart instance."
    },
    {
      "name": "height",
      "type": "number",
      "default": "350",
      "description": "Height of the chart container in pixels."
    },
    {
      "name": "aspectRatio",
      "type": "number | string",
      "default": "—",
      "description": "Container aspect ratio (width / height); when set, height is ignored."
    },
    {
      "name": "onEvents",
      "type": "Partial<ChartEvents>",
      "default": "—",
      "description": "Subset of ECharts events to listen for; handlers are bound/unbound reactively."
    }
  ]
};
