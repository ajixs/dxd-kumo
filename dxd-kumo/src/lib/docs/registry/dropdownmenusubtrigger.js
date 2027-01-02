export default {
  "description": "Row that opens a nested submenu.",
  "props": [
    {
      "name": "icon",
      "type": "string | Snippet",
      "default": "—",
      "description": "Optional leading icon."
    },
    {
      "name": "inset",
      "type": "boolean",
      "default": "false",
      "description": "Force icon-aligned indentation."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the submenu trigger."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional row classes."
    }
  ]
};
