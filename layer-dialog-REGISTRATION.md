# Layer Dialog — Baris Registrasi (untuk integrasi oleh Lead)

Port oleh agent `port-layer-dialog`. Upstream: `packages/kumo/src/components/layer-dialog/` — **identik dengan GitHub `cloudflare/kumo` main (commit `d8a668e`, dicek 2026-11-09, tidak ada drift)**.

File yang dibuat (tidak menyentuh file bersama):

- `src/lib/custom/layer-dialog-variants.js`
- `src/lib/custom/LayerDialogRoot.svelte`
- `src/lib/custom/LayerDialogAlert.svelte`
- `src/lib/custom/LayerDialogTrigger.svelte`
- `src/lib/custom/LayerDialogContent.svelte`
- `src/lib/custom/LayerDialogTitle.svelte`
- `src/lib/custom/LayerDialogDescription.svelte`
- `src/lib/custom/LayerDialogBody.svelte`
- `src/lib/custom/LayerDialogSeparator.svelte`
- `src/lib/custom/LayerDialogAction.svelte`
- `src/lib/custom/LayerDialogActions.svelte`
- `src/lib/custom/layer-dialog-compound.js`
- `src/lib/components/layer-dialog.js` (barrel granular)
- `src/lib/docs/LayerDialogDoc.svelte`
- `tests/fixtures/LayerDialogFixture.svelte`
- `tests/layer-dialog.test.js` (17 test)
- `tests/layer-dialog-doc.smoke.test.js` (2 test)

Tidak ada ikon baru — semua ikon (caret-down, x) sudah ada di `icon-paths.js`, jadi `layer-dialog-ICONS.md` tidak perlu dibuat.

## 1. `src/lib/custom/index.js` (barrel utama)

Tambahkan:

```js
// --- LayerDialog ---
import LayerDialog from './layer-dialog-compound.js';
import LayerDialogRoot from './LayerDialogRoot.svelte';
import LayerDialogAlert from './LayerDialogAlert.svelte';
import LayerDialogTrigger from './LayerDialogTrigger.svelte';
import LayerDialogContent from './LayerDialogContent.svelte';
import LayerDialogTitle from './LayerDialogTitle.svelte';
import LayerDialogDescription from './LayerDialogDescription.svelte';
import LayerDialogBody from './LayerDialogBody.svelte';
import LayerDialogSeparator from './LayerDialogSeparator.svelte';
import LayerDialogAction from './LayerDialogAction.svelte';
import LayerDialogActions from './LayerDialogActions.svelte';
```

dan di bagian `export`:

```js
export {
  LayerDialog,
  LayerDialogRoot,
  LayerDialogAlert,
  LayerDialogTrigger,
  LayerDialogContent,
  LayerDialogTitle,
  LayerDialogDescription,
  LayerDialogBody,
  LayerDialogSeparator,
  LayerDialogAction,
  LayerDialogActions,
};
export {
  layerDialogViewportClasses,
  layerDialogPopupClasses,
  KUMO_LAYER_DIALOG_VARIANTS,
  KUMO_LAYER_DIALOG_DEFAULT_VARIANTS,
} from './layer-dialog-variants.js';
```

(Setelah ini, `LayerDialogDoc.svelte` bisa diubah untuk mengimpor `LayerDialog` dari `@dxd/kumo` menggantikan `../custom/layer-dialog-compound.js`, mengikuti gaya DialogDoc — fungsional keduanya.)

## 2. `src/App.svelte`

```js
import LayerDialogDoc from './lib/docs/LayerDialogDoc.svelte';
```

Entri `PAGES`:

```js
'layer-dialog': LayerDialogDoc,
```

## 3. `src/lib/docs/nav-data.js`

- `NAV_COMPONENTS` sudah memuat `'layer-dialog'` (baris 41) — tidak perlu diubah.

## 4. `src/lib/docs/component-registry.js`

Tambahkan ke `COMPONENT_REGISTRY`:

