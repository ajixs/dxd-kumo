export default {
  "description": "Responsive navigation panel with expand/collapse, resize, mobile sheet, and collapsible sections.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Sidebar content — Header, Content, Footer, etc."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the sidebar element."
    },
    {
      "name": "contentClassName",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the inner content container."
    },
    {
      "name": "fullScreenOnMobile",
      "type": "boolean",
      "default": "false",
      "description": "On mobile, expand the sheet to the full viewport width and suppress the backdrop."
    }
  ]
};
