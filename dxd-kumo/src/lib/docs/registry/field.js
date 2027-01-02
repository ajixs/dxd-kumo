export default {
  "description": "Form field wrapper with label, description, and error display around any control.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "The form control element(s) to wrap (Input, Select, Checkbox, etc.)."
    },
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "The label content."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "—",
      "description": "When `true`, no indicator. When explicitly `false`, shows gray \"(optional)\"."
    },
    {
      "name": "labelTooltip",
      "type": "string | Snippet",
      "default": "—",
      "description": "Tooltip content displayed next to the label via an info icon."
    },
    {
      "name": "error",
      "type": "string | { message: string | Snippet; match: boolean | keyof ValidityState }",
      "default": "—",
      "description": "String convenience or structured validation error matched against the wrapped control."
    },
    {
      "name": "description",
      "type": "string | Snippet",
      "default": "—",
      "description": "Helper text displayed below the control when no error object is present."
    },
    {
      "name": "controlFirst",
      "type": "boolean",
      "default": "false",
      "description": "When `true`, places the control before the label (for checkbox/switch layouts)."
    },
    {
      "name": "hideLabel",
      "type": "boolean",
      "default": "false",
      "description": "When `true`, renders layout/description/error but skips the label element."
    },
    {
      "name": "fieldId",
      "type": "string",
      "default": "generated",
      "description": "ID shared by the label and a context-aware child control."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via `cn()`."
    }
  ]
};
