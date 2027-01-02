export default {
  "description": "The primary action. Renders a Kumo Button and accepts standard button attributes.",
  "props": [
    {
      "name": "variant",
      "type": "\"primary\" | \"destructive\"",
      "default": "\"primary\"",
      "description": "Primary action styling; use \"destructive\" for irreversible confirmations."
    },
    {
      "name": "menu",
      "type": "Snippet[]",
      "default": "—",
      "description": "Related actions rendered in a matching split-button menu."
    },
    {
      "name": "menuLabel",
      "type": "string",
      "default": "\"More actions\"",
      "description": "Accessible label for the split-button menu trigger."
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "false",
      "description": "Show a loader on the action button."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Standard button attributes (disabled, onclick, type, form, ...) are forwarded."
    }
  ]
};
