export default {
  "description": "Animated circular spinner for indicating loading states.",
  "props": [
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via `cn()`."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\" | number",
      "default": "\"base\"",
      "description": "Size of the spinner. `sm` — 16px for inline use, `base` — 24px default, `lg` — 32px for prominent loading states, or a custom pixel number."
    },
    {
      "name": "aria-label",
      "type": "string",
      "default": "\"Loading\"",
      "description": "Accessible label announced by screen readers. Pass a translated string for internationalization."
    }
  ]
};
