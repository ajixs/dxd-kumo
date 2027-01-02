export default {
  "description": "Primary interactive element inside a menu item; renders as a button or link, auto-wrapped in an <li>.",
  "props": [
    {
      "name": "icon",
      "type": "Component | Snippet | string",
      "default": "—",
      "description": "Icon rendered before the label."
    },
    {
      "name": "active",
      "type": "boolean",
      "default": "false",
      "description": "Marks the current route."
    },
    {
      "name": "size",
      "type": "\"base\" | \"sm\"",
      "default": "\"base\"",
      "description": "Button size — standard or compact nav item."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Renders the item as a link when provided."
    },
    {
      "name": "target",
      "type": "string",
      "default": "—",
      "description": "Link target — only meaningful with `href`."
    },
    {
      "name": "tooltip",
      "type": "string",
      "default": "—",
      "description": "Tooltip text shown while the sidebar is collapsed."
    },
    {
      "name": "itemId",
      "type": "string",
      "default": "—",
      "description": "Anchor id for `useSidebar().scrollToItem(id)`."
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
      "description": "Button label and optional trailing parts (MenuBadge, MenuChevron)."
    }
  ]
};
