export default {
  "description": "Label-related props forwarded by form components (Input, InputArea, Select, Checkbox, Switch, SensitiveInput, Combobox) through the Field wrapper.",
  "props": [
    {
      "name": "label",
      "type": "Snippet",
      "default": "—",
      "description": "Label content (enables the Field wrapper)."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "—",
      "description": "When false: shows \"(optional)\" text. Also sets the HTML required attribute."
    },
    {
      "name": "labelTooltip",
      "type": "Snippet",
      "default": "—",
      "description": "Tooltip content shown via an info icon next to the label."
    }
  ]
};
