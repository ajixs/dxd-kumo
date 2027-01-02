export default {
  "description": "A confirmation dialog for safely deleting resources, requiring users to type the resource name to confirm.",
  "props": [
    {
      "name": "open",
      "type": "boolean",
      "default": "—",
      "description": "Whether the dialog is open."
    },
    {
      "name": "onOpenChange",
      "type": "function",
      "default": "—",
      "description": "Callback when open state changes."
    },
    {
      "name": "resourceType",
      "type": "string",
      "default": "—",
      "description": "The type of resource being deleted (e.g., \"Zone\", \"Worker\", \"KV Namespace\")."
    },
    {
      "name": "resourceName",
      "type": "string",
      "default": "—",
      "description": "The name of the specific resource being deleted."
    },
    {
      "name": "onDelete",
      "type": "function",
      "default": "—",
      "description": "Callback when delete is confirmed; may return a promise."
    },
    {
      "name": "isDeleting",
      "type": "boolean",
      "default": "false",
      "description": "Whether the delete action is in progress (spinner + disabled controls)."
    },
    {
      "name": "caseSensitive",
      "type": "boolean",
      "default": "true",
      "description": "Whether the confirmation input must match case exactly."
    },
    {
      "name": "deleteButtonText",
      "type": "string",
      "default": "\"Delete {resourceType}\"",
      "description": "Custom delete button text."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"base\"",
      "default": "\"base\"",
      "description": "Dialog size variant."
    },
    {
      "name": "errorMessage",
      "type": "string",
      "default": "—",
      "description": "Error message displayed as a banner when the delete action fails."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes merged via cn()."
    }
  ]
};
