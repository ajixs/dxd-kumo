export default {
  "description": "Rich item with breadcrumbs, icons, and text highlighting.",
  "props": [
    {
      "name": "title",
      "type": "string",
      "default": "—",
      "description": "Display title text."
    },
    {
      "name": "breadcrumbs",
      "type": "string[]",
      "default": "—",
      "description": "Breadcrumb list for navigation context."
    },
    {
      "name": "titleHighlights",
      "type": "[number, number][]",
      "default": "—",
      "description": "Highlight ranges within the title."
    },
    {
      "name": "description",
      "type": "string",
      "default": "—",
      "description": "Description text."
    },
    {
      "name": "icon",
      "type": "Snippet",
      "default": "—",
      "description": "Optional icon snippet."
    },
    {
      "name": "value",
      "type": "string | object",
      "default": "—",
      "description": "The item value."
    },
    {
      "name": "onClick",
      "type": "function",
      "default": "—",
      "description": "Called when the item is clicked."
    },
    {
      "name": "showArrow",
      "type": "boolean",
      "default": "true",
      "description": "Show the arrow indicator."
    },
    {
      "name": "external",
      "type": "boolean",
      "default": "false",
      "description": "Show external link icon."
    },
    {
      "name": "nonInteractive",
      "type": "boolean",
      "default": "false",
      "description": "Disable selection behaviors."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
