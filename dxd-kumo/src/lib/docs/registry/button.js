export default {
  "description": "Displays a button or a component that looks like a button.",
  "props": [
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Content rendered inside the button."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes merged via `cn()`."
    },
    {
      "name": "icon",
      "type": "Snippet",
      "default": "—",
      "description": "Icon snippet rendered before children. Use `{#snippet icon()}…{/snippet}`."
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "—",
      "description": "Shows a loading spinner and disables interaction."
    },
    {
      "name": "title",
      "type": "string",
      "default": "—",
      "description": "When set, wraps the button in a Tooltip with this content."
    },
    {
      "name": "shape",
      "type": "\"base\" | \"square\" | \"circle\"",
      "default": "\"base\"",
      "description": "Button shape. `square`/`circle` for icon-only actions."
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
      "default": "\"secondary\"",
      "description": "Visual style of the button."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "—",
      "description": "Disables interaction."
    },
    {
      "name": "type",
      "type": "\"submit\" | \"reset\" | \"button\"",
      "default": "\"button\"",
      "description": "Native button type."
    }
  ]
};
