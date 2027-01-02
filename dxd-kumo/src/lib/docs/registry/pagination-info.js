export default {
  "description": "The \"Showing X-Y of Z\" info text.",
  "props": [
    {
      "name": "render",
      "type": "(props: { page, perPage, totalCount, pageShowingRange }) => string | Snippet",
      "default": "—",
      "description": "Custom render function for the info text."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Snippet content rendered as the info text."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    }
  ]
};
