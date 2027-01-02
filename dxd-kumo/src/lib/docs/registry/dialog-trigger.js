export default {
  "description": "A button that opens the dialog when clicked.",
  "props": [
    {
      "name": "render",
      "type": "Snippet",
      "default": "—",
      "description": "Render snippet receiving trigger props, e.g. for a Kumo `Button`."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Trigger label content when `render` is not used."
    }
  ]
};
