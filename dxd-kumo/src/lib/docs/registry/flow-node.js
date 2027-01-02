export default {
  "description": "A single step in the flow. Can be disabled (greyed out, no connectors through it) and supports custom rendering.",
  "props": [
    {
      "name": "id",
      "type": "string",
      "default": "—",
      "description": "Stable identifier. Generated automatically when omitted."
    },
    {
      "name": "render",
      "type": "Snippet",
      "default": "—",
      "description": "Custom element to render instead of the default styled node."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Renders the node in a disabled (dimmed) state."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Node content."
    }
  ]
};
