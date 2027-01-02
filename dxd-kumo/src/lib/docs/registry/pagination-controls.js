export default {
  "description": "First / previous / page selector / next / last navigation controls inside an InputGroup.",
  "props": [
    {
      "name": "controls",
      "type": "\"full\" | \"simple\"",
      "default": "\"full\"",
      "description": "Full renders first, previous, page input, next, and last buttons; simple renders only previous and next."
    },
    {
      "name": "pageSelector",
      "type": "\"input\" | \"dropdown\"",
      "default": "\"input\"",
      "description": "How the page number selector is rendered in \"full\" mode. \"dropdown\" renders an option for every page, so prefer \"input\" for large datasets."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    }
  ]
};
