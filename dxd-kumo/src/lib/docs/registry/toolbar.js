export default {
  "description": "Compose explicit toolbar controls into one clean grouped card.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Toolbar controls rendered as one grouped card."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Deprecated. Sets every supported item size. Omit this prop to use the default base size."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged onto the toolbar root."
    }
  ]
};
