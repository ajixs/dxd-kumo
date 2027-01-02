export default {
  "description": "Styled anchor for inline text links: inline, current (inherits color), and plain variants, with Link.ExternalIcon and LinkProvider routing hooks.",
  "props": [
    {
      "name": "variant",
      "type": "\"inline\" | \"current\" | \"plain\"",
      "default": "\"inline\"",
      "description": "Visual style: inline (link color + underline), current (inherits parent color + underline), plain (link color, no underline)."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Link destination. Use this for internal and external URLs alike."
    },
    {
      "name": "render",
      "type": "Snippet<[props]>",
      "default": "—",
      "description": "Snippet receiving the merged anchor props; bypasses LinkProvider for full control over the rendered element."
    },
    {
      "name": "to",
      "type": "string",
      "default": "—",
      "description": "Deprecated. Use href. Still resolves as a fallback and logs a dev warning."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes merged after the variant classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Link content."
    }
  ]
};
