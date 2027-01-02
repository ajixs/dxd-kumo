export default {
  "description": "Individual checkbox within Checkbox.Group.",
  "props": [
    {
      "name": "label",
      "type": "string",
      "default": "—",
      "description": "Label text displayed next to the checkbox."
    },
    {
      "name": "description",
      "type": "string | Snippet",
      "default": "—",
      "description": "Description text below the label (card appearance only)."
    },
    {
      "name": "value",
      "type": "string",
      "default": "—",
      "description": "Value of the checkbox (required in a group)."
    },
    {
      "name": "checked",
      "type": "boolean",
      "default": "false",
      "description": "Checked state. Bindable with `bind:checked`."
    },
    {
      "name": "indeterminate",
      "type": "boolean",
      "default": "false",
      "description": "Indeterminate state. Bindable with `bind:indeterminate`."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables this item."
    },
    {
      "name": "onCheckedChange",
      "type": "(checked: boolean) => void",
      "default": "—",
      "description": "Called with the new checked value whenever it changes."
    },
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Name for form submission."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"error\"",
      "default": "\"default\"",
      "description": "Visual variant; error renders a danger ring."
    },
    {
      "name": "appearance",
      "type": "\"default\" | \"card\"",
      "default": "inherits group",
      "description": "Override the group appearance for this item."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the label wrapper."
    }
  ]
};
