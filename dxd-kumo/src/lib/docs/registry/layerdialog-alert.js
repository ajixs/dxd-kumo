export default {
  "description": "A confirmation dialog: forces role=\"alertdialog\", always modal, blocks pointer dismissal, requires Actions.",
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "default": "false",
      "description": "Whether the alert dialog is open (bindable)."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Called when the open state changes."
    },
    {
      "name": "dismissDisabled",
      "type": "boolean",
      "default": "false",
      "description": "Prevent every user-initiated dismissal while work is pending."
    }
  ]
};
