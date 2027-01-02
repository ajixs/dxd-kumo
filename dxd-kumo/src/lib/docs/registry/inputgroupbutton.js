export default {
  "description": "Button for secondary actions like toggle, copy, or help. Renders inside an Addon in container mode, or standalone in individual/hybrid mode.",
  "props": [
    {
      "name": "tooltip",
      "type": "string | Snippet",
      "default": "—",
      "description": "When provided, wraps the button in a Tooltip. Automatically sets aria-label from a string value."
    },
    {
      "name": "tooltipSide",
      "type": "\"top\" | \"right\" | \"bottom\" | \"left\"",
      "default": "\"bottom\"",
      "description": "Preferred side for the tooltip popup."
    },
    {
      "name": "variant",
      "type": "\"primary\" | \"secondary\" | \"ghost\" | \"destructive\" | \"secondary-destructive\" | \"outline\"",
      "default": "\"ghost\"",
      "description": "Button visual style. Defaults to ghost."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "derived from group",
      "description": "One size down inside an Addon; matches the group size in individual mode."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes for the button."
    }
  ]
};
