export default {
  "description": "Positions the popup relative to its trigger or an anchor.",
  "props": [
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "default": "\"bottom\"",
      "description": "Preferred side of the anchor."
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
      "description": "Distance between the anchor and the popup in pixels."
    },
    {
      "name": "alignOffset",
      "type": "number",
      "default": "0",
      "description": "Offset along the alignment axis in pixels."
    },
    {
      "name": "anchor",
      "type": "VirtualElement | Element | Function",
      "default": "—",
      "description": "Anchor the popup to this element instead of the trigger."
    },
    {
      "name": "container",
      "type": "string | HTMLElement",
      "default": "—",
      "description": "Portal container override."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Popup content."
    }
  ]
};
