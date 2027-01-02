export default {
  "description": "A button that closes the dialog when clicked.",
  "props": [
    {
      "name": "render",
      "type": "Snippet",
      "default": "—",
      "description": "Render snippet receiving close props, e.g. for a Kumo `Button`."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Close button content when `render` is not used."
    }
  ]
};
