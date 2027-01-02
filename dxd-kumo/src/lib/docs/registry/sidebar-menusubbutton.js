export default {
  "description": "Button inside a sub-menu for nested navigation; auto-wraps in an <li>.",
  "props": [
    {
      "name": "active",
      "type": "boolean",
      "default": "false",
      "description": "Marks this sub-item as currently active/selected."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Navigation URL. When set, renders as a link via LinkProvider."
    },
    {
      "name": "target",
      "type": "string",
      "default": "—",
      "description": "Link target — only meaningful when `href` is provided."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Label and optional trailing parts (MenuBadge, MenuChevron)."
    }
  ]
};
