export default {
  "description": "A composite block that combines breadcrumbs and optional tabs for page navigation.",
  "props": [
    {
      "name": "breadcrumbs",
      "type": "Snippet",
      "default": "—",
      "description": "Required breadcrumb trail (Breadcrumbs compound) rendered in the top row."
    },
    {
      "name": "title",
      "type": "string",
      "default": "undefined",
      "description": "Optional page title rendered as an h1."
    },
    {
      "name": "description",
      "type": "string",
      "default": "undefined",
      "description": "Optional page description rendered under the title."
    },
    {
      "name": "tabs",
      "type": "TabsItem[]",
      "default": "undefined",
      "description": "Optional tab items { value, label } rendered with the Tabs component."
    },
    {
      "name": "defaultTab",
      "type": "string",
      "default": "undefined",
      "description": "Initial selected tab value for uncontrolled mode."
    },
    {
      "name": "onValueChange",
      "type": "(value: string) => void",
      "default": "undefined",
      "description": "Callback fired with the new tab value as a string."
    },
    {
      "name": "spacing",
      "type": "\"compact\" | \"base\" | \"relaxed\"",
      "default": "\"base\"",
      "description": "Spacing between header elements: gap-1 / gap-2 / gap-4."
    },
    {
      "name": "class",
      "type": "string",
      "default": "\"\"",
      "description": "Additional classes merged onto the root via cn(). `class` also accepted."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "undefined",
      "description": "Optional action controls rendered on the right side of the tabs row (only when tabs are set)."
    }
  ]
};
