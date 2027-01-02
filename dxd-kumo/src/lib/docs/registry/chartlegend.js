export default {
  "description": "Pre-built legend item for use alongside a chart. Large variant is a stacked layout with a large value; small variant is a compact inline row.",
  "props": [
    {
      "name": "variant",
      "type": "\"small\" | \"large\"",
      "default": "\"small\"",
      "description": "Layout variant: \"large\" = stacked with large value, \"small\" = compact inline row."
    },
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Series name shown as a label."
    },
    {
      "name": "color",
      "type": "string",
      "default": "—",
      "description": "Hex color string for the series indicator dot."
    },
    {
      "name": "value",
      "type": "string",
      "default": "—",
      "description": "Formatted value string to display."
    },
    {
      "name": "unit",
      "type": "string",
      "default": "—",
      "description": "Optional unit label shown after the value (large variant only)."
    },
    {
      "name": "inactive",
      "type": "boolean",
      "default": "false",
      "description": "Renders the item at 50% opacity to indicate a deselected state."
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "false",
      "description": "Renders skeleton placeholders instead of content."
    },
    {
      "name": "onPointerEnter",
      "type": "function",
      "default": "—",
      "description": "Fired when a pointer enters the legend item."
    },
    {
      "name": "onPointerLeave",
      "type": "function",
      "default": "—",
      "description": "Fired when a pointer leaves the legend item."
    },
    {
      "name": "onClick",
      "type": "function",
      "default": "—",
      "description": "Fired when the legend item is clicked; adds cursor-pointer and keyboard activation."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
