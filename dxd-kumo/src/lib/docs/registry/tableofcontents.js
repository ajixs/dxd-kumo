export default {
  "description": "Presentational compound component for section navigation with an active indicator bar.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Root markup: Title, List, Item, Group."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the root <nav> element."
    },
    {
      "name": "aria-label",
      "type": "string",
      "default": "\"Table of contents\"",
      "description": "Accessible label for the nav landmark."
    }
  ]
};
