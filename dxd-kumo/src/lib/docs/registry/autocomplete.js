export default {
  "description": "Free-form text input with an optional filtered suggestion list. Unlike Combobox, the value is not constrained to the items list.",
  "props": [
    {
      "name": "items*",
      "type": "string[] | object[]",
      "default": "[]",
      "description": "Options to display. Can be strings or objects with {value, label}."
    },
    {
      "name": "value",
      "type": "string | number | string[]",
      "default": "—",
      "description": "Controlled current value (free-form input text)."
    },
    {
      "name": "defaultValue",
      "type": "string | number | string[]",
      "default": "—",
      "description": "Initial value when uncontrolled."
    },
    {
      "name": "onValueChange",
      "type": "function",
      "default": "—",
      "description": "Called with the new value whenever the input text changes."
    },
    {
      "name": "open",
      "type": "boolean",
      "default": "—",
      "description": "Controls the popup open state."
    },
    {
      "name": "onOpenChange",
      "type": "function",
      "default": "—",
      "description": "Called when the popup opens or closes."
    },
    {
      "name": "filter",
      "type": "(item, inputValue) => boolean | null",
      "default": "contains",
      "description": "Filter function. null disables filtering (show all). Default: case-insensitive contains."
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
      "type": "string | { message, match }",
      "default": "—",
      "description": "Error message; object matches via Base UI error matching."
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
      "description": "Input size variant (h-5 / h-6.5 / h-9 / h-10)."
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
      "name": "placeholder",
      "type": "string",
      "default": "—",
      "description": "Input placeholder text."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "Autocomplete composition (InputGroup, Content). Omit to use defaults."
    }
  ]
};
