export default {
  "description": "A footer with an automatic dismiss button and exactly one LayerDialog.Action.",
  "props": [
    {
      "name": "dismissLabel",
      "type": "string",
      "default": "\"Close\" / \"Cancel\"",
      "description": "Label for the automatic dismiss button; always closes the dialog."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Exactly one LayerDialog.Action."
    }
  ]
};
