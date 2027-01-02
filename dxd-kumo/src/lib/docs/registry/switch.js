export default {
  "description": "Two-state toggle with a built-in label. Squircle track + sliding thumb, default (blue) and neutral (monochrome) variants, three sizes.",
  "props": [
    {
      "name": "label",
      "type": "string | Snippet",
      "default": "—",
      "description": "Label content. When present, the switch is wrapped in a Field; omit it for a bare switch."
    },
    {
      "name": "labelTooltip",
      "type": "string",
      "default": "—",
      "description": "Tooltip shown next to the label via the info icon."
    },
    {
      "name": "variant",
      "type": "\"default\" | \"neutral\"",
      "default": "\"default\"",
      "description": "Visual variant: default is brand-blue when on, neutral is monochrome."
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
      "description": "Called with the new value whenever the switch toggles."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the switch."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "false",
      "description": "Marks the control as required; `required={false}` shows \"(optional)\"."
    },
    {
      "name": "controlFirst",
      "type": "boolean",
      "default": "true",
      "description": "When `true` the switch precedes its label; `false` puts the label first."
    },
    {
      "name": "transitioning",
      "type": "boolean",
      "default": "false",
      "description": "Sets `aria-busy` while an async change is in flight."
    },
    {
      "name": "id",
      "type": "string",
      "default": "—",
      "description": "Forwarded to the button so a custom label `for` stays in sync."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the track."
    }
  ]
};
