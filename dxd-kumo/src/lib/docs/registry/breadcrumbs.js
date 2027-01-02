export default {
  "description": "Navigation breadcrumb trail showing the current page's location in a hierarchy.",
  "props": [
    {
      "name": "size",
      "type": "\"sm\" | \"base\"",
      "default": "\"base\"",
      "description": "Breadcrumbs size; \"sm\" is compact breadcrumbs for dense UIs."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Breadcrumb children: Breadcrumbs.Link, Breadcrumbs.Separator, Breadcrumbs.Current, Breadcrumbs.Clipboard."
    }
  ]
};
