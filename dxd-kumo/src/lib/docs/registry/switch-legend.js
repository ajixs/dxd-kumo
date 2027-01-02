export default {
  "description": "Composable legend for `<Switch.Group>`. Exists so the legend can be styled (for example `class=\"sr-only\"`) instead of using the `legend` string prop.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Legend content."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes, e.g. `sr-only` to hide it visually."
    }
  ]
};
