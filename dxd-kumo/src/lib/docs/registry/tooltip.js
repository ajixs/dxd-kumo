export default {
  "description": "Accessible popup that shows additional information on hover/focus.",
  "props": [
    {
      "name": "content",
      "type": "string",
      "default": "—",
      "description": "Text to display inside the tooltip popup."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Trigger element the tooltip attaches to."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via `cn()`."
    },
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "default": "\"top\"",
      "description": "Preferred side of the trigger to render the tooltip."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "default": "\"center\"",
      "description": "Alignment on the axis perpendicular to `side`."
    },
    {
      "name": "delay",
      "type": "number",
      "default": "600",
      "description": "How long to wait before opening the tooltip, in milliseconds."
    },
    {
      "name": "closeDelay",
      "type": "number",
      "default": "0",
      "description": "How long to wait before closing the tooltip, in milliseconds."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "—",
      "description": "When `true`, renders children without the tooltip."
    }
  ]
};
