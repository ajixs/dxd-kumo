export default {
  "description": "Individual selectable suggestion row. Shows a check icon when selected.",
  "props": [
    {
      "name": "value*",
      "type": "any",
      "default": "—",
      "description": "Suggestion value; its label is written into the input when selected."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables this option only."
    },
    {
      "name": "onSelect",
      "type": "function",
      "default": "—",
      "description": "Called when this suggestion is selected."
    },
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "Row content."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
