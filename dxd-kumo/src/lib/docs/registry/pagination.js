export default {
  "description": "Page navigation controls with page count display. Supports both compound and legacy patterns.",
  "props": [
    {
      "name": "setPage",
      "type": "(page: number) => void",
      "default": "—",
      "description": "Callback fired when the current page changes."
    },
    {
      "name": "page",
      "type": "number",
      "default": "1",
      "description": "Current page number (1-indexed)."
    },
    {
      "name": "perPage",
      "type": "number",
      "default": "—",
      "description": "Number of items displayed per page."
    },
    {
      "name": "totalCount",
      "type": "number",
      "default": "—",
      "description": "Total number of items across all pages. When omitted together with `hasNextPage`, controls switch to sequential-only mode."
    },
    {
      "name": "hasNextPage",
      "type": "boolean",
      "default": "—",
      "description": "Whether another page exists when the total count is unknown (cursor-based APIs). Ignored when `totalCount` is provided."
    },
    {
      "name": "children",
      "type": "Snippet",
      "default": "—",
      "description": "Compound children. Use `Pagination.Info`, `Pagination.PageSize`, `Pagination.Controls`, and `Pagination.Separator` for custom layouts."
    },
    {
      "name": "text",
      "type": "(props: { page, perPage, totalCount, pageShowingRange }) => string | Snippet",
      "default": "—",
      "description": "Legacy (deprecated) render prop for the info text. Use `Pagination.Info` with `render` instead."
    },
    {
      "name": "controls",
      "type": "\"full\" | \"simple\"",
      "default": "\"full\"",
      "description": "Legacy (deprecated) controls variant. Use `Pagination.Controls` with the same prop instead."
    },
    {
      "name": "labels",
      "type": "PaginationLabels",
      "default": "—",
      "description": "Aria labels for i18n: `navigation`, `firstPage`, `previousPage`, `nextPage`, `lastPage`, `pageNumber`, `pageSize`. All default to English."
    },
    {
      "name": "class",
      "type": "string",
      "default": "—",
      "description": "Additional CSS classes for the container."
    }
  ]
};
