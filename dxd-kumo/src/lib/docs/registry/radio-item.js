export default {
  "description": "Individual radio option. Builds on bits-ui RadioGroup.Item (role=\"radio\" button). Control dot always mounted (keepMounted parity).",
  "props": [
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "Item label text or snippet."
    },
    {
      "name": "description",
      "type": "string",
      "default": "—",
      "description": "Item description (card appearance only)."
    },
    {
      "name": "value",
      "type": "any",
      "default": "required",
      "description": "Value of the item."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"error\"",
      "default": "\"default\"",
      "description": "Variant of the item."
    },
    {
      "name": "appearance",
      "type": "\"default\" | \"card\" | \"segmented\"",
      "default": "inherits group",
      "description": "Override group appearance for this item."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the label element."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables this item."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\"",
      "default": "inherits group",
      "description": "Size of this item's radio control and dot. Inherits the group size when not set."
    }
  ]
};
