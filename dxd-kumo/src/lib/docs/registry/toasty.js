export default {
  "description": "Toast notification provider with a fixed bottom-right viewport.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Application content. Toasts render above it via the viewport."
    },
    {
      "name": "toastManager",
      "type": "KumoToastManager",
      "default": "—",
      "description": "Optional manager from createKumoToastManager() for dispatching toasts outside the tree."
    },
    {
      "name": "container",
      "type": "Element | () => Element",
      "default": "—",
      "description": "Container element for the viewport (e.g. inside a Shadow DOM)."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
