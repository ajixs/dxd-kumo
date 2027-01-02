export default {
  "description": "Header cell (<th>) with optional edge pinning.",
  "props": [
    {
      "name": "sticky",
      "type": "\"left\" | \"right\"",
      "default": "—",
      "description": "Pin the header cell to a scroll-container edge; adds opaque background and a gradient fade at z-2."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Cell content."
    }
  ]
};
