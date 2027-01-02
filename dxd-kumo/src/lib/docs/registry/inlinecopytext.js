export default {
  "description": "Compact, borderless copy control for IDs and other short values displayed inline or inside dense table cells. Supports Clipboard API copying and a legacy copy fallback on HTTP origins.",
  "props": [
    {
      "name": "children",
      "type": "Snippet | string",
      "default": "—",
      "description": "Text or rich content to display. Its value is copied unless `value` is provided."
    },
    {
      "name": "value",
      "type": "string",
      "default": "—",
      "description": "The value to copy. Required when `children` is a snippet."
    },
    {
      "name": "variant",
      "type": "\"body\" | \"secondary\" | \"success\" | \"error\" | \"mono\" | \"mono-secondary\"",
      "default": "\"mono-secondary\"",
      "description": "Text variant; heading variants are not supported."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "—",
      "description": "Text size. Only \"lg\" is supported for mono variants."
    },
    {
      "name": "bold",
      "type": "boolean",
      "default": "—",
      "description": "Bold text; not supported for mono variants."
    },
    {
      "name": "truncate",
      "type": "boolean",
      "default": "true",
      "description": "Truncate overflowing text with an ellipsis."
    },
    {
      "name": "as",
      "type": "string",
      "default": "\"span\"",
      "description": "Element rendered for the text content."
    },
    {
      "name": "onCopy",
      "type": "function",
      "default": "—",
      "description": "Callback fired after text is copied successfully."
    },
    {
      "name": "onClick",
      "type": "function",
      "default": "—",
      "description": "Consumer click handler; call event.preventDefault() to suppress copying."
    },
    {
      "name": "labels",
      "type": "{ copyAction?: string, copied?: string }",
      "default": "—",
      "description": "Accessible labels for localization; default \"Copy to clipboard\" / \"Copied\"."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
