export default {
  "description": "Controls the open state of the layer dialog. Renders no element of its own.",
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "default": "false",
      "description": "Whether the dialog is open (bindable)."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Called when the open state changes (runs cleanup for X, Close, Escape, backdrop)."
    },
    {
      "name": "dismissDisabled",
      "type": "boolean",
      "default": "false",
      "description": "Prevent every user-initiated dismissal while dialog work is pending."
    },
    {
      "name": "disablePointerDismissal",
      "type": "boolean",
      "default": "false",
      "description": "Do not close the dialog when clicking outside it."
    },
    {
      "name": "modal",
      "type": "boolean",
      "default": "true",
      "description": "Kept for API parity; dialogs are always modal in this port."
    }
  ]
};
