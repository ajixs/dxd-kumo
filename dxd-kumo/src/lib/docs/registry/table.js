export default {
  "description": "Semantic HTML table with alternating row backgrounds, compact and sticky headers, and sticky columns with gradient fades.",
  "props": [
    {
      "name": "layout",
      "type": "\"auto\" | \"fixed\"",
      "default": "\"auto\"",
      "description": "Table layout algorithm; \"fixed\" sizes columns via <colgroup>."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Table content: <colgroup>, Table.Header, Table.Body, Table.Footer."
    }
  ]
};
