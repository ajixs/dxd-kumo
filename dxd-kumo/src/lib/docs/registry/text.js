export default {
  "description": "Typography component for various heading and copy styles.",
  "props": [
    {
      "name": "variant",
      "type": "\"heading\" | \"heading1\" | \"heading2\" | \"heading3\" | \"body\" | \"secondary\" | \"success\" | \"error\" | \"mono\" | \"mono-secondary\"",
      "default": "\"body\"",
      "description": "Text style variant. heading1-3 deprecated, use heading."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Text size. heading: base 16px / lg 20px. mono: sm 13px / lg 14px."
    },
    {
      "name": "bold",
      "type": "boolean",
      "default": "false",
      "description": "Bold font weight (only body variants: body, secondary, success, error)."
    },
    {
      "name": "truncate",
      "type": "boolean",
      "default": "false",
      "description": "Clip overflowing text with ellipsis. Adds truncate min-w-0."
    },
    {
      "name": "as",
      "type": "\"h1\"-\"h6\" | \"p\" | \"span\" | ...",
      "default": "body→p, mono/heading→span",
      "description": "HTML element override. Required for heading1-3."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Text content."
    }
  ]
};
