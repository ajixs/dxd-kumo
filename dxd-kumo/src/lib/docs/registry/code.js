export default {
  "description": "Simple code display without syntax highlighting. Deprecated — use CodeHighlighted for highlighted code.",
  "props": [
    {
      "name": "code",
      "type": "string",
      "default": "—",
      "description": "Code string to display."
    },
    {
      "name": "lang",
      "type": "\"ts\" | \"tsx\" | \"jsonc\" | \"bash\" | \"css\"",
      "default": "\"ts\"",
      "description": "Language hint for the code content."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    },
    {
      "name": "style",
      "type": "CSS properties",
      "default": "—",
      "description": "Inline styles."
    }
  ]
};
