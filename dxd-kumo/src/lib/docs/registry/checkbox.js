export default {
  "description": "A control that allows the user to toggle between checked and not checked. Features built-in label support with automatic horizontal layout.",
  "props": [
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "Label content. When present, the checkbox is wrapped in a label for an automatic accessible name."
    },
    {
      "name": "labelTooltip",
      "type": "string",
      "default": "—",
      "description": "Tooltip shown next to the label via the info icon."
    },
    {
      "name": "controlFirst",
      "type": "boolean",
      "default": "true",
      "description": "When true, the checkbox appears before the label; false puts the label first."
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
      "description": "Whether the checkbox is disabled."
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
      "name": "required",
      "type": "boolean",
      "default": "false",
      "description": "Whether the field is required."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"error\"",
      "default": "\"default\"",
      "description": "Visual variant; error renders a danger ring (visual only)."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the control."
    }
  ]
};
