export default {
  "description": "Table row (<tr>). \"default\" stripes even rows with kumo-elevated; \"selected\" tints the row.",
  "props": [
    {
      "name": "variant",
      "type": "\"default\" | \"selected\"",
      "default": "\"default\"",
      "description": "Row background variant."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Row cells."
    }
  ]
};
