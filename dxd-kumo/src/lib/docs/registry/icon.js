export default {
  "description": "Phosphor-style local icon set with no dependencies. See the Icon page for the searchable grid.",
  "props": [
    {
      "name": "name",
      "type": "string",
      "default": "—",
      "description": "Icon name (e.g. \"bell\", \"check\", \"arrow-right\"). See the grid on the Icon page."
    },
    {
      "name": "size",
      "type": "number",
      "default": "16",
      "description": "Icon size in px, applied to width and height."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"primary\" | \"success\" | \"danger\"",
      "default": "\"default\"",
      "description": "Semantic icon colour."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes (className is also accepted)."
    }
  ]
};
