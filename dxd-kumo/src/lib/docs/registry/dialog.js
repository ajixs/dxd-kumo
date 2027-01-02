export default {
  "description": "The main dialog container that renders the modal backdrop and popup.",
  "props": [
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\" | \"xl\"",
      "default": "\"base\"",
      "description": "Dialog width on desktop: 288px, 384px (default), 512px or 768px."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "style",
      "type": "string",
      "default": "—",
      "description": "Additional inline styles for the popup."
    },
    {
      "name": "container",
      "type": "HTMLElement | () => HTMLElement",
      "default": "—",
      "description": "Container element for the portal; defaults to `document.body`."
    }
  ]
};
