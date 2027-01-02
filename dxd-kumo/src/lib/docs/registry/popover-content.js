export default {
  "description": "Deprecated compatibility wrapper that combines Portal, Positioner, Popup, and Arrow. New code should compose the individual parts.",
  "props": [
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "default": "\"bottom\"",
      "description": "Preferred side of the trigger."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "default": "\"center\"",
      "description": "Alignment along the side axis."
    },
    {
      "name": "sideOffset",
      "type": "number",
      "default": "8",
      "description": "Distance between the trigger and the popup in pixels."
    },
    {
      "name": "alignOffset",
      "type": "number",
      "default": "0",
      "description": "Offset along the alignment axis in pixels."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the popup surface."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Popup content."
    }
  ]
};
