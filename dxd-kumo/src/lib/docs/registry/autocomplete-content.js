export default {
  "description": "Dropdown container (Portal + Content). Default max height is min(available height, 24rem); min-width matches the anchor.",
  "props": [
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "List, Empty, and grouped children."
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
