export default {
  "description": "Compound input component for building inputs with icons, addons, inline suffixes, and action buttons.",
  "props": [
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "Visible Field label. Pass a string or a `label` snippet for rich content."
    },
    {
      "name": "description",
      "type": "string | Snippet",
      "default": "—",
      "description": "Helper text displayed below the control (hidden when `error` is present)."
    },
    {
      "name": "error",
      "type": "string | { message, match }",
      "default": "—",
      "description": "Validation error. A string always shows; an object matches browser `ValidityState` keys."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "—",
      "description": "When explicitly `false`, shows gray \"(optional)\" text after the label."
    },
    {
      "name": "labelTooltip",
      "type": "string | Snippet",
      "default": "—",
      "description": "Tooltip content displayed next to the label via an info icon."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Controls height, padding, font size, and child icon size."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the input and every button in the group."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes for the group root. Remaining attributes are forwarded."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "InputGroupInput, InputGroupAddon, InputGroupButton, and InputGroupSuffix parts."
    }
  ]
};
