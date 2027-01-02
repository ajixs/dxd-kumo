export default {
  "description": "Renders the popover outside the application DOM hierarchy.",
  "props": [
    {
      "name": "container",
      "type": "string | HTMLElement",
      "default": "—",
      "description": "Portal target; defaults to the provider container or document.body."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Positioner (or Content) children to portal."
    }
  ]
};
