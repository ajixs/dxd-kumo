export default {
  "description": "Inline text that flows seamlessly next to the typed value (e.g., `.workers.dev`).",
  "props": [
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Suffix content."
    }
  ]
};
