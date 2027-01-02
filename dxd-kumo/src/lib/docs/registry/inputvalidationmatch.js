export default {
  "description": "When using `error` as an object, the `match` property corresponds to HTML5 ValidityState values.",
  "props": [
    {
      "name": "valueMissing",
      "type": "match key",
      "default": "—",
      "description": "Required field is empty."
    },
    {
      "name": "typeMismatch",
      "type": "match key",
      "default": "—",
      "description": "Value does not match type (e.g., invalid email)."
    },
    {
      "name": "patternMismatch",
      "type": "match key",
      "default": "—",
      "description": "Value does not match pattern attribute."
    },
    {
      "name": "tooShort",
      "type": "match key",
      "default": "—",
      "description": "Value shorter than minLength."
    },
    {
      "name": "tooLong",
      "type": "match key",
      "default": "—",
      "description": "Value longer than maxLength."
    },
    {
      "name": "rangeUnderflow",
      "type": "match key",
      "default": "—",
      "description": "Value less than min."
    },
    {
      "name": "rangeOverflow",
      "type": "match key",
      "default": "—",
      "description": "Value greater than max."
    },
    {
      "name": "stepMismatch",
      "type": "match key",
      "default": "—",
      "description": "Value does not match step attribute."
    },
    {
      "name": "badInput",
      "type": "match key",
      "default": "—",
      "description": "Value cannot be converted (e.g., non-numeric in number input)."
    },
    {
      "name": "customError",
      "type": "match key",
      "default": "—",
      "description": "Custom validity message set via setCustomValidity()."
    },
    {
      "name": "valid",
      "type": "match key",
      "default": "—",
      "description": "Element meets all validation constraints."
    },
    {
      "name": "true",
      "type": "match key",
      "default": "—",
      "description": "Always show error (for server-side validation)."
    }
  ]
};
