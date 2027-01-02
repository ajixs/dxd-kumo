export default {
  "description": "Multi-line text input with optional Field wrapper (label, description, error) and auto-resize.",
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
      "description": "Helper text displayed below the textarea."
    },
    {
      "name": "error",
      "type": "string | { message: string | Snippet; match: string }",
      "default": "—",
      "description": "Error message or validation error object. Auto-applies error styling."
    },
    {
      "name": "autoResize",
      "type": "boolean",
      "default": "false",
      "description": "Automatically resize the textarea based on its content."
    },
    {
      "name": "minRows",
      "type": "number",
      "default": "1",
      "description": "Minimum number of rows to display when autoResize is enabled."
    },
    {
      "name": "maxRows",
      "type": "number",
      "default": "—",
      "description": "Maximum number of rows to grow to when autoResize is enabled; content beyond this scrolls."
    },
    {
      "name": "rows",
      "type": "number",
      "default": "—",
      "description": "Initial number of rows when autoResize is disabled."
    }
  ]
};
