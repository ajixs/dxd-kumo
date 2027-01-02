export default {
  "description": "A dropdown that lets users select the number of items per page.",
  "props": [
    {
      "name": "value",
      "type": "number",
      "default": "—",
      "description": "Current page size value."
    },
    {
      "name": "onChange",
      "type": "(size: number) => void",
      "default": "—",
      "description": "Callback when the page size changes."
    },
    {
      "name": "options",
      "type": "number[]",
      "default": "[25, 50, 100, 250]",
      "description": "Available page size options."
    },
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "\"Per page:\"",
      "description": "Label text shown before the selector."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    }
  ]
};
