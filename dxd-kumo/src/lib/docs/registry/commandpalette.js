export default {
  "description": "Composable command palette with accessible keyboard navigation.",
  "props": [
    {
      "name": "open*",
      "type": "boolean",
      "default": "—",
      "description": "Controlled open state."
    },
    {
      "name": "onOpenChange",
      "type": "function",
      "default": "—",
      "description": "Called when open state changes."
    },
    {
      "name": "items",
      "type": "group[] | object[]",
      "default": "[]",
      "description": "Items for the command palette. Can be a flat array or grouped."
    },
    {
      "name": "value",
      "type": "string",
      "default": "''",
      "description": "Controlled input value (search term)."
    },
    {
      "name": "onValueChange",
      "type": "function",
      "default": "—",
      "description": "Called with the new search value."
    },
    {
      "name": "onItemHighlighted",
      "type": "function",
      "default": "—",
      "description": "Called when an item is highlighted by keyboard navigation."
    },
    {
      "name": "itemToStringValue",
      "type": "function",
      "default": "—",
      "description": "Convert item to display string for accessibility."
    },
    {
      "name": "filter",
      "type": "function",
      "default": "—",
      "description": "Custom filter. null disables filtering."
    },
    {
      "name": "onSelect",
      "type": "function",
      "default": "—",
      "description": "Called when an item is selected (newTab from Cmd/Ctrl+Enter)."
    },
    {
      "name": "getSelectableItems",
      "type": "function",
      "default": "—",
      "description": "Get the flat list of selectable items from the items array."
    },
    {
      "name": "container",
      "type": "PortalContainer",
      "default": "`document.body`",
      "description": "Container element for the portal."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
