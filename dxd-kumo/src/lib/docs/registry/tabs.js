export default {
  "description": "Tab navigation with segmented or underline style, built on bits-ui Tabs with an animated active indicator.",
  "props": [
    {
      "name": "tabs",
      "type": "TabsItem[]",
      "default": "—",
      "description": "Array of tab items: `{ value, label: Snippet, className?, render?, nativeButton? }`."
    },
    {
      "name": "value",
      "type": "string",
      "default": "—",
      "description": "Bindable controlled value. When set, the component becomes controlled."
    },
    {
      "name": "selectedValue",
      "type": "string",
      "default": "first tab",
      "description": "Default selected value for uncontrolled mode. Ignored when `value` is set."
    },
    {
      "name": "onValueChange",
      "type": "(value: string) => void",
      "default": "—",
      "description": "Callback fired when the active tab changes."
    },
    {
      "name": "activateOnFocus",
      "type": "boolean",
      "default": "false",
      "description": "When true, tabs activate immediately upon arrow-key focus instead of requiring Enter/Space."
    },
    {
      "name": "variant",
      "type": "\"segmented\" | \"underline\"",
      "default": "\"segmented\"",
      "description": "Pill indicator on a filled track, or underline indicator below tab text."
    },
    {
      "name": "size",
      "type": "\"base\" | \"sm\"",
      "default": "\"base\"",
      "description": "Compact size matches `Input size=\"sm\"` height (h-6.5)."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the root element."
    },
    {
      "name": "listClassName",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the tab list element."
    },
    {
      "name": "indicatorClassName",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the indicator element."
    },
    {
      "name": "labels",
      "type": "{ scrollStart?: string, scrollEnd?: string }",
      "default": "—",
      "description": "Aria labels for the scroll buttons; English defaults."
    }
  ]
};
