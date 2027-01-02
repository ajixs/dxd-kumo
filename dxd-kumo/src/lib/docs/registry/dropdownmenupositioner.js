export default {
  "description": "Positions the popup against the trigger using the Content primitive. Prefer Content for most use cases; use Positioner for custom popup layout.",
  "props": [
    {
      "name": "sideOffset",
      "type": "number",
      "default": "8",
      "description": "Distance from the trigger."
    },
    {
      "name": "alignOffset",
      "type": "number",
      "default": "0",
      "description": "Alignment offset."
    },
    {
      "name": "forceMount",
      "type": "boolean",
      "default": "false",
      "description": "Keep content mounted while closed."
    },
    {
      "name": "container",
      "type": "string | HTMLElement",
      "default": "—",
      "description": "Portal target container."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional positioner classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Menu rows. The child snippet receives positional props from the primitive."
    }
  ]
};
