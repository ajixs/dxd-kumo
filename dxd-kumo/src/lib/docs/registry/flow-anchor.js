export default {
  "description": "Named connection point inside a Flow.Node. Connectors route through anchors.",
  "props": [
    {
      "name": "type",
      "type": "\"start\" | \"end\"",
      "default": "—",
      "description": "Determines if the anchor serves as a \"start\" or \"end\" point. Omitted to accept both."
    },
    {
      "name": "render",
      "type": "Snippet",
      "default": "—",
      "description": "Custom element to render instead of the default anchor dot."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Anchor content."
    }
  ]
};
