export default {
  "description": "Invisible column-resize handle button, visible on group hover, positioned at the right edge of the header cell.",
  "props": [
    {
      "name": "onmousedown",
      "type": "function",
      "default": "—",
      "description": "Mouse handler to start resizing (e.g. TanStack getResizeHandler)."
    },
    {
      "name": "ontouchstart",
      "type": "function",
      "default": "—",
      "description": "Touch handler to start resizing (e.g. TanStack getResizeHandler)."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    }
  ]
};
