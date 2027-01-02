export default {
  "description": "Cloudflare logo as an inline SVG, in glyph or full wordmark form.",
  "props": [
    {
      "name": "variant",
      "type": "\"glyph\" | \"full\"",
      "default": "\"full\"",
      "description": "Glyph is the cloud mark only; full adds the CLOUDFLARE wordmark."
    },
    {
      "name": "color",
      "type": "\"color\" | \"black\" | \"white\"",
      "default": "\"color\"",
      "description": "Brand colors, solid black, or solid white for dark backgrounds."
    },
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes, typically for width. Remaining SVG attributes are forwarded."
    }
  ]
};
