export default {
  "description": "Controls the open state of the dialog. Renders no HTML element of its own.",
  "props": [
    {
      "name": "role",
      "type": "\"dialog\" | \"alertdialog\"",
      "default": "\"dialog\"",
      "description": "The ARIA role for the dialog. Use `\"alertdialog\"` for destructive or confirmation flows."
    },
    {
      "name": "disablePointerDismissal",
      "type": "boolean",
      "default": "false",
      "description": "When true, prevents the dialog from being dismissed by clicking outside."
    },
    {
      "name": "open",
      "type": "boolean",
      "default": "false",
      "description": "Controlled open state of the dialog."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Callback fired when the open state changes."
    }
  ]
};
