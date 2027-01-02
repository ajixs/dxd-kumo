export default {
  "description": "Data cell (<td>) with optional edge pinning.",
  "props": [
    {
      "name": "sticky",
      "type": "\"left\" | \"right\"",
      "default": "—",
      "description": "Pin the cell to the left or right edge of the scroll container. Adds position: sticky, an opaque background, and a gradient fade on the inner edge. Requires the table parent to have overflow-x: auto."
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
