export default {
  "description": "Dropdown container (Portal + Positioner + Popup). Default max height is min(available height, 24rem); override with a class such as max-h-[200px].",
  "props": [
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "Input, Empty, List, and grouped children."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "default": "\"start\"",
      "description": "Popup alignment against the anchor."
    },
    {
      "name": "alignOffset",
      "type": "number",
      "default": "—",
      "description": "Additional alignment offset in pixels."
    },
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "default": "\"bottom\"",
      "description": "Preferred popup side."
    },
    {
      "name": "sideOffset",
      "type": "number",
      "default": "4",
      "description": "Gap between trigger and popup."
    },
    {
      "name": "anchor",
      "type": "HTMLElement",
      "default": "—",
      "description": "Anchors the popup to a different element than the trigger."
    },
    {
      "name": "avoidCollisions",
      "type": "boolean",
      "default": "true",
      "description": "Flips the popup when it would overflow the viewport."
    },
    {
      "name": "collisionBoundary",
      "type": "Element | Element[]",
      "default": "—",
      "description": "Elements used as collision boundaries."
    },
    {
      "name": "collisionPadding",
      "type": "number | Partial<Record<Side, number>>",
      "default": "—",
      "description": "Padding kept from the collision boundary."
    },
    {
      "name": "sticky",
      "type": "\"partial\" | \"always\"",
      "default": "—",
      "description": "Keeps the popup visible while the anchor scrolls."
    },
    {
      "name": "hideWhenDetached",
      "type": "boolean",
      "default": "false",
      "description": "Hides the popup when the anchor is fully clipped."
    },
    {
      "name": "strategy",
      "type": "\"absolute\" | \"fixed\"",
      "default": "—",
      "description": "Positioning strategy for the floating element."
    },
    {
      "name": "container",
      "type": "HTMLElement",
      "default": "—",
      "description": "Portal mount container."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
