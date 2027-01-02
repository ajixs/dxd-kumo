export default {
  "description": "Numeric slider for picking a single value or a range within a bounded track.",
  "props": [
    {
      "name": "value",
      "type": "number | number[]",
      "default": "—",
      "description": "Current value; a number for single-thumb, an array for range."
    },
    {
      "name": "defaultValue",
      "type": "number | number[]",
      "default": "0",
      "description": "Initial value when uncontrolled."
    },
    {
      "name": "onValueChange",
      "type": "function",
      "default": "—",
      "description": "Called with the new value whenever the slider changes."
    },
    {
      "name": "min",
      "type": "number",
      "default": "0",
      "description": "Minimum allowed value."
    },
    {
      "name": "max",
      "type": "number",
      "default": "100",
      "description": "Maximum allowed value."
    },
    {
      "name": "step",
      "type": "number | number[]",
      "default": "1",
      "description": "Increment between snaps; an array creates discrete tick points."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables interaction and dims the slider."
    },
    {
      "name": "orientation",
      "type": "\"horizontal\" | \"vertical\"",
      "default": "\"horizontal\"",
      "description": "Track orientation."
    },
    {
      "name": "dir",
      "type": "\"ltr\" | \"rtl\"",
      "default": "\"ltr\"",
      "description": "Text direction for the track."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\"",
      "default": "\"base\"",
      "description": "Track height and thumb size variant."
    },
    {
      "name": "thumbPositioning",
      "type": "\"auto\" | \"contain\" | \"exact\"",
      "default": "\"auto\"",
      "description": "Thumb alignment relative to the track."
    },
    {
      "name": "format",
      "type": "object | function",
      "default": "—",
      "description": "Intl.NumberFormat options or value→string function for thumb badges."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    },
    {
      "name": "aria-label",
      "type": "string",
      "default": "—",
      "description": "Accessible label for the slider."
    }
  ]
};
