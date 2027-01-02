export default {
  "description": "Single-select item inside a RadioGroup.",
  "props": [
    {
      "name": "value*",
      "type": "string",
      "default": "required",
      "description": "Value selected by this row."
    },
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
      "description": "Disables selection."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional row classes."
    }
  ]
};
