export default {
  "description": "Portals the backdrop and popup, validates the composition, and lays out the body surface.",
  "props": [
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\" | \"xl\"",
      "default": "\"base\"",
      "description": "Desktop-only dialog width (448/576/672/768px)."
    },
    {
      "name": "verticalAlign",
      "type": "\"top\" | \"center\"",
      "default": "\"center\"",
      "description": "Desktop-only vertical placement."
    },
    {
      "name": "closeLabel",
      "type": "string",
      "default": "locale \"Close\"",
      "description": "Accessible label for the automatic X button."
    },
    {
      "name": "container",
      "type": "HTMLElement | null",
      "default": "—",
      "description": "Portal container for the dialog and its action menus."
    }
  ]
};
