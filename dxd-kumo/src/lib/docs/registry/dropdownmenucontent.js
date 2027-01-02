export default {
  "description": "Portalled, positioned and styled dropdown surface.",
  "props": [
    {
      "name": "side",
      "type": "\"top\" | \"right\" | \"bottom\" | \"left\"",
      "default": "\"bottom\"",
      "description": "Preferred popup side."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "default": "\"start\"",
      "description": "Popup alignment."
    },
    {
      "name": "sideOffset",
      "type": "number",
      "default": "8",
      "description": "Distance from the trigger."
    },
    {
      "name": "forceMount",
      "type": "boolean",
      "default": "false",
      "description": "Keep content mounted while closed."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional popup classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Menu rows."
    }
  ]
};
