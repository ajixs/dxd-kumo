export default {
  "description": "Independently toggleable menu item.",
  "props": [
    {
      "name": "checked",
      "type": "boolean",
      "default": "false",
      "description": "Bindable checked state."
    },
    {
      "name": "onCheckedChange",
      "type": "(checked: boolean) => void",
      "default": "—",
      "description": "Checked-state callback."
    },
    {
      "name": "closeOnSelect",
      "type": "boolean",
      "default": "true",
      "description": "Whether selection closes the menu."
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
