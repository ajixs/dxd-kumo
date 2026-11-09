# Toast — baris registrasi untuk Lead

Baris-baris berikut perlu di-merge oleh Lead (file bersama, tidak saya sentuh):

## 1. `src/lib/custom/index.js`

```js
import Toasty from './Toasty.svelte';
import {
  useKumoToastManager,
  createKumoToastManager,
} from './toast-manager.svelte.js';
export { Toasty, ToastProvider: Toasty, useKumoToastManager, createKumoToastManager };
export {
  toastVariants,
  KUMO_TOAST_VARIANTS,
  KUMO_TOAST_DEFAULT_VARIANTS,
  KUMO_TOAST_STYLING,
} from './toast-variants.js';
```

(Catatan: `export { ToastProvider: Toasty, ... }` — alias di dalam named export list; atau pisah: `const ToastProvider = Toasty;`)

## 2. `src/lib/docs/nav-data.js`

- `NAV_COMPONENTS`: slug `'toast'` **sudah ada** (tidak perlu diubah).
- `AVAILABLE_SLUGS`: tambahkan `'toast'`.

## 3. `src/App.svelte`

```js
import ToastDoc from './lib/docs/ToastDoc.svelte';
// PAGES: tambah pasangan key-value
toast: ToastDoc,
```

## 4. `src/lib/docs/component-registry.js`

```js
  Toasty: {
    description: 'Toast notification provider with a fixed bottom-right viewport.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Application content. Toasts render above it via the viewport.' },
      { name: 'toastManager', type: 'KumoToastManager', default: '—', description: 'Optional manager from createKumoToastManager() for dispatching toasts outside the tree.' },
      { name: 'container', type: 'Element | () => Element', default: '—', description: 'Container element for the viewport (e.g. inside a Shadow DOM).' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via cn().' },
    ],
  },
```

## 5. `tests/package-exports.test.js`

```js
it('exports the complete toast granular surface', async () => {
  const toast = await import('@dxd/kumo/components/toast');
  expect(toast.Toasty).toBeDefined();
  expect(toast.ToastProvider).toBeDefined();
  expect(toast.useKumoToastManager).toBeDefined();
  expect(toast.createKumoToastManager).toBeDefined();
  expect(toast.toastVariants).toBeDefined();
  expect(toast.KUMO_TOAST_VARIANTS).toBeDefined();
  expect(toast.KUMO_TOAST_DEFAULT_VARIANTS).toBeDefined();
  expect(toast.KUMO_TOAST_STYLING).toBeDefined();
});
```

## 6. `MAPPING.md`

```md
| 47 | toast | ✅ port | M3 | Toasty provider + runes store ($state class) manager: add/update/remove/promise, dedupe id + bump; viewport fixed bottom-right, fly transition, keyframe toast-bump; 13 demo + docs page |
```

## 7. `src/lib/custom/icon-paths.js`

Lihat `toast-ICONS.md` — tambah entry `'warning-octagon'` (dipakai varian `error`).
