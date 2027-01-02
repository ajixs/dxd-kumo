export default {
  "description": "Full-width message bar for informational, warning, or error notices.",
  "props": [
    {
      "name": "variant",
      "type": "\"default\" | \"alert\" | \"error\" | \"secondary\"",
      "default": "\"default\"",
      "description": "Visual style of the banner."
    },
    {
      "name": "size",
      "type": "\"base\" | \"sm\"",
      "default": "\"base\"",
      "description": "Banner size; \"sm\" is a compact banner for dialogs and other tight spaces."
    },
    {
      "name": "icon",
      "type": "Snippet",
      "default": "—",
      "description": "Icon element rendered before the banner content."
    },
    {
      "name": "title",
      "type": "string",
      "default": "—",
      "description": "Primary heading text for the banner. Use for i18n string injection."
    },
    {
      "name": "description",
      "type": "Snippet | string",
      "default": "—",
      "description": "Secondary description text displayed below the title."
    },
    {
      "name": "action",
      "type": "Snippet",
      "default": "—",
      "description": "Action slot for a CTA button or link. Compact banners render a Kumo `Link` inline with the description; CTAs render at the trailing end."
    },
    {
      "name": "text",
      "type": "string",
      "default": "—",
      "description": "Deprecated. Use `title` and `description` instead."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Deprecated. Use `title` and `description` instead for better i18n support."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
