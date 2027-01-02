export default {
  "description": "Geographic bubble map. Bubbles are positioned by longitude/latitude over a GeoJSON land base and scaled between minRadius and maxRadius by value.",
  "props": [
    {
      "name": "echarts",
      "type": "typeof echarts",
      "default": "—",
      "description": "The ECharts core module imported by the consumer (passed in for tree-shaking). Requires MapChart, ScatterChart, TooltipComponent, and a renderer registered via echarts.use([...])."
    },
    {
      "name": "geoJson",
      "type": "MapGeoJson",
      "default": "—",
      "description": "GeoJSON FeatureCollection for the land base."
    },
    {
      "name": "mapName",
      "type": "string",
      "default": "—",
      "description": "Optional stable ECharts map registry name. Set this when the same GeoJSON is parsed into new object instances across mounts and should reuse one global ECharts registration."
    },
    {
      "name": "data",
      "type": "T[]",
      "default": "—",
      "description": "Raw data rows. Coordinates/value/name are read via the accessors."
    },
    {
      "name": "lng",
      "type": "string | (row) => number",
      "default": "—",
      "description": "Longitude accessor (key of T or function)."
    },
    {
      "name": "lat",
      "type": "string | (row) => number",
      "default": "—",
      "description": "Latitude accessor (key of T or function)."
    },
    {
      "name": "value",
      "type": "string | (row) => number",
      "default": "—",
      "description": "Value accessor — drives bubble size."
    },
    {
      "name": "name",
      "type": "string | (row) => string",
      "default": "—",
      "description": "Optional name accessor — used by the default tooltip."
    },
    {
      "name": "minRadius",
      "type": "number",
      "default": "6",
      "description": "Smallest bubble radius in px."
    },
    {
      "name": "maxRadius",
      "type": "number",
      "default": "26",
      "description": "Largest bubble radius in px."
    },
    {
      "name": "bubbleSize",
      "type": "(value) => number",
      "default": "—",
      "description": "Explicit bubble radius in px. Overrides the default minRadius/maxRadius scaling."
    },
    {
      "name": "bubbleColor",
      "type": "string | (row) => string",
      "default": "—",
      "description": "Bubble fill colour — constant or per-row. Defaults to the chart blue."
    },
    {
      "name": "bubbleBorderColor",
      "type": "string | (row) => string",
      "default": "\"transparent\"",
      "description": "Bubble border colour — constant or per-row."
    },
    {
      "name": "bubbleBorderWidth",
      "type": "number | (row) => number",
      "default": "0",
      "description": "Bubble border width in px — constant or per-row."
    },
    {
      "name": "center",
      "type": "[number, number]",
      "default": "—",
      "description": "Map center as [longitude, latitude]. Defaults to auto-fit."
    },
    {
      "name": "zoom",
      "type": "number",
      "default": "1.25",
      "description": "Zoom level — multiplies the auto-fit scale."
    },
    {
      "name": "roam",
      "type": "boolean",
      "default": "false",
      "description": "Enable drag-to-pan and scroll-to-zoom."
    },
    {
      "name": "projection",
      "type": "MapProjection | null",
      "default": "—",
      "description": "Geographic projection. Defaults to a latitude-clamped Mercator. Pass another d3-geo projection to override, or null for ECharts raw equirectangular plotting. Use a stable reference: a new object each render rebuilds the view and resets a roamed/zoomed map."
    },
    {
      "name": "showTooltip",
      "type": "boolean",
      "default": "true",
      "description": "Show the tooltip."
    },
    {
      "name": "valueFormat",
      "type": "(value) => string",
      "default": "toLocaleString()",
      "description": "Format the value for the default tooltip."
    },
    {
      "name": "tooltipFormatter",
      "type": "(row) => string",
      "default": "—",
      "description": "Override the tooltip content for a row. Returns an HTML string rendered by ECharts own tooltip. USE WITH CAUTION: the return value is injected as HTML. Escape any user-provided strings to avoid XSS."
    },
    {
      "name": "onBubbleHover",
      "type": "(row | undefined) => void",
      "default": "—",
      "description": "Called as the pointer enters/leaves a bubble."
    },
    {
      "name": "onBubbleClick",
      "type": "(row) => void",
      "default": "—",
      "description": "Called when a bubble is clicked."
    },
    {
      "name": "aspectRatio",
      "type": "number | string",
      "default": "—",
      "description": "Container aspect ratio as width / height (e.g. 1.7 or \"16 / 9\"). Defaults to the projected aspect of the displayed window. Pass height to fix a pixel height instead."
    },
    {
      "name": "height",
      "type": "number",
      "default": "—",
      "description": "Fixed chart height in pixels. Overrides aspectRatio when set."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    },
    {
      "name": "isDarkMode",
      "type": "boolean",
      "default": "false",
      "description": "Uses the dark chart palette."
    }
  ]
};
