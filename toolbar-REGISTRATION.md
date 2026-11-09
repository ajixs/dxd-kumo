# Toolbar — baris registrasi untuk integrasi (lead)

File yang sudah dibuat (tidak menyentuh file bersama):

- `dxd-kumo/src/lib/custom/toolbar-variants.js` — KUMO_TOOLBAR_VARIANTS, KUMO_TOOLBAR_DEFAULT_VARIANTS, TOOLBAR_CONTROL_STYLES
- `dxd-kumo/src/lib/custom/Toolbar.svelte` (root)
- `dxd-kumo/src/lib/custom/ToolbarButton.svelte`
- `dxd-kumo/src/lib/custom/ToolbarLink.svelte`
- `dxd-kumo/src/lib/custom/ToolbarInput.svelte`
- `dxd-kumo/src/lib/custom/ToolbarInputGroup.svelte`
- `dxd-kumo/src/lib/custom/toolbar-compound.js` (Object.assign namespace)
- `dxd-kumo/src/lib/components/toolbar.js` (barrel granular)
- `dxd-kumo/src/lib/docs/ToolbarDoc.svelte` (docs page, mirror toolbar.mdx)
- `dxd-kumo/tests/fixtures/ToolbarFixture.svelte`
- `dxd-kumo/tests/toolbar.test.js` (11 test)

## 1. `src/lib/custom/index.js`

Tambahkan:

```js
// --- Toolbar ---
import Toolbar from './toolbar-compound.js';
import ToolbarButton from './ToolbarButton.svelte';
import ToolbarLink from './ToolbarLink.svelte';
import ToolbarInput from './ToolbarInput.svelte';
import ToolbarInputGroup from './ToolbarInputGroup.svelte';
export { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarInputGroup };
export { KUMO_TOOLBAR_VARIANTS, KUMO_TOOLBAR_DEFAULT_VARIANTS, TOOLBAR_CONTROL_STYLES } from './toolbar-variants.js';
```

## 2. `src/App.svelte`

Import:

```js
import ToolbarDoc from './lib/docs/ToolbarDoc.svelte';
```

Entri `PAGES`:

```js
toolbar: ToolbarDoc
```

## 3. `src/lib/docs/nav-data.js`

Slug `toolbar` SUDAH ada di `NAV_COMPONENTS` dan `AVAILABLE_SLUGS` — tidak perlu perubahan.

## 4. `src/lib/docs/component-registry.js`

Tambahkan ke `COMPONENT_REGISTRY`:

```js
  Toolbar: {
    description: 'Compose explicit toolbar controls into one clean grouped card.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Toolbar controls rendered as one grouped card.' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Deprecated. Sets every supported item size. Omit this prop to use the default base size.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged onto the toolbar root.' },
    ],
  },
```

## 5. `tests/package-exports.test.js`

Tambahkan ke list `granular`:

```js
  ['toolbar', 'Toolbar'],
```

## 6. `MAPPING.md`

Baris 48:

```md
| 48 | toolbar | ✅ selesai | M3 | compound Toolbar.Button/Link/Input/InputGroup; roving focus DOM-driven (aria-disabled untuk disabled focusable); granular components/toolbar; ToolbarDoc 9 demo; 11 test; audit 320-430 0 overflow |
```

## 7. Ikon baru

Lima ikon (`funnel-simple`, `gear-six`, `book-open`, `download-simple`, `upload-simple`) → lihat `toolbar-ICONS.md`.
