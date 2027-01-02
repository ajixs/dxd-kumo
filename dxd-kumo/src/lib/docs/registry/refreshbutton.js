export default {
  "description": "Icon-only refresh button with spinning animation while loading.",
  "props": [
    {
      "name": "aria-label",
      "type": "string",
      "default": "\"Refresh\"",
      "description": "Accessible label."
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "—",
      "description": "When `true`, the icon spins (`animate-refresh`)."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Button size."
    }
  ]
};
