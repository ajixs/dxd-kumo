export default {
  "description": "Progress bar showing a measured value within a known range.",
  "props": [
    {
      "name": "value",
      "type": "number",
      "default": "—",
      "description": "Current value, as a percentage of the track."
    },
    {
      "name": "label*",
      "type": "string",
      "default": "—",
      "description": "Label text displayed above the track."
    },
    {
      "name": "customValue",
      "type": "string",
      "default": "—",
      "description": "Custom formatted value text displayed instead of percentage."
    },
    {
      "name": "showValue",
      "type": "boolean",
      "default": "true",
      "description": "Whether to display the percentage value next to the label."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the meter root."
    },
    {
      "name": "trackClassName",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the track (background bar)."
    },
    {
      "name": "indicatorClassName",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the indicator (filled bar)."
    }
  ]
};
