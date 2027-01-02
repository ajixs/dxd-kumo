export default {
  "description": "A specialized chart for displaying time-based data with opinionated defaults: time-typed x-axis, dashed lines for incomplete data, brush-based time range selection, and automatic tooltip deduplication. Built on Apache ECharts.",
  "props": [
    {
      "name": "echarts",
      "type": "typeof echarts",
      "default": "—",
      "description": "The ECharts core instance imported by the consumer. Passed rather than imported directly so the consumer controls which ECharts modules are bundled (tree-shaking)."
    },
    {
      "name": "type",
      "type": "\"line\" | \"bar\"",
      "default": "\"line\"",
      "description": "Visual style of each series."
    },
    {
      "name": "data",
      "type": "TimeseriesData[]",
      "default": "—",
      "description": "Array of time series data to display on the chart. Each series has name, data ([timestamp_ms, value] tuples), and color."
    },
    {
      "name": "markers",
      "type": "TimeseriesMarker[]",
      "default": "—",
      "description": "Vertical reference markers rendered on the time axis."
    },
    {
      "name": "thresholds",
      "type": "TimeseriesThreshold[]",
      "default": "—",
      "description": "Horizontal threshold lines rendered on the value axis."
    },
    {
      "name": "xAxisName",
      "type": "string",
      "default": "—",
      "description": "Label for the x-axis (time axis)."
    },
    {
      "name": "xAxisTickCount",
      "type": "number",
      "default": "—",
      "description": "Number of ticks to display on the x-axis."
    },
    {
      "name": "xAxisHideLabelOverlap",
      "type": "boolean",
      "default": "true",
      "description": "Whether overlapping x-axis labels are automatically hidden."
    },
    {
      "name": "xAxisTickFormat",
      "type": "function",
      "default": "—",
      "description": "Custom formatter for x-axis tick labels. Receives the raw timestamp in milliseconds."
    },
    {
      "name": "yAxisTickFormat",
      "type": "function",
      "default": "—",
      "description": "Custom formatter for y-axis tick labels."
    },
    {
      "name": "yAxisTickLabelFormat",
      "type": "function",
      "default": "—",
      "description": "Deprecated: use tooltipValueFormat instead. Formats tooltip values, not y-axis tick labels."
    },
    {
      "name": "yAxisName",
      "type": "string",
      "default": "—",
      "description": "Label for the y-axis (value axis)."
    },
    {
      "name": "yAxisTickCount",
      "type": "number",
      "default": "—",
      "description": "Number of ticks to display on the y-axis."
    },
    {
      "name": "yAxisMinInterval",
      "type": "number",
      "default": "—",
      "description": "Minimum interval between y-axis ticks. Set to 1 for discrete count data."
    },
    {
      "name": "tooltipValueFormat",
      "type": "function",
      "default": "—",
      "description": "Custom formatter for tooltip values. Takes precedence over the deprecated yAxisTickLabelFormat prop."
    },
    {
      "name": "tooltipTimestampFormat",
      "type": "function",
      "default": "—",
      "description": "Custom formatter for tooltip timestamps. Defaults to the browser locale and time zone."
    },
    {
      "name": "tooltipFooter",
      "type": "string",
      "default": "—",
      "description": "Footer text rendered below the series rows in the tooltip."
    },
    {
      "name": "tooltipMode",
      "type": "\"all\" | \"single\"",
      "default": "\"all\"",
      "description": "Controls which series are shown in the tooltip: all series at the hovered timestamp, or only the series whose value is closest to the cursor."
    },
    {
      "name": "tooltipMaxItems",
      "type": "number",
      "default": "10",
      "description": "Maximum number of series rows shown in the tooltip when tooltipMode is \"all\". Additional series are hidden with a +N more footer."
    },
    {
      "name": "tooltipBoundary",
      "type": "\"clipping-ancestors\" | Element | Element[]",
      "default": "\"clipping-ancestors\"",
      "description": "Constrains the tooltip to stay within a specific element or region."
    },
    {
      "name": "tooltipFollowCursor",
      "type": "\"both\" | \"x\"",
      "default": "\"both\"",
      "description": "Which axis the tooltip follows the cursor on. \"x\" locks the tooltip to a fixed vertical position relative to the chart."
    },
    {
      "name": "incomplete",
      "type": "{ before?: number, after?: number }",
      "default": "—",
      "description": "Indicates incomplete data periods with optional before/after timestamps in ms."
    },
    {
      "name": "enableLegendSelection",
      "type": "boolean",
      "default": "false",
      "description": "When true, adds a hidden ECharts legend so consumers can drive series visibility imperatively. Toggled-off series are also excluded from the tooltip."
    },
    {
      "name": "height",
      "type": "number",
      "default": "350",
      "description": "Height of the chart in pixels."
    },
    {
      "name": "onTimeRangeChange",
      "type": "function",
      "default": "—",
      "description": "Callback fired when user selects a time range via brush selection."
    },
    {
      "name": "isDarkMode",
      "type": "boolean",
      "default": "—",
      "description": "When true, switches the chart to ECharts built-in dark theme."
    },
    {
      "name": "gradient",
      "type": "boolean",
      "default": "—",
      "description": "When true, renders a vertical gradient fill beneath each line series. No effect when type is \"bar\"."
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "—",
      "description": "When true, hides the chart and displays a skeleton matching the chart type."
    },
    {
      "name": "ariaDescription",
      "type": "string",
      "default": "—",
      "description": "Accessible description for screen readers, passed to ECharts aria.label.description."
    },
    {
      "name": "optionUpdateBehavior",
      "type": "SetOptionOpts",
      "default": "—",
      "description": "Additional options passed as the second argument to chart.setOption(). Defaults to { notMerge: false, lazyUpdate: true }."
    }
  ]
};
