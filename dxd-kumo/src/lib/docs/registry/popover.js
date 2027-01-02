export default {
  "description": "A floating panel anchored to a trigger: rooted at Popover.Root, positioned through bits-ui, and portalled to body.",
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "default": "false",
      "description": "Bindable open state of the popover."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Open-state callback fired on every state change."
    },
    {
      "name": "side",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "default": "\"bottom\"",
      "description": "Edge of the trigger the popup opens toward."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "default": "\"center\"",
      "description": "Alignment along the edge axis."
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
      "name": "strategy",
      "type": "\"absolute\" | \"fixed\"",
      "default": "\"absolute\"",
      "description": "Which CSS position property to use."
    },
    {
      "name": "anchor",
      "type": "VirtualElement | Element | Function",
      "default": "—",
      "description": "Render the popup against this element instead of the trigger."
    },
    {
      "name": "customAnchor",
      "type": "VirtualElement | Element | Function",
      "default": "—",
      "description": "Same as anchor, required when the anchor is in the popper tree."
    },
    {
      "name": "container",
      "type": "string | HTMLElement",
      "default": "—",
      "description": "Portal target container; document.body by default."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Root markup: Trigger, Portal, Content, Title, Description, Close."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes. Not used on the root; forwarded to parts on request."
    }
  ]
};
