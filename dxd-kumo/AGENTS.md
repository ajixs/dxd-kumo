# AGENTS.md — Kumo Svelte

Panduan untuk agent yang bekerja di repo ini. Isinya: apa saja yang ada, cara
memakainya, dan cara memverifikasi bahwa semuanya benar.

Dokumen ini **hanya memuat yang sudah final**. Bagian per komponen di bawah
adalah API yang sudah terpasang dan diuji; pakai apa adanya.

## APA ISI REPO INI

Komponen UI Svelte 5 (runes) di atas bits-ui, dipaketkan sebagai `@dxd/kumo`.

| Folder | Isi |
| --- | --- |
| `dxd-kumo/` | Paketnya. Ini satu-satunya yang diedit. |
| `original/` | Salinan dokumen acuan untuk perbandingan tampilan. **READ-ONLY.** |

`original/` di-gitignore, jadi tidak ada baseline git untuknya. Anggap
"jangan diubah" sebagai konvensi, bukan sesuatu yang ditegakkan repo.

## ATURAN KERJA

1. **Jangan pernah mengubah `original/`.** Bukan perbaikan typo, bukan rapikan
   format. Itu acuan pembanding.
2. **Setiap komponen harus punya entri di `component-registry.js`.** Key yang
   hilang membuat `PropsTable` merender kotak kosong tanpa error apa pun.
3. **Verifikasi di browser, bukan hanya vitest.** jsdom tidak menjalankan CSS
   dan tidak menangkap kegagalan render yang senyap.
4. **Setiap snippet di dokumen harus bisa di-copy-paste dan langsung jalan.**
   Ini aturan yang paling sering dilanggar. Lihat "Aturan snippet".
5. **Jangan sebut sesuatu selesai hanya karena test hijau.** Beberapa bug di repo
   ini lolos dari test. Lihat "Jebakan".
6. **Atribut styling adalah `class`, bukan `className`.** Registry dan snippet
   harus konsisten. Menambah komponen baru berarti menambah dukungan `class`,
   lalu memasukkannya ke `tests/class-prop.test.js`.

## DI MANA SESUATU BERADA

| Kebutuhan | Path |
| --- | --- |
| Implementasi komponen | `src/lib/custom/*.svelte` (240 file) |
| Compound namespace | `src/lib/custom/<name>-compound.js` |
| Helper variant | `src/lib/custom/<name>-variants.js` |
| Barrel + entry point per komponen | `src/lib/components/*.js` (53 file) |
| Halaman dokumen (hash route) | `src/lib/docs/*Doc.svelte` (69 file) |
| Komponen pendukung dokumen | `src/lib/docs/*.svelte` (ComponentExample, Snippet, PropsTable, ColorTokenReference, …) |
| Sumber props tiap halaman | `src/lib/docs/component-registry.js` (166 key) |
| Test | `tests/*.test.js` (107 file) |
| Snippet hasil tempel (fixture) | `tests/fixtures/pasted/*.svelte` (56, hasil generate) |
| Token warna | `src/tokens.css` |
| Daftar token (hasil generate) | `src/lib/docs/color-tokens.js` |
| CSS shell dokumen | `src/app.css` |
| CSS binding komponen | `src/lib/styles/binding.css` |

## PERINTAH

Jalankan dari `dxd-kumo/`, bukan dari root repo.

```bash
npx vitest run            # suite penuh. jsdom saja — tanpa layout, tanpa CSS.
npx vitest run --changed  # hanya test yang terpengaruh edit-mu (~13s vs ~60s)
npx vitest run tests/x.test.js
npm run build             # wajib lulus sebelum menyebut selesai
npm run dev               # http://192.168.229.4:5144/  (hash route: /#button)
npm run test:layout       # browser nyata: route × 320/390/1023/1024/1280px
npm run catalog           # regenerate KUMO-COMPONENTS.md
npm run catalog:tokens    # regenerate src/lib/docs/color-tokens.js
npm run catalog:snippets  # regenerate tests/fixtures/pasted/*.svelte
npm run check:tokens      # gagal kalau daftar token basi
npm run build:styles      # compile dist/styles/standalone.css
npm run check:styles      # gagal kalau bundle style basi
```

---

# CARA MEMAKAI PAKET

## Pasang

```bash
npm install @dxd/kumo
```

## Impor

Dua bentuk, keduanya sah:

```js
// Barrel — satu impor untuk banyak komponen
import { Button, Badge, Banner } from '@dxd/kumo';

// Granular — hanya mengambil yang dipakai
import { Button } from '@dxd/kumo/components/button';
```

**Entry point mengekspor named binding, bukan default.** Menulis
`import Badge from '@dxd/kumo/components/badge'` menghasilkan `undefined`.
Selalu pakai `{ Badge }`.

## Style

Ada dua entry point. Pilih sesuai toolchain-mu.

| Export | File | Untuk siapa |
| --- | --- | --- |
| `@dxd/kumo/styles` / `styles/tailwind` | `src/lib/styles/tailwind.css` | Pengguna Tailwind. Token + binding. **Tidak** mengimpor Tailwind — app yang mengimpor. |
| `@dxd/kumo/styles/standalone` | `dist/styles/standalone.css` (**hasil build**) | Tanpa Tailwind. Pre-compiled: utilities + token + binding, semua resolved. |

**Dengan Tailwind.** Urutannya penting: Tailwind dulu, lalu Kumo, supaya token
terdaftar sebagai theme value sebelum utility di-generate.

```css
@import "tailwindcss";
@import "@dxd/kumo/styles/tailwind";
```

**Tanpa Tailwind.**

```css
@import "@dxd/kumo/styles/standalone";
```

Catatan build:

- `standalone.css` mengimpor `tailwindcss` sendiri, lalu token, lalu binding,
  ditambah `@source` untuk `src/lib/custom/**/*.svelte` dan `**/*.js`. Tanpa
  `@source`, hasil compile hanya berisi token tanpa satu pun utility.
- `scripts/build-styles.mjs` mengompilasi `standalone.css` →
  `dist/styles/standalone.css`. `compile()` saja tidak cukup: ia hanya
  memperluas CSS dan tidak memindai kandidat. Harus ditambah
  `new Scanner(...).scan()` dari `@tailwindcss/oxide`, lalu kandidatnya dioper
  ke `compile()`.
- `vite build` mengosongkan `dist/`, karena itu urutan `npm run build` adalah
  `vite build && node scripts/build-styles.mjs`. Dibalik, CSS-nya terhapus.
- `dist/` di-gitignore, jadi `tests/standalone-styles.test.js` membangun sendiri
  kalau file belum ada — clone bersih tetap bisa jalan.

## Aturan penulisan impor di dokumen

- Setiap specifier `@dxd/kumo…` di dokumen harus benar-benar resolve lewat
  `package.json` exports plus filesystem. Dijaga
  `tests/installation-doc-imports.test.js`.
- Jangan menulis `@source … @dxd/kumo/dist`. Paket ini mengekspor `src/`.
- `cn` dan `safeRandomId` diekspor dari barrel, jadi bisa diimpor langsung:

```js
import { cn, safeRandomId } from '@dxd/kumo';
```

---

# KOMPONEN

Semua komponen menerima `class` untuk styling tambahan dan meneruskan atribut
lain lewat `...rest`. Konten memakai `children` (snippet default). Ikon dan
render slot memakai `{#snippet}`.

**Selalu pakai `class`, jangan `className`.** Sebagian besar komponen masih
menerima `className` demi kompatibilitas, tapi jangan pernah menuliskannya di
snippet. Kalau `className` jatuh ke `...rest`, ia berubah jadi atribut HTML
literal `classname` dan CSS-nya tidak pernah dipakai. Dijaga
`tests/class-prop.test.js`, yang merender tiap komponen dengan class penanda dan
memastikan penanda itu benar-benar masuk ke DOM.

## Badge

Label status kecil. 17 variant, 2 appearance.

```svelte
<script>
  import { Badge } from '@dxd/kumo';
</script>

<Badge>Default</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="red" appearance="dot">Offline</Badge>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `primary`, `secondary`, `error`, `warning`, `success`, `destructive`, `info`, `beta`, `outline`, `red`, `green`, `neutral`, `orange`, `purple`, `teal`, `teal-subtle`, `blue` | `primary` |
| `appearance` | `filled`, `dot` | `filled` |
| `icon` | snippet | — |
| `class` | string | `''` |
| `children` | snippet | — |

`appearance="dot"` merender titik berwarna, bukan latar penuh. Untuk deretan
badge, bungkus dengan `class="flex items-center gap-2"`.

Konstanta style diekspor dari **entry granular badge**, bukan dari barrel:

```js
import {
  KUMO_BADGE_BASE_STYLES,
  KUMO_BADGE_VARIANTS,
  KUMO_BADGE_DOT_COLORS,
  KUMO_BADGE_DEFAULT_VARIANTS,
} from '@dxd/kumo/components/badge';
```

Komponen membaca konstanta itu dari modul yang sama, jadi yang diekspor tidak
bisa menyimpang dari yang dirender.

## Banner

Kotak pesan dengan ikon, judul, deskripsi, dan aksi.

```svelte
<script>
  import { Banner, Icon } from '@dxd/kumo';
