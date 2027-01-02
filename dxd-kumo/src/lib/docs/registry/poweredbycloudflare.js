export default {
  "description": "\"Powered by Cloudflare\" badge linking to cloudflare.com.",
  "props": [
    {
      "name": "color",
      "type": "\"color\" | \"black\" | \"white\"",
      "default": "\"color\"",
      "description": "Color scheme for the glyph and badge."
    },
    {
      "name": "href",
      "type": "string",
      "default": "\"https://www.cloudflare.com\"",
      "description": "Link destination. Opens in a new tab with rel=\"noopener noreferrer\"."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes."
    }
  ]
};
