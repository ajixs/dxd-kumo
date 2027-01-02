export default {
  "description": "A single labelled switch inside `<Switch.Group>`; reads `controlFirst` from the group and renders the switch plus its label.",
  "props": [
    {
      "name": "label",
      "type": "string",
      "default": "—",
      "description": "Label text displayed next to the switch."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"neutral\"",
      "default": "\"default\"",
      "description": "Visual variant of this item."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\" | \"lg\"",
      "default": "\"base\"",
      "description": "Track/thumb size."
    },
    {
      "name": "checked",
      "type": "boolean",
      "default": "false",
      "description": "Checked state. Bindable with `bind:checked`."
    },
    {
      "name": "onCheckedChange",
      "type": "(checked: boolean) => void",
      "default": "—",
      "description": "Called with the new value whenever this item toggles."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables this item."
    },
    {
      "name": "transitioning",
      "type": "boolean",
      "default": "false",
      "description": "Sets `aria-busy` while an async change is in flight."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the label wrapper."
    }
  ]
};
