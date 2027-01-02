export default {
  "description": "A text component with a copy-to-clipboard button. Masks sensitive values, supports alternate text-to-copy, and an optional hover tooltip with an anchored \"Copied!\" toast.",
  "props": [
    {
      "name": "text",
      "type": "string",
      "default": "—",
      "description": "The text to display and copy to clipboard."
    },
    {
      "name": "textToCopy",
      "type": "string",
      "default": "—",
      "description": "If provided, this text is copied to the clipboard instead of `text`."
    },
    {
      "name": "masked",
      "type": "boolean",
      "default": "false",
      "description": "Masks the text initially and adds a control to reveal or hide it."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\"",
      "default": "\"lg\"",
      "description": "Size of the clipboard text field."
    },
    {
      "name": "class",
      "type": "string",
      "default": "",
      "description": "Additional CSS classes merged via cn(). `className` is also accepted for compatibility."
    },
    {
      "name": "onCopy",
      "type": "function",
      "default": "—",
      "description": "Callback fired after text is copied to clipboard."
    },
    {
      "name": "tooltip",
      "type": "{ text, copiedText, side }",
      "default": "—",
      "description": "Tooltip config. Shows tooltip on hover and a portalled copied toast on click; side positions both relative to the copy button."
    },
    {
      "name": "labels",
      "type": "{ copyAction, revealAction, hideAction }",
      "default": "—",
      "description": "Accessible labels for i18n."
    }
  ]
};
