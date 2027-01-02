export default {
  "description": "Joins a small set of tightly-coupled buttons into a single control — most commonly a split button.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "The tightly-coupled buttons, usually two `Button`s joined side by side."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via `cn()`."
    },
    {
      "name": "aria-label",
      "type": "string",
      "default": "—",
      "description": "Accessible name for the group, required for the children when they are only icons."
    }
  ]
};
