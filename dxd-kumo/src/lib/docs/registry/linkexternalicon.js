export default {
  "description": "Arrow-out-of-box SVG marking links that open outside the current site. aria-hidden and sized 1em to sit inline with text.",
  "props": [
    {
      "name": "class",
      "type": "string",
      "default": "''",
      "description": "Additional CSS classes (link-external-icon is always applied)."
    },
    {
      "name": "...props",
      "type": "SVGProps<SVGSVGElement>",
      "default": "—",
      "description": "Any other native SVG attribute (width, height, stroke-width, …)."
    }
  ]
};
