export default {
  "description": "Wrapper for multiple checkboxes with legend, description, and error support.",
  "props": [
    {
      "name": "legend",
      "type": "string",
      "default": "—",
      "description": "Accessible label shown above the group."
    },
    {
      "name": "children*",
      "type": "Snippet",
      "default": "—",
      "description": "Checkbox.Item and Checkbox.Legend children."
    },
    {
      "name": "error",
      "type": "string",
      "default": "—",
      "description": "Error message for the group (only appears in groups)."
    },
    {
      "name": "description",
      "type": "string | Snippet",
      "default": "—",
      "description": "Helper text for the group."
    },
    {
      "name": "defaultValue",
      "type": "string[]",
      "default": "—",
      "description": "Values of checkboxes initially checked (uncontrolled)."
    },
    {
      "name": "value",
      "type": "string[]",
      "default": "controlled",
      "description": "Checked values. Bindable with `bind:value`."
    },
    {
      "name": "onValueChange",
      "type": "(value: string[]) => void",
      "default": "—",
      "description": "Called when checkbox values change."
    },
    {
      "name": "allValues",
      "type": "string[]",
      "default": "—",
      "description": "All possible checkbox values (parent checkbox pattern)."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Whether all checkboxes in the group are disabled."
    },
    {
      "name": "orientation",
      "type": "\"vertical\" | \"horizontal\"",
      "default": "\"vertical\"",
      "description": "Layout direction of the checkbox items."
    },
    {
      "name": "appearance",
      "type": "\"default\" | \"card\"",
      "default": "\"default\"",
      "description": "Visual appearance applied to all items; per-item `appearance` overrides."
    },
    {
      "name": "controlFirst",
      "type": "boolean",
      "default": "true (default) | false (card)",
      "description": "Checkbox-first layout for all items."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the group."
    }
  ]
};
