export default {
  "description": "Shiki-powered syntax highlighting with optional line numbers, highlighted lines, themes, and copy action.",
  "props": [
    {
      "name": "code",
      "type": "string",
      "default": "—",
      "description": "Source code to highlight."
    },
    {
      "name": "lang",
      "type": "\"svelte\" | \"js\" | \"ts\" | \"tsx\" | \"bash\" | \"css\" | \"json\" | \"jsonc\"",
      "default": "\"ts\"",
      "description": "Syntax language used by Shiki."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"plain\"",
      "default": "\"default\"",
      "description": "`default` renders the bordered surface; `plain` drops it for embedding."
    },
    {
      "name": "highlightLines",
      "type": "number[]",
      "default": "[]",
      "description": "One-based line numbers to mark as highlighted."
    },
    {
      "name": "showLineNumbers",
      "type": "boolean",
      "default": "false",
      "description": "Display one-based line numbers."
    },
    {
      "name": "showCopyButton",
      "type": "boolean",
      "default": "false",
      "description": "Display an accessible copy action."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    }
  ]
};
