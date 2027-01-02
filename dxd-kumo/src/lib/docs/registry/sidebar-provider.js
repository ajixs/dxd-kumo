export default {
  "description": "Manages expand/collapse state and mobile detection; renders the flex wrapper with the width custom properties.",
  "props": [
    {
      "name": "defaultOpen",
      "type": "boolean",
      "default": "true",
      "description": "Initial open state when uncontrolled."
    },
    {
      "name": "open",
      "type": "boolean",
      "default": "—",
      "description": "Controlled open state."
    },
    {
      "name": "onOpenChange",
      "type": "function",
      "default": "—",
      "description": "Callback when open state changes."
    },
    {
      "name": "onOpenChangeComplete",
      "type": "function",
      "default": "—",
      "description": "Callback after the open or close transition finishes."
    },
    {
      "name": "variant",
      "type": "\"sidebar\" | \"floating\" | \"inset\"",
      "default": "\"sidebar\"",
      "description": "Sidebar layout variant."
    },
    {
      "name": "side",
      "type": "\"left\" | \"right\"",
      "default": "\"left\"",
      "description": "Which side the sidebar is on."
    },
    {
      "name": "collapsible",
      "type": "\"icon\" | \"offcanvas\" | \"none\"",
      "default": "\"icon\"",
      "description": "Collapse behaviour."
    },
    {
      "name": "resizable",
      "type": "boolean",
      "default": "false",
      "description": "Enable drag-to-resize on the sidebar edge."
    },
    {
      "name": "defaultWidth",
      "type": "number",
      "default": "256",
      "description": "Initial width in pixels when resizable."
    },
    {
      "name": "minWidth",
      "type": "number",
      "default": "200",
      "description": "Minimum width in pixels when resizing."
    },
    {
      "name": "maxWidth",
      "type": "number",
      "default": "480",
      "description": "Maximum width in pixels when resizing."
    },
    {
      "name": "onWidthChange",
      "type": "function",
      "default": "—",
      "description": "Callback when the width changes during resize."
    },
    {
      "name": "contained",
      "type": "boolean",
      "default": "false",
      "description": "Use absolute instead of fixed positioning when collapsed, keeping it inside a bounded parent."
    },
    {
      "name": "peekable",
      "type": "boolean",
      "default": "false",
      "description": "Hovering or focusing the collapsed sidebar temporarily expands it."
    },
    {
      "name": "animationDuration",
      "type": "number",
      "default": "250",
      "description": "Duration of the expand/collapse animation in milliseconds."
    },
    {
      "name": "mobileBreakpoint",
      "type": "number",
      "default": "768",
      "description": "Viewport width below which the sidebar renders as a mobile sheet."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the wrapper div."
    },
    {
      "name": "style",
      "type": "string",
      "default": "—",
      "description": "Inline styles for the wrapper div."
    }
  ]
};
