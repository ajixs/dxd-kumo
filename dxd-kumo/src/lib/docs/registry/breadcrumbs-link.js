export default {
  "description": "Ancestor crumb. Ancestors do not shrink; only the current page truncates.",
  "props": [
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Target of the crumb link."
    },
    {
      "name": "icon",
      "type": "Snippet | string",
      "default": "—",
      "description": "Icon rendered before the crumb label."
    }
  ]
};
