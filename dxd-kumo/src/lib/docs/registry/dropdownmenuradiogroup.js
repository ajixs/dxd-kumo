export default {
  "description": "Controls one selected radio item.",
  "props": [
    {
      "name": "value",
      "type": "string",
      "default": "''",
      "description": "Bindable selected value."
    },
    {
      "name": "onValueChange",
      "type": "(value: string) => void",
      "default": "—",
      "description": "Selected-value callback."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Radio items."
    }
  ]
};
