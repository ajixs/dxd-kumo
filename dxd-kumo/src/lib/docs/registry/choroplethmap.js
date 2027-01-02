export default {
  "description": "Geographic choropleth map. Regions of a GeoJSON land base are shaded by value using a continuous colour scale, joined by name.",
  "props": [
    {
      "name": "echarts",
      "type": "typeof echarts",
      "default": "—",
      "description": "The ECharts core module imported by the consumer (passed in for tree-shaking). Requires MapChart, VisualMapComponent, TooltipComponent, and a renderer registered via echarts.use([...])."
    },
    {
      "name": "geoJson",
      "type": "MapGeoJson",
      "default": "—",
      "description": "GeoJSON FeatureCollection whose regions are shaded by value."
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
      "description": "Raw data rows. The region key and value are read via the accessors."
    },
    {
      "name": "name",
      "type": "string | (row) => string",
      "default": "—",
      "description": "Region-key accessor. Each row is joined to a GeoJSON feature whose nameProperty equals this value."
    },
    {
      "name": "value",
      "type": "string | (row) => number",
      "default": "—",
      "description": "Value accessor — drives the region fill colour."
    },
    {
      "name": "nameProperty",
      "type": "string",
      "default": "\"name\"",
      "description": "GeoJSON feature property to join on. Real-world data is often more reliably matched on an ISO-code property (e.g. \"iso_a2\")."
    },
    {
      "name": "colorRange",
      "type": "string[]",
      "default": "—",
      "description": "Sequential colour ramp (low to high). Defaults to the Kumo choropleth blues, tuned to stay distinct from the no-data fill."
    },
    {
      "name": "min",
      "type": "number",
      "default": "data minimum",
      "description": "Lower bound of the continuous scale."
    },
    {
      "name": "max",
      "type": "number",
      "default": "data maximum",
      "description": "Upper bound of the continuous scale."
    },
    {
      "name": "noDataColor",
      "type": "string",
      "default": "—",
      "description": "Fill for regions with no matching data row. Defaults to the neutral land grey."
    },
    {
      "name": "showLegend",
      "type": "boolean",
      "default": "false",
      "description": "Show the visualMap colour legend."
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
      "name": "onRegionHover",
      "type": "(row | undefined) => void",
      "default": "—",
      "description": "Called as the pointer enters/leaves a region with data."
    },
    {
      "name": "onRegionClick",
      "type": "(row) => void",
      "default": "—",
      "description": "Called when a region with data is clicked."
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
