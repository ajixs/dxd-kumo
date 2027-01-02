export default {
  "description": "Accessible action menu anchored to a trigger.",
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "default": "false",
      "description": "Bindable open state."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Called when the primitive requests an open-state change."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Trigger, content, and other compound parts."
    }
  ]
};
