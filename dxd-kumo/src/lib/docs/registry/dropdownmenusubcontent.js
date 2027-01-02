export default {
  "description": "Portalled popup for nested menu items.",
  "props": [
    {
      "name": "sideOffset",
      "type": "number",
      "default": "8/2",
      "description": "Offset for the menu-to-trigger edge: 8 for top/bottom, 2 for left/right. Caller value wins."
    },
    {
      "name": "alignOffset",
      "type": "number",
      "default": "0/-6",
      "description": "Offset along the align line: 0 for top/bottom, -6 for left/right. Caller value wins."
    },
    {
      "name": "onPlaced",
      "type": "(args: { sideOffset: number, alignOffset: number }) => void",
      "default": "—",
      "description": "Callback fired after the popup is laid out; caller callback is composed, never discarded."
    },
    {
      "name": "forceMount",
      "type": "boolean",
      "default": "false",
      "description": "Keep content mounted while closed."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional popup classes."
    }
  ]
};
