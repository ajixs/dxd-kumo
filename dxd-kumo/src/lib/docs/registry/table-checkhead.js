export default {
  "description": "Header cell whose checkbox covers the entire cell area (\"Select all rows\").",
  "props": [
    {
      "name": "checked",
      "type": "boolean",
      "default": "false",
      "description": "Checkbox checked state."
    },
    {
      "name": "indeterminate",
      "type": "boolean",
      "default": "false",
      "description": "Checkbox indeterminate state."
    },
    {
      "name": "onCheckedChange",
      "type": "(checked, eventDetails) => void",
      "default": "—",
      "description": "Called with the new checked state and details including the original DOM event."
    },
    {
      "name": "onValueChange",
      "type": "(checked: boolean) => void",
      "default": "—",
      "description": "Deprecated alias kept for backward compatibility; fired alongside onCheckedChange."
    },
    {
      "name": "label",
      "type": "string",
      "default": "\"Select all rows\"",
      "description": "Accessible name for the checkbox."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the checkbox."
    }
  ]
};
