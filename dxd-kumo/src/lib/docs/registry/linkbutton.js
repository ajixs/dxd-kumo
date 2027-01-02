export default {
  "description": "Anchor element styled as a button.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Content rendered inside the link button."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via `cn()`."
    },
    {
      "name": "href",
      "type": "string",
      "default": "—",
      "description": "Link destination."
    },
    {
      "name": "external",
      "type": "boolean",
      "default": "—",
      "description": "When `true`, opens in a new tab with `rel=\"noopener noreferrer\"`."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "When `true`, renders a disabled button instead of an anchor."
    },
    {
      "name": "icon",
      "type": "string | Snippet",
      "default": "—",
      "description": "Icon name from the Kumo icon set, or a snippet. Rendered before children."
    },
    {
      "name": "shape",
      "type": "\"base\" | \"square\" | \"circle\"",
      "default": "\"base\"",
      "description": "Button shape."
    },
    {
      "name": "size",
      "type": "\"xs\" | \"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Button size."
    },
    {
      "name": "variant",
      "type": "\"primary\" | \"secondary\" | \"ghost\" | \"destructive\" | \"secondary-destructive\" | \"outline\"",
      "default": "\"ghost\"",
      "description": "Visual style of the button."
    },
    {
      "name": "title",
      "type": "Snippet",
      "default": "—",
      "description": "When set, wraps the link in a Tooltip with this content."
    }
  ]
};
