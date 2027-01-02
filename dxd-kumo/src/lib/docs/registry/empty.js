export default {
  "description": "Placeholder shown when a list, table, or page has no content to display, with optional icon, copyable command line, and action contents.",
  "props": [
    {
      "name": "title*",
      "type": "string",
      "default": "required",
      "description": "Primary heading for the empty state."
    },
    {
      "name": "description",
      "type": "string",
      "default": "—",
      "description": "Secondary description shown below the title; presence of it switches the title to heading/heading-lg."
    },
    {
      "name": "icon",
      "type": "Snippet",
      "default": "—",
      "description": "Decorative icon rendered above the title."
    },
    {
      "name": "commandLine",
      "type": "string",
      "default": "—",
      "description": "Shell command in a copyable code block; copy success shows a check icon for 1s."
    },
    {
      "name": "contents",
      "type": "Snippet",
      "default": "—",
      "description": "Additional content (buttons, links) rendered below the description."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Container size variant."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
