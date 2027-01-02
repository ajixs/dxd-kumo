export default {
  "description": "Check indicator for the selected radio item. Bits UI 2.x has no primitive — this is a Svelte adapter that renders a check when `checked` is true.",
  "props": [
    {
      "name": "checked",
      "type": "boolean",
      "default": "false",
      "description": "Whether to show the check."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Custom check element."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional indicator classes."
    }
  ]
};
