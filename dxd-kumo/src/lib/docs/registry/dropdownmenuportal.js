export default {
  "description": "Moves the menu popup to a target element. Wraps Bits UI Portal; prefer Content for most use cases.",
  "props": [
    {
      "name": "to",
      "type": "string | HTMLElement",
      "default": "document.body",
      "description": "Portal target container or selector."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Render inline without portalling."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Content to portal."
    }
  ]
};
