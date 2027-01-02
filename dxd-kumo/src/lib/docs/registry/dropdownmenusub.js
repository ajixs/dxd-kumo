export default {
  "description": "State root for a nested submenu.",
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "default": "false",
      "description": "Bindable submenu state."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Submenu state callback."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "SubTrigger and SubContent."
    }
  ]
};
