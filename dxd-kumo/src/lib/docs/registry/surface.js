export default {
  "description": "Surface container. Deprecated — use LayerCard instead. Compatibility wrapper that keeps the Surface API.",
  "props": [
    {
      "name": "color",
      "type": "\"primary\" | \"secondary\"",
      "default": "\"primary\"",
      "description": "Surface color variant."
    },
    {
      "name": "render",
      "type": "Snippet",
      "default": "—",
      "description": "Custom root element. Replaces the deprecated `as` prop."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Surface content."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    }
  ]
};
