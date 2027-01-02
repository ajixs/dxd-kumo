export default {
  "description": "Groups branches that run in parallel. Each child node/list becomes one branch.",
  "props": [
    {
      "name": "align",
      "type": "\"end\"",
      "default": "—",
      "description": "When \"end\", each branch is right-aligned to the widest branch."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Branches: Flow.Node or Flow.List children."
    }
  ]
};
