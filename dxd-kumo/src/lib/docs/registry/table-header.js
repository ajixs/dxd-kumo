export default {
  "description": "Header section (<thead>). Supports a compact variant and a sticky mode for scrollable containers.",
  "props": [
    {
      "name": "variant",
      "type": "\"default\" | \"compact\"",
      "default": "\"default\"",
      "description": "Compact uses smaller text, elevated th background, and marks the section with data-compact (drives sticky-head background)."
    },
    {
      "name": "sticky",
      "type": "boolean",
      "default": "false",
      "description": "Stick the header row to the top of the scroll container."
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
      "description": "Header rows."
    }
  ]
};
