export default {
  "description": "Label for form fields.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "The label content."
    },
    {
      "name": "showOptional",
      "type": "boolean",
      "default": "false",
      "description": "Shows gray \"(optional)\" text after the label."
    },
    {
      "name": "optionalLabel",
      "type": "Snippet",
      "default": "\"(optional)\"",
      "description": "Content shown when showOptional is true."
    },
    {
      "name": "tooltip",
      "type": "Snippet",
      "default": "—",
      "description": "Tooltip content displayed next to the label via an info icon."
    },
    {
      "name": "tooltipAriaLabel",
      "type": "string",
      "default": "\"More information\"",
      "description": "Accessible label for the tooltip button."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via `cn()`."
    },
    {
      "name": "htmlFor",
      "type": "string",
      "default": "—",
      "description": "The id of the form element this label is associated with."
    },
    {
      "name": "asContent",
      "type": "boolean",
      "default": "false",
      "description": "When true, renders the inline content without the outer label element."
    }
  ]
};
