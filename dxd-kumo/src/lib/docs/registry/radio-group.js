export default {
  "description": "<fieldset> root. Wraps Radio.Legend (if used as child) and the items container; body-level label rendered as a styled <div>.",
  "props": [
    {
      "name": "legend",
      "type": "string | Snippet",
      "default": "—",
      "description": "Accessible label shown above the group."
    },
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "Radio.Item and Radio.Legend children."
    },
    {
      "name": "orientation",
      "type": "\"vertical\" | \"horizontal\"",
      "default": "\"vertical\"",
      "description": "Orientation of Radio.Item elements within the group."
    },
    {
      "name": "appearance",
      "type": "\"default\" | \"card\" | \"segmented\"",
      "default": "\"default\"",
      "description": "Appearance of Radio.Item elements. Card wraps items in a bordered card, segmented places them side by side."
    },
    {
      "name": "error",
      "type": "string",
      "default": "—",
      "description": "Group-level error shown below the group, applies a danger ring to items."
    },
    {
      "name": "description",
      "type": "string",
      "default": "—",
      "description": "Group-level description shown below the group."
    },
    {
      "name": "value",
      "type": "any",
      "default": "controlled",
      "description": "Controlled selected value."
    },
    {
      "name": "defaultValue",
      "type": "any",
      "default": "—",
      "description": "Initial selected value when uncontrolled."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disable all items in the group."
    },
    {
      "name": "controlPosition",
      "type": "\"start\" | \"end\"",
      "default": "\"end\" (card) | \"start\" (segmented) | \"start\" (default)",
      "description": "Placement of the radio control relative to the label."
    },
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Form name for the radio group."
    },
    {
      "name": "onValueChange",
      "type": "(value: any) => void",
      "default": "—",
      "description": "Called when selection changes; receives the selected value."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Size of the radio control + dot across all items. Per-item `size` overrides this."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the group."
    }
  ]
};