</script>

{#snippet description()}
  Your changes are saved and will be live in a few minutes.
{/snippet}

{#snippet action()}
  <a href="/settings">Review settings</a>
{/snippet}

<Banner
  variant="default"
  title="Changes saved"
  {description}
  {action}
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `default`, `alert`, `error`, `secondary` | `default` |
| `size` | `base`, `sm` | `base` |
| `icon` | snippet | — |
| `title` | string | — |
| `description` | snippet | — |
| `action` | snippet | — |
| `text` | string | — |
| `class` | string | `''` |
| `children` | snippet | — |

Bagian granular tersedia sebagai `Banner.Root` dan `Banner.Action`.

Banner tidak memasang `data-kumo-component` di root-nya. Ini disengaja; jangan
menambahkannya.

## Breadcrumbs

Jejak navigasi. Bisa menampilkan ikon, dan tombol salin opsional.

```svelte
<script>
  import { Breadcrumbs } from '@dxd/kumo';
</script>

<Breadcrumbs size="base">
  <Breadcrumbs.Link href="/">Home</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Link href="/workers">Workers</Breadcrumbs.Link>
  <Breadcrumbs.Separator />
  <Breadcrumbs.Current>my-worker</Breadcrumbs.Current>
</Breadcrumbs>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `size` | `sm`, `base` | `base` |
| `class` | string | `''` |
| `children` | snippet | — |

Bagian: `Breadcrumbs.Root`, `.Link`, `.Current`, `.Separator`, `.Clipboard`.

`Breadcrumbs.Clipboard` menerima prop `text` dan menyalinnya ke clipboard.

**Trail dirender dua kali** — satu versi `contents sm:hidden`, satu
`hidden sm:contents` — supaya separator menyesuaikan layar. Jadi dua tombol Copy
di DOM itu benar, bukan bug. Jangan "rapikan".

## Button

Tombol aksi. 6 variant, 3 shape, 4 size.

```svelte
<script>
  import { Button, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<Button variant="primary">Save</Button>
<Button variant="secondary" icon={plusIcon}>Create Worker</Button>
<Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add item" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `primary`, `secondary`, `ghost`, `destructive`, `secondary-destructive`, `outline` | `secondary` |
| `shape` | `base`, `square`, `circle` | `base` |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `icon` | snippet | — |
| `loading` | boolean | `false` |
| `disabled` | boolean | `false` |
| `title` | string | — |
| `type` | `submit`, `reset`, `button` | `button` |
| `class` | string | `''` |
| `onclick` | function | — |

Tinggi per size: `xs` 20px, `sm` 26px, `base` 36px, `lg` 40px.

Perilaku:

- `loading` menampilkan spinner dan menonaktifkan tombol.
- `shape="square"` dan `shape="circle"` untuk tombol ikon saja. Keduanya 36×36;
  `square` beradius 8px, `circle` penuh.
- **Tombol ikon wajib punya `aria-label`.** Tanpa teks terlihat, screen reader
  tidak tahu fungsinya.
- `title` membungkus tombol dengan tooltip. Kalau tombolnya `disabled`, trigger
  tooltip-nya `<span class="inline-flex">` yang membungkus tombol, karena tombol
  disabled tidak mengirim event pointer di semua browser.

### LinkButton

Tampil seperti tombol, tapi bernavigasi.

```svelte
<script>
  import { LinkButton, Icon } from '@dxd/kumo';
</script>

{#snippet externalIcon()}
  <Icon name="arrow-square-out" size={16} />
{/snippet}

<LinkButton href="/components/link" variant="secondary">Read docs</LinkButton>
<LinkButton href="https://developers.cloudflare.com" variant="ghost"
  icon={externalIcon} external>
  Cloudflare Docs
</LinkButton>
```

| Prop tambahan | Nilai | Default |
| --- | --- | --- |
| `href` | string | — |
| `external` | boolean | `false` |
| `variant` | sama seperti Button | `ghost` |
| `shape` | `base`, `square`, `circle` | `base` |

- `external` menambahkan `target="_blank"` dan `rel="noopener noreferrer"`.
- `disabled` merender `<button disabled>`, bukan `<a>`. Jadi tautannya benar-benar
  tidak bisa diklik.

## ButtonGroup

Pembungkus layout yang menggabungkan beberapa tombol menjadi satu kontrol —
paling sering **split button**: aksi utama di samping trigger dropdown.

```svelte
<script>
  import { Button, ButtonGroup, DropdownMenu, Icon } from '@dxd/kumo';
</script>

<ButtonGroup aria-label="Deploy">
  <Button variant="primary">Deploy</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet render(props)}
        <Button {...props} variant="primary" shape="square" aria-label="More deploy options">
          <Icon name="caret-down" size={18} />
        </Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="start" alignOffset={-69}>
      <DropdownMenu.Item>Deploy to staging</DropdownMenu.Item>
      <DropdownMenu.Item>Schedule deploy…</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `class` | string | `''` |
| `aria-label` | string | — |
| `children` | snippet | — |

Tidak ada variant, size, atau shape. Anak-anaknya yang membawa sendiri.

Perilaku:

- Selalu `role="group"`, dan pemanggil **tidak bisa** menimpanya.
- Hanya mengatur layout: sudut dalam diratakan, border ditumpuk `-1px` supaya
  dua tombol berbagi satu seam.
- Shadow per tombol dihapus, jadi pasangan terbaca sebagai satu kontrol.
- Sudut luar tetap membulat sesuai `shape` anak.
- `aria-label` di grup wajib, dan trigger ikon wajib punya `aria-label` sendiri.

Untuk menggabungkan tombol yang **independen** (bar format, deretan aksi
halaman), pakai `Toolbar`, bukan `ButtonGroup`. Toolbar punya semantik
roaming-focus yang sengaja tidak dimiliki `ButtonGroup`.

## Checkbox

Kotak centang dengan label bawaan. Untuk kumpulan opsi, pakai
`Checkbox.Group` + `Checkbox.Item`.

```svelte
<script>
  import { Checkbox } from '@dxd/kumo';
</script>

<Checkbox label="Accept terms" />
<Checkbox label="I agree" checked />
<Checkbox label="Select all" indeterminate />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `default`, `error` | `default` |
| `label` | string | — |
| `labelTooltip` | string | — |
| `controlFirst` | boolean | `true` |
| `checked` | boolean (`bind:`) | `false` |
| `indeterminate` | boolean (`bind:`) | `false` |
| `disabled` | boolean | `false` |
| `name` | string | — |
| `required` | boolean | `false` |
| `class` | string | — |
| `onCheckedChange` | function | — |

Perilaku:

- `label` dirender dalam satu `<label>`, jadi klik teksnya ikut mengubah nilai.
- `controlFirst={false}` menaruh label di kiri, kotak centang di kanan
  (`flex-row-reverse`, bukan mengubah urutan DOM).
- `indeterminate` memberi `aria-checked="mixed"`, untuk pola "pilih semua".
- `variant="error"` mengganti ring jadi merah. Untuk pesan error, pakai
  `Checkbox.Group`.
- Tanpa `label` dan tanpa `aria-label`, komponen memperingatkan di console.
- Kotak centang memakai `role="checkbox"` + `aria-checked`, bukan `<input>`.

### Checkbox.Group

```svelte
<script>
  import { Checkbox } from '@dxd/kumo';

  let preferences = $state(['email']);
</script>

<Checkbox.Group
  legend="Email preferences"
  description="Choose how you'd like to receive updates"
  bind:value={preferences}
>
  <Checkbox.Item value="email" label="Email notifications" />
  <Checkbox.Item value="sms" label="SMS notifications" />
</Checkbox.Group>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `legend` | string | — |
| `description` | string | — |
| `error` | string | — |
| `value` | string[] (`bind:`) | — |
| `defaultValue` | string[] | — |
| `onValueChange` | function | — |
| `allValues` | string[] | — |
| `appearance` | `default`, `card` | `default` |
| `orientation` | `vertical`, `horizontal` | `vertical` |
| `controlFirst` | boolean | per appearance |
| `disabled` | boolean | `false` |
| `class` | string | — |

**`bind:value` wajib punya state.** Menulis `bind:value` tanpa variabel membuat
snippet gagal compile dengan `Can only bind to state or props`. Deklarasikan
`let nilai = $state([...])` dulu.

Perilaku:

- Merender `<fieldset>` sungguhan dengan **tepat satu `<legend>`**. Screen reader
  mengumumkan nama grup dari situ.
- `error` menggantikan `description` saat keduanya diisi.
- `appearance="card"` menyatukan item jadi satu kartu, dengan divider 1px antar
  baris dan tanpa divider di baris terakhir.
- `appearance="card"` + `orientation="horizontal"` menyusun dua kolom di dalam
  kartu yang sama; kolom kiri dapat divider kanan.
- Item kartu menaruh kotak centang di kanan kecuali `controlFirst` diisi.

### Checkbox.Legend

Legend yang bisa diatur sendiri, untuk menggantikan prop `legend`.

```svelte
<script>
  import { Checkbox } from '@dxd/kumo';

  let preferences = $state(['email']);
</script>

<Checkbox.Group bind:value={preferences}>
  <Checkbox.Legend class="sr-only">Notification preferences</Checkbox.Legend>
  <Checkbox.Item value="email" label="Email notifications" />
</Checkbox.Group>
```

- Merender `<legend>`, sama seperti prop `legend`.
- `class="sr-only"` menyembunyikan secara visual tapi tetap terbaca screen
  reader. Pakai kalau induknya (`Field` atau heading) sudah memberi label.
- `class` bebas dipakai untuk tipografi atau warna sendiri.

### Checkbox.Item

Satu opsi di dalam grup.

| Prop | Nilai | Default |
| --- | --- | --- |
| `value` | string | — |
| `label` | string | — |
| `description` | string | — |
| `variant` | `default`, `error` | `default` |
| `appearance` | mewarisi grup | — |
| `checked` | boolean (`bind:`) | `false` |
| `indeterminate` | boolean (`bind:`) | `false` |
| `disabled` | boolean | `false` |
| `class` | string | — |

`description` hanya tampil pada `appearance="card"`.

## ClipboardText

Teks read-only dengan tombol salin. Bisa menyembunyikan nilai sensitif dan
menyalin teks lain dari yang ditampilkan.

```svelte
<script>
  import { ClipboardText } from '@dxd/kumo';
</script>

<ClipboardText text="0c239dd2" />
<ClipboardText text="sk_live_51H8_abc123" masked />
<ClipboardText text="sk_live_***********" textToCopy="sk_live_51H8_abc123" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `text` | string | — |
| `textToCopy` | string | — |
| `masked` | boolean | `false` |
| `size` | `sm`, `base`, `lg` | `lg` |
| `tooltip` | `{ text, copiedText, side }` | — |
| `labels` | `{ copyAction, revealAction, hideAction }` | — |
| `onCopy` | function | — |
| `class` | string | `''` |

Perilaku:

- `textToCopy` menggantikan isi clipboard, bukan isi yang terlihat. Ini yang
  dipakai untuk menampilkan nilai bertopeng tapi menyalin nilai aslinya.
- `masked` menampilkan `••••••••` dan menambah tombol reveal. Tombol itu punya
  `aria-pressed` dan `aria-label` yang berganti antara `Reveal value` dan
  `Hide value`. **Salin tetap menyalin nilai asli**, baik sedang tersembunyi
  maupun sudah dibuka.
- Tombol salin ber-`aria-label` `Copy to clipboard`. Ikonnya crossfade dari
  salin ke centang.
- Ada live region `aria-live="polite"` yang mengumumkan "Copied", lalu kosong
  lagi setelah **1500ms** (`COPIED_FEEDBACK_MS`).
- `labels` untuk i18n. Default-nya bahasa Inggris.
- `class` adalah atribut Svelte-nya. `className` masih diterima, tapi jangan
  dipakai di snippet.

### Mode tooltip

```svelte
<ClipboardText
  text="npx kumo add button"
  tooltip={{ text: 'Copy', copiedText: 'Copied!', side: 'top' }}
/>
```

- Hover menampilkan tooltip `Copy`.
- Klik menampilkan toast `Copied!` yang diposisikan di atas tombol, bukan di
  dalam field. Toast-nya `fixed` di `z-50` dan ditempel ke `<body>`, karena field
  memotong overflow-nya sendiri.
- Klik ulang memutar ulang animasi toast.

Satu hal yang perlu diingat saat membuat demo: komponen ini `flex` dengan label
`grow`, jadi tanpa pembungkus lebarnya mengikuti kontainer dan teksnya tidak
pernah terpotong. Demo di dokumen membungkusnya dengan `class="w-80"` atau
`class="w-full max-w-md"` supaya bentuknya masuk akal. Kalau kamu menulis demo
baru, lakukan hal yang sama, dan pastikan snippet menampilkan pembungkus yang
sama.

## Combobox

Dropdown yang bisa dicari. Pilihan tunggal atau ganda, dengan chip untuk yang
ganda.

```svelte
<script>
  import { Combobox } from '@dxd/kumo';

  const fruits = ['Apple', 'Apricot', 'Banana', 'Blackberry'];

  let value = $state('');
</script>

<Combobox items={fruits} bind:value>
  <Combobox.TriggerInput placeholder="Pick a fruit" />
  <Combobox.Content>
    <Combobox.Empty />
    <Combobox.List>
      {#snippet children(item)}
        <Combobox.Item value={item}>{item}</Combobox.Item>
      {/snippet}
    </Combobox.List>
  </Combobox.Content>
</Combobox>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `items` | array string, array `{ value, label }`, atau `Combobox.createItems(...)` | `[]` |
| `value` | string, atau array saat `multiple` (`bind:value`) | — |
| `onValueChange` | `(value) => void` | — |
| `multiple` | boolean | `false` |
| `filter` | `(item, query) => boolean` | filter bawaan |
| `isItemEqualToValue` | `(a, b) => boolean` | — |
| `label` / `description` / `error` / `required` | seperti `Field` | — |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `side` / `sideOffset` / `align` / `alignOffset` | posisi popup | `bottom` / `4` / `start` |
| `container` | HTMLElement | `document.body` |
| `disabled` | boolean | `false` |
| `class` | string | `''` |

Bagian: `TriggerInput`, `TriggerMultipleWithInput`, `Trigger`, `TriggerValue`,
`Content`, `List`, `Item`, `Group`, `GroupLabel`, `Separator`, `Empty`, `Chip`,
`Collection`, dan `createItems`.

**Root-nya adalah `<Combobox>` itu sendiri**, bukan `Combobox.Root`.

### Trigger

| Bagian | Untuk |
| --- | --- |
| `TriggerInput` | Pilihan tunggal dengan kotak pencarian |
| `TriggerMultipleWithInput` | Pilihan ganda dengan chip + kotak pencarian |
| `TriggerValue` | Pilihan tunggal tanpa kotak pencarian |
| `Trigger` | Trigger polos, isinya bebas |

- `TriggerInput` menerima `placeholder`, `clearLabel`, `showOptionsLabel`.
  Mengklik kotaknya membuka daftar, dan mengetik langsung memfilter.
- `TriggerMultipleWithInput` menerima `placeholder`, `inputSide`
  (`right` default, atau `top`), dan snippet `renderItem(selected)` untuk
  menggambar tiap chip. Snippet itu **wajib** kalau kamu mau chip muncul.
- `TriggerMultipleWithInput` juga membuka daftar saat diklik dan memfilter saat
  diketik, sama seperti `TriggerInput`. Setelah satu item dipilih, kotak
  pencarian otomatis dikosongkan dan daftar penuh kembali, jadi kamu bisa
  langsung memilih item berikutnya tanpa menutup popup.

### Item dan Empty

| Bagian | Prop |
| --- | --- |
| `Item` | `value`, `disabled`, `class` |
| `Empty` | `children`, `class` |
| `Group` | `items`, `class` |
| `GroupLabel` | `children`, `class` |
| `Separator` | `class` |
| `Chip` | `value`, `children`, `class` |

- `List` mengiterasi `items` sendiri. Isi dengan `{#snippet children(item)}` untuk
  menentukan bentuk tiap baris.
- `Empty` menampilkan pesan saat filter tidak menemukan apa pun.
- `Chip` dipakai di dalam `renderItem` milik `TriggerMultipleWithInput`. Tombol
  hapusnya otomatis dan ber-`data-kumo-part="chip-remove"`.

### Perilaku

- Filter bawaan sudah accent-insensitive. Jangan menulis `toLowerCase()` sendiri.
- Panah atas/bawah memindah highlight, Enter memilih, Escape menutup.
- Pilihan tunggal menutup popup setelah memilih dan menaruh label di kotak.
  Pilihan ganda **tidak** menutup popup.
- Popup dibatasi setinggi `min(available-height, 24rem)` lalu di-scroll.
- Popup disembunyikan total saat tidak ada hasil, lewat `data-kumo-empty` plus
  aturan `!important` di `binding.css`. Jangan pakai class `hidden`: bits-ui
  menulis `display` sebagai inline style.

## Select

Dropdown pilihan tunggal atau ganda, dengan label, deskripsi, dan error bawaan.

```svelte
<script>
  import { Select } from '@dxd/kumo';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
  ];

  let value = $state('apple');
</script>

<Select label="Fruit" items={fruits} bind:value />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `items` | array `{ value, label, disabled }` atau objek `{ key: label }` | — |
| `value` | string, atau string[] saat `multiple` (`bind:value`) | — |
| `defaultValue` | sama seperti `value` | — |
| `onValueChange` | `(value) => void` | — |
| `multiple` | boolean | `false` |
| `label` | string | — |
| `description` | string | — |
| `error` | string | — |
| `placeholder` | string | — |
| `required` | boolean | `false` |
| `disabled` | boolean | `false` |
| `loading` | boolean | `false` |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `renderValue` | `(value) => string` | — |
| `labelTooltip` | string | — |
| `side` / `align` | posisi popup | — |
| `sideOffset` / `alignOffset` | number | — |
| `container` | HTMLElement | `document.body` |
| `class` | string | `''` |

Bagian: `Select` sendiri sebagai root, lalu `Select.Option`, `Select.Group`,
`Select.GroupLabel`, `Select.Separator`.

Perilaku:

- `label` dirender sebagai label yang benar-benar terhubung ke trigger. Kalau
  tidak ada label terlihat, **wajib** beri `aria-label` pada `Select`.
- `error` menggantikan `description` dan memberi trigger ring merah.
- `size` mengubah tinggi trigger: `xs` 20px, `sm` 26px, `base` 36px, `lg` 40px.
- `loading` menonaktifkan trigger dan menampilkan spinner.
- `multiple` membuat `value` menjadi array. Popup **tetap terbuka** setelah
  memilih, jadi pengguna bisa memilih beberapa sekaligus.
- `renderValue` mengubah teks di trigger. Saat `value` kosong, `placeholder`
  yang tampil, bukan hasil `renderValue`.
- Popup dibatasi setinggi ruang tersedia lalu di-scroll. Daftar 50 opsi pun tidak
  keluar layar.

### Option dan Group

```svelte
<script>
  import { Select } from '@dxd/kumo';

  const foods = [
    { value: 'apple', label: 'Apple' },
    { value: 'carrot', label: 'Carrot' },
  ];

  let value = $state('apple');
</script>

<Select label="Food" items={foods} bind:value>
  <Select.Group>
    <Select.GroupLabel>Fruits</Select.GroupLabel>
    <Select.Option value="apple">Apple</Select.Option>
    <Select.Option value="banana">Banana</Select.Option>
  </Select.Group>
  <Select.Separator />
  <Select.Group>
    <Select.GroupLabel>Vegetables</Select.GroupLabel>
    <Select.Option value="carrot">Carrot</Select.Option>
  </Select.Group>
</Select>
```

- `Select.Group` merender `role="group"` yang terhubung ke `Select.GroupLabel`
  lewat `aria-labelledby`, jadi screen reader mengumumkan nama grup.
- `Select.Option` menerima `disabled`. Opsi yang dinonaktifkan ber-`aria-disabled`
  dan tidak bisa dipilih, baik dengan klik maupun keyboard.
- `Select.Separator` merender garis 1px dengan **`role="presentation"`**, bukan
  `role="separator"`. Ini mengikuti Base UI; jangan "perbaiki" jadi `separator`.

### Yang tidak ada di port ini

`alignItemWithTrigger` tidak tersedia. bits-ui selalu memakai anchored placement,
jadi popup selalu terbuka di bawah (atau di atas) trigger, tidak pernah menimpa
trigger dengan opsi terpilih pas di atasnya. Halaman dokumen tetap memuat prosa
upstream tentang fitur ini, ditambah catatan port yang terlihat.

## DropdownMenu

Menu konteks dengan item, checkbox, radio, submenu, dan link.

```svelte
<script>
  import { Button, DropdownMenu } from '@dxd/kumo';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet render(props)}<Button {...props}>Open</Button>{/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item onclick={() => console.log('edit')}>Edit</DropdownMenu.Item>
    <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.LinkItem href="/settings">Settings</DropdownMenu.LinkItem>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

Bagian: `Root`, `Trigger`, `Content`, `Portal`, `Positioner`, `Popup`, `Item`,
`LinkItem`, `CheckboxItem`, `Sub`, `SubTrigger`, `SubContent`, `Separator`,
`RadioGroup`, `RadioItem`, `RadioItemIndicator`, `Shortcut`.

### Trigger

| Prop | Nilai | Default |
| --- | --- | --- |
| `render` | snippet | — |
| `class` | string | `''` |

Snippet `render` menerima props **langsung**, jadi tulis `render(props)` lalu
`{...props}`. Bentuk `render({ props })` juga diterima, untuk keseragaman dengan
komponen lain.

### Content

| Prop | Nilai | Default |
| --- | --- | --- |
| `sideOffset` | number | `8` |
| `container` | HTMLElement | `document.body` |
| `class` | string | `''` |

- Daftar panjang otomatis dibatasi setinggi ruang yang tersedia dan bisa
  di-scroll, jadi tidak pernah keluar layar.
- `Content` adalah singkatan untuk `Portal` + `Positioner` + `Popup`. Kalau perlu
  mengatur posisi sendiri, susun ketiganya manual (lihat bagian Popup).

### Item

| Bagian | Prop |
| --- | --- |
| `Item` | `onclick`, `disabled`, `variant` (`default`, `danger`), `class` |
| `LinkItem` | `href`, `external`, `icon`, `class` |
| `CheckboxItem` | `checked` (`bind:`), `onCheckedChange`, `disabled`, `class` |
| `RadioItem` | `value`, `disabled`, `class` |
| `Shortcut` | `children`, `class` |

- `Item` memakai `onclick` (huruf kecil), bukan `onClick`.
- `LinkItem` merender `<a href>` sungguhan, jadi bisa dibuka di tab baru dan
  dibaca screen reader sebagai tautan. Untuk `href` eksternal, `target="_blank"`
  dan `rel` otomatis dipasang; bisa ditimpa pemanggil.
- `CheckboxItem` butuh `bind:checked` supaya centangnya ikut berubah.
- `RadioItem` harus berada di dalam `RadioGroup` yang punya `bind:value`.
  `RadioItemIndicator` menampilkan tanda centang hanya untuk item terpilih.
- `variant="danger"` untuk aksi destruktif.

### Submenu

```svelte
<script>
  import { DropdownMenu } from '@dxd/kumo';

  let language = $state('en');
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Language</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Language</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.RadioGroup bind:value={language}>
          <DropdownMenu.RadioItem value="en">English</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="de">Deutsch</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

Submenu terbuka saat trigger di-hover, saat diklik, dan saat ArrowRight ditekan.

### Portal, Positioner, dan Popup

`Content` sudah membungkus ketiganya. Kalau perlu kendali penuh:

```svelte
<script>
  import { DropdownMenu } from '@dxd/kumo';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Positioner sideOffset={8}>
      {#snippet child({ props })}
        <DropdownMenu.Popup {...props} class="min-w-56">
          <DropdownMenu.Item>Edit</DropdownMenu.Item>
        </DropdownMenu.Popup>
      {/snippet}
    </DropdownMenu.Positioner>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
```

Snippet `child` di `Positioner` menerima `{ props }` (dari bits-ui), berbeda dari
`render` di `Trigger`. Jangan tertukar.

### Perilaku

- Escape menutup menu. Panah atas/bawah memindah highlight. Enter memilih.
- Klik item menutup menu, kecuali item checkbox/radio di dalam submenu.
- `aria-haspopup="menu"` dan `aria-expanded` dipasang otomatis di trigger.
- Menu di-portal ke `document.body`. Test harus query `document`, bukan
  `container`.
- Tinggi maksimum memakai rantai fallback
  `--bits-dropdown-menu-content-available-height` →
  `--bits-menu-content-available-height` → `--bits-floating-available-height`.
  bits-ui menamai variabel menurut primitive-nya, dan `Content` serta `SubContent`
  memakai nama berbeda. Jangan disederhanakan jadi satu nama saja.

## Dialog

Modal dialog dengan backdrop, focus trap, dan tutup lewat Escape.

```svelte
<script>
  import { Button, Dialog } from '@dxd/kumo';
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-6">
    <Dialog.Title>Confirm Action</Dialog.Title>
    <Dialog.Description>This cannot be undone.</Dialog.Description>
    <Dialog.Close>
      {#snippet render({ props })}<Button variant="secondary" {...props}>Close</Button>{/snippet}
    </Dialog.Close>
  </Dialog>
</Dialog.Root>
```

Bagian: `Root`, `Trigger`, `Title`, `Description`, `Close`, dan `Dialog` sendiri
sebagai kontainer popup. Perhatikan: kontainernya adalah `<Dialog>`, bukan
`<Dialog.Content>`.

### Root

| Prop | Nilai | Default |
| --- | --- | --- |
| `role` | `dialog`, `alertdialog` | `dialog` |
| `disablePointerDismissal` | boolean | `false` |
| `open` | boolean (`bind:open`) | `false` |
| `onOpenChange` | `(open: boolean) => void` | — |
| `onOpenChangeComplete` | `(open: boolean) => void` | — |

- `role="alertdialog"` untuk aksi destruktif atau konfirmasi. `Dialog.Title` dan
  `Dialog.Description` otomatis memakai primitive AlertDialog yang sesuai.
- `disablePointerDismissal` membuat klik di luar dialog **tidak** menutupnya.
  Gabungkan dengan `role="alertdialog"` untuk konfirmasi yang mengikat.

### Dialog (kontainer)

| Prop | Nilai | Default |
| --- | --- | --- |
| `size` | `sm`, `base`, `lg`, `xl` | `base` |
| `class` | string | — |
| `style` | string | — |
| `container` | HTMLElement | `document.body` |

Lebar per size: `sm` 288px, `base` 384px, `lg` 512px, `xl` 768px. `class` bisa
menimpanya, misalnya `class="max-w-lg"` untuk membatasi di 512px.

### Trigger dan Close

Keduanya menerima snippet `render`. Snippet itu menerima objek dengan key
`props`:

```svelte
<script>
  import { Button, Dialog } from '@dxd/kumo';
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog>
    <Dialog.Title>Title</Dialog.Title>
    <Dialog.Close>
      {#snippet render({ props })}<Button {...props}>Close</Button>{/snippet}
    </Dialog.Close>
  </Dialog>
</Dialog.Root>
```

- **`props` wajib di-spread** ke elemenmu, kalau tidak dialog tidak akan terbuka.
- `Dialog.Trigger` menambahkan `aria-haspopup="dialog"` dan `aria-expanded`.
- `Dialog.Close` menutup dialog. Boleh lebih dari satu dalam satu dialog.

### Title dan Description

`Dialog.Title` **bukan** `<h2>`. Ia merender `<div role="heading" aria-level="2">`
dan otomatis dihubungkan ke dialog lewat `aria-labelledby`. Jadi jangan mencari
`h2` di dalam dialog, dan jangan menambahkan `aria-labelledby` sendiri.

`Dialog.Description` menjadi `aria-describedby`.

Isi keduanya seperti ini, di dalam `<Dialog>`:

    <Dialog.Title>Confirm Action</Dialog.Title>
    <Dialog.Description>This cannot be undone.</Dialog.Description>

Itu potongan, bukan file utuh — `Dialog.Title` tidak bisa render di luar dialog.
Contoh lengkap yang bisa ditempel ada di awal bagian ini.

Keduanya opsional secara teknis, tapi dialog tanpa `Title` tidak punya nama
aksesibel. Selalu pasang.

### Perilaku

- Escape menutup dialog, kecuali `disablePointerDismissal` dipasang.
- Fokus terkunci di dalam dialog; Tab berulang tidak keluar.
- Klik backdrop menutup dialog, kecuali `disablePointerDismissal`.
- Popup di-portal ke `document.body` secara default. Test harus query
  `document`, bukan `container`.
- Dialog bisa berisi Select, Combobox, atau DropdownMenu. Semuanya berfungsi di
  dalam dialog.

## DatePicker

Kalender pemilih tanggal: mode satu tanggal, banyak tanggal, dan rentang.

```svelte
<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
</script>

<DatePicker mode="single" bind:selected={date} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `mode` | `single`, `multiple`, `range` | — (**wajib**) |
| `selected` | `Date`, `Date[]`, atau `{ from, to }` (`bind:selected`) | — |
| `onChange` | `(selected) => void` | — |
| `numberOfMonths` | number | `1` |
| `disabled` | `Date`, `{ before }`, `{ after }`, `{ dayOfWeek }`, fungsi, atau array | — |
| `min` | number | — |
| `max` | number | — |
| `month` | `Date` (`bind:month`) | — |
| `onMonthChange` | `(month: Date) => void` | — |
| `defaultMonth` | `Date` | bulan berjalan |
| `captionLayout` | `label`, `dropdown` | `label` |
| `navLayout` | `around`, `after` | — |
| `showOutsideDays` | boolean | `numberOfMonths === 1` |
| `fixedWeeks` | boolean | `false` |
| `startMonth` / `endMonth` | `Date` | — |
| `weekStartsOn` | `0`–`6` | `0` (Minggu) |
| `locale` | string, mis. `'id'` atau `'en-US'` | locale runtime |
| `footer` | snippet | — |
| `class` | string | `''` |

`onChange` mengikuti penamaan Kumo, bukan `onSelect` milik react-day-picker.
Bentuk `selected` mengikuti `mode`: satu `Date`, array `Date`, atau objek
`{ from, to }`.

Perilaku:

- `min` dan `max` berarti **jumlah hari dalam rentang**, hanya berlaku untuk
  `mode="range"`. Pada `mode="multiple"`, `max` berarti jumlah tanggal maksimum,
  dan `min` menjadi alias dari `max`.
- Saat batas `max` tercapai, tanggal yang tersisa otomatis menjadi
  `aria-disabled="true"`, bukan diam-diam mengabaikan klik.
- `disabled` menerima satu matcher atau array matcher. Tanggal yang cocok
  dirender `aria-disabled` dan tidak bisa dipilih.
- `numberOfMonths={2}` merender dua tabel berdampingan. Tanggal di luar bulan
  disembunyikan agar tidak muncul dua kali; set `showOutsideDays` untuk
  menampilkannya.
- `captionLayout="dropdown"` menambahkan `<select>` bulan (dan tahun bila
  `startMonth`/`endMonth` diisi). Select-nya ber-`aria-label="Select month"`.
- `footer` adalah snippet di bawah kalender, untuk info batas pemakaian.
- `month` + `onMonthChange` untuk mengendalikan bulan yang ditampilkan, dipakai
  oleh demo preset agar kalender melompat ke rentang yang dipilih.

### Dipadukan dengan Popover

Pola dropdown date picker. Trigger memakai `render` snippet yang menerima
`props`, lalu `props` itu diteruskan ke `Button`:

```svelte
<script>
  import { Button, DatePicker, Icon, Popover } from '@dxd/kumo';

  let date = $state(undefined);
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline">
        {#snippet icon()}
          <Icon name="calendar" size={16} />
        {/snippet}
        {date ? date.toLocaleDateString() : 'Pick a date'}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-3">
      <DatePicker mode="single" bind:selected={date} />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
```

- Snippet `render` menerima objek dengan key `props`. **Destructure sebagai
  `render({ props })`**, bukan `render(props)`: yang dioper adalah objek, bukan
  props langsung.
- `props` wajib di-spread ke elemen trigger (`{...props}`), kalau tidak popover
  tidak akan pernah terbuka.
- Untuk rentang, ganti ke `mode="range"` dan `numberOfMonths={2}`.

## CommandPalette

Dialog pencarian dengan navigasi keyboard, dibangun di atas primitive Autocomplete.

```svelte
<script>
  import { CommandPalette } from '@dxd/kumo';

  const items = [
    { id: '1', title: 'Create Project' },
    { id: '2', title: 'Open Settings' },
  ];

  let open = $state(false);
  let search = $state('');
</script>

<button onclick={() => (open = true)}>Open</button>

<CommandPalette.Root
  bind:open
  {items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(item)}
        <CommandPalette.Item value={item} onClick={() => (open = false)}>
          {item.title}
        </CommandPalette.Item>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No results</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
```

Bagian: `Root`, `Dialog`, `Panel`, `Input`, `List`, `Results`, `Items`, `Group`,
`GroupLabel`, `Item`, `ResultItem`, `HighlightedText`, `Empty`, `Loading`,
`Footer`.

### Root

| Prop | Nilai | Default |
| --- | --- | --- |
| `open` | boolean (`bind:open`) | — |
| `onOpenChange` | `(open: boolean) => void` | — |
| `items` | array, flat atau bergrup | `[]` |
| `value` | string (`bind:value`) | — |
| `onValueChange` | `(value: string) => void` | — |
| `itemToStringValue` | `(item) => string` | — |
| `filter` | `(item, query) => boolean` | `() => true` |
| `onItemHighlighted` | `(item, { reason, index }) => void` | — |
| `onSelect` | `(item, { newTab }) => void` | — |
| `getSelectableItems` | `(items) => item[]` | — |
| `onBackdropClick` | `(event) => void` | — |
| `container` | HTMLElement | — |

`filter` default-nya **tidak memfilter apa pun**. Palet ini mengharapkan kamu
memfilter sendiri daftar `items` sebelum dioper, seperti demo di dokumen yang
memakai `filterGroupsWithItems(groups, search)`.

Perilaku:

- `onSelect` **hanya** dipanggil untuk Ctrl/Cmd+Enter, dengan `newTab: true`.
  Enter biasa dan klik mouse memanggil `onClick` milik item, bukan `onSelect`.
  Ini mengikuti upstream, tapi mudah salah kira, jadi tulis handler di keduanya
  kalau butuh satu jalur seleksi.
- Item pertama otomatis ter-highlight saat palet dibuka, jadi Enter langsung
  memilih tanpa perlu ArrowDown dulu.
- `itemToStringValue` dipakai untuk kunci item. Kalau fungsinya hanya paham
  grup (misalnya `(group) => group.label`), item di dalamnya tetap dapat kunci
  sendiri, tidak menumpuk jadi satu.
- Input otomatis fokus saat dibuka. Escape menutup dialog.
- Saat `items` kosong dan `<CommandPalette.Empty>` dipasang, popup tetap
  dirender dan menampilkan empty state. Tanpa `Empty`, popup disembunyikan.

### Item dan ResultItem

| Bagian | Prop |
| --- | --- |
| `Item` | `value`, `label`, `disabled`, `onClick`, `class` |
| `ResultItem` | `value`, `title`, `breadcrumbs`, `titleHighlights`, `breadcrumbHighlights`, `description`, `icon` (snippet), `onClick`, `showArrow`, `external`, `nonInteractive`, `class` |

- `onClick` di kedua bagian dipanggil untuk klik mouse, tap, aktivasi screen
  reader, dan Enter. **Jangan** ganti dengan `onclick` biasa di elemen anak:
  bits-ui memanggil `preventDefault()` di `pointerdown`, yang membatalkan event
  `click` susulan. Komponen ini memasang listener `pointerup` native supaya
  klik tetap sampai.
- `ResultItem` menampilkan breadcrumb dengan pemisah caret, ikon opsional, dan
  panah kanan yang **hanya muncul saat item ter-highlight** (`showArrow`,
  default `true`). Set `showArrow={false}` atau `external` untuk mematikannya.
- `nonInteractive` mematikan perilaku seleksi, untuk baris yang hanya informasi.

### Grup

```svelte
<script>
  import { CommandPalette } from '@dxd/kumo';

  const groups = [
    {
      label: 'Commands',
      items: [
        { id: 'new', title: 'Create New Project' },
        { id: 'settings', title: 'Open Settings' },
      ],
    },
  ];

  let open = $state(false);
  let search = $state('');
</script>

<button onclick={() => (open = true)}>Open</button>

<CommandPalette.Root
  bind:open
  items={groups}
  bind:value={search}
  itemToStringValue={(group) => group.label}
  getSelectableItems={(items) => items.flatMap((group) => group.items)}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    <CommandPalette.Results>
      {#snippet render(group)}
        <CommandPalette.Group items={group.items}>
          <CommandPalette.GroupLabel>{group.label}</CommandPalette.GroupLabel>
          <CommandPalette.Items>
            {#snippet render(item)}
              <CommandPalette.Item value={item} onClick={() => (open = false)}>
                {item.title}
              </CommandPalette.Item>
            {/snippet}
          </CommandPalette.Items>
        </CommandPalette.Group>
      {/snippet}
    </CommandPalette.Results>
    <CommandPalette.Empty>No results found</CommandPalette.Empty>
  </CommandPalette.List>
</CommandPalette.Root>
```

`Results` mengiterasi `items`, `Items` mengiterasi isi grup. Keduanya memakai
`{#snippet render(...)}`, bukan render prop. `Group` meneruskan `items` yang
sudah difilter ke `Items` lewat context.

### Loading dan Footer

```svelte
<script>
  import { CommandPalette } from '@dxd/kumo';

  const items = [{ id: '1', title: 'Create Project' }];

  let open = $state(false);
  let search = $state('');
  let loading = $state(false);

  async function openAndFetch() {
    open = true;
    loading = true;
    await new Promise((r) => setTimeout(r, 1500)); // ganti dengan fetch-mu
    loading = false;
  }
</script>

<button onclick={openAndFetch}>Open</button>

<CommandPalette.Root
  bind:open
  items={loading ? [] : items}
  bind:value={search}
  itemToStringValue={(item) => item.title}
  getSelectableItems={(items) => items}
>
  <CommandPalette.Input placeholder="Search..." />
  <CommandPalette.List>
    {#if loading}
      <CommandPalette.Loading />
    {:else}
      <CommandPalette.Results>
        {#snippet render(item)}
          <CommandPalette.Item value={item} onClick={() => (open = false)}>
            {item.title}
          </CommandPalette.Item>
        {/snippet}
      </CommandPalette.Results>
      <CommandPalette.Empty>No results found</CommandPalette.Empty>
    {/if}
  </CommandPalette.List>
</CommandPalette.Root>
```

`Loading` merender `role="status"` dengan spinner. Saat loading, oper `items`
kosong supaya tidak ada opsi yang bisa dipilih.

`Footer` untuk petunjuk tombol. Ia hanya wadah, isinya bebas.

### Input

`Input` meneruskan atribut HTML apa pun ke `<input>` di dalamnya, termasuk
`autoComplete`, `autoCorrect`, `autoCapitalize`, `spellCheck`, dan `data-*`.
Untuk mematikan overlay autofill browser dan password manager:

```svelte
<CommandPalette.Input
  placeholder="Search commands..."
  autoComplete="off"
  autoCorrect="off"
  autoCapitalize="none"
  spellCheck={false}
  data-1p-ignore="true"
  data-lpignore="true"
/>
```

`autoFocus` default `true`. `leading` dan `trailing` menerima snippet untuk
mengganti ikon kiri atau menambah elemen kanan.

## Collapsible

Disclosure: tombol yang membuka dan menutup satu bagian konten, dengan animasi
tinggi.

```svelte
<script>
  import { Collapsible } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open>
  <Collapsible.DefaultTrigger>Show details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    Content with border-left accent styling.
  </Collapsible.DefaultPanel>
</Collapsible.Root>
```

Bagian: `Root`, `Trigger`, `Panel`, `DefaultTrigger`, `DefaultPanel`.

### Root

| Prop | Nilai | Default |
| --- | --- | --- |
| `open` | boolean (`bind:open`) | — |
| `defaultOpen` | boolean | `false` |
| `onOpenChange` | `(open: boolean) => void` | — |
| `disabled` | boolean | `false` |
| `class` | string | `''` |

### Trigger dan Panel

| Bagian | Prop |
| --- | --- |
| `Trigger` | `render` (snippet yang menerima props primitif), `class` |
| `Panel` | `keepMounted`, `forceMount`, `class` |
| `DefaultTrigger` | `children`, `class` |
| `DefaultPanel` | `children`, `keepMounted`, `class` |

`DefaultTrigger` sudah membawa label teks plus ikon caret yang berputar 180°
saat terbuka. `DefaultPanel` menambahkan aksen border kiri dan spasi standar.

Perilaku yang perlu diketahui:

- **Panel yang tertutup benar-benar disembunyikan.** Ini yang tadinya bug:
  dengan `keepMounted`, bits-ui membiarkan atribut `hidden` kosong, jadi panel
  tetap terlihat penuh setelah ditutup. Sekarang kedua panel menulis `hidden`
  sendiri, dan baru melakukannya setelah transisi keluar selesai supaya animasi
  tutupnya tetap jalan.
- `keepMounted` menyimpan panel di DOM sehingga isinya tidak hilang: nilai input,
  posisi scroll, state komponen anak. Panelnya tetap `hidden` saat tertutup.
- Transisi tinggi memakai
  `var(--collapsible-panel-height, var(--bits-collapsible-content-height, auto))`.
  Nama pertama diisi `DefaultPanel` (sudah termasuk margin pembungkus), nama
  kedua disediakan bits-ui. Kalau hanya memakai nama Base UI, `Panel` polos tidak
  punya nilainya dan tidak ada transisi sama sekali.
- Trigger memakai `<button>` dengan `aria-expanded` dan `aria-controls`. Enter
  dan Space sama-sama men-toggle.
- Panel tertutup juga `aria-hidden="true"` dan `inert`, jadi isinya tidak bisa
  di-Tab.
- `render` di `Trigger` adalah padanan Svelte dari prop `render` upstream:

```svelte
<script>
  import { Button, Collapsible } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>
    {#snippet render(props)}
      <Button variant="secondary" size="sm" {...props}>
        {open ? 'Hide details' : 'Show details'}
      </Button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Panel class="mt-3 rounded-lg bg-kumo-tint p-4">
    Custom styled panel content.
  </Collapsible.Panel>
</Collapsible.Root>
```

Untuk pola accordion, pegang satu nilai `active` dan buka hanya item yang cocok.
Jangan pakai `bind:open` per item, karena itu membiarkan banyak item terbuka.

## CodeHighlighted

Blok kode dengan syntax highlighting Shiki. Shiki dimuat malas dan dipakai
bersama, jadi tidak ada provider yang perlu dipasang.

```svelte
<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = ['const a = 1;', 'const b = 2;'].join('\n');
</script>

<CodeHighlighted {code} lang="ts" showLineNumbers showCopyButton />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `code` | string | `''` |
| `lang` | `svelte`, `js`, `ts`, `tsx`, `bash`, `css`, `json`, `jsonc` | `'ts'` |
| `variant` | `default`, `plain` | `default` |
| `highlightLines` | number[] (satu-basis) | `[]` |
| `showLineNumbers` | boolean | `false` |
| `showCopyButton` | boolean | `false` |
| `labels` | `{ copy, copied }` | `{ copy: 'Copy code', copied: 'Copied!' }` |
| `class` | string | `''` |

Perilaku:

- `variant="default"` merender permukaan bergaris (`rounded-md`, `border`,
  `bg-kumo-base`). `variant="plain"` menghapus semuanya untuk ditanam di
  kontainer lain.
- Bahasa di luar daftar jatuh ke `typescript`, tidak error.
- Tema tetap: `github-light` di mode terang, `vesper` di mode gelap. Tidak bisa
  diganti, supaya semua blok kode di satu app seragam.
- `highlightLines` memakai nomor baris mulai dari 1 dan menghasilkan
  `.line-highlighted`. Warnanya bisa ditimpa lewat variabel CSS
  `--kumo-code-highlight-bg` di elemen pembungkus.
- `showLineNumbers` merender satu `[data-line-number]` per baris, dengan
  `aria-hidden` supaya tidak dibacakan screen reader.
- Selama Shiki belum siap, komponen merender teks polos lebih dulu, lalu
  menggantinya dengan hasil highlight. Kalau Shiki gagal, kode tetap terbaca.
- `showCopyButton` menaruh tombol ber-`aria-label` yang bisa diganti lewat
  `labels`.

Yang **tidak ada** di port ini, jangan ditulis di snippet:

| Upstream | Di sini |
| --- | --- |
| `@cloudflare/kumo/code` sebagai entry terpisah | tidak ada. Impor dari `@dxd/kumo` atau `@dxd/kumo/components/code`. |
| `ShikiProvider` | tidak ada. Shiki dimuat sendiri dan dipakai bersama. |
| `useShikiHighlighter` | tidak ada. Bungkus `CodeHighlighted` dengan `variant="plain"`. |
| `highlightCode` / `createServerHighlighter` dari `/code/server` | tidak ada. Prerender tetap aman karena teks polos dirender lebih dulu. |

`CodeBlock` (tanpa highlighting) dan `Code` masih ada. `CodeHighlighted`
menambahkan highlighting di atasnya.

## AutoComplete

Input dengan daftar saran. Memakai compound namespace.

```svelte
<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Banana', 'Cherry'];
  let value = $state('');
</script>

<Autocomplete items={fruits} bind:value>
  <Autocomplete.InputGroup placeholder="Search fruit…" />
  <Autocomplete.Content>
    <Autocomplete.Empty>No results</Autocomplete.Empty>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
```

**Root-nya adalah `Autocomplete` itu sendiri, bukan `Autocomplete.Root`.** Namespace
tidak punya key `Root`, jadi `<Autocomplete.Root>` bernilai `undefined` dan
merender kosong tanpa error.

Bagian: `InputGroup`, `Content`, `List`, `Item`, `Group`, `GroupLabel`,
`Separator`, `Empty`, `Collection`, dan `useFilter`.

`<Autocomplete.List />` boleh kosong: ia membaca `items` dari context Root dan
merender tiap item sendiri. Isi dengan children hanya kalau kamu mau menyusun
`Group`/`Item` manual.

Filter:

```svelte
<script>
  import { Autocomplete } from '@dxd/kumo';
  const { contains } = Autocomplete.useFilter();
</script>
```

`contains` sudah accent-insensitive, jadi "cestina" menemukan "Čeština". Jangan
menulis `toLowerCase().includes()` sendiri.

`size` diletakkan di **`Autocomplete.InputGroup`**, bukan di `Root`:

```svelte
<Autocomplete.InputGroup size="sm" placeholder="Search…" />
```

Popup tidak dirender saat tidak ada hasil. Ini ditangani lewat atribut
`data-kumo-empty` plus aturan `display: none !important` di `binding.css`.
Jangan pakai class `hidden`: bits-ui menulis `display` sebagai inline style, dan
inline style mengalahkan class.

---

# TOKEN WARNA

Sumber tunggal: `src/tokens.css`. Total **64 token** — 16 text, 24 core,
10 primitive, 14 component.

Pakai lewat utility biasa:

```svelte
<div class="bg-kumo-base text-kumo-default ring-kumo-line">…</div>
```

Aturan:

- **`@theme static` pada blok primitive wajib.** Tailwind v4 membuang variabel
  `@theme` yang tidak direferensikan utility mana pun. Tanpa `static`,
  `--color-kumo-neutral-450` resolve ke kosong dan `bg-kumo-neutral-450` mati.
- **`color-scheme: light` di `:root`, `dark` hanya di `[data-mode='dark']`.**
  Menulis `light dark` membuat browser mengikuti preferensi OS, sehingga
  scrollbar native jadi gelap di atas kanvas hampir putih. `app.css` dan
  `tokens.css` harus sama.
- **Jangan mereferensikan token yang tidak dideklarasikan.**
  `var(--text-color-kumo-muted, #666)` tampak aman, tapi token itu tidak ada,
  jadi fallback-nya yang diam-diam terpakai.
- Daftar token di `src/lib/docs/color-tokens.js` **digenerate** oleh
  `scripts/generate-color-tokens.mjs`. Jangan edit manual; jalankan
  `npm run catalog:tokens`.

## Menampilkan token di dokumen

- Nilai dibaca saat runtime dengan `getComputedStyle`, bukan hard-coded, supaya
  swatch ikut mode dan override tema.
- `ColorTokenReference.svelte` menyampel dua mode dengan menulis `data-mode`,
  membaca, lalu mengembalikannya. **Wajib `observer.disconnect()` selama
  sampling** — observer memantau `data-mode`, jadi tanpa disconnect ia memicu
  dirinya sendiri tanpa henti dan route-nya menggantung.
- Nama utility dibentuk `text-kumo-<x>` / `bg-kumo-<x>`. Menulis `text-<x>`
  membuat semua lookup kosong dan halaman merender 0 token.
- Deteksi grup komponen bekerja pada nama tanpa prefix: `bg-kumo-badge-red` →
  grup `badge`. Memecah nama utility mentah menghasilkan `bg` dan grup hilang.
- `TokenGrid` merender **kartu per token berisi Light DAN Dark**, grid 2 kolom.
  Bukan satu swatch mode aktif.
- Ikon memakai `<Icon name="warning-fill" size="1em" />`.

---

# ATURAN SNIPPET

Setiap snippet di halaman dokumen harus bisa di-copy-paste ke file `.svelte`
baru dan langsung jalan. Snippet baru benar kalau **keempatnya** terpenuhi:

1. **Svelte yang valid dan idiomatik.** Konten dan slot memakai
   `{#snippet nama()}…{/snippet}`, binding dua arah memakai `bind:value`, kelas
   memakai `class`, bukan `className`. Jangan menuliskan fungsi sebagai nilai
   atribut.
2. **Membawa import yang dipakai.** `<Banner>` tanpa import bukan kode yang bisa
   dijalankan. Bungkus dalam blok `<script>` berisi persis yang dipakai.
3. **Semua specifier resolve** lewat `package.json` exports, dan binding
   named-nya ada di modul hasil resolve.
4. **Kode yang tampil = kode yang jalan.** Kalau demo live memakai
   `{#snippet description()}`, snippet tidak boleh menampilkan bentuk lain. Kalau
   demo live memakai `class="flex items-center gap-2"`, snippet tidak boleh
   memakai class scoped seperti `.sentence-demo`.

Contoh snippet yang benar:

```svelte
<script>
  import { Button, Icon } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<Button variant="secondary" icon={plusIcon}>Create Worker</Button>
```

## Alat untuk mengerjakan snippet

Dua skrip, dipakai sebelum menyentuh halaman:

```bash
# Apa saja yang masih fragmen, dan apa yang dibutuhkannya
node scripts/analyse-snippet-fragments.mjs
node scripts/analyse-snippet-fragments.mjs SelectDoc RadioDoc   # halaman tertentu

# Buktikan satu halaman benar-benar bisa di-copy-paste
DOC=SelectDoc npx vitest run tests/snippet-verify.test.js
```

`analyse-snippet-fragments.mjs` hanya membaca. Ia melaporkan, per halaman, tiap
snippet yang masih markup telanjang, plus komponen yang perlu diimpor, variabel
yang perlu dideklarasikan, dan identifier bebas yang perlu dicek manusia. Angka
`fragmen` adalah backlog, bukan regresi.

`snippet-verify.test.js` adalah bukti terkuat. Ia membaca teks snippet **persis
seperti tampil di halaman**, menulisnya ke file `.svelte` nyata, lalu
merender-nya. Lulus berarti pembaca benar-benar bisa menempelkannya. Ia menulis
ke `tests/.snippet-tmp/<Doc>/` yang dibersihkan tiap jalan, jadi beberapa
halaman bisa diverifikasi bersamaan.

Cara menguji, dari yang paling lemah ke paling kuat:

1. **Baca halaman yang dirender**, bukan file sumber. Snippet adalah template
   literal yang menginterpolasi konstanta bersama, jadi regex tingkat sumber
   hanya melihat `${IMPORT_BUTTON}`. Render dokumen dengan
   `@testing-library/svelte`, lalu baca `textContent` dari
   `.component-example-code pre`.

2. **Compile tiap snippet.** Menangkap sintaks yang salah, tapi **tidak**
   menangkap import yang hilang: snippet tanpa blok `<script>` tetap compile,
   lalu gagal saat render dengan `X is not defined`.

3. **Tempel lalu render.** Ini satu-satunya cara yang membuktikan klaim
   "bisa di-copy-paste". Ambil string persis dari panel kode, tulis ke file
   `.svelte` kosong, import, render.

```bash
npm run catalog:snippets   # regenerate tests/fixtures/pasted/*.svelte
```

`scripts/gen-pasted-snippets.mjs` mengekstrak snippet dari dokumen (termasuk
modul snippet bersama dan alias seperti `const heroCode = demoSnippet`) lalu
menuliskannya sebagai file nyata. `tests/doc-snippet-paste.test.js` mengimpor
file itu dan merender-nya, memeriksa jumlah elemen, `role`, `aria-label`, dan
nama aksesibel tiap kontrol.

Jalankan ulang `npm run catalog:snippets` setiap kali snippet dokumen berubah;
test-nya gagal kalau fixture basi.

Test acuan yang sudah memakai ketiga lapis:
`tests/doc-snippet-paste.test.js`, `tests/button-group-audit.test.js`,
`tests/{badge,banner,breadcrumbs,button}-audit.test.js`, dan
`tests/autocomplete-interaction.test.js`.

# ATURAN PARITAS HALAMAN

Saat membandingkan halaman dokumen dengan acuan di `original/`:

| Aspek | Aturan |
| --- | --- |
| Urutan `<h2>`/`<h3>` | persis, termasuk kapitalisasi. `<h4>` ikut dihitung |
| Jumlah ComponentExample | sama (hero + Usage + Examples) |
| Jumlah PropsTable | sama, **dan setiap target harus ada di registry** |
| Isi demo | judul, teks, dan jumlah kontrol identik |
| Prosa | disalin apa adanya, bukan diparafrase |
| Snippet | keempat aturan snippet di atas |

Jebakan yang sudah pernah menggigit:

- **Heading terindentasi.** Acuan kadang menulis `      ### Label Requirement`
  dengan spasi di depan. Regex yang di-anchor di `^##` akan melewatkannya.
  Izinkan spasi di depan.
- **`<Banner\b` juga cocok dengan `<Banner.Action>`** — `\b` berada antara `r`
  dan `.`. Pakai `/<Banner[\s>]/`.
- **Slice markup, bukan seluruh file.** Blok `<script>` memuat konstanta kode yang
  juga berisi `<Banner>`, jadi menghitung tag di seluruh file jadi dobel. Mulai
  dari `</script>`.
- **Tidak semua section punya PropsTable.** Cek acuan dulu; PropsTable untuk key
  yang tidak ada di registry merender **tidak ada apa-apa**.

---

# JEBAKAN

## Svelte

- **HMR basi.** Setelah edit struktural, hard-reload dulu sebelum menyimpulkan.
- **State ganda.** Sebagian doc mendeklarasikan state demo dua kali — di dalam
  `` const code = `...` `` dan di markup live. `replace()` polos mengenai
  keduanya. Cek nomor baris dulu.
- **`bind:this={map[key]}` tidak reaktif.** Pakai `use:` action yang mengisi entry
  di `update()`.
- **CSS scoped mengalahkan `app.css`.** Jangan pernah menaruh `width` / `height` /
  `position` di `<style>` komponen untuk bagian shell. Ini juga yang membuat
  `.no-scrollbar` mati untuk Empty dan SidebarContent, dan drawer macet di 240px.
- **Jangan menulis ulang file CSS dengan memotong dari satu anchor.** Memotong
  dari `.shell {` sampai EOF pernah menghapus `.topbar`, `.app-icon`,
  `.app-mark`, `.topbar-right`, `.build-badge`, `.drawer-btn-inline` sekaligus.
  Pakai edit bertarget.

## bits-ui

- **Popup ter-portal ke `document.body`.** Test harus query `document`, bukan
  `container`. Tambahkan `afterEach(cleanup)`, kalau tidak popup dari test yang
  sudah unmount bocor ke test berikutnya.
- **Seleksi butuh `pointerdown` lalu `pointerup`**, bukan `click`.
- **`data-selected` hanya dirender saat true** (`undefined` saat false), karena
  varian Tailwind mencocokkan keberadaan atribut.
- **bits-ui menulis inline style pada popup** (`display: flex`,
  `min-width: max-content`). Inline style mengalahkan class, jadi `hidden` tidak
  berpengaruh. Pakai atribut data plus aturan `!important` di `binding.css`.

## Verifikasi di browser

- **Hash router tidak me-reload dokumen.** `goto('#lain')` tetap memasang halaman
  SEBELUMNYA, jadi pengukuran setelahnya adalah halaman lama. Panggil
  `goto('about:blank')` dulu.
- **`page.mouse.move()` tidak melakukan scroll.** Hover elemen di bawah fold tidak
  memicu event pointer, sehingga tooltip terlihat rusak padahal baik-baik saja.
  `scrollIntoViewIfNeeded()` dulu, lalu gerakkan dengan `{ steps: 12 }`.
- **Chromium bawaan Playwright butuh `libasound.so.2`.** Tersedia di
  `/home/dian/.local/chromium-sysroot/root/usr/lib/x86_64-linux-gnu/`; prefix
  perintah dengan
  `LD_LIBRARY_PATH=/home/dian/.local/chromium-sysroot/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH`.

## Dokumen

- **`npm run catalog` setelah mengubah registry atau doc.**
  `catalog-freshness.test.js` membandingkan `KUMO-COMPONENTS.md` dengan hasil
  generate baru.
- **`npm run catalog:tokens` setelah mengubah `src/tokens.css`.**
  `tests/colors-doc.test.js` gagal kalau daftarnya basi.

## `npm run test:layout`

jsdom tidak menjalankan layout, jadi tidak akan menangkap "halaman lebih lebar
dari HP". Skrip ini menyalakan Vite, mengemudikan Chromium nyata, dan gagal kalau
`scrollWidth` melebihi `clientWidth`. Ia juga gagal pada error runtime, karena
halaman yang throw merender kosong dan kalau tidak akan "lulus".

- Jalankan setelah setiap edit doc/demo — terutama perubahan pada baris flex,
  tabel, lebar tetap (`w-[280px]`), atau blok kode di dalam prosa.
- Ia menyebut elemen mana yang bocor, jadi kegagalannya bisa ditindaklanjuti.
- Loop lebih cepat: `ROUTES=button,tooltip WIDTHS=320 npm run test:layout`.
- Resolusi browser: `CHROME_PATH` → Chrome sistem → Chromium bawaan Playwright →
  Chrome yang sudah jalan lewat `CDP_URL` (default `http://127.0.0.1:9222`).
- Lambat (tiap route satu document load penuh, karena hash router tidak remount).
  Jalankan di background sambil mengerjakan hal lain.

---

# DOKUMEN LAIN

- `KUMO-COMPONENTS.md` — katalog komponen **hasil generate** (semua komponen,
  bentuk import, parts, props, satu contoh). Regenerate dengan `npm run catalog`
  setelah mengubah komponen, doc, atau registry. Jangan diedit manual.
- `KUMO-PORT.md` — peta API untuk konsumen yang memakai library ini.
- `PORTING-PLAYBOOK.md` — alur porting per komponen, tabel pemetaan bits-ui,
  checklist test, batasan jsdom.
- `src/lib/custom/AGENTS.md` — konvensi komponen (penamaan file, pola compound,
  pola context, file variant).
- `tests/AGENTS.md` — konvensi penulisan test.
