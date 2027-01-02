export default {
  "description": "A layout component for resource list pages. Page-level layouts provide consistent structure for common page patterns like resource lists, dashboards, and settings.",
  "props": [
    {
      "name": "title",
      "type": "string",
      "default": "''",
      "description": "Page title displayed at the top."
    },
    {
      "name": "description",
      "type": "string",
      "default": "''",
      "description": "Page description below the title."
    },
    {
      "name": "icon",
      "type": "Snippet",
      "default": "—",
      "description": "Icon displayed next to the title."
    },
    {
      "name": "usage",
      "type": "Snippet",
      "default": "—",
      "description": "Sidebar content for usage examples or quick start guides."
    },
    {
      "name": "additionalContent",
      "type": "Snippet",
      "default": "—",
      "description": "Additional sidebar content (e.g., resources, links). Also rendered below the main content on mobile."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Main content area for the resource list."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn(). `class` also accepted."
    }
  ]
};
