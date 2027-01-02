export default {
  "description": "Fieldset wrapper for a set of switches: shared legend, description and error message, with optional disable-all.",
  "props": [
    {
      "name": "legend",
      "type": "string",
      "default": "—",
      "description": "Legend text. Omit it to use `<Switch.Legend>` as a child instead."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "The group content — typically `<Switch.Item>` children."
    },
    {
      "name": "error",
      "type": "string",
      "default": "—",
      "description": "Error message rendered under the group."
    },
    {
      "name": "description",
      "type": "string",
      "default": "—",
      "description": "Helper text rendered under the group."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables every switch in the group."
    },
    {
      "name": "controlFirst",
      "type": "boolean",
      "default": "true",
      "description": "Layout inherited by the items: switch before label by default."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the fieldset."
    }
  ]
};
