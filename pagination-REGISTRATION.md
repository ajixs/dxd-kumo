# Pagination — Baris Registrasi (untuk lead)

Baris-baris berikut perlu ditambahkan lead saat integrasi. Semua file komponen
pagination sendiri sudah final.

## 1. `src/lib/custom/index.js`

```js
import Pagination from './pagination-compound.js';
import PaginationInfo from './PaginationInfo.svelte';
import PaginationPageSize from './PaginationPageSize.svelte';
import PaginationControls from './PaginationControls.svelte';
import PaginationSeparator from './PaginationSeparator.svelte';

// ... di object export (namespace compound, mengikuti pola Select):
  Pagination,
  PaginationInfo,
  PaginationPageSize,
  PaginationControls,
  PaginationSeparator,
```

(Catatan: `pagination-compound.js` sudah melakukan
`Object.assign(PaginationRoot, { Info, PageSize, Controls, Separator })`.)

## 2. `src/App.svelte` (PAGES)

```js
import PaginationDoc from './lib/docs/PaginationDoc.svelte';
// ... entri object PAGES:
  pagination: PaginationDoc,
```

## 3. `src/lib/docs/nav-data.js`

```js
// AVAILABLE_SLUGS (slug 'pagination' SUDAH ADA di NAV_COMPONENTS, cukup tambah slug):
  'pagination',
```

## 4. `src/lib/docs/component-registry.js`

```js
  Pagination: {
    description: 'Page navigation controls with page count display. Supports both compound and legacy patterns.',
    props: [
      { name: 'setPage', type: '(page: number) => void', default: '—', description: 'Callback fired when the current page changes.' },
      { name: 'page', type: 'number', default: '1', description: 'Current page number (1-indexed).' },
      { name: 'perPage', type: 'number', default: '—', description: 'Number of items displayed per page.' },
      { name: 'totalCount', type: 'number', default: '—', description: 'Total number of items across all pages. When omitted together with `hasNextPage`, controls switch to sequential-only mode.' },
      { name: 'hasNextPage', type: 'boolean', default: '—', description: 'Whether another page exists when the total count is unknown (cursor-based APIs). Ignored when `totalCount` is provided.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Compound children. Use `Pagination.Info`, `Pagination.PageSize`, `Pagination.Controls`, and `Pagination.Separator` for custom layouts.' },
      { name: 'text', type: '(props: { page, perPage, totalCount, pageShowingRange }) => string | Snippet', default: '—', description: 'Legacy (deprecated) render prop for the info text. Use `Pagination.Info` with `render` instead.' },
      { name: 'controls', type: '"full" | "simple"', default: '"full"', description: 'Legacy (deprecated) controls variant. Use `Pagination.Controls` with the same prop instead.' },
      { name: 'labels', type: 'PaginationLabels', default: '—', description: 'Aria labels for i18n: `navigation`, `firstPage`, `previousPage`, `nextPage`, `lastPage`, `pageNumber`, `pageSize`. All default to English.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the container.' },
    ],
  },
  'Pagination.Info': {
    description: 'The "Showing X-Y of Z" info text.',
    props: [
      { name: 'render', type: '(props: { page, perPage, totalCount, pageShowingRange }) => string | Snippet', default: '—', description: 'Custom render function for the info text.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Snippet content rendered as the info text.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'Pagination.PageSize': {
    description: 'A dropdown that lets users select the number of items per page.',
    props: [
      { name: 'value', type: 'number', default: '—', description: 'Current page size value.' },
      { name: 'onChange', type: '(size: number) => void', default: '—', description: 'Callback when the page size changes.' },
      { name: 'options', type: 'number[]', default: '[25, 50, 100, 250]', description: 'Available page size options.' },
      { name: 'label', type: 'string | Snippet', default: '"Per page:"', description: 'Label text shown before the selector.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'Pagination.Controls': {
    description: 'First / previous / page selector / next / last navigation controls inside an InputGroup.',
    props: [
      { name: 'controls', type: '"full" | "simple"', default: '"full"', description: 'Full renders first, previous, page input, next, and last buttons; simple renders only previous and next.' },
      { name: 'pageSelector', type: '"input" | "dropdown"', default: '"input"', description: 'How the page number selector is rendered in "full" mode. "dropdown" renders an option for every page, so prefer "input" for large datasets.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'Pagination.Separator': {
    description: 'A vertical hairline separator between compound parts.',
    props: [
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
```

## 5. `tests/package-exports.test.js`

```js
// granular list:
  ['pagination', 'Pagination'],
```

## 6. `MAPPING.md` (baris 42)

```md
| 33 | pagination | ✅ port | M3 | Pagination compound (Info/PageSize/Controls/Separator) + legacy API; unknown totals → sequential controls; page input clamping; i18n labels; PaginationDoc 15 demo; 12 test; audit 320-430 0 overflow |

## 7. `src/lib/custom/icon-paths.js`

Lihat `pagination-ICONS.md` (ikon `caret-double-left` & `caret-double-right`).
