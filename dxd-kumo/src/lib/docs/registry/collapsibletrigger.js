export default {
  "description": "Button that toggles the collapsible panel visibility.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Trigger content."
    },
    {
      "name": "render",
      "type": "Snippet<[props]>",
      "default": "—",
      "description": "Custom trigger element. Terima props primitive (aria/handler) dan spread ke elemen sendiri; pengganti Svelte-native dari `render` prop upstream."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    }
  ]
};
