export default {
  "description": "Disclosure component for showing/hiding content with animated transitions.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Collapsible content including Trigger and Panel."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes for the root."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables interaction."
    },
    {
      "name": "open",
      "type": "boolean",
      "default": "—",
      "description": "Controlled open state when paired with `onOpenChange`; use `bind:open` for Svelte two-way state."
    },
    {
      "name": "onOpenChange",
      "type": "(open: boolean) => void",
      "default": "—",
      "description": "Controlled-state change request. The parent must update `open` to accept it."
    },
    {
      "name": "defaultOpen",
      "type": "boolean",
      "default": "false",
      "description": "Initial open state when uncontrolled."
    }
  ]
};
