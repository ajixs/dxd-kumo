export default {
  "description": "Button that opens or closes the dropdown.",
  "props": [
    {
      "name": "render",
      "type": "Snippet<[props]>",
      "default": "—",
      "description": "Custom trigger snippet that spreads primitive props."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the trigger."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional trigger classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Default trigger content."
    }
  ]
};
