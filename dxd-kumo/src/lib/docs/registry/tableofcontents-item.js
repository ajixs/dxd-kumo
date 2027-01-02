export default {
  "description": "Individual navigation link. Set `active` for the current section. Use the `render` snippet to swap the anchor for a router link or button.",
  "props": [
    {
      "name": "active",
      "type": "boolean",
      "default": "false",
      "description": "Whether this item represents the currently active section."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Anchor target."
    },
    {
      "name": "render",
      "type": "Snippet",
      "default": "—",
      "description": "Custom element snippet receiving merged anchor props (`{ props, children }`)."
    },
    {
      "name": "onclick",
      "type": "(e: MouseEvent) => void",
      "default": "—",
      "description": "Click handler merged into the rendered anchor/custom element."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the link element."
    }
  ]
};
