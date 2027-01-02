export default {
  "description": "Card container for both simple surfaces and layered layouts.",
  "props": [
    {
      "name": "layered",
      "type": "boolean",
      "default": "auto-detect",
      "description": "Layered mode (Secondary + Primary). Auto-detect dari children; set false/true untuk override manual."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Card content, or LayerCardSecondary + LayerCardPrimary."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    }
  ]
};
