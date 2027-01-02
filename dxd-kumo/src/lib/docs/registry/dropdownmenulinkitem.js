export default {
  "description": "Canonical semantic anchor row for navigation.",
  "props": [
    {
      "name": "href*",
      "type": "string",
      "default": "required",
      "description": "Link destination."
    },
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
      "description": "Force icon-aligned indentation."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional anchor classes."
    }
  ]
};
