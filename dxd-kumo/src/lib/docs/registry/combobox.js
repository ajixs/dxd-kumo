export default {
  "description": "Searchable combobox input with filter, object values, and multi-select chip support. Built on bits-ui Combobox with parity to Base UI.",
  "props": [
    {
      "name": "items",
      "type": "string[] | object[] | Collection",
      "default": "[]",
      "description": "Options to display. Can be strings, objects with {value, label}, or a Collection from createItems."
    },
    {
      "name": "value",
      "type": "string | object | (string|object)[]",
      "default": "—",
      "description": "Controlled current value. Objects supported via isItemEqualToValue."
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
      "description": "Called with the new value (array for multiple mode)."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "default": "false",
      "description": "Enables multi-select mode with chips."
    },
    {
      "name": "filter",
      "type": "(item, inputValue) => boolean | null",
      "default": "contains",
      "description": "Filter function. null disables filtering (show all). Default: case-insensitive contains."
    },
    {
      "name": "isItemEqualToValue",
      "type": "(a, b) => boolean",
      "default": "—",
      "description": "Custom comparator for object values."
    },
    {
      "name": "label",
      "type": "Snippet",
      "default": "—",
      "description": "Label rendered via Field wrapper."
    },
    {
      "name": "labelTooltip",
      "type": "Snippet",
      "default": "—",
      "description": "Tooltip shown next to the label."
    },
    {
      "name": "description",
      "type": "Snippet",
      "default": "—",
      "description": "Helper text below the control."
    },
    {
      "name": "error",
      "type": "string | object",
      "default": "—",
      "description": "Error state; string sets the error message."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "false",
      "description": "Marks the field required in forms."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Trigger and input size variant."
    },
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "default": "\"bottom\"",
      "description": "Preferred popup side."
    },
    {
      "name": "sideOffset",
      "type": "number",
      "default": "4",
      "description": "Gap between trigger and popup."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "default": "\"start\"",
      "description": "Popup alignment."
    },
    {
      "name": "alignOffset",
      "type": "number",
      "default": "—",
      "description": "Additional alignment offset."
    },
    {
      "name": "container",
      "type": "HTMLElement",
      "default": "—",
      "description": "Portal mount container."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the entire control."
    },
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Form field name for hidden input submission."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
