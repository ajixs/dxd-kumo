export default {
  "description": "Container for icons, text, or compact buttons positioned at the start or end of the input.",
  "props": [
    {
      "name": "align",
      "type": "\"start\" | \"end\"",
      "default": "\"start\"",
      "description": "Position relative to the input."
    },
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
      "description": "Icons, text, spinners, or an InputGroupButton."
    }
  ]
};
