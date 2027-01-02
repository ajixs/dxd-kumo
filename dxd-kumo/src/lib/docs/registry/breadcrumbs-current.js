export default {
  "description": "The current page crumb (aria-current=\"page\").",
  "props": [
    {
      "name": "loading",
      "type": "boolean",
      "default": "false",
      "description": "Replace the label with a SkeletonLine."
    },
    {
      "name": "icon",
      "type": "Snippet | string",
      "default": "—",
      "description": "Icon rendered before the crumb label."
    }
  ]
};
