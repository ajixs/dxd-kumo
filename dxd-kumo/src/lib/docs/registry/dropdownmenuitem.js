export default {
  "description": "Action row in a dropdown menu.",
  "props": [
    {
      "name": "variant",
      "type": "\"default\" | \"danger\"",
      "default": "\"default\"",
      "description": "Normal or destructive styling."
    },
    {
      "name": "icon",
      "type": "string | Snippet",
      "default": "—",
      "description": "Local icon name or icon snippet."
    },
    {
      "name": "inset",
      "type": "boolean",
      "default": "false",
      "description": "Force text alignment with icon rows."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables selection."
    },
    {
      "name": "onSelect",
      "type": "(event: Event) => void",
      "default": "—",
      "description": "Selection handler; prevent default to cancel closing."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Deprecated link compatibility; use LinkItem."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional row classes."
    }
  ]
};
