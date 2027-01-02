export default {
  "description": "Individual selectable option row. Object values round-trip through the internal primitive key bridge.",
  "props": [
    {
      "name": "value*",
      "type": "any",
      "default": "—",
      "description": "Value committed when this row is selected."
    },
    {
      "name": "key",
      "type": "string",
      "default": "—",
      "description": "Stable key for the rendered row."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables this option only."
    },
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "Row content (label, badges, hints)."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
