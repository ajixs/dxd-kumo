export default {
  "description": "Responsive CSS grid layout container with preset column configurations.",
  "props": [
    {
      "name": "variant",
      "type": "\"2up\" | \"side-by-side\" | \"2-1\" | \"1-2\" | \"1-3up\" | \"3up\" | \"4up\" | \"6up\" | \"1-2-4up\"",
      "default": "\"2up\"",
      "description": "Responsive column layout."
    },
    {
      "name": "gap",
      "type": "\"none\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Space between grid items."
    },
    {
      "name": "mobileDivider",
      "type": "boolean",
      "default": "false",
      "description": "Show dividers between items on mobile for 4up layouts."
    },
    {
      "name": "item",
      "type": "boolean",
      "default": "false",
      "description": "Render a GridItem cell."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Grid items."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    }
  ]
};
