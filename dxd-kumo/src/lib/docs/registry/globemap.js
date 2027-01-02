export default {
  "description": "Interactive SVG orthographic globe with hatched land and geographic markers. Drag or use arrow keys to rotate; markers fade at the horizon.",
  "props": [
    {
      "name": "landColor",
      "type": "string",
      "default": "—",
      "description": "Stroke color for the hatched land. Defaults to the neutral Kumo map area color."
    },
    {
      "name": "landHatchSpacing",
      "type": "number",
      "default": "10",
      "description": "Spacing between land hatch lines in view-box pixels."
    },
    {
      "name": "oceanColor",
      "type": "string",
      "default": "var(--color-kumo-base)",
      "description": "Fill behind the land and graticule."
    },
    {
      "name": "markers",
      "type": "GlobeMapMarker[]",
      "default": "—",
      "description": "Geographic points drawn above the land. Points fade at the horizon and back-facing points are hidden."
    },
    {
      "name": "markerColor",
      "type": "string",
      "default": "—",
      "description": "Default marker fill. Defaults to the Kumo chart blue."
    },
    {
      "name": "markerRadius",
      "type": "number",
      "default": "7",
      "description": "Default marker radius in view-box pixels."
    },
    {
      "name": "onMarkerClick",
      "type": "(marker) => void",
      "default": "—",
      "description": "Called when a visible marker is clicked. When omitted, markers are informational only (not focusable buttons)."
    },
    {
      "name": "defaultRotation",
      "type": "[number, number, number]",
      "default": "—",
      "description": "Initial globe rotation as [longitude, latitude, roll]."
    },
    {
      "name": "draggable",
      "type": "boolean",
      "default": "true",
      "description": "Allow pointer dragging to rotate the globe."
    },
    {
      "name": "autoRotate",
      "type": "boolean",
      "default": "false",
      "description": "Continuously rotate the globe horizontally. Pauses while the page is not visible."
    },
    {
      "name": "autoRotateSpeed",
      "type": "number",
      "default": "4",
      "description": "Horizontal auto-rotation speed in degrees per second."
    },
    {
      "name": "showGraticule",
      "type": "boolean",
      "default": "false",
      "description": "Draw latitude and longitude guides."
    },
    {
      "name": "showTooltip",
      "type": "boolean",
      "default": "true",
      "description": "Show the Kumo-styled marker tooltip."
    },
    {
      "name": "onUserRotationChange",
      "type": "(rotation) => void",
      "default": "—",
      "description": "Called after pointer or keyboard interaction changes the globe rotation."
    },
    {
      "name": "ariaLabel",
      "type": "string",
      "default": "\"Interactive globe map\"",
      "description": "Accessible label for the visualization."
    },
    {
      "name": "height",
      "type": "number",
      "default": "—",
      "description": "Fixed component height. Otherwise the globe uses a square aspect ratio."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes."
    },
    {
      "name": "isDarkMode",
      "type": "boolean",
      "default": "false",
      "description": "Uses the dark chart palette."
    }
  ]
};
