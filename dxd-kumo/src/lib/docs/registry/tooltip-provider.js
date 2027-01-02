export default {
  "description": "Groups multiple tooltips so that after the first tooltip has been shown, switching to another skips the open delay.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Tooltips to group."
    },
    {
      "name": "delayDuration",
      "type": "number",
      "default": "700",
      "description": "How long to wait before opening the first tooltip in the group, in milliseconds."
    },
    {
      "name": "skipDelayDuration",
      "type": "number",
      "default": "300",
      "description": "How long to keep the \"skip the open delay\" state active after a tooltip is shown, in milliseconds."
    },
    {
      "name": "disableClosingTrigger",
      "type": "boolean",
      "default": "false",
      "description": "When `true`, moving back onto the trigger does not close the tooltip."
    },
    {
      "name": "disableHoverableContent",
      "type": "boolean",
      "default": "false",
      "description": "When `true`, the tooltip content cannot be hovered to stay open."
    }
  ]
};
