export default {
  "description": "Password/secret input that masks its value by default, reveals on click, and copies to clipboard on hover.",
  "props": [
    {
      "name": "value",
      "type": "string",
      "default": "—",
      "description": "Controlled value."
    },
    {
      "name": "defaultValue",
      "type": "string",
      "default": "''",
      "description": "Initial value when uncontrolled."
    },
    {
      "name": "onValueChange",
      "type": "function",
      "default": "—",
      "description": "Called with the new string value on input."
    },
    {
      "name": "onChange",
      "type": "function",
      "default": "—",
      "description": "Native change handler, called with the DOM event."
    },
    {
      "name": "onCopy",
      "type": "function",
      "default": "—",
      "description": "Called after the value is successfully copied to the clipboard."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Input size variant, matching Input."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"error\"",
      "default": "\"default\"",
      "description": "Style variant. Deprecated for error use — pass `error` instead."
    },
    {
      "name": "label",
      "type": "Snippet | string",
      "default": "—",
      "description": "Label content; enables the Field wrapper and the masked-state label."
    },
    {
      "name": "labelTooltip",
      "type": "Snippet | string",
      "default": "—",
      "description": "Tooltip shown next to the label via an info icon."
    },
    {
      "name": "description",
      "type": "Snippet | string",
      "default": "—",
      "description": "Helper text displayed below the input."
    },
    {
      "name": "error",
      "type": "string | { message, match }",
      "default": "—",
      "description": "Error message; truthy value auto-applies the error ring."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables reveal and copy actions."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "default": "false",
      "description": "Reveals without moving focus; suppresses the copy action."
    },
    {
      "name": "autoComplete",
      "type": "string",
      "default": "\"off\"",
      "description": "Forwarded autocomplete attribute."
    },
    {
      "name": "id",
      "type": "string",
      "default": "generated",
      "description": "Input element id."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional classes merged onto the container."
    }
  ]
};
