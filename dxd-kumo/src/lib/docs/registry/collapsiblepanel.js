export default {
  "description": "Container for collapsible content; shows/hides with animation. Rendering unstyled (parity dengan `Collapsible.Panel` upstream).",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Panel content."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    },
    {
      "name": "keepMounted",
      "type": "boolean",
      "default": "false",
      "description": "Keep the panel in the DOM when closed so internal state (input value, scroll) survives."
    },
    {
      "name": "forceMount",
      "type": "boolean",
      "default": "false",
      "description": "Alias kompatibilitas lokal untuk `keepMounted` (meneruskan prop `forceMount` bits-ui)."
    }
  ]
};
