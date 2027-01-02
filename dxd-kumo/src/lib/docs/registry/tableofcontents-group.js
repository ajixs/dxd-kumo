export default {
  "description": "Groups items under a labeled section with indented children. Pass `href` to make the label a clickable link, or omit for a plain title.",
  "props": [
    {
      "name": "label*",
      "type": "string",
      "default": "required",
      "description": "Label displayed above the group's items."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "URL the group label links to. When provided, the label renders as a clickable link with item styling."
    },
    {
      "name": "active",
      "type": "boolean",
      "default": "false",
      "description": "Whether this group's label represents the currently active section. Only applies when `href` is provided."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Item children, rendered in a nested list."
    }
  ]
};
