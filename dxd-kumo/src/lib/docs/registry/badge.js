export default {
  "description": "Small status label for categorizing or highlighting content.",
  "props": [
    {
      "name": "variant",
      "type": "\"primary\" | \"secondary\" | \"error\" | \"warning\" | \"success\" | \"info\" | \"red\" | \"green\" | \"neutral\" | \"orange\" | \"purple\" | \"teal\" | \"blue\" | \"outline\" | \"beta\" | \"destructive\" | \"teal-subtle\"",
      "default": "\"primary\"",
      "description": "Semantic or color variant."
    },
    {
      "name": "appearance",
      "type": "\"filled\" | \"dot\"",
      "default": "\"filled\"",
      "description": "Filled badge or outlined status dot."
    },
    {
      "name": "icon",
      "type": "Snippet",
      "default": "—",
      "description": "Optional icon snippet for filled badges; omitted for dot appearance."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Badge content."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