```js
  'LayerDialog.Root': {
    description: 'Controls the open state of the layer dialog. Renders no element of its own.',
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Whether the dialog is open (bindable).' },
      { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'Called when the open state changes (runs cleanup for X, Close, Escape, backdrop).' },
      { name: 'dismissDisabled', type: 'boolean', default: 'false', description: 'Prevent every user-initiated dismissal while dialog work is pending.' },
      { name: 'disablePointerDismissal', type: 'boolean', default: 'false', description: 'Do not close the dialog when clicking outside it.' },
      { name: 'modal', type: 'boolean', default: 'true', description: 'Kept for API parity; dialogs are always modal in this port.' },
    ],
  },
  'LayerDialog.Alert': {
    description: 'A confirmation dialog: forces role="alertdialog", always modal, blocks pointer dismissal, requires Actions.',
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Whether the alert dialog is open (bindable).' },
      { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'Called when the open state changes.' },
      { name: 'dismissDisabled', type: 'boolean', default: 'false', description: 'Prevent every user-initiated dismissal while work is pending.' },
    ],
  },
  'LayerDialog.Trigger': {
    description: 'A button that opens the dialog when clicked.',
    props: [
      { name: 'render', type: 'Snippet', default: '—', description: 'Render snippet ({ props }) to render a custom element (e.g. a Kumo Button).' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Content of the default button element.' },
    ],
  },
  'LayerDialog.Content': {
    description: 'Portals the backdrop and popup, validates the composition, and lays out the body surface.',
    props: [
      { name: 'size', type: '"sm" | "base" | "lg" | "xl"', default: '"base"', description: 'Desktop-only dialog width (448/576/672/768px).' },
      { name: 'verticalAlign', type: '"top" | "center"', default: '"center"', description: 'Desktop-only vertical placement.' },
      { name: 'closeLabel', type: 'string', default: 'locale "Close"', description: 'Accessible label for the automatic X button.' },
      { name: 'container', type: 'HTMLElement | null', default: '—', description: 'Portal container for the dialog and its action menus.' },
    ],
  },
  'LayerDialog.Title': {
    description: 'A heading (h2) that labels the dialog for accessibility.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Title content.' },
    ],
  },
  'LayerDialog.Description': {
    description: 'Optional supporting copy beneath the title inside the sticky title frame; becomes the accessible description.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Description content.' },
    ],
  },
  'LayerDialog.Body': {
    description: 'The scrollable content region.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Body content.' },
    ],
  },
  'LayerDialog.Separator': {
    description: 'A full-width divider between sections of body content.',
    props: [
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via cn().' },
    ],
  },
  'LayerDialog.Actions': {
    description: 'A footer with an automatic dismiss button and exactly one LayerDialog.Action.',
    props: [
      { name: 'dismissLabel', type: 'string', default: '"Close" / "Cancel"', description: 'Label for the automatic dismiss button; always closes the dialog.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Exactly one LayerDialog.Action.' },
    ],
  },
  'LayerDialog.Action': {
    description: 'The primary action. Renders a Kumo Button and accepts standard button attributes.',
    props: [
      { name: 'variant', type: '"primary" | "destructive"', default: '"primary"', description: 'Primary action styling; use "destructive" for irreversible confirmations.' },
      { name: 'menu', type: 'Snippet[]', default: '—', description: 'Related actions rendered in a matching split-button menu.' },
      { name: 'menuLabel', type: 'string', default: '"More actions"', description: 'Accessible label for the split-button menu trigger.' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Show a loader on the action button.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Standard button attributes (disabled, onclick, type, form, ...) are forwarded.' },
    ],
  },
```

## 5. `MAPPING.md` (baris untuk layer-dialog)

```md
| — | layer-dialog | ✅ port | M3 | LayerDialog compound (Root/Alert/Trigger/Content/Title/Description/Body/Separator/Action/Actions); responsive bottom-sheet → dialog; sticky title frame dengan description condense + scroll mask emulasi; dismissDisabled memblokir X/Close/Escape/backdrop; 19 test; audit 320/360/375/390/412/430 ALL PASS |
```

## 6. `tests/package-exports.test.js`

Tambahkan `'@dxd/kumo/components/layer-dialog'` ke daftar barrel granular yang diharapkan, bila test itu memeriksa daftar granular barrel secara eksplisit.

## Catatan verifikasi

- `npx vitest run`: **61 file / 674 test lulus** (termasuk 19 test layer-dialog baru).
- `npm run build`: **hijau**.
- Audit responsif via playwright-core `connectOverCDP('http://localhost:9222')`: 320/360/375/390/412/430 → **0/6 gagal** (tidak ada horizontal overflow; tanpa `overflow-x:hidden`). Bottom sheet mobile full-width menempel bawah; dialog desktop centered `sm:max-w-xl`.
