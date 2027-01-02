export default {
  "description": "A single selectable option inside a Select.",
  "props": [
    {
      "name": "value",
      "type": "string | object",
      "default": "—",
      "description": "Value reported by onValueChange when selected."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables selection for this option."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Label content displayed in the option row."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes for the option row."
    }
  ]
};
