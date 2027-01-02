export default {
  "description": "Creatable multi-value input for values that do not come from a predefined option list.",
  "props": [
    {
      "name": "value",
      "type": "string[]",
      "default": "—",
      "description": "Controlled list of tags."
    },
    {
      "name": "defaultValue",
      "type": "string[]",
      "default": "[]",
      "description": "Initial tags when uncontrolled."
    },
    {
      "name": "onValueChange",
      "type": "(value: string[]) => void",
      "default": "—",
      "description": "Called with the next tag list whenever tags are added or removed."
    },
    {
      "name": "validateValue",
      "type": "(value, acceptedValues) => boolean",
      "default": "—",
      "description": "Rejects a tag before it is committed."
    },
    {
      "name": "maxValues",
      "type": "number",
      "default": "—",
      "description": "Maximum number of tags."
    },
    {
      "name": "labels",
      "type": "TagInputLabels",
      "default": "English defaults",
      "description": "Translations for generated input, remove, validation, and limit text."
    },
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "Label rendered through the Field wrapper."
    },
    {
      "name": "labelTooltip",
      "type": "string | Snippet",
      "default": "—",
      "description": "Tooltip shown next to the label."
    },
    {
      "name": "description",
      "type": "string | Snippet",
      "default": "—",
      "description": "Helper text displayed below the control."
    },
    {
      "name": "error",
      "type": "string | { message, match }",
      "default": "—",
      "description": "Error message and error ring."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"error\"",
      "default": "\"default\"",
      "description": "Visual variant of the control ring."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables input, tag removal, and form submission."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "default": "false",
      "description": "Keeps input focusable but blocks adding and removing tags."
    },
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Submits each accepted tag as a separate form value."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "false",
      "description": "Requires at least one tag for native validation."
    },
    {
      "name": "placeholder",
      "type": "string",
      "default": "—",
      "description": "Placeholder for the draft input."
    },
    {
      "name": "id",
      "type": "string",
      "default": "generated",
      "description": "Input element id."
    },
    {
      "name": "autoComplete",
      "type": "string",
      "default": "\"off\"",
      "description": "Forwarded autocomplete attribute."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional classes for the control container."
    }
  ]
};
