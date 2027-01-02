export default {
  "description": "Text input trigger of the autocomplete. Registers itself as the floating-layer anchor.",
  "props": [
    {
      "name": "placeholder",
      "type": "string",
      "default": "—",
      "description": "Placeholder shown when the input is empty."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Input size variant (h-5 / h-6.5 / h-9 / h-10). Matches upstream: passed directly to InputGroup."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "—",
      "description": "Disables the input; falls back to the root disabled prop."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
