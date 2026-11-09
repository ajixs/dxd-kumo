# Breadcrumbs — Baris Registrasi (untuk integrasi oleh Lead)

Port oleh agent `port-breadcrumbs`. File komponen/barrel/docs/test sudah dibuat:

- `src/lib/custom/breadcrumbs-variants.js`
- `src/lib/custom/Breadcrumbs.svelte`
- `src/lib/custom/BreadcrumbsLink.svelte`
- `src/lib/custom/BreadcrumbsCurrent.svelte`
- `src/lib/custom/BreadcrumbsSeparator.svelte`
- `src/lib/custom/BreadcrumbsClipboard.svelte`
- `src/lib/custom/breadcrumbs-compound.js`
- `src/lib/components/breadcrumbs.js` (barrel granular)
- `src/lib/docs/BreadcrumbsDoc.svelte`
- `tests/fixtures/BreadcrumbsFixture.svelte`
- `tests/breadcrumbs.test.js` (11 test, semua lulus)

## 1. `src/lib/custom/index.js` (barrel utama)

Tambahkan:

```js
// --- Breadcrumbs ---
import Breadcrumbs from './breadcrumbs-compound.js';
import BreadcrumbsLink from './BreadcrumbsLink.svelte';
import BreadcrumbsCurrent from './BreadcrumbsCurrent.svelte';
import BreadcrumbsSeparator from './BreadcrumbsSeparator.svelte';
import BreadcrumbsClipboard from './BreadcrumbsClipboard.svelte';
import { breadcrumbsVariants, KUMO_BREADCRUMBS_VARIANTS, KUMO_BREADCRUMBS_DEFAULT_VARIANTS } from './breadcrumbs-variants.js';
```

dan di bagian `export`:

```js
export { Breadcrumbs, BreadcrumbsLink, BreadcrumbsCurrent, BreadcrumbsSeparator, BreadcrumbsClipboard };
export { breadcrumbsVariants, KUMO_BREADCRUMBS_VARIANTS, KUMO_BREADCRUMBS_DEFAULT_VARIANTS };
```

## 2. `src/App.svelte`

```js
import BreadcrumbsDoc from './lib/docs/BreadcrumbsDoc.svelte';
```

Entri `PAGES`:

```js
breadcrumbs: BreadcrumbsDoc,
```

## 3. `src/lib/docs/nav-data.js`

- `NAV_COMPONENTS` sudah memuat `'breadcrumbs'` (tidak perlu diubah).
- Tambahkan `'breadcrumbs'` ke `AVAILABLE_SLUGS` (urutan alfabetis, setelah `'banner'`):

```js
  'breadcrumbs',
```

## 4. `src/lib/docs/component-registry.js`

Tambahkan ke `COMPONENT_REGISTRY`:

```js
  Breadcrumbs: {
    description:
      'Navigation breadcrumb trail showing the current page\'s location in a hierarchy.',
    props: [
      { name: 'size', type: '"sm" | "base"', default: '"base"', description: 'Breadcrumbs size; "sm" is compact breadcrumbs for dense UIs.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via cn().' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Breadcrumb children: Breadcrumbs.Link, Breadcrumbs.Separator, Breadcrumbs.Current, Breadcrumbs.Clipboard.' },
    ],
  },
  'Breadcrumbs.Link': {
    description: 'Ancestor crumb. Ancestors do not shrink; only the current page truncates.',
    props: [
      { name: 'href', type: 'string', default: '—', description: 'Target of the crumb link.' },
      { name: 'icon', type: 'Snippet | string', default: '—', description: 'Icon rendered before the crumb label.' },
    ],
  },
  'Breadcrumbs.Current': {
    description: 'The current page crumb (aria-current="page").',
    props: [
      { name: 'loading', type: 'boolean', default: 'false', description: 'Replace the label with a SkeletonLine.' },
      { name: 'icon', type: 'Snippet | string', default: '—', description: 'Icon rendered before the crumb label.' },
    ],
  },
  'Breadcrumbs.Separator': {
    description: 'Chevron separator between crumbs. Hidden from assistive tech.',
    props: [],
  },
  'Breadcrumbs.Clipboard': {
    description: 'Ghost button that copies a deeplink to the clipboard with a check-mark feedback.',
    props: [
      { name: 'text', type: 'string', default: '""', description: 'Text copied to the clipboard on click.' },
    ],
  },
```

## 5. `MAPPING.md` (baris #4)

```md
| 4 | breadcrumbs | ✅ port | M3 | Breadcrumbs compound (Link/Current/Separator/Clipboard); mobile collapse "… > parent > current" via DOM transform (React cloneElement → Svelte effect); size base/sm; icons via snippet; 11 test; audit 320/360/375/390/412/430 + desktop ALL PASS |
```

## 6. `tests/package-exports.test.js`

Tambahkan `'@dxd/kumo/components/breadcrumbs'` ke daftar barrel yang diharapkan, bila test itu memeriksa daftar granular barrel secara eksplisit.
