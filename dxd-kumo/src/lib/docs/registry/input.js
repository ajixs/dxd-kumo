export default {
  "description": "Text input with optional Field wrapper (label, description, error).",
  "props": [
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Input size."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"error\"",
      "default": "\"default\" (auto \"error\" when error prop is set)",
      "description": "Visual variant. Deprecated in favour of the `error` prop."
    },
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "Label for the input (enables Field wrapper with label/description/error)."
    },
    {
      "name": "labelTooltip",
      "type": "string | Snippet",
      "default": "—",
      "description": "Tooltip content to display next to the label via an info icon."
    },
    {
      "name": "description",
      "type": "string | Snippet",
      "default": "—",
      "description": "Helper text displayed below the input."
    },
    {
      "name": "error",
      "type": "string | { message: string | Snippet; match: string }",
      "default": "—",
      "description": "Error message or validation error object. Auto-applies error styling."
    },
    {
      "name": "passwordManagerIgnore",
      "type": "boolean",
      "default": "false",
      "description": "Suppress browser extension password manager overlays on non-credential inputs."
    }
  ]
};
