export default {
  "description": "Select input for picking a value from a list of options.",
  "props": [
    {
      "name": "items",
      "type": "Record<string, string | { label, disabled }> | Array<{ label, value, disabled }>",
      "default": "—",
      "description": "Options. A record maps values to labels; an array supports custom ordering and disabled flags."
    },
    {
      "name": "value",
      "type": "string | object | (string|object)[]",
      "default": "—",
      "description": "Controlled current value. Objects are supported via identity equality."
    },
    {
      "name": "defaultValue",
      "type": "string | object | (string|object)[]",
      "default": "—",
      "description": "Initial value when uncontrolled."
    },
    {
      "name": "onValueChange",
      "type": "function",
      "default": "—",
      "description": "Called with the new value (or array for multiple)."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "default": "false",
      "description": "Allows selecting multiple options; value becomes an array."
    },
    {
      "name": "placeholder",
      "type": "Snippet",
      "default": "—",
      "description": "Text shown when no value is selected."
    },
    {
      "name": "label",
      "type": "Snippet",
      "default": "—",
      "description": "Label rendered above (or inside) the control."
    },
    {
      "name": "labelTooltip",
      "type": "Snippet",
      "default": "—",
      "description": "Tooltip shown next to the label via an info icon."
    },
    {
      "name": "description",
      "type": "Snippet",
      "default": "—",
      "description": "Helper text under the control."
    },
    {
      "name": "error",
      "type": "boolean | string | object",
      "default": "—",
      "description": "Error state; a string sets the error message."
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "false",
      "description": "Shows a skeleton line instead of options while loading."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the trigger and popup."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Trigger size variant."
    },
    {
      "name": "placement",
      "type": "\"top\" | \"bottom\"",
      "default": "\"bottom\"",
      "description": "Preferred popup side; flips on collision."
    },
    {
      "name": "alignItemWithTrigger",
      "type": "boolean",
      "default": "false",
      "description": "Aligns the popup over the trigger so the selected item sits under the cursor."
    },
    {
      "name": "multipleWithIndicator",
      "type": "boolean",
      "default": "false",
      "description": "Shows check indicators in multiple mode."
    },
    {
      "name": "renderValue",
      "type": "function",
      "default": "—",
      "description": "Custom render for the trigger value."
    },
    {
      "name": "renderOption",
      "type": "function",
      "default": "—",
      "description": "Custom render for each option row."
    },
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Form field name for hidden input submission."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "false",
      "description": "Marks the field required in forms."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
