# AGENTS-KOMPONEN.md — API per komponen

Rujukan API tiap komponen Kumo Svelte. Setiap bagian di sini adalah **yang sudah
terpasang dan diuji** — pakai apa adanya.

Dipisah dari `AGENTS.md` karena berkas itu melewati batas ukuran instruksi
workspace (64 KB) dan isinya terpotong saat dimuat agent lain. Aturan kerja,
perintah, token, dan jebakan tetap di `AGENTS.md`.

Urutan bagian mengikuti abjad. Satu komponen = satu bagian `##`, dengan tabel
prop, contoh yang bisa ditempel, dan perilaku yang perlu diketahui.

## Autocomplete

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

### `label` dan `description`

Memberi `label` membungkus semuanya dengan `Field`, jadi `description`, `error`,
`required`, dan `labelTooltip` ikut aktif:

```svelte
<script>
  import { Autocomplete } from '@dxd/kumo';

  const languages = ['Czech', 'Danish', 'Dutch'];
  let value = $state('');
</script>

<Autocomplete
  bind:value
  items={languages}
  label="Language"
  description="Start typing to filter languages"
  required
>
  <Autocomplete.InputGroup placeholder="Search a language…" />
  <Autocomplete.Content>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
```

Pasangan `label`/`description` ini benar-benar terhubung ke input, bukan hanya
tampil di sebelahnya. `AutocompleteInputGroup` membaca context `field` dan memakai
`id` serta `describedBy` milik `Field`.

Ini pernah menjadi bug: `Field` merender `<label for="field-xxxx">`, tapi
`Combobox.Input` dari bits-ui membuat id sendiri (`bits-N`), jadi keduanya tidak
pernah cocok. Akibatnya mengklik label tidak memfokuskan input, dan nama
aksesibel combobox menjadi **placeholder**, bukan labelnya. Upstream tidak kena
karena `Field.Label` milik Base UI membaca id kontrol dari context secara
otomatis; bits-ui tidak punya jembatan itu, jadi harus disambungkan manual.

Kalau kamu membungkus `Autocomplete.InputGroup` dengan `Field` sendiri, hal yang
sama berlaku — id tetap diambil dari context, jadi jangan menimpa `id` di
`InputGroup`.

### `Empty`

`Autocomplete.Empty` ada dan berfungsi, tapi halaman dokumen tidak menyebutnya
(upstream juga tidak). Pakai kalau ingin pesan khusus saat tidak ada hasil:

```svelte
<script>
  import { Autocomplete } from '@dxd/kumo';

  const fruits = ['Apple', 'Banana'];
  let value = $state('');
</script>

<Autocomplete bind:value items={fruits}>
  <Autocomplete.InputGroup placeholder="Search fruit…" />
  <Autocomplete.Content>
    <Autocomplete.Empty>No fruits found</Autocomplete.Empty>
    <Autocomplete.List />
  </Autocomplete.Content>
</Autocomplete>
```

Tanpa `Empty`, popup ditutup total saat filter tidak menghasilkan apa pun.

### Aksesibilitas

- Input adalah `role="combobox"` dengan `aria-autocomplete="list"` dan
  `aria-expanded` yang mengikuti keadaan popup.
- Opsi memakai `role="option"`; `aria-activedescendant` di input menunjuk opsi
  yang sedang disorot, jadi fokus keyboard tidak pernah meninggalkan input.
- Grup memakai `role="group"` dengan nama dari `GroupLabel`.
- Pesan error dari `Field` dirender `role="alert"`, dan `aria-describedby` input
  menunjuk ke sana saat error tampil.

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

Dot hanya punya warna untuk **empat** varian: `success`, `warning`, `error`,
`neutral`. Varian lain dengan `appearance="dot"` **tidak merender titik sama
sekali** — bukan titik tanpa warna, tapi tidak ada elemen titiknya. Jadi badge
dengan `appearance="dot" variant="primary"` tampil seperti badge tanpa titik.

**Dot badge tidak menerima ikon.** Memberi `icon` pada `appearance="dot"` tidak
mengubah apa pun — HTML yang dihasilkan identik dengan tanpa `icon`. Hanya badge
`filled` yang merender ikon.

### Badge di dalam tautan

Bungkus dengan `Link` supaya bisa diklik. Badge menambahkan ring saat link
induknya di-hover, lewat class `[a:hover_&]:ring [a:hover_&]:ring-current`:

```svelte
<script>
  import { Badge, Link } from '@dxd/kumo';
</script>

<Link href="#changelog">
  <Badge variant="outline">View changelog</Badge>
</Link>
```

Ring-nya murni CSS dari selector induk, bukan JavaScript. Jadi kalau kamu
membungkus badge dengan elemen selain `a`, ring-nya tidak muncul.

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

### Ukuran

| Nilai | Padding | Teks | Perataan |
| --- | --- | --- | --- |
| `base` | `px-4 py-3` | `text-base` | `items-start` |
| `sm` | `px-3 py-2` | `text-sm` | `items-center` |

Pakai `size="sm"` di dalam dialog dan konteks sempit. Di ukuran itu, kontennya
dipusatkan vertikal, bukan disejajarkan ke atas.

### Aksi: Link atau Banner.Action

```svelte
<script>
  import { Banner, Link } from '@dxd/kumo';
</script>

<Banner size="sm" description="A DNS record already exists in this zone.">
  {#snippet action()}
    <Link href="#">Manage DNS</Link>
  {/snippet}
</Banner>
```

| Cara | Hasil |
| --- | --- |
| `<Link>` di dalam `action` | Inline, menyambung dengan deskripsi |
| `<Banner.Action>` | Tombol di ujung kanan banner |

Pakai `Link` kalau aksinya terasa sebagai bagian kalimat. Pakai `Banner.Action`
kalau butuh penekanan lebih.

`Banner.Action` menerima `variant` (`primary`, `secondary`, `ghost`) dan `icon`
berupa snippet. Untuk aksi ikon saja, sertakan `aria-label`:

```svelte
<script>
  import { Banner, Icon } from '@dxd/kumo';
</script>

<Banner title="Update available" description="A new version is ready to install.">
  {#snippet action()}
    <Banner.Action>Update</Banner.Action>
    <Banner.Action variant="ghost" aria-label="Dismiss">
      {#snippet icon()}<Icon name="x" />{/snippet}
    </Banner.Action>
  {/snippet}
</Banner>
```

### Mengumumkan banner ke screen reader

**`Banner` tidak punya `role` dan tidak punya `aria-live`.** Itu disengaja, dan
sama dengan acuan React-nya.

- Banner yang **sudah ada saat halaman dimuat** dibaca screen reader dalam urutan
  dokumen. Ini kasus yang benar untuk tanpa `role`.
- Banner yang **muncul setelah aksi pengguna** — biasanya `variant="error"` —
  tidak diumumkan siapa pun kecuali kamu menyatakannya.

Bungkus sendiri di tempat pakai:

```svelte
<script>
  import { Banner } from '@dxd/kumo';
</script>

<div role="alert">
  <Banner variant="error" title="Save failed" description="Please try again." />
</div>
```

| Kebutuhan | Atribut |
| --- | --- |
| Kegagalan | `role="alert"` |
| Pembaruan rutin | `role="status"` |

**Jangan memberi `role` pada banner yang selalu ada.** `role="alert"` pada konten
statis menyala saat halaman dimuat dan terbaca sebagai gangguan.

`DeleteResource` di paket ini memakai pola itu untuk `errorMessage`-nya.

### Aksesibilitas

- Ikon di dalam banner diberi `aria-hidden="true"`, jadi tidak dibacakan.
- Judul dirender sebagai teks tebal, bukan heading, jadi tidak masuk outline
  dokumen. Kalau butuh heading, tambahkan sendiri di `title` lewat konten kustom.
- Aksi ikon-saja wajib punya `aria-label`.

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

| Prop | Nilai | Default |
| --- | --- | --- |
| `text` | string | `''` |
| `label` | string | `'Copy page link'` |

Tombolnya `opacity-0` secara default dan muncul saat induknya di-hover, supaya
tidak bersaing dengan jejak navigasi.

**Catatan untuk port ini:** acuan React hanya punya `group-hover:opacity-100`,
jadi pengguna keyboard yang men-Tab ke tombol ini mendarat pada kontrol yang
tidak terlihat (opacity 0 padahal `:focus-visible` aktif) — pelanggaran WCAG
2.4.7. Di sini ditambahkan `focus-visible:opacity-100` dan
`group-focus-within:opacity-100`, jadi fokus keyboard memunculkannya juga.

Dua penyesuaian lain di tempat yang sama:

- `aria-label` default-nya `"Copy page link"`, bukan `"Copy"`. Kata "Copy" saja
  tidak menyebut objeknya, sehingga semua tombol salin di halaman berbunyi sama.
  Ganti lewat prop `label` untuk i18n.
- Ada live region `aria-live="polite"` yang mengumumkan "Link copied to
  clipboard". Sebelumnya ikonnya berganti jadi centang tanpa memberi tahu siapa
  pun.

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
- `title` membungkus tombol dengan tooltip. Kalau tombolnya `disabled` atau
  `loading`, trigger tooltip-nya `<span class="inline-flex">` yang membungkus
  tombol, karena tombol disabled tidak mengirim event pointer di semua browser.

  **Span itu punya `tabindex="0"`.** Ini disengaja: tombol `disabled` tidak bisa
  menerima fokus, jadi tanpa itu tooltip-nya hanya bisa dijangkau mouse. Dengan
  `tabindex="0"`, pengguna keyboard men-Tab ke span, tooltip terbuka, dan alasan
  tombolnya mati tetap tersampaikan. Terverifikasi di browser: fokus ke span
  memunculkan tooltip. Tombol yang **tidak** disabled tidak dibungkus span, jadi
  tidak ada dua tab stop.
- Tombol ikon dengan `title` otomatis memakai `title` itu sebagai `aria-label`
  kalau tidak ada teks dan tidak ada `aria-label`/`aria-labelledby` eksplisit.

### Nama aksesibel saat loading

Spinner-nya adalah `<svg role="status" aria-label="Loading">`, dan label itu
**ikut masuk ke nama aksesibel tombol**. Akibatnya:

| Markup | Nama yang diumumkan |
| --- | --- |
| `<Button loading>Save</Button>` | "Loading Save" |
| `<Button loading>Loading...</Button>` | "Loading Loading..." |

Ini perilaku acuan React-nya juga (`button.tsx` merender `<Loader>`, dan
`loader.tsx` membawa `role="status"` + `aria-label="Loading"`). Pengumumannya
sendiri berguna, jadi tidak diubah. Kalau pengulangannya mengganggu, beri
`aria-label` eksplisit:

```svelte
<Button loading aria-label="Saving">Save</Button>
```

Nama tombol jadi "Saving", dan live region spinner tetap mengumumkan "Loading".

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

### Split button: apa yang benar-benar terjadi

Trigger dropdown adalah tombol **terpisah**, bukan bagian dari tombol utama.
Terukur di browser:

| Elemen | Atribut |
| --- | --- |
| Grup | `role="group"`, `aria-label="Deploy"` |
| Tombol utama | `<button>` biasa, tanpa `aria-haspopup` |
| Trigger | `aria-haspopup="menu"`, `aria-expanded="false"`, `aria-label="More deploy options"` |

Klik trigger membuka `[role="menu"]` berisi item, dan `aria-expanded` berubah
jadi `true`. Escape menutupnya. Tombol utama tidak pernah membuka menu — ia
menjalankan aksinya langsung.

Karena trigger-nya ikon saja, **`aria-label` pada trigger bukan opsional**.
Tanpa itu ia diumumkan sebagai tombol tanpa nama.

### Ukuran harus sama di kedua sisi

`ButtonGroup` tidak meneruskan `size`. Kamu mengatur `size` di tiap anak, dan
keduanya harus sama:

| `size` | Tinggi |
| --- | --- |
| `sm` | 26px |
| `base` | 36px |
| `lg` | 40px |

Kalau kedua sisi berbeda, split button-nya terlihat patah. Ini kesalahan paling
umum saat memakainya.

Untuk menggabungkan tombol yang **independen** (bar format, deretan aksi
halaman), pakai `Toolbar`, bukan `ButtonGroup`. Toolbar punya semantik
roaming-focus yang sengaja tidak dimiliki `ButtonGroup`.

## Chart

Root ECharts wrapper. Semua komponen chart lain berdiri di atas ini.

```svelte
<script>
  import { Chart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { BarChart } from 'echarts/charts';
  import { GridComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([BarChart, GridComponent, CanvasRenderer]);

  const options = {
    xAxis: { type: 'category', data: ['A', 'B', 'C'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [10, 20, 15] }],
  };
</script>

<Chart {echarts} {options} height={320} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `echarts` | modul echarts yang sudah di-`use()` | — |
| `options` | objek opsi ECharts | — |
| `optionUpdateBehavior` | mode update opsi | — |
| `isDarkMode` | boolean | `false` |
| `height` | number (px) | — |
| `aspectRatio` | number | — |
| `onEvents` | `Record<string, Function>` | — |
| `class` | string | `''` |

**`echarts` wajib dioper sendiri.** Paket ini tidak mengimpor echarts untukmu.
Daftarkan chart, komponen, dan renderer yang kamu pakai lewat `echarts.use([...])`
sebelum merender.

Kalau `height` dan `aspectRatio` sama-sama kosong, tinggi ditentukan oleh
kontainer induk. Beri salah satunya supaya chart tidak kolaps jadi 0px.

## ChartLegend

Satu entri legenda: titik warna, nama seri, nilai, dan satuan.

```svelte
<script>
  import { ChartLegend } from '@dxd/kumo';
</script>

<ChartLegend name="P99" value="124" unit="ms" color="#F6821F" variant="large" />
<ChartLegend name="P95" value="76" unit="ms" color="#3B82F6" variant="small" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `large`, `small` | `small` |
| `name` | string | — |
| `color` | string (hex) | — |
| `value` | string | — |
| `unit` | string | — |
| `inactive` | boolean | `false` |
| `loading` | boolean | `false` |
| `onClick` | function | — |
| `class` | string | `''` |

`inactive` meredupkan entri ke `opacity-50`. Kalau `onClick` diisi, entri jadi
`role="button"`, `tabindex="0"`, dan merespons Enter serta Space.

**Catatan untuk port ini:** acuan React hanya menyampaikan status aktif lewat
`opacity-50`, tidak ada yang bisa dibaca screen reader. Di sini ditambahkan
`aria-pressed={!inactive}`, dan hanya pada entri yang punya `onClick` — entri
statis tidak punya status untuk dilaporkan.

`loading` merender `SkeletonLine` sebagai placeholder.

## TimeseriesChart

Grafik deret waktu: garis atau batang, dengan marker, threshold, tooltip, dan
legenda.

```svelte
<script>
  import { TimeseriesChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { LineChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([LineChart, GridComponent, TooltipComponent, CanvasRenderer]);

  const data = [
    { timestamp: '2024-01-01T00:00:00Z', value: 12 },
    { timestamp: '2024-01-01T01:00:00Z', value: 18 },
  ];
</script>

<TimeseriesChart
  {echarts}
  {data}
  height={300}
  xAxisName="Time (UTC)"
  yAxisName="Requests"
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `echarts` | modul echarts | — |
| `type` | `line`, `bar` | `line` |
| `data` | array `{ timestamp, value }` | — |
| `markers` | array marker referensi | — |
| `thresholds` | array ambang | — |
| `xAxisName` / `yAxisName` | string | — |
| `height` | number | — |
| `loading` | boolean | `false` |
| `incomplete` | penanda data belum lengkap | — |
| `enableLegendSelection` | boolean | — |
| `gradient` | boolean | — |
| `onTimeRangeChange` | function | — |
| `isDarkMode` | boolean | `false` |
| `ariaDescription` | string | — |

Prop `tooltip*` mengatur tooltip: `tooltipValueFormat`, `tooltipTimestampFormat`,
`tooltipFooter`, `tooltipMode`, `tooltipMaxItems`, `tooltipBoundary`,
`tooltipFollowCursor`.

Prop `xAxis*` dan `yAxis*` mengatur sumbu: `xAxisTickCount`,
`xAxisHideLabelOverlap`, `xAxisTickFormat`, `yAxisTickFormat`,
`yAxisTickLabelFormat`, `yAxisTickCount`, `yAxisMinInterval`.

Saat `loading` bernilai true, chart tidak menggambar canvas; ia menandai
kontainernya `aria-busy="true"`.

## BubbleMap

Peta dengan gelembung pada koordinat.

```svelte
<script>
  import { BubbleMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart, ScatterChart } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, ScatterChart, TooltipComponent, CanvasRenderer]);

  // Bentuk minimal yang cukup untuk merender. Ganti dengan GeoJSON asli
  // (misalnya Natural Earth) lewat fetch atau import.
  const geoJson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Box' },
        geometry: {
          type: 'Polygon',
          coordinates: [[[-20, -20], [20, -20], [20, 20], [-20, 20], [-20, -20]]],
        },
      },
    ],
  };

  const locations = [
    { city: 'San Francisco', lat: 37.77, lon: -122.42 },
    { city: 'London', lat: 51.51, lon: -0.13 },
  ];
</script>

<BubbleMap
  {echarts}
  {geoJson}
  data={locations}
  lng="lon"
  lat="lat"
  name="city"
  value={() => 1}
  minRadius={8}
  maxRadius={8}
  height={400}
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `echarts` | modul echarts | — |
| `geoJson` | objek GeoJSON | — |
| `mapName` | string | — |
| `data` | array baris | — |
| `lng` / `lat` | nama kolom koordinat | — |
| `value` / `name` | nama kolom atau fungsi | — |
| `minRadius` / `maxRadius` | number | — |
| `bubbleColor` / `bubbleBorderColor` | string | — |
| `bubbleBorderWidth` | number | — |
| `center` | `[x, y]` | — |
| `zoom` / `roam` | number / boolean | — |
| `projection` | nama proyeksi | — |
| `showTooltip` | boolean | — |
| `valueFormat` / `tooltipFormatter` | function | — |
| `onBubbleHover` / `onBubbleClick` | function | — |
| `aspectRatio` / `height` | number | — |
| `class` | string | `''` |

**`geoJson` harus kamu muat sendiri.** Komponen tidak mengambil data peta dari
mana pun. Selama `geoJson` masih `null`, jangan render komponennya — bungkus
dengan `{#if geoJson}`. Pola ini yang dipakai seluruh demo di halaman dokumen.

### Aksesibilitas

Kontainer chart diberi `role="img"` dan `aria-label` default
`'Bubble map chart'`. Ganti lewat `aria-label`:

```svelte
<BubbleMap aria-label="Requests by city" {echarts} {geoJson} {data} ... />
```

Sebelumnya kontainer-nya `<div>` tanpa peran, jadi label apa pun diabaikan screen
reader dan chart tidak ada sama sekali di pohon aksesibilitas.

## ChoroplethMap

Peta dengan wilayah diwarnai menurut nilai.

```svelte
<script>
  import { ChoroplethMap } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { MapChart } from 'echarts/charts';
  import { TooltipComponent, VisualMapComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([MapChart, TooltipComponent, VisualMapComponent, CanvasRenderer]);

  // `properties.name` inilah yang dicocokkan oleh `nameProperty`.
  const geoJson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Germany' },
        geometry: {
          type: 'Polygon',
          coordinates: [[[-20, -20], [20, -20], [20, 20], [-20, 20], [-20, -20]]],
        },
      },
    ],
  };

  const data = [{ country: 'Germany', requests: 3100 }];
</script>

<ChoroplethMap
  {echarts}
  {geoJson}
  {data}
  name="country"
  value="requests"
  min={0}
  max={5000}
  height={400}
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `echarts` | modul echarts | — |
| `geoJson` | objek GeoJSON | — |
| `data` | array baris | — |
| `name` / `value` | nama kolom atau fungsi | — |
| `nameProperty` | nama properti di GeoJSON | — |
| `colorRange` | array warna | — |
| `min` / `max` | number | — |
| `noDataColor` | string | — |
| `showLegend` / `showTooltip` | boolean | — |
| `valueFormat` / `tooltipFormatter` | function | — |
| `onRegionHover` / `onRegionClick` | function | — |
| `center` / `zoom` / `roam` / `projection` | — | — |
| `aspectRatio` / `height` | number | — |
| `class` | string | `''` |

`nameProperty` harus cocok dengan nama wilayah di GeoJSON-mu, kalau tidak semua
wilayah jatuh ke `noDataColor`.

## Flow

Diagram alur bertingkat: node, cabang paralel, dan daftar, dengan konektor SVG
yang digambar otomatis dan kanvas yang bisa di-pan.

```svelte
<script>
  import { Flow } from '@dxd/kumo';
</script>

<Flow>
  <Flow.Node>Request</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Primary Handler</Flow.Node>
    <Flow.Node>Backup Handler</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Response</Flow.Node>
</Flow>
```

Bagian: `Flow`, `Flow.Node`, `Flow.Anchor`, `Flow.Parallel`, `Flow.List`.

| Bagian | Untuk apa |
| --- | --- |
| `Flow` | Kanvas, pengukuran, konektor, dan pan |
| `Flow.Node` | Satu kotak node |
| `Flow.Parallel` | Cabang paralel yang ditumpuk vertikal |
| `Flow.List` | Daftar anak dalam satu kolom |
| `Flow.Anchor` | Titik tempel konektor di dalam node |

### Props yang sering dipakai

| Prop | Pada | Nilai | Default |
| --- | --- | --- | --- |
| `orientation` | `Flow` | `horizontal`, `vertical` | `horizontal` |
| `disabled` | `Flow.Node` | boolean | `false` |
| `align` | `Flow.Parallel` | `end` | — |
| `class` | semua | string | `''` |

`Flow` menerima `onOverflowChange` yang dipanggil dengan
`{ x: boolean, y: boolean }` setiap kali overflow sumbu berubah. Berguna untuk
menampilkan petunjuk "geser untuk melihat" hanya saat memang perlu.

### Pan, dan apa yang benar-benar berubah saat `disabled`

Kanvas mem-pan dengan drag atau scroll wheel, dijepit ke batas yang diukur, dan
**tidak** mem-pan kalau drag dimulai di dalam node (`isEventFromNode`) supaya
seleksi teks di dalam node tidak menggeser diagram. Scrollbar muncul saat hover.

`disabled` pada `Flow.Node` **tidak** mengubah tampilan node itu sendiri: tidak
ada `aria-disabled`, tidak ada `data-disabled`, opacity tetap 1. Yang berubah
hanya konektor yang menyentuhnya, yang dirender dengan `opacity-40`. Ini sama
persis dengan upstream. Kalau node-nya juga harus terlihat nonaktif, beri kelas
sendiri:

```svelte
<Flow.Node disabled class="opacity-50">Backup Handler</Flow.Node>
```

### Aksesibilitas

- Node yang belum terukur dirender dengan `aria-hidden="true"` dan opacity 0
  sampai posisinya diketahui, lalu atributnya dilepas. Jadi tidak ada node
  hantu yang dibacakan.
- Node dirender sebagai item daftar, sehingga urutan pembacaannya mengikuti
  urutan anak di markup.
- Konektor murni visual: elemen `<svg>` tidak diberi peran atau nama.

### Catatan untuk yang mengubah komponen ini

- Pan memakai `movementX`/`movementY` pada `pointermove`, jadi test di jsdom
  harus mengirim `PointerEvent` dengan `movementX` eksplisit; `clientX` saja
  tidak menggeser apa pun.
- `use:panActions` dipasang sebagai action, bukan atribut event di markup, untuk
  menghindari peringatan a11y svelte-check pada kontainer yang murni visual.

### Aksesibilitas

Sama seperti `BubbleMap`: `role="img"` dengan `aria-label` default
`'Choropleth map chart'`, dan bisa ditimpa.

Isi chart sendiri digambar ke `<canvas>`, jadi tidak ada teks yang bisa dibaca
screen reader di dalamnya. Kalau datanya penting, sediakan tabel ringkasan di
sebelah chart dan hubungkan dengan `aria-describedby`.

## GlobeMap

Bumi 3D dengan marker.

```svelte
<script>
  import { GlobeMap } from '@dxd/kumo';

  const markers = [
    { name: 'San Francisco', latitude: 37.77, longitude: -122.42 },
    { name: 'London', latitude: 51.51, longitude: -0.13 },
  ];
</script>

<GlobeMap {markers} height={400} autoRotate />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `markers` | array `{ name, latitude, longitude }` | — |
| `markerColor` / `markerRadius` | string / number | — |
| `landColor` / `oceanColor` | string | — |
| `landHatchSpacing` | number | — |
| `showGraticule` | boolean | — |
| `draggable` | boolean | — |
| `autoRotate` | boolean | — |
| `autoRotateSpeed` | number | — |
| `defaultRotation` | `[longitude, latitude, roll]` | — |
| `showTooltip` | boolean | — |
| `onMarkerClick` / `onUserRotationChange` | function | — |
| `ariaLabel` | string | — |
| `height` | number | — |
| `class` | string | `''` |

`GlobeMap` tidak butuh `geoJson`: bentuk buminya sudah bawaan.

**Bentuk marker GlobeMap berbeda dari BubbleMap.** GlobeMap memakai
`{ name, latitude, longitude }`, sedangkan BubbleMap dan ChoroplethMap memakai
nama kolom yang kamu tentukan sendiri lewat prop `lat`/`lng`/`name`. Menulis
`{ lat, lon }` pada GlobeMap membuatnya melempar
`Cannot read properties of undefined (reading 'toFixed')` — tidak ada validasi,
jadi periksa nama field-nya kalau globe-mu kosong.

### Aksesibilitas

Globe bisa dijangkau keyboard: `role="group"`, `tabindex="0"`, `aria-label`, dan
`aria-describedby` yang menunjuk ke petunjuk "use the arrow keys to rotate".
Panah kiri/kanan memutar, panah atas/bawah mengubah kemiringan.

Marker yang tidak punya `onMarkerClick` didaftarkan sebagai daftar teks `sr-only`
supaya isinya tetap terbaca. Nama daftar itu **idempoten**: `" locations"`
ditambahkan hanya kalau `aria-label` belum diakhiri kata itu, sehingga
`aria-label="Cloudflare availability locations"` tidak menjadi
`"… locations locations"`.

## SankeyChart

Diagram aliran: node dan link berbobot.

```svelte
<script>
  import { SankeyChart } from '@dxd/kumo';
  import * as echarts from 'echarts/core';
  import { SankeyChart as EChartsSankey } from 'echarts/charts';
  import { TooltipComponent } from 'echarts/components';
  import { CanvasRenderer } from 'echarts/renderers';

  echarts.use([EChartsSankey, TooltipComponent, CanvasRenderer]);

  const nodes = [{ name: 'Requests' }, { name: 'Cache' }, { name: 'Origin' }];
  const links = [
    { source: 'Requests', target: 'Cache', value: 700 },
    { source: 'Requests', target: 'Origin', value: 300 },
  ];
</script>

<SankeyChart {echarts} {nodes} {links} height={350} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `echarts` | modul echarts | — |
| `nodes` | array `{ name }` | — |
| `links` | array `{ source, target, value }` | — |
| `height` | number | — |
| `showNodeValues` | boolean | — |
| `nodeLabelLayout` | mode label | — |
| `formatValue` / `tooltipFormatter` | function | — |
| `nodeWidth` / `nodePadding` | number | — |
| `showTooltip` | boolean | — |
| `defaultNodeColor` | string | — |
| `left` / `right` | number | — |
| `linkColor` / `linkOpacity` | string / number | — |
| `onNodeClick` / `onLinkClick` | function | — |
| `isDarkMode` | boolean | `false` |
| `class` | string | `''` |

## Warna chart

Halaman `#charts/colors` mendokumentasikan palet chart. Sumbernya bukan
`src/tokens.css` biasa, melainkan palet khusus chart yang dipakai lewat
`isDarkMode` pada tiap komponen chart.

### Catatan untuk penulis dokumen

Semua snippet chart mengimpor `echarts`. Paket itu **memang dependency** repo ini
(`package.json`), jadi snippet-nya bisa dan harus dirender oleh
`tests/snippet-verify.test.js`.

Verifier membedakan tiga hasil:

- **rendered** — snippet benar-benar dirender.
- **skipped (package not installed)** — paketnya tidak ada di `node_modules`.
- **gated on runtime data** — snippet membungkus komponen dengan `{#if data}` dan
  datanya datang dari `fetch` atau props. Merender kosong adalah perilaku yang
  benar di jsdom. Ini **wajib** diverifikasi di browser sungguhan.

Snippet yang tidak punya gate tapi merender kosong tetap dianggap gagal.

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
- Nama fieldset dipasang lewat `aria-labelledby`, baik dari prop `legend` maupun
  dari `<Checkbox.Legend>` sebagai child. Tanpa ini fieldset tidak punya nama
  aksesibel sama sekali.
- `error` dan `description` dihubungkan ke fieldset lewat `aria-describedby`,
  jadi ikut dibacakan. `error` menggantikan `description` saat keduanya diisi.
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

- Merender `<legend>` dengan `id` sendiri, dan `Checkbox.Group` memakai legend
  pertama sebagai nama fieldset lewat `aria-labelledby`.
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
- **Masking tidak mengubah isi clipboard.** Saat tersembunyi maupun sudah
  dibuka, yang disalin tetap nilai aslinya. Titik-titiknya hanya penjaga dari
  penglihatan, bukan pengubah data.

**Catatan untuk yang menulis test:** toast `Copied!` di-append ke
`document.body` oleh action, di luar container komponen. `cleanup()` tidak
menghapusnya, jadi toast dari test sebelumnya bocor ke test berikutnya. Bersihkan
manual:

```js
afterEach(() => {
  document.querySelectorAll('[data-kumo-part="clipboard-toast"]').forEach((n) => n.remove());
});
```

Selain itu jsdom tidak punya `navigator.clipboard`, sehingga jalur copy async
gagal dan toast tidak pernah muncul. Stub dulu:

```js
Object.defineProperty(navigator, 'clipboard', {
  configurable: true,
  value: { writeText: () => Promise.resolve() },
});
```

Dan karena jsdom tidak menerapkan CSS, periksa `className` yang mengandung
`fixed`, bukan `getComputedStyle(toast).position`.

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

## CloudflareLogo

Logo Cloudflare resmi, dalam varian glyph dan logo penuh, plus badge "Powered by
Cloudflare".

```svelte
<script>
  import { CloudflareLogo } from '@dxd/kumo';
</script>

<CloudflareLogo />
<CloudflareLogo variant="glyph" class="h-6 w-auto" />
<CloudflareLogo color="white" class="h-8 w-auto" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `full`, `glyph` | `full` |
| `color` | `color`, `white`, `black` | `color` |
| `class` | string | `''` |

- `variant="full"` menampilkan cloud plus wordmark. `variant="glyph"` hanya
  cloud-nya.
- `color="color"` memakai oranye dan kuning brand. `color="white"` dan
  `color="black"` memakai `currentColor`, jadi warnanya mengikuti teks di
  sekitarnya dan ikut mode gelap.
- Ukuran diatur lewat `class` (`h-6 w-auto`), bukan prop `size`. Rasio aspek
  kedua varian berbeda, jadi selalu sertakan `w-auto`.

### Aksesibilitas

SVG-nya `role="img"` dengan `aria-label="Cloudflare logo"`. Jadi logo yang
berdiri sendiri diumumkan.

**Tapi kalau logo diletakkan di samping teks yang sudah menyebut Cloudflare,
tandai `aria-hidden="true"`.** Contohnya `PoweredByCloudflare`, yang sudah
berisi teks "Powered by Cloudflare". Tanpa itu nama aksesibel link-nya menjadi
"Cloudflare logo Powered by Cloudflare" — dekorasinya diucapkan dulu, lalu
teksnya diulang.

### Membuat SVG di luar Svelte

`generateCloudflareLogoSvg()` mengembalikan string markup, berguna untuk
menyalin ke clipboard atau menyisipkan ke HTML statis:

```js
import { generateCloudflareLogoSvg } from '@dxd/kumo';

const full = generateCloudflareLogoSvg();
const glyph = generateCloudflareLogoSvg({ variant: 'glyph' });
```

Hasilnya sudah membawa `role="img"` dan `aria-label`, jadi tetap terbaca screen
reader saat disisipkan mentah.

Tersedia juga di entry granular:

```js
import { generateCloudflareLogoSvg } from '@dxd/kumo/components/cloudflare-logo';
```

## PoweredByCloudflare

Badge "Powered by Cloudflare" berupa tautan ke cloudflare.com.

```svelte
<script>
  import { PoweredByCloudflare } from '@dxd/kumo';
</script>

<PoweredByCloudflare />
<PoweredByCloudflare color="black" />
<PoweredByCloudflare color="white" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `color` | `color`, `black`, `white` | `color` |
| `href` | string | `'https://www.cloudflare.com'` |
| `class` | string | `''` |

- Selalu membuka tab baru: `target="_blank"` dengan `rel="noopener noreferrer"`.
- Glyph di dalamnya **`aria-hidden="true"`**, jadi yang diumumkan hanya teksnya:
  "Powered by Cloudflare". Ini perbaikan yang disengaja; acuan React-nya
  mengumumkan "Cloudflare logo Powered by Cloudflare".
- Menerima atribut anchor standar lewat `...rest`.

### Catatan tentang judul halaman

Judul halaman ini di upstream adalah `CloudflareLogo` (camelCase, dari
`frontmatter.title`). Di sini ditulis "Cloudflare logo". Enam halaman upstream
memakai nama komponen sebagai judul; semuanya ditulis dengan spasi di port ini.
Keputusan itu dicatat di `tests/page-title-casing.test.js`. Kontrak paritas di
`AGENTS.md` mengatur `<h2>`/`<h3>`/`<h4>`, bukan `<h1>`.

## Code

Tampilan kode tanpa syntax highlighting. **Deprecated** — pakai
`CodeHighlighted` kalau butuh pewarnaan token.

```svelte
<script>
  import { Code } from '@dxd/kumo';
</script>

<Code code="const x = 1;" lang="ts" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `code` | string | — |
| `lang` | `ts`, `tsx`, `jsonc`, `bash`, `css` | `ts` |
| `class` | string | `''` |

`Code` merender `<pre>` polos: `font-mono`, `text-sm`, `text-kumo-subtle`, tanpa
border, tanpa latar.

### `lang` tidak berefek di sini

Kelima varian `lang` punya `classes: ''`. Artinya prop itu **tidak mengubah
tampilan apa pun** — warnanya sama, font-nya sama, tidak ada pewarnaan token.

Prop-nya tetap diterima supaya kamu bisa menukar `Code` dengan
`CodeHighlighted` tanpa menulis ulang markup. Di `CodeHighlighted`-lah `lang`
benar-benar memilih grammar (lewat `CODE_LANG_MAP` → shiki).

Kalau kamu butuh bahasa yang terlihat berbeda, pakai `CodeHighlighted`.

### `Code.Block`

Kode di dalam kontainer ber-border dengan latar surface:

```svelte
<script>
  import { Code } from '@dxd/kumo';
</script>

<Code.Block code="const greeting = 'Hello!';" lang="tsx" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `code` | string | — |
| `lang` | sama seperti `Code` | `ts` |
| `class` | string | `''` |

`Code.Block` merender `<div>` ber-border (`rounded-md`, `border-kumo-fill`,
`bg-kumo-base`) yang membungkus `<Code>`.

### Atribut data

Keduanya membawa `data-kumo-component="Code"`. Kontainer block menambahkan
`data-kumo-part="block"`. Ini konvensi keluarga di paket ini: `component` adalah
nama keluarga, `part` adalah anggotanya.

| Selektor | Kena apa |
| --- | --- |
| `[data-kumo-component="Code"]` | `<pre>` **dan** kontainer block |
| `[data-kumo-part="block"]` | Hanya kontainer `Code.Block` |

Jadi kalau kamu menargetkan `<pre>`-nya, tambahkan `pre` di selektornya.

### Impor

```js
import { Code } from '@dxd/kumo';
import { Code } from '@dxd/kumo/components/code';
```

### Aksesibilitas

- Markup-nya `<pre>`, jadi whitespace dipertahankan dan screen reader
  membacakannya sebagai blok kode.
- Tidak ada `role` tambahan dan tidak ada penanda bahasa yang terbaca, karena
  komponen ini memang tidak tahu bahasanya.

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
  `labels`. Setelah diklik, **teks dan `aria-label`-nya berubah** menjadi
  "Copied!", bukan hanya ikonnya. Karena kontrol yang sedang fokus ikut berubah
  nama, screen reader mengumumkannya tanpa perlu live region.

### Menulis snippet untuk halaman ini

Setiap demo di halaman dokumen menampilkan **file utuh**: `<script>` dengan
import, sampel kode yang dideklarasikan, lalu komponennya. Jangan menulis
markup telanjang seperti ini:

```text
<!-- JANGAN: tidak ada import, dan `code` tidak pernah dideklarasikan -->
<CodeHighlighted code={code} lang="ts" />
```

Blok di atas sengaja tidak diberi fence `svelte`: kalau ditulis begitu, test
contoh AGENTS.md akan mencoba merendernya dan gagal — yang memang intinya.

Pembaca yang menempelkannya akan kena `CodeHighlighted is not defined`, lalu
`code is not defined`. Tulis lengkap:

```svelte
<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `const greeting = 'Hello, Kumo!';`;
</script>

<CodeHighlighted {code} lang="ts" />
```

Perhatikan: sampel kode di dalam snippet memakai backtick, jadi di dalam literal
template dokumen harus di-escape (`\``). Generator fixture
(`scripts/gen-pasted-snippets.mjs`) hanya berhenti pada backtick yang **tidak**
ter-escape. Kalau kamu mengubah regex itu menjadi `([\s\S]*?)`, fixture-nya
terpotong di sampel pertama dan test paste akan membandingkan setengah file.

Yang **tidak ada** di port ini, jangan ditulis di snippet:

| Upstream | Di sini |
| --- | --- |
| `@cloudflare/kumo/code` sebagai entry terpisah | tidak ada. Impor dari `@dxd/kumo` atau `@dxd/kumo/components/code`. |
| `ShikiProvider` | tidak ada. Shiki dimuat sendiri dan dipakai bersama. |
| `useShikiHighlighter` | tidak ada. Bungkus `CodeHighlighted` dengan `variant="plain"`. |
| `highlightCode` / `createServerHighlighter` dari `/code/server` | tidak ada. Prerender tetap aman karena teks polos dirender lebih dulu. |

`CodeBlock` (tanpa highlighting) dan `Code` masih ada. `CodeHighlighted`
menambahkan highlighting di atasnya.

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
| `label` | string — nama aksesibel dialog | `'Command palette'` |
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

```svelte
<script>
  import { Collapsible } from '@dxd/kumo';

  const items = ['What is Kumo?', 'How do I install it?', 'Is it accessible?'];
  let active = $state(0);
</script>

{#each items as item, i (item)}
  <Collapsible
    open={active === i}
    onOpenChange={(open) => (active = open ? i : -1)}
  >
    <Collapsible.DefaultTrigger>{item}</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>{item}</Collapsible.DefaultPanel>
  </Collapsible>
{/each}
```

**Catatan untuk penulis dokumen:** daftar item di snippet dan di demo live harus
sama persis. Contoh accordion di halaman ini pernah menampilkan dua item di
snippet sementara demo-nya merender tiga, jadi pembaca yang menyalin snippet
mendapat contoh yang berbeda dari yang terlihat di layar. Dijaga
`tests/collapsible-audit.test.js`.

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



## Empty

Keadaan kosong: ikon, judul, deskripsi, perintah yang bisa disalin, dan aksi.

```svelte
<script>
  import { Empty } from '@dxd/kumo';
</script>

<Empty
  title="No packages found"
  description="Get started by installing your first package."
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `title` | string (wajib) | — |
| `description` | string | — |
| `icon` | snippet | — |
| `commandLine` | string | — |
| `contents` | snippet | — |
| `size` | `sm`, `base`, `lg` | `base` |
| `class` | string | `''` |

Hanya `title` yang wajib. Sisanya opsional.

### Ukuran

| Nilai | Padding dan jarak |
| --- | --- |
| `sm` | `px-6 py-8 gap-4` |
| `base` | `px-10 py-16 gap-6` |
| `lg` | `px-12 py-20 gap-8` |

`size` **hanya** mengubah padding dan jarak kontainer. Ia tidak mengubah gaya
judul.

### Gaya judul mengikuti ada tidaknya description

Ini terlihat seperti bug, tapi bukan:

- Dengan `description`, judul dirender sebagai `heading` ukuran `lg`.
- Tanpa `description`, judul dirender sebagai `secondary` ukuran `base`.

Acuan React-nya bercabang pada kondisi yang sama persis. Jadi kalau kamu ingin
judul yang lebih besar, tambahkan `description`.

### Ikon

```svelte
<script>
  import { Empty, Icon } from '@dxd/kumo';
</script>

{#snippet dbIcon()}
  <Icon name="database" size={48} />
{/snippet}

<Empty title="No databases" icon={dbIcon} />
```

Ukuran ikon ditentukan olehmu, bukan oleh `size`. Demo di halaman dokumen memakai
32/48/64 px untuk sm/base/lg.

### Perintah yang bisa disalin

```svelte
<script>
  import { Empty } from '@dxd/kumo';
</script>

<Empty title="No projects found" commandLine="npm create kumo-project" />
```

Merender `$` diikuti perintahnya, plus tombol salin ber-`aria-label="Copy
command"`. Setelah disalin, ikonnya berganti jadi centang selama 1000ms.

**Catatan untuk port ini:** acuan React hanya mengganti ikon tanpa mengumumkan
apa pun. Di sini ditambahkan live region `aria-live="polite"` yang
mengumumkan "Command copied to clipboard", sama seperti `ClipboardText` dan
`InlineCopyText`. Span-nya `sr-only`, jadi tampilan visualnya tidak berubah.

### Aksi kustom

```svelte
<script>
  import { Empty } from '@dxd/kumo';
</script>

{#snippet actions()}
  <button type="button">Retry</button>
  <button type="button">Go Back</button>
{/snippet}

<Empty title="No connection" description="Check your network." contents={actions} />
```

### Aksesibilitas

- Judul dirender sebagai `<h2>` asli, jadi masuk outline dokumen.
- Tombol salin punya `aria-label`; ikonnya `aria-hidden`.
- Umpan balik salin diumumkan lewat live region (lihat catatan di atas).

## Field

Pembungkus form control: label, deskripsi, dan pesan error.

```svelte
<script>
  import { Field, Input } from '@dxd/kumo';
</script>

<Field label="Email" description="Used for account notifications.">
  <Input placeholder="you@example.com" />
</Field>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string atau snippet | — |
| `description` | string atau snippet | — |
| `error` | string atau `{ message, match }` | — |
| `required` | boolean | — |
| `labelTooltip` | string | — |
| `controlFirst` | boolean | `false` |
| `hideLabel` | boolean | `false` |
| `fieldId` | string | dibuat otomatis |
| `class` | string | `''` |

Kebanyakan komponen Kumo (`Input`, `InputArea`, `Select`, `Checkbox`, dan
sebagainya) sudah memakai `Field` di dalamnya saat kamu memberi `label`. Pakai
`Field` langsung hanya kalau kamu merangkai kontrol sendiri.

### Label dan deskripsi

- `label` menjadi `<label for>` yang menunjuk ke id kontrol di dalamnya.
- `description` dipasang lewat `aria-describedby`.
- `required={false}` menambahkan "(optional)" setelah label.
- `labelTooltip` menambahkan tombol info ber-`aria-label="More information"`.
- **Deskripsi tanpa label diperbolehkan.** Field tetap merender wrapper-nya, dan
  kontrol di dalamnya harus punya `aria-label` sendiri. Label kosong tidak
  dirender, karena `<label>` kosong akan menimpa nama aksesibel kontrol dengan
  nama kosong.

### Tata letak

- `controlFirst` menaruh kontrol sebelum label, untuk checkbox dan switch.
- `hideLabel` menghilangkan elemen `<label>` tapi tetap merender wrapper,
  deskripsi, dan error. Pakai hanya kalau kontrol di dalamnya sudah punya nama
  aksesibel sendiri.

### Error

String selalu dianggap cocok:

```svelte
<script>
  import { Field, Input } from '@dxd/kumo';
</script>

<Field label="Email" error="Email wajib diisi">
  <Input placeholder="you@example.com" />
</Field>
```

Objek dicek terhadap `ValidityState` kontrolnya:

```svelte
<script>
  import { Field, Input } from '@dxd/kumo';
</script>

<Field
  label="Email"
  error={{ message: 'Email wajib diisi', match: 'valueMissing' }}
>
  <Input required placeholder="you@example.com" />
</Field>
```

- `match` bisa nama properti `ValidityState` (`valueMissing`, `tooShort`,
  `typeMismatch`, …) atau boolean.
- Begitu objek error ada, **deskripsi disembunyikan** — termasuk saat `match`
  bernilai false. Jadi jangan andalkan `description` untuk teks bantuan yang
  harus selalu terlihat saat ada aturan validasi.
- Pesan error dirender dengan `role="alert"`, jadi langsung diumumkan begitu
  muncul.
- `aria-describedby` berpindah ke id error selama error tampil.

### Context untuk kontrol buatan sendiri

`Field` membagikan `id`, `descriptionId`, `errorId`, dan `describedBy` lewat
context Svelte. Kontrol bawaan Kumo memakainya. Kalau kamu menulis kontrol
sendiri, baca context itu atau set `id` dan `aria-describedby` yang cocok
sendiri, kalau tidak label dan pesan errornya tidak akan terhubung.

**Catatan untuk yang mengubah komponen ini:** `getContext('field')` di dalam
snippet milik komponen yang juga merender `<Field>` akan melihat pohon luar,
bukan Field itu. Snippet adalah closure dari komponen yang mendeklarasikannya.
Komponen anak sungguhan (lihat `FieldContextProbe.svelte`) mendapat context yang
benar.

## Grid

Tata letak kolom responsif. `Grid` membungkus, `GridItem` (atau `<Grid item>`)
jadi anaknya.

```svelte
<script>
  import { Grid, GridItem, LayerCard, Text } from '@dxd/kumo';
</script>

<Grid variant="2up" gap="base">
  <GridItem>
    <LayerCard class="rounded-lg p-4">
      <Text bold>Item 1</Text>
    </LayerCard>
  </GridItem>
  <GridItem>
    <LayerCard class="rounded-lg p-4">
      <Text bold>Item 2</Text>
    </LayerCard>
  </GridItem>
</Grid>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | lihat tabel varian | `2up` |
| `gap` | `none`, `sm`, `base`, `lg` | `base` |
| `mobileDivider` | boolean (hanya `4up`) | `false` |
| `item` | boolean | `false` |
| `children` | snippet | — |
| `class` | string | `''` |

### Varian

| Varian | Kolom |
| --- | --- |
| `2up` | 1 → 2 pada md |
| `side-by-side` | selalu 2 |
| `2-1` | 66% / 33% pada md |
| `1-2` | 33% / 66% pada md |
| `1-3up` | 1 → 3 pada lg |
| `3up` | 1 → 2 → 3 |
| `4up` | 1 → 2 → 3 → 4 |
| `6up` | 2 → 3 → 4 → 6 |
| `1-2-4up` | 1 → 2 → 4 |

`2-1` dan `1-2` cocok untuk layout sidebar plus konten utama.

### Gap

| Nilai | Class |
| --- | --- |
| `none` | `gap-0` |
| `sm` | `gap-3` |
| `base` | `gap-2 md:gap-6 lg:gap-8` |
| `lg` | `gap-8` |

`base` adalah default, dan ia berubah per breakpoint.

### GridItem atau `<Grid item>`

Keduanya menghasilkan markup yang sama. `GridItem` hanya pembungkus tipis yang
meneruskan props dan menyalakan `item`. Pakai mana pun yang lebih nyaman; snippet
di halaman dokumen memakai `<Grid item>`.

```svelte
<script>
  import { Grid, GridItem } from '@dxd/kumo';
</script>

<!-- bentuk 1 -->
<Grid variant="2up">
  <GridItem>isi</GridItem>
</Grid>

<!-- bentuk 2 -->
<Grid variant="2up">
  <Grid item>isi</Grid>
</Grid>
```

Anak boleh diberi `class` sendiri; ia di-merge, jadi
`<GridItem class="col-span-2">` benar-benar membentang dua kolom.

### mobileDivider

```svelte
<script>
  import { Grid, GridItem } from '@dxd/kumo';
</script>

<Grid variant="4up" gap="sm" mobileDivider>
  <GridItem>1</GridItem>
  <GridItem>2</GridItem>
  <GridItem>3</GridItem>
  <GridItem>4</GridItem>
</Grid>
```

Menambahkan border bawah pada tiap item di layar kecil, lalu menghapusnya mulai
`md` ke atas. **Hanya berlaku untuk varian `4up`.** Di varian lain prop ini
diabaikan tanpa peringatan.

### Grid bersarang

Grid di dalam item membaca variannya sendiri, bukan varian induknya. Jadi grid
3up di dalam grid 2up tetap 3 kolom.

### Catatan untuk penulis dokumen

Halaman Grid menulis snippet-nya sebagai template literal inline, bukan konstanta
terpisah. Setiap snippet **wajib** menyertakan blok `<script>` dengan import
lengkap; tanpa itu pembaca mendapat `Grid is not defined`. Dijaga
`tests/grid-audit.test.js`.

## Icon

Ikon Phosphor regular yang dibundel lokal, tanpa dependensi.

```svelte
<script>
  import { Icon } from '@dxd/kumo';
</script>

<Icon name="bell" size={20} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `name` | string, nama ikon | — |
| `size` | number (px) | `16` |
| `variant` | `default`, `primary`, `success`, `danger` | `default` |
| `class` | string | `''` |

Daftar nama lengkap ada di halaman `#icon`, lengkap dengan pencarian dan klik
untuk menyalin nama.

### Ukuran

`size` mengisi `width` dan `height` sekaligus.

```svelte
<script>
  import { Icon } from '@dxd/kumo';
</script>

<Icon name="star" size={16} />
<Icon name="star" size={24} />
<Icon name="star" size={32} />
```

### Varian warna

```svelte
<script>
  import { Icon } from '@dxd/kumo';
</script>

<Icon name="check" variant="success" />
<Icon name="info" variant="primary" />
<Icon name="warning" variant="danger" />
```

Varian menulis `color` inline memakai token `--text-color-kumo-*`, dan SVG-nya
memakai `fill="currentColor"`. Varian `default` tidak menulis apa pun, jadi
ikonnya mewarisi `color` dari elemen induk. Untuk warna lain, pakai `class`:

```svelte
<script>
  import { Icon } from '@dxd/kumo';
</script>

<Icon name="star" class="text-kumo-subtle" />
```

### Aksesibilitas

SVG-nya `aria-hidden="true"` tanpa `role`. Ikon **tidak** memberi nama aksesibel
apa pun, jadi:

- Tombol berikon wajib punya `aria-label`.
- Ikon di samping teks tidak akan mengganggu pembacaan teks itu.
- Jangan mengandalkan ikon saja untuk menyampaikan status; sertakan teks.

### Nama yang tidak dikenal

Nama yang tidak ada di `ICON_PATHS` merender `<svg>` kosong dan menulis
peringatan `[kumo:icon] unknown icon name=...` ke konsol. Halamannya tidak
error, jadi cek konsol kalau ikon tampak kosong.

### Catatan untuk penulis dokumen

**Jangan menulis jumlah ikon sebagai angka tetap.** Prosa halaman ini dulu
bilang "52 ikon" sementara `ICON_PATHS` berisi 95, dan heading di bawahnya sudah
menghitung 95/95 — halaman itu bertentangan dengan dirinya sendiri. Sekarang
prosanya memakai `{names.length}`. Kalau butuh angka di tempat lain, turunkan
dari `ICON_PATHS`, jangan hardcode.

## InlineCopyText

Kontrol salin ringkas tanpa border, untuk ID dan nilai pendek di dalam teks atau
sel tabel padat.

```svelte
<script>
  import { InlineCopyText } from '@dxd/kumo';
</script>

<InlineCopyText>f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5</InlineCopyText>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `children` | string atau snippet | — |
| `value` | string | — |
| `variant` | `body`, `secondary`, `success`, `error`, `mono`, `mono-secondary` | `mono-secondary` |
| `size` | `xs`, `sm`, `base`, `lg` | — |
| `bold` | boolean | — |
| `truncate` | boolean | `true` |
| `as` | string | `'span'` |
| `labels` | `{ copyAction?, copied? }` | — |
| `onClick` | `(event) => void` | — |
| `onCopy` | `(value) => void` | — |
| `class` | string | `''` |

### Kapan pakai ini, kapan pakai ClipboardText

- `InlineCopyText`: nilai pendek yang mengalir di dalam teks atau sel tabel.
  Tombol salinnya muncul saat hover atau fokus.
- `ClipboardText`: nilai yang tampil di kotak mirip input read-only dengan
  tombol salin yang selalu terlihat.

### Children string vs rich content

Kalau `children` berupa string, teks itu **sekaligus** jadi nilai yang disalin.

```svelte
<script>
  import { InlineCopyText } from '@dxd/kumo';
</script>

<InlineCopyText>abc-123</InlineCopyText>
```

Kalau `children` berupa markup, `value` **wajib** diisi. Tanpa itu komponen
melempar error `InlineCopyText requires a value prop when children is not a
string.`

```svelte
<script>
  import { InlineCopyText } from '@dxd/kumo';
</script>

{#snippet richContent()}
  <span>Database ID: <strong>f86b3f10…</strong></span>
{/snippet}

<InlineCopyText
  value="f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5"
  variant="body"
  children={richContent}
/>
```

### Label yang bisa diganti

```svelte
<script>
  import { InlineCopyText } from '@dxd/kumo';
</script>

<InlineCopyText
  labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
>f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5</InlineCopyText>
```

`copyAction` jadi nama aksesibel tombol sebelum diklik, `copied` sesudahnya.
Default-nya `'Copy to clipboard'` dan `'Copied'`.

### Memunculkan ikon dari baris tabel

Ikon salin muncul saat kontrol di-hover atau difokus. Ia juga bereaksi terhadap
`group` Tailwind di luarnya, jadi baris tabel bisa memunculkannya saat baris
di-hover:

```svelte
<script>
  import { InlineCopyText } from '@dxd/kumo';
</script>

<div class="group flex items-center justify-between gap-4">
  <span>Production database</span>
  <InlineCopyText>f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5</InlineCopyText>
</div>
```

### Umpan balik salin

Setelah berhasil menyalin:

- ikon berubah jadi centang,
- nama aksesibel tombol berubah ke label `copied`,
- pesan diumumkan lewat live region `aria-live="polite"`,
- semuanya kembali normal setelah jendela umpan balik berakhir.

### Catatan untuk penulis dokumen

**Link internal memakai slug polos, bukan `#/…`.** Aplikasi ini hash router
dengan rute seperti `#clipboard-text`. Menulis `#/components/clipboard-text`
membuat router mencari halaman bernama `/components/clipboard-text`, tidak
menemukannya, lalu merender fallback Stub dengan judul yang kacau. Dijaga
`tests/inline-copy-text-audit.test.js`, yang memindai semua halaman.

**Anchor dalam halaman tidak bisa dipakai.** `href="#tooltipprovider"` akan
dianggap rute. Untuk melompat ke section di halaman yang sama, pakai tombol yang
memanggil `scrollIntoView`.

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

## DeleteResource

Dialog konfirmasi hapus resource. Pengguna harus mengetik nama resource dulu
sebelum tombol hapus aktif.

```svelte
<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);

  async function handleDelete() {
    isDeleting = true;
    try {
      await fetch('/api/zones/example.com', { method: 'DELETE' });
      open = false;
    } finally {
      isDeleting = false;
    }
  }
</script>

<Button variant="destructive" onclick={() => (open = true)}>Delete Zone</Button>

<DeleteResource
  {open}
  onOpenChange={(value) => (open = value)}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  {isDeleting}
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `open` | boolean | — |
| `onOpenChange` | `(open: boolean) => void` | — |
| `resourceType` | string | — |
| `resourceName` | string | — |
| `onDelete` | `() => void \| Promise<void>` | — |
| `isDeleting` | boolean | `false` |
| `caseSensitive` | boolean | `true` |
| `deleteButtonText` | string | `Delete <resourceType>` |
| `size` | varian ukuran dialog | — |
| `errorMessage` | string | — |
| `class` | string | `''` |

**`DeleteResource` adalah block.** Sudah ikut di dalam `@dxd/kumo`, tidak ada
langkah CLI. Sumbernya di `src/lib/custom/DeleteResource.svelte`.

```js
import { DeleteResource } from '@dxd/kumo';
import { DeleteResource } from '@dxd/kumo/components/delete-resource';
```

### Gerbang konfirmasi

Tombol hapus **disabled** sampai isi input cocok persis dengan `resourceName`.
Pencocokan peka huruf besar-kecil secara default; setel `caseSensitive={false}`
kalau tidak ingin begitu.

`onDelete` hanya dipanggil setelah cocok. Kamu yang memegang `isDeleting`:
setel `true` saat request berjalan dan `false` setelah selesai. Selama
`isDeleting`, tombol Close, Cancel, Delete, dan input semuanya disabled.
Tombol salin kecil di sebelah nama tetap aktif — menyalin nama saat proses hapus
berjalan tidak berbahaya, dan acuan React-nya juga begitu.

### Menampilkan kegagalan

Isi `errorMessage` kalau hapus gagal:

```svelte
<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);
  let errorMsg = $state('');

  async function handleDelete() {
    errorMsg = '';
    isDeleting = true;
    try {
      const res = await fetch('/api/zones/example.com', { method: 'DELETE' });
      if (!res.ok) throw new Error('request failed');
      open = false;
    } catch {
      errorMsg = 'Something went wrong';
    } finally {
      isDeleting = false;
    }
  }
</script>

<Button variant="destructive" onclick={() => (open = true)}>Delete Zone</Button>

<DeleteResource
  {open}
  onOpenChange={(value) => (open = value)}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  {isDeleting}
  {errorMsg}
/>
```

`errorMessage` dirender sebagai `Banner` bergaya error di dalam dialog.

**Catatan untuk port ini:** acuan React hanya merender Banner tanpa atribut apa
pun, dan `Banner` sendiri tidak punya `role`. Akibatnya kegagalan hapus muncul
tanpa suara: pengguna screen reader tidak diberi tahu, lalu mungkin mencoba
operasi destruktif itu lagi. Di sini Banner dibungkus `<div role="alert">`,
jadi pesannya langsung diumumkan.

### Aksesibilitas

- Dialog memakai `role="dialog"` dan focus trap dari `Dialog`.
- Input konfirmasi punya `aria-label="Type <resourceName> to confirm deletion"`,
  jadi namanya bukan hanya placeholder.
- `errorMessage` diumumkan lewat `role="alert"`.
- Tombol salin di sebelah nama ber-`aria-label="Copy <resourceName> to
  clipboard"`.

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

## Input

Input teks dengan Field bawaan (label, description, error).

```svelte
<script>
  import { Input } from '@dxd/kumo';
</script>

<Input
  label="Username"
  placeholder="Choose a username"
  description="3-20 characters, alphanumeric only"
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string atau snippet | — |
| `description` | string atau snippet | — |
| `error` | string atau `{ message, match }` | — |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `labelTooltip` | string | — |
| `required` | boolean | `true` |
| `passwordManagerIgnore` | boolean | `false` |
| `value` | string (`bind:value`) | — |
| `onValueChange` | `(value: string) => void` | — |
| `class` | string | `''` |

Semua atribut `<input>` standar diteruskan: `type`, `placeholder`, `disabled`,
`name`, `minlength`, `oninput`, `aria-label`, dan seterusnya.

### Dua bentuk

**Dengan label (disarankan).** Kalau `label`, `description`, atau `error` diisi,
`Input` membungkus dirinya dengan Field: label ber-`<label for>`, teks bantuan,
dan pesan error.

```svelte
<Input label="Email" type="email" placeholder="you@example.com" />
```

**Tanpa label.** Tanpa ketiga prop itu, yang dirender hanya `<input>` telanjang,
untuk layout sendiri. **Wajib** diberi `aria-label` atau `aria-labelledby`:

```svelte
<Input placeholder="Search..." aria-label="Search products" />
```

### Ukuran

| `size` | Tinggi |
| --- | --- |
| `xs` | 20px |
| `sm` | 26px |
| `base` | 36px |
| `lg` | 40px |

### Error

String biasa:

```svelte
<Input label="Email" error="Please enter a valid email address" />
```

Objek dengan `match` untuk validasi HTML5:

```svelte
<Input
  label="Password"
  type="password"
  value="short"
  minlength={8}
  error={{ message: 'Password must be at least 8 characters', match: 'tooShort' }}
/>
```

`match` adalah nama properti `ValidityState` (`tooShort`, `typeMismatch`,
`patternMismatch`, `valueMissing`, …) atau boolean. Error baru tampil kalau
validitas kontrol cocok.

**Catatan penting soal `match`:** `ValidityState.tooShort` di browser hanya
bernilai true setelah pengguna menyunting field. Jadi demo dengan
`value="short"` dan `minlength={8}` **tidak menampilkan error sampai diketik**.
Itu aturan browser, bukan bug.

### Label, deskripsi, dan aksesibilitas

- `label` menjadi `<label for>` yang menunjuk ke input, jadi nama aksesibelnya
  otomatis.
- `description` dipasang lewat `aria-describedby` ke `<id>-description`.
- Kalau ada `error`, `aria-describedby` berpindah ke `<id>-error` yang berisi
  pesan error.
- `required={false}` menambahkan teks "(optional)" setelah label.
- `labelTooltip` menambahkan tombol info ber-`aria-label="More information"` di
  samping label; hover atau fokus menampilkan tooltip.
- `label` boleh berupa snippet, misalnya untuk menebalkan satu kata.
- `Input` biasa **tidak** memberi `aria-invalid`. Itu hanya dipasang oleh
  `InputGroup` dan `TagInput`, sama seperti upstream. Error tetap terbaca lewat
  `aria-describedby`.

### `passwordManagerIgnore`

Pasang pada input non-kredensial yang mirip field login (API key, token) supaya
password manager tidak menempelkan overlay-nya. Ia menambahkan
`data-1p-ignore`, `data-bwignore`, `data-lpignore`, dan
`data-form-type="other"`.

```svelte
<Input label="API Key" type="password" placeholder="sk_live_..." passwordManagerIgnore />
```

### Handler nilai

`oninput` menerima event, jadi nilainya di `e.target.value`:

```svelte
<Input label="Nama" value={nama} oninput={(e) => (nama = e.target.value)} />
```

`onValueChange` menerima string langsung:

```svelte
<Input label="Nama" value={nama} onValueChange={(v) => (nama = v)} />
```

Pola `onValueChange` yang sama dipakai `Select`, `Combobox`, dan `Radio.Group`.

## InputArea

Textarea dengan Field bawaan, plus auto-resize.

```svelte
<script>
  import { InputArea } from '@dxd/kumo';
</script>

<InputArea
  label="Notes"
  placeholder="Enter a description..."
  description="Provide details about your project"
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string atau snippet | — |
| `description` | string atau snippet | — |
| `error` | string atau `{ message, match }` | — |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `rows` | number | `2` |
| `minRows` | number | `1` |
| `maxRows` | number | — (tanpa batas) |
| `autoResize` | boolean | `false` |
| `labelTooltip` | string | — |
| `required` | boolean | `true` |
| `value` | string (`bind:value`) | — |
| `onValueChange` | `(value: string) => void` | — |
| `class` | string | `''` |

Semua atribut `<textarea>` standar diteruskan.

### Dua bentuk

Sama seperti `Input`. Dengan `label`, `description`, atau `error`, ia dibungkus
Field. Tanpanya, yang dirender `<textarea>` telanjang yang **wajib** diberi
`aria-label`:

```svelte
<InputArea rows={3} placeholder="Add notes..." aria-label="Internal notes" />
```

### Auto resize

```svelte
<InputArea label="Description" autoResize minRows={3} maxRows={8} />
```

- Tanpa `autoResize`, tinggi mengikuti `rows` dan pengguna bisa menarik handle
  resize sendiri.
- Dengan `autoResize`, tinggi mengikuti isi: mulai dari `minRows`, tumbuh tiap
  baris baru, dan berhenti di `maxRows`. Isi selebihnya bisa di-scroll.
- Contoh nyata: `minRows={3} maxRows={8}` menghasilkan 79px saat kosong, 121px
  pada 5 baris, dan berhenti di 184px pada 10 baris.
- Handle resize manual dimatikan selama `autoResize` aktif.

### Ukuran

Untuk textarea, tinggi ditentukan `rows`, bukan `size`. Yang berubah dari
`size` adalah ukuran teks dan padding:

| `size` | Teks | Padding horizontal |
| --- | --- | --- |
| `xs` | 12px | paling rapat |
| `sm` | 12px | rapat |
| `base` | 14px | sedang |
| `lg` | 14px | lebar |

Jadi `xs`/`sm` dan `base`/`lg` bisa sama tingginya pada `rows` yang sama. Itu
memang perilakunya, bukan ukuran yang hilang.

### Error dan aksesibilitas

- `description` dipasang lewat `aria-describedby` ke `<id>-description`.
- `error` memindahkan `aria-describedby` ke `<id>-error`.
- `match` pada error objek mengikuti `ValidityState`. Beda dengan `tooShort`,
  `valueMissing` langsung true pada field `required` yang kosong, jadi errornya
  tampil tanpa perlu diketik dulu.
- `required={false}` menambahkan "(optional)" setelah label.
- `labelTooltip` menambahkan tombol info ber-`aria-label="More information"`.
- `label` boleh berupa snippet.

## InputGroup

Input dengan addon, tombol, dan suffix yang menempel jadi satu kontrol.

```svelte
<script>
  import { Icon, InputGroup, InputGroupAddon, InputGroupInput } from '@dxd/kumo';
</script>

<InputGroup label="Subdomain">
  <InputGroupInput placeholder="my-worker" />
  <InputGroupAddon align="end">
    <Icon name="magnifying-glass" size={18} />
  </InputGroupAddon>
</InputGroup>
```

Bagian: `InputGroup`, `InputGroup.Input`, `InputGroup.Addon`,
`InputGroup.Button`, `InputGroup.Suffix`.

| Prop `InputGroup` | Nilai | Default |
| --- | --- | --- |
| `label` | string atau snippet | — |
| `description` | string atau snippet | — |
| `error` | string atau `{ message, match }` | — |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `disabled` | boolean | `false` |
| `labelTooltip` | string | — |
| `required` | boolean | `true` |
| `class` | string | `''` |

### Bagian di dalamnya

| Bagian | Prop |
| --- | --- |
| `Input` | atribut `<input>` standar |
| `Addon` | `align`: `start` (default) atau `end` |
| `Button` | `tooltip`, `variant`, `shape`, `aria-label`, `onclick` |
| `Suffix` | `children` |

- **`Addon`** menampung ikon, teks, `kbd`, atau tombol di sisi input.
  `align="end"` menempelkannya di kanan.
- **`Button`** untuk aksi yang bekerja pada isi input (lihat/sembunyikan sandi,
  hapus isian). Ia otomatis memakai gaya ghost.
- `Button` bisa langsung jadi anak `InputGroup` (tombol aksi di luar input) atau
  di dalam `Addon` (tombol di dalam input). Keduanya berbeda perilaku fokusnya.
- **`Suffix`** untuk teks yang menempel pada isi, seperti `.workers.dev`. Input
  otomatis memakai `field-sizing: content` supaya suffix-nya rapat ke teks.

### Focus mode

`InputGroup` mendeteksi tiga mode dari anak langsungnya dan menuliskannya ke
`data-focus-mode`:

| Mode | Kapan | Tampilan |
| --- | --- | --- |
| `container` | hanya tombol ghost, atau addon saja | satu focus ring untuk seluruh grup |
| `individual` | ada tombol non-ghost langsung, tanpa addon | tiap elemen punya border sendiri |
| `hybrid` | ada addon **dan** tombol non-ghost langsung | addon+input berbagi border, tombol di luar dapat border sendiri |

Di mode `hybrid`, `InputGroup` membungkus addon dan input ke dalam
`data-slot="input-group-container-zone"` dan membiarkan tombol langsung sebagai
saudaranya.

### Label dan aksesibilitas

- Dengan `label`, grup dibungkus Field dan labelnya menunjuk ke input.
- Tanpa `label`, `Input` **wajib** diberi `aria-label` atau `aria-labelledby`.
- `error` memberi `aria-invalid="true"` pada input dan memindahkan
  `aria-describedby` ke `<id>-error`. Ini berbeda dari `Input` biasa, yang tidak
  memberi `aria-invalid`.
- `disabled` menandai grup dengan `data-disabled` dan menonaktifkan input.

### `tooltip` pada Button

```svelte
<InputGroupButton tooltip="Query language help" aria-label="Query language help">?</InputGroupButton>
```

Kalau `tooltip` berupa string dan `aria-label` tidak diberikan, tombol mengambil
nama aksesibelnya dari teks tooltip itu.

### Catatan: `role="group"`

Dokumen halaman ini menyebut grup otomatis ber-`role="group"`. **Itu tidak
benar**, di sini maupun di acuan: `input-group.tsx` upstream tidak memasang
`role` sama sekali. Elemen grup hanya punya `data-slot="input-group"`. Kalau
kamu butuh asosiasi itu untuk screen reader, lewatkan sendiri:

```svelte
<InputGroup role="group" label="Subdomain">…</InputGroup>
```

## Label

Caption untuk kontrol form, dengan penanda opsional dan tooltip.

```svelte
<script>
  import { Label } from '@dxd/kumo';
</script>

<Label>Email</Label>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `children` | snippet | — |
| `showOptional` | boolean | `false` |
| `optionalLabel` | snippet | `'(optional)'` |
| `tooltip` | snippet | — |
| `tooltipAriaLabel` | string | `'More information'` |
| `htmlFor` | string | — |
| `asContent` | boolean | `false` |
| `class` | string | `''` |

**Biasanya kamu tidak perlu memakai `Label` langsung.** Komponen form seperti
`Input`, `InputArea`, `Select`, `Checkbox`, dan `Switch` sudah memakai Field di
dalamnya saat kamu memberi `label` dan `required`. `Label` langsung dipakai
untuk layout sendiri atau di luar konteks form.

`asContent` merender `<span>` alih-alih `<label>`, untuk label yang sudah
dibungkus kontrol (misalnya di dalam `<label>` milik Checkbox). Dalam mode itu
`htmlFor` diabaikan.

### Penanda opsional

```svelte
<Label showOptional>Phone</Label>
```

Menampilkan teks "(optional)" abu-abu setelah label. Ganti teksnya dengan
`optionalLabel`:

```svelte
<Label showOptional optionalLabel="(opsional)">Nama</Label>
```

Lewat komponen form, pakai `required={false}`. Itu yang meneruskan ke
`showOptional`.

### Tooltip

```svelte
<Label tooltip="This field is mandatory">Username</Label>
```

Menambahkan ikon info berupa `<button aria-label="More information">` di samping
label. Hover **dan** fokus keyboard sama-sama membuka tooltip-nya, dan
`aria-describedby` pada tombol menunjuk ke tooltip itu. Ganti label tombolnya
dengan `tooltipAriaLabel`.

### Aksesibilitas

- Penanda opsional hanya visual. Untuk validasi, tetap pakai atribut `required`
  pada kontrolnya.
- Ikon info bisa dijangkau keyboard, dan isi tooltip dibacakan saat fokus.

### Catatan untuk yang mengubah komponen ini

`label` pada `Checkbox` dan `Switch` bertipe `string | Snippet`. Merender
`{label}` langsung akan mencetak **kode sumber snippet** sebagai teks, bukan
isinya. Cabangkan seperti `Field`:

```svelte
{#if typeof label === 'function'}{@render label()}{:else}{label}{/if}
```

Jebakan yang sama ada di `Select`, `Combobox`, dan `Autocomplete` pada jalur
yang tidak lewat Field.

### Tipe di registry

Semua tipe prop di `component-registry.js` memakai tipe Svelte. **Jangan** pakai
`ReactNode` — tipe itu tidak ada di paket ini, dan PropsTable akan memberi tahu
pembaca untuk mengirim React node. Untuk konten pakai `Snippet`; kalau nilainya
dirender sebagai teks biasa (misalnya `Tooltip.content`), pakai `string`.


## Toolbar

Deretan kontrol yang tampil sebagai satu kartu bergabung, dengan navigasi panah.

```svelte
<script>
  import { Toolbar } from '@dxd/kumo';
</script>

<Toolbar aria-label="Actions">
  <Toolbar.Button icon="upload-simple" aria-label="Upload" />
  <Toolbar.Button icon="download-simple" aria-label="Download" />
</Toolbar>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `children` | snippet | — |
| `size` | `xs`, `sm`, `base`, `lg` (deprecated) | `base` |
| `class` | string | `''` |

### Bagian-bagiannya

| Bagian | Isi |
| --- | --- |
| `Toolbar.Button` | Tombol dengan gaya toolbar (quiet). Punya `focusableWhenDisabled`. |
| `Toolbar.Link` | `LinkButton` bergaya toolbar, ikut navigasi panah. |
| `Toolbar.Input` | Input bergaya toolbar. Punya `focusableWhenDisabled`. |
| `Toolbar.InputGroup` | Meneruskan props ke `InputGroup` dengan ukuran toolbar. |

Semua bagian memakai `size="base"` kecuali kamu mengubahnya lewat Toolbar.

### Navigasi keyboard

- Root merender `role="toolbar"`. Beri `aria-label` supaya punya nama aksesibel.
- **Tepat satu item** berada di urutan Tab (`tabindex="0"`); sisanya `-1`.
- Panah kiri/kanan berpindah dan **membungkus** di ujung. `Home` dan `End`
  melompat ke ujung.
- Pada input teks, panah **tidak** langsung memindah fokus. Fokus baru pindah
  saat kursor sudah berada di batas teks (akhir untuk panah kanan, awal untuk
  panah kiri). Jadi mengetik lalu menggeser kursor tetap normal.
- Saat popup Select atau Combobox terbuka, panah menggerakkan pilihan popup,
  bukan fokus toolbar.

### Tombol nonaktif

```svelte
<script>
  import { Toolbar } from '@dxd/kumo';
</script>

<Toolbar aria-label="Actions">
  <Toolbar.Button icon="trash" aria-label="Delete" disabled />
</Toolbar>
```

Default `focusableWhenDisabled` adalah `true`: tombol memakai `aria-disabled`
dan **tetap** ada di urutan panah, jadi pengguna keyboard tidak kehilangan
posisinya. Set `focusableWhenDisabled={false}` kalau kamu ingin tombol benar-benar
dilewati — saat itu ia memakai atribut `disabled` native.

### Menggabungkan Select dan Combobox

Tidak ada prop `render` seperti di React. Sebagai gantinya, beri kontrol itu
konstanta `TOOLBAR_CONTROL_STYLES`:

```svelte
<script>
  import { Select, Toolbar, TOOLBAR_CONTROL_STYLES } from '@dxd/kumo';
</script>

<Toolbar aria-label="Sort">
  <Toolbar.Button icon="funnel-simple">Filter</Toolbar.Button>
  <Select
    aria-label="Sort records"
    defaultValue="name"
    items={{ name: 'Name', created: 'Created date' }}
    class={TOOLBAR_CONTROL_STYLES}
  />
</Toolbar>
```

Konstanta itu menghapus border, ring, dan shadow milik kontrol sehingga Toolbar
yang menjadi satu-satunya kartu. Ia juga membawa `z-2` saat fokus, supaya ring
fokus tidak terpotong border tetangganya.

**Jangan menyalin isi konstanta itu ke dalam `class`.** Class-nya panjang dan
sudah pernah disalin sebagian, sehingga bagian z-index hilang tanpa ketahuan.
Impor konstantanya.

Untuk Combobox, gabungkan dengan class layout-mu memakai `cn`:

```svelte
<script>
  import { Combobox, Toolbar, TOOLBAR_CONTROL_STYLES, cn } from '@dxd/kumo';

  const items = ['All records', 'Active', 'Paused'];
</script>

<Toolbar aria-label="Filter">
  <Combobox items={items}>
    <Combobox.TriggerInput
      aria-label="Filter records"
      class={cn(TOOLBAR_CONTROL_STYLES, 'flex-1')}
    />
    <Combobox.Content>
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</Toolbar>
```

### Yang membedakan port ini dari React

**Select atau Combobox tanpa `TOOLBAR_CONTROL_STYLES` tetap ikut urutan panah.**
Versi React bisa menahan ini karena ia menyisipkan `Toolbar.Button` sungguhan
lewat prop `render`. Port ini menurunkan urutan roving dari DOM yang dirender,
jadi setiap anak yang bisa difokus ikut serta. Yang diatur konstanta itu murni
tampilan: tanpa konstanta, kontrol mempertahankan border dan ring-nya sendiri
sehingga terlihat sebagai kontrol terpisah di dalam grup.

Kalau kamu butuh sebuah kontrol **tidak** ikut panah, jangan andalkan konstanta.
Bungkus kontrol itu di luar `Toolbar`.

### Border bergabung

Item pertama mendapat sudut kiri membulat, item terakhir sudut kanan, dan item
di antaranya berbagi border 1px. Kamu tidak perlu mengatur ini sendiri.

## LayerCard

Kartu satu lapis, atau kartu berlapis dengan bagian Secondary dan Primary.

```svelte
<script>
  import { LayerCard } from '@dxd/kumo';
</script>

<LayerCard class="p-4">Get started with Kumo</LayerCard>

<LayerCard>
  <LayerCard.Secondary>Next Steps</LayerCard.Secondary>
  <LayerCard.Primary>Get started with Kumo</LayerCard.Primary>
</LayerCard>
```

Bagian: `LayerCard`, `LayerCard.Secondary`, `LayerCard.Primary`. Keduanya juga
tersedia sebagai named export datar (`LayerCardPrimary`, `LayerCardSecondary`)
untuk dipakai tanpa namespace.

| Prop | Nilai | Default |
| --- | --- | --- |
| `layered` | boolean — paksa tampilan berlapis | deteksi otomatis |
| `class` / `className` | string | `''` |
| `render` | snippet — ganti elemen akar | — |

### Dua bentuk impor

```svelte
<script>
  // Dotted — sama seperti upstream
  import { LayerCard } from '@dxd/kumo';
</script>

<LayerCard>
  <LayerCard.Secondary>Next Steps</LayerCard.Secondary>
  <LayerCard.Primary>Get started</LayerCard.Primary>
</LayerCard>
```

```svelte
<script>
  // Datar — kalau kamu hanya butuh satu bagian
  import { LayerCard, LayerCardPrimary } from '@dxd/kumo';
</script>

<LayerCard>
  <LayerCardPrimary>Get started</LayerCardPrimary>
</LayerCard>
```

Keduanya menunjuk komponen yang sama. `LayerCard` adalah hasil
`Object.assign` pada root, jadi ia tetap bisa dirender sendiri.

### Deteksi otomatis

Kalau ada anak `LayerCard.Secondary` atau `LayerCard.Primary`, akar otomatis
memakai tampilan berlapis: `flex flex-col`, latar `bg-kumo-elevated`, ring
`kumo-hairline`. Tanpa keduanya, akar memakai tampilan permukaan datar:
`rounded-lg bg-kumo-base shadow-xs ring ring-kumo-line`.

Deteksi bekerja dengan memeriksa `[data-kumo-layer-section]` di DOM, jadi ia
tetap benar walau anak dibungkus `{#if}` atau `{#each}`. `layered` menimpa hasil
deteksi.

### `render` untuk elemen akar sendiri

`render` menerima tiga nilai:

```svelte
<LayerCard>
  {#snippet render({ className, layered, props })}
    <a class={className} data-layered={layered} {...props}>Card as a link</a>
  {/snippet}
</LayerCard>
```

| Nilai | Isi |
| --- | --- |
| `className` | kelas jadi: varian dasar + `class` + `className` |
| `layered` | boolean hasil deteksi atau prop |
| `props` | atribut sisanya, untuk di-spread |

**Spread `props`.** Tanpa itu `id`, `data-testid`, dan atribut lain yang kamu
tulis di `<LayerCard>` tidak sampai ke DOM. Ini pernah menjadi bug: cabang
`render` membuang `...rest` dan juga `className` tanpa peringatan. Sekarang
keduanya diteruskan, dan `props` bersifat tambahan sehingga snippet lama yang
hanya mengambil `{ className }` tetap jalan.

### Aksesibilitas

- `LayerCard` merender `<div>` biasa tanpa peran khusus. Kalau kartunya bisa
  diklik, jadikan elemen di dalamnya yang interaktif, bukan kartunya.
- Dengan `render`, elemen akar sepenuhnya milikmu, jadi semantiknya juga
  tanggung jawabmu.

## LayerDialog

Dialog dengan aturan komposisi: satu `Title`, satu `Body`, opsional
`Description` dan `Actions`.

```svelte
<script>
  import { Button, LayerDialog } from '@dxd/kumo';
</script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open settings</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Configure hostname</LayerDialog.Title>
    <LayerDialog.Description>Saved changes apply immediately.</LayerDialog.Description>
    <LayerDialog.Body>Form goes here.</LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Save hostname</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>
```

Bagian: `Root`, `Alert`, `Trigger`, `Content`, `Title`, `Description`, `Body`,
`Separator`, `Actions`, `Action`.

### Root dan Alert

| Bagian | Prop |
| --- | --- |
| `Root` | `open` (`bind:open`), `defaultOpen`, `onOpenChange`, `dismissDisabled` |
| `Alert` | sama seperti `Root` |

- `Root` merender `role="dialog"`. `Alert` merender `role="alertdialog"`, untuk
  aksi destruktif atau konfirmasi.
- Kalau memakai `Alert`, `Actions` **wajib** ada. `Root` tidak mewajibkannya.
- `dismissDisabled` memblokir **semua** cara tutup dari pengguna sekaligus:
  tombol X, tombol Close, Escape, dan klik backdrop. Tombol di dalamnya juga
  dinonaktifkan. Tutup terprogram lewat `bind:open` tetap jalan, jadi aksi yang
  selesai bisa menutup dialognya sendiri. Pakai ini selama request berjalan.

### Title, Description, Body

| Bagian | Prop |
| --- | --- |
| `Title` | `children` |
| `Description` | `children` |
| `Body` | `children` |
| `Separator` | `class` |

- **`Title` dan `Body` wajib ada.** `Content` melempar error kalau salah satunya
  hilang. Ini kontrak komposisi yang disengaja, bukan bug.
- `Title` menjadi nama aksesibel dialog lewat `aria-labelledby`, jadi jangan
  menambah `aria-labelledby` sendiri.
- `Description` tampil di bawah judul dan menjadi `aria-describedby`.
- `Body` adalah satu-satunya area yang scroll saat isinya tinggi. Taruh kontrol
  pertama langsung di dalamnya; padding atas sudah disediakan supaya border dan
  focus ring-nya tidak terpotong.
- `Separator` merender `<hr>` selebar body, untuk memisah bagian.

### Actions dan Action

| Bagian | Prop |
| --- | --- |
| `Actions` | `dismissLabel`, `children` |
| `Action` | `children`, `loading`, `disabled`, `onclick` |

- `Actions` menambahkan tombol dismiss otomatis berlabel **Close** (atau
  **Cancel** di dalam `Alert`), plus aksi primer milikmu.
- `children` **boleh kosong**: dialog yang footernya hanya tombol dismiss
  cukup menulis `<LayerDialog.Actions dismissLabel="Tutup" />`.
- `dismissLabel` mengganti label tombol dismiss untuk satu dialog.
- Hanya satu `Action` yang diizinkan. Untuk aksi terkait lain, pakai menu di
  dalam `Action`.

### Tampilan otomatis

`Content` memilih sendiri UI penutupnya, dan pemanggil tidak bisa mencampurnya:

- **Tanpa `Actions`**: tombol X di frame judul, tanpa footer.
- **Dengan `Actions`**: X dihapus, footer berisi dismiss + aksi primer. Di
  desktop footer tetap di tempat; di mobile ikut di bawah body yang scroll.

Di mobile dialog muncul sebagai sheet dari bawah dengan pegangan; di desktop
sebagai kartu di tengah.

### Ukuran dan posisi

| Prop | Nilai | Default |
| --- | --- | --- |
| `size` | `sm`, `base`, `lg` | `base` |
| `verticalAlign` | `center`, `top` | `center` |

Lebar desktop: `sm` 448px, `base` 576px, `lg` 672px. Tinggi maksimum mengikuti
viewport (`max-h-[85dvh]` di mobile, `sm:max-h-full` di desktop), dan isi `Body`
yang scroll — dialognya sendiri tidak pernah keluar layar.

### Perilaku

- Escape dan klik backdrop menutup dialog, kecuali `dismissDisabled`.
- Fokus terkunci di dalam dialog; Tab berulang tidak keluar.
- Dialog boleh bertumpuk. Escape menutup yang paling atas saja.
- Kontrol interaktif boleh langsung jadi anak pertama `Body`, termasuk input
  pencarian dengan `aria-label`.
- Label bawaan bisa diganti global lewat `KumoLocaleProvider`:
  `layerDialog.close` untuk X dan dismiss, `layerDialog.cancel` untuk dismiss di
  dalam `Alert`.

## Link

Tautan teks dengan gaya konsisten. Routing adalah urusan aplikasi, bukan
komponen ini.

```svelte
<script>
  import { Link } from '@dxd/kumo';
</script>

<Link href="/docs">Learn more</Link>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `href` | string | — |
| `variant` | `inline`, `current`, `plain` | `inline` |
| `render` | snippet | — |
| `to` | string (deprecated) | — |
| `children` | snippet | — |
| `class` | string | `''` |

### Varian

| Varian | Untuk apa |
| --- | --- |
| `inline` | Tautan di dalam teks paragraf. Default, bergaris bawah. |
| `current` | Tautan di dalam banner, alert, atau kontainer berwarna. Mewarisi warna induk. |
| `plain` | Menu navigasi dan footer, di mana garis bawah mengganggu. |

```svelte
<script>
  import { Link } from '@dxd/kumo';
</script>

<Link variant="inline" href="/docs">Inline</Link>
<Link variant="current" href="/docs">Current</Link>
<Link variant="plain" href="/docs">Plain</Link>
```

### Tautan eksternal

Tidak ada prop `external`. Set `target` dan `rel` sendiri, lalu tambahkan
`Link.ExternalIcon`:

```svelte
<script>
  import { Link } from '@dxd/kumo';
</script>

<Link href="https://cloudflare.com" target="_blank" rel="noopener noreferrer">
  Visit Cloudflare <Link.ExternalIcon />
</Link>
```

`Link.ExternalIcon` merender SVG `1em` dengan `aria-hidden="true"`, jadi ia tidak
mengubah nama aksesibel tautan. Teks tautannya sendiri harus menjelaskan tujuan.

### `render` sebagai jalan keluar

Melewati `LinkProvider` sepenuhnya dan merender elemen pilihanmu. Semua props
lain (`href`, `target`, `class`) di-merge ke elemen itu.

```svelte
<script>
  import { Link } from '@dxd/kumo';

  let { children } = $props();
</script>

{#snippet routerLink({ props })}
  <button {...props}>Dashboard</button>
{/snippet}

<Link href="/dashboard" render={routerLink}>Dashboard</Link>
```

### LinkProvider

Untuk integrasi router di seluruh aplikasi, pasang `LinkProvider` di root. Setiap
`<Link href>` di dalamnya akan memakai komponen pembungkusmu.

```svelte
<!-- File: AppLink.svelte -->
<script>
  let { href, children, ...rest } = $props();

  const isExternal = $derived(
    typeof href === 'string' &&
      href.startsWith('http') &&
      new URL(href).origin !== window.location.origin
  );
</script>

{#if isExternal}
  <a {href} target="_blank" rel="noreferrer noopener" {...rest}>
    {@render children?.()}
  </a>
{:else}
  <a {href} {...rest}>{@render children?.()}</a>
{/if}
```

Lalu pasang provider-nya sekali di root aplikasi:

```js
import { LinkProvider } from '@dxd/kumo';
import AppLink from './AppLink.svelte';
```

Lalu bungkus root aplikasimu dengan provider itu. Karena `App` dan `AppLink`
adalah file milikmu sendiri, keduanya diimpor dari path relatif:

```js
// App.svelte
import { LinkProvider } from '@dxd/kumo';
import AppLink from './AppLink.svelte';
// <LinkProvider component={AppLink}> ... </LinkProvider> membungkus isi App.
```

Intinya: `LinkProvider` menerima satu prop, `component`, berisi komponen
pembungkusmu. Setiap `<Link href>` di dalam subtree itu akan memakainya.

Pembungkusnya menerima `href` dan bertugas memetakannya ke API router-mu.
Tautan eksternal sebaiknya dirender sebagai `<a>` biasa, bukan dirutekan.

**`LinkProvider` tidak punya entri registry dan tidak punya PropsTable.** API-nya
cukup `component`, didokumentasikan di sini.

### `to` sudah deprecated

`to` masih berfungsi dan resolve ke `href`, tapi pakai `href` untuk semua tujuan
tautan.

### Aksesibilitas

- Tautan fokusabel keyboard secara default.
- `Link.ExternalIcon` `aria-hidden`, jadi teks tautan wajib menjelaskan tujuan.
- Pastikan kontras warna cukup untuk semua varian. Varian `current` mewarisi
  warna induk, jadi kontras bergantung pada kontainer itu.

### Catatan untuk penulis dokumen

Snippet multi-file memakai penanda `// File: Nama.svelte` sebelum tiap file.
Verifier menulis semua file lalu merender yang terakhir. Dua jebakan yang pernah
menggigit di halaman ini:

- **Jangan mengimpor file yang tidak ikut ditulis.** Snippet `LinkProvider` dulu
  mengimpor `./AppLink.svelte` tanpa menyertakannya, dan merujuk `<App />` yang
  tidak pernah didefinisikan.
- **Jangan menaruh nama komponen bersudut di dalam komentar.** Verifier membaca
  komentar sebagai kode; `<RouterLink>` di dalam `<!-- -->` dilaporkan sebagai
  import yang hilang.

## Loader

Spinner melingkar untuk menandakan proses yang sedang berjalan.

```svelte
<script>
  import { Loader } from '@dxd/kumo';
</script>

<Loader />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `size` | `sm`, `base`, `lg`, atau angka piksel | `base` |
| `aria-label` | string | `'Loading'` |
| `class` | string | `''` |

### Ukuran

| Nilai | Piksel |
| --- | --- |
| `sm` | 16 |
| `base` | 24 |
| `lg` | 32 |
| angka | persis sebesar angka itu |

```svelte
<script>
  import { Loader } from '@dxd/kumo';
</script>

<Loader size="sm" />
<Loader size="lg" />
<Loader size={48} />
```

`width` dan `height` dipasang sebagai atribut SVG, bukan lewat CSS, jadi kotaknya
sudah dipesan sebelum paint pertama dan tidak menggeser layout saat muncul.

### Nama aksesibel

Root-nya `<svg role="status" aria-label="Loading">`. Screen reader langsung
mengumumkannya tanpa markup tambahan.

```svelte
<script>
  import { Loader } from '@dxd/kumo';
</script>

<Loader aria-label="Memuat data" />
```

Kalau ada beberapa loader di satu halaman, beri `aria-label` yang berbeda supaya
pengumumannya tidak ambigu.

### Warna

Spinner memakai `stroke="currentColor"`, jadi warnanya ikut `color` elemen
induknya. Ganti lewat `class`:

```svelte
<script>
  import { Loader } from '@dxd/kumo';
</script>

<Loader class="text-kumo-subtle" />
```

### Catatan untuk halaman dokumen

Demo "Custom Size" memakai `size={24}`, yang **sama persis** dengan default
(`base` = 24). Kedua demo di halaman itu tampil identik, dan acuan React-nya juga
begitu. Halaman sudah memuat catatan yang menjelaskan ini.

## Meter

Bar untuk nilai terukur dalam rentang yang diketahui, misalnya kuota terpakai.

```svelte
<script>
  import { Meter } from '@dxd/kumo';
</script>

<Meter label="Storage used" value={65} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `value` | number | `0` |
| `label` | string (wajib) | — |
| `min` | number | `0` |
| `max` | number | `100` |
| `customValue` | string | — |
| `showValue` | boolean | `true` |
| `trackClassName` | string | `''` |
| `indicatorClassName` | string | `''` |
| `class` | string | `''` |

### Rentang

`min` dan `max` menentukan skala. Bar mengisi proporsi `value` di antara
keduanya, dan `aria-valuemin`/`aria-valuemax` mengikuti nilai itu.

```svelte
<script>
  import { Meter } from '@dxd/kumo';
</script>

<!-- 100 dari 200 = bar setengah -->
<Meter label="Custom range" value={100} max={200} />

<!-- 30 dalam rentang 20..40 = bar setengah -->
<Meter label="Offset" value={30} min={20} max={40} />
```

- `value` di luar rentang **dijepit** ke `min` atau `max`.
- Kalau `min === max`, bar diisi penuh alih-alih menghasilkan `NaN%`.
- Nilai desimal dipertahankan persis di `aria-valuenow` (`33.7`), sementara
  persentase yang terlihat dibulatkan (`34%`).

### Menampilkan nilai

- Default: persentase, misalnya `65%`.
- `customValue` menggantinya dengan teks bebas, misalnya `"750 / 1,000"`.
- `showValue={false}` menyembunyikan angka, menyisakan label saja.
- `customValue` menang atas `showValue={false}`.

```svelte
<script>
  import { Meter } from '@dxd/kumo';
</script>

<Meter label="API requests" value={75} customValue="750 / 1,000" />
```

### Aksesibilitas

Root-nya `div role="meter"` dengan `aria-label`, `aria-valuemin`,
`aria-valuemax`, dan `aria-valuenow`. Label juga tampil secara visual, jadi tidak
perlu teks tambahan.

`role="meter"` berarti "nilai terukur dalam rentang", bukan tugas yang sedang
berjalan. Untuk progres tugas, pakai `role="progressbar"`.

### Kustomisasi tampilan

- `trackClassName` mengubah lintasan abu-abu.
- `indicatorClassName` mengubah isi bar. Default-nya gradien
  `from-kumo-brand via-kumo-brand to-kumo-brand`; menimpanya berarti gradien
  bawaan hilang, jadi tulis ulang `from-`/`to-` kalau masih ingin gradien.

### Catatan untuk penulis dokumen

Jangan menulis backtick di dalam `<p>`. Svelte tidak memproses markdown, jadi
`` `customValue` `` sampai ke browser dengan backtick-nya. Pakai `<code>`.

## PageHeader

Header halaman: breadcrumbs, judul, deskripsi, tab, dan slot aksi.

```svelte
<script>
  import { Breadcrumbs, PageHeader } from '@dxd/kumo';

  const tabs = [
    { label: 'General', value: 'general' },
    { label: 'Security', value: 'security' },
  ];
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Projects' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} {tabs} defaultTab="general" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `breadcrumbs` | snippet | — |
| `title` | string | — |
| `description` | string | — |
| `tabs` | array `{ label, value }` | — |
| `defaultTab` | string | — |
| `onValueChange` | `(value: string) => void` | — |
| `spacing` | varian spacing | — |
| `children` | snippet (slot aksi) | — |
| `class` | string | `''` |

**`PageHeader` adalah block, bukan komponen biasa.** Di upstream ia dipasang
lewat CLI (`npx @cloudflare/kumo init` lalu `add PageHeader`) dan diimpor dari
path lokal. Paket ini tidak punya CLI: block-nya sudah ikut di dalam
`@dxd/kumo`, jadi cukup pasang paketnya. Sumbernya ada di
`src/lib/custom/PageHeader.svelte` kalau kamu perlu mem-fork.

Impor dari dua tempat, keduanya sah:

```js
import { PageHeader } from '@dxd/kumo';
import { PageHeader } from '@dxd/kumo/components/page-header';
```

### Breadcrumbs wajib berupa snippet

`breadcrumbs` adalah snippet, bukan array. Bungkus `Breadcrumbs` di dalamnya:

```svelte
<script>
  import { Breadcrumbs, PageHeader } from '@dxd/kumo';
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Projects' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} />
```

Kalau kamu mengoper array langsung, render-nya gagal dengan
`snippet is not a function`.

### Tab

Beri `tabs` berupa array `{ label, value }`. PageHeader meneruskannya ke `Tabs`,
yang membuat daftar tab-nya sendiri.

```svelte
<script>
  import { Breadcrumbs, PageHeader } from '@dxd/kumo';

  const tabs = [
    { label: 'General', value: 'general' },
    { label: 'Security', value: 'security' },
  ];
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} {tabs} defaultTab="general" />
```

`defaultTab` menentukan tab yang aktif. `onValueChange` menerima `value` tab yang
dipilih.

### Slot aksi

`children` dirender di kanan, sejajar dengan tab:

```svelte
<script>
  import { Breadcrumbs, Button, PageHeader } from '@dxd/kumo';

  const tabs = [{ label: 'Overview', value: 'overview' }];
</script>

{#snippet crumbs()}
  <Breadcrumbs items={[{ label: 'Home', href: '#' }]} />
{/snippet}

<PageHeader breadcrumbs={crumbs} {tabs} defaultTab="overview">
  <Button variant="primary">Deploy</Button>
</PageHeader>
```

### Judul

`title` dirender sebagai `<h1>` dan hanya muncul kalau diisi. `description`
dirender sebagai paragraf di bawahnya. Untuk header yang hanya berisi breadcrumbs
dan tab, kosongkan keduanya.

### Catatan untuk yang mengaudit halaman ini

Halaman ini punya hero di indeks 0, jadi **indeks `.component-example` bergeser
satu** dari urutan section. Saya sempat menyimpulkan "With Tabs tidak merender
tab" karena mengukur indeks yang salah, lalu "memperbaiki" `TabsRoot` tanpa
alasan. Perubahan itu sudah dibatalkan; komponennya benar sejak awal.

## Pagination

Navigasi halaman dengan info rentang, tombol navigasi, dan pemilih ukuran
halaman.

```svelte
<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
</script>

<Pagination {page} setPage={(p) => (page = p)} perPage={10} totalCount={100} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `page` | number | — |
| `setPage` | `(page: number) => void` | — |
| `perPage` | number | — |
| `totalCount` | number \| null | — |
| `hasNextPage` | boolean | — |
| `text` | `({ page, perPage, totalCount, pageShowingRange }) => string` | — |
| `class` | string | `''` |

`page` dan `setPage` adalah state milikmu. Komponen tidak menyimpan halaman
sendiri.

### Total tidak diketahui

Untuk API berbasis cursor, `totalCount` sering tidak tersedia. Pakai
`hasNextPage` plus `text`:

```svelte
<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let hasMore = $state(true);

  // Replace with your own fetch: load page `page`, then update `hasMore`.
  async function load(p) {
    const res = await fetch('/api/events?cursor=' + p);
    const data = await res.json();
    hasMore = data.hasMore;
  }
</script>

<Pagination
  {page}
  setPage={(p) => {
    page = p;
    load(p);
  }}
  hasNextPage={hasMore}
  text={({ page: current }) => 'Page ' + current}
/>
```

Tanpa `totalCount`, tombol First dan Last serta pemilih halaman disembunyikan.
Hanya Previous dan Next yang tersisa, karena tidak ada lompatan yang bisa
dihitung.

### API tersusun

Untuk pemilih ukuran halaman, layout kustom, atau dropdown pilih halaman, susun
sendiri dari bagian-bagiannya:

```svelte
<script>
  import { Pagination } from '@dxd/kumo';

  let page = $state(1);
  let perPage = $state(25);
</script>

<Pagination page={page} setPage={(p) => (page = p)} {perPage} totalCount={500}>
  <Pagination.Info />
  <Pagination.Separator />
  <Pagination.PageSize
    value={perPage}
    onChange={(size) => {
      perPage = size;
      page = 1;
    }}
  />
  <Pagination.Controls />
</Pagination>
```

| Bagian | Isi |
| --- | --- |
| `Pagination.Info` | Teks rentang. Menerima `render` untuk teks kustom |
| `Pagination.Separator` | Garis pemisah |
| `Pagination.PageSize` | Pemilih ukuran halaman, `value` dan `onChange` |
| `Pagination.Controls` | Tombol First/Previous/Next/Last |

Saat memakai `Pagination.Info`, `page` harus di-reset ke 1 ketika ukuran halaman
berubah. Komponen tidak melakukannya untukmu.

### Atribut data

Pagination memakai `data-slot`, bukan `data-kumo-component`. Itu mengikuti acuan
React-nya (`pagination.tsx` memakai `data-slot="pagination"`), jadi jangan
"merapikan"-nya. Selektor untuk test: `[data-slot="pagination"]`,
`[data-slot="pagination-info"]`.

### Aksesibilitas

- Info rentang ada di dalam live region `aria-live="polite"` dengan
  `aria-atomic="true"`, jadi perubahan halaman diumumkan.
- Setiap tombol navigasi punya `aria-label`: `First page`, `Previous page`,
  `Next page`, `Last page`.
- Tombol yang tidak mungkin ditekan benar-benar `disabled`, bukan sekadar
  diredupkan.

**Catatan untuk port ini:** di acuan React, hanya info bawaan `<Pagination />`
yang punya live region; `Pagination.Info` tidak. Akibatnya halaman yang memakai
API tersusun (satu-satunya jalan ke pemilih ukuran halaman dan layout kustom)
tidak mengumumkan apa pun. Di sini live region ditambahkan ke `Pagination.Info`
juga, supaya seluruh 14 demo di halaman dokumen mengumumkan.

## Popover

Panel mengambang yang menempel pada trigger, dengan panah, judul, dan deskripsi.

```svelte
<script>
  import { Button, Popover } from '@dxd/kumo';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}<Button {...props}>Open</Button>{/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup class="w-72">
        <Popover.Arrow />
        <Popover.Title>Notifications</Popover.Title>
        <Popover.Description>You are all caught up.</Popover.Description>
        <div class="mt-3">
          <Popover.Close>Close</Popover.Close>
        </div>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
```

Bagian: `Root`, `Trigger`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `Arrow`,
`Viewport`, `Content`, `Title`, `Description`, `Close`.

### Root dan Trigger

| Bagian | Prop |
| --- | --- |
| `Root` | `open` (`bind:open`), `defaultOpen`, `onOpenChange`, `modal` |
| `Trigger` | `render` (snippet), `openOnHover`, `openDelay` (default `700`) |

- Snippet `render` menerima objek dengan key `props`. Tulis
  `render({ props })` lalu spread ke elemenmu.
- `openOnHover` membuka popover saat trigger di-hover, bukan diklik.
  `openDelay` mengatur jeda dalam milidetik.
- `aria-haspopup="dialog"` dan `aria-expanded` dipasang otomatis.

### Positioner

| Prop | Nilai | Default |
| --- | --- | --- |
| `side` | `top`, `right`, `bottom`, `left` | `bottom` |
| `sideOffset` | number | `8` |
| `align` | `start`, `center`, `end` | `center` |
| `alignOffset` | number | `0` |
| `anchor` | `{ getBoundingClientRect() }` atau elemen | trigger |
| `avoidCollisions` | boolean | `true` |
| `collisionPadding` | number | `8` |
| `strategy` | `absolute`, `fixed` | `absolute` |

`anchor` adalah cara menempelkan popover ke elemen lain, bukan ke trigger. Ini
berguna saat trigger dan sasaran ada di pohon komponen berbeda, misalnya tombol
aksi di dalam baris tabel yang harus menempel ke barisnya.

```svelte
<script>
  import { Button, Popover } from '@dxd/kumo';

  // DOMRect baris tabel, diambil saat tombolnya diklik.
  let rect = $state(null);
  let open = $state(false);

  function pick(event) {
    rect = event.currentTarget.closest('tr').getBoundingClientRect();
    open = true;
  }
</script>

<Button onclick={pick}>Actions</Button>

<Popover.Root bind:open>
  <Popover.Portal>
    <Popover.Positioner side="left" anchor={{ getBoundingClientRect: () => rect }}>
      <Popover.Popup class="w-72">
        <Popover.Title>Row actions</Popover.Title>
        <Popover.Description>Anchored to the row, not to the button.</Popover.Description>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>
```

Objeknya cukup punya `getBoundingClientRect`. `DOMRect` hasil
`getBoundingClientRect()` juga boleh dibungkus begitu. Karena `Root` di sini
tidak punya `Trigger`, buka popover dengan `bind:open`.

### Popup dan Title

| Bagian | Prop |
| --- | --- |
| `Popup` | `class`, `style` |
| `Title` | `children`, `class` |
| `Description` | `children`, `class` |
| `Close` | `children`, `class` |
| `Arrow` | `class` |

- `Title` otomatis dipakai sebagai nama aksesibel popover. `Description` menjadi
  deskripsinya. Selalu pasang `Title`.
- `Popup` tidak punya lebar bawaan, jadi **beri `class` lebar** seperti `w-72`.
  Tanpa itu, popover selebar isinya dan bisa melebar keluar layar.
- `Content` adalah alias lama untuk `Popup`. Masih jalan, tapi pakai `Popup` di
  kode baru.
- `Viewport` untuk konten yang perlu scroll. Kalau judul dan panah harus tetap di
  tempat, taruh daftar yang panjang di dalam `div` ber-`overflow-y-auto` sendiri,
  bukan di `Popup`.

### Perilaku

- Escape dan klik di luar menutup popover.
- Fokus masuk ke popover saat dibuka dan kembali ke trigger saat ditutup.
- Popover di-portal ke `document.body`. Test harus query `document`, bukan
  `container`.
- Variabel CSS `--bits-floating-anchor-width`, `--bits-floating-available-width`,
  dan `--bits-floating-available-height` tersedia di dalam `Popup`.

### Kalau popover tertutup chrome aplikasi

Popup ter-portal dengan `position: absolute` dan `z-index: auto`. Kalau app-mu
punya topbar atau sidebar dengan `z-index` tinggi (di dokumen ini 85–90), popover
yang menimpanya akan tergambar **di bawah** chrome itu dan tidak bisa diklik sama
sekali. Naikkan lapisan portal dari sisi app:

```css
body > div[style*='--bits-floating-transform-origin'] {
  z-index: 95 !important;
}
```

`!important` wajib: bits-ui menulis `z-index: auto` di atribut `style` yang sama,
dan inline style mengalahkan aturan biasa.

## Radio

Sekumpulan pilihan yang saling eksklusif, dalam `<fieldset>` ber-`<legend>`.

```svelte
<script>
  import { Radio } from '@dxd/kumo';

  let plan = $state('pro');
</script>

<Radio.Group legend="Choose a plan" value={plan} onValueChange={(v) => (plan = v)}>
  <Radio.Item label="Free" value="free" />
  <Radio.Item label="Pro" value="pro" />
</Radio.Group>
```

### Radio.Group

| Prop | Nilai | Default |
| --- | --- | --- |
| `legend` | string | — |
| `orientation` | `vertical`, `horizontal` | `vertical` |
| `appearance` | `default`, `card`, `segmented` | `default` |
| `description` | string | — |
| `error` | string | — |
| `value` | any | — |
| `defaultValue` | any | — |
| `onValueChange` | `(value) => void` | — |
| `controlPosition` | `start`, `end` | per appearance |
| `size` | `sm`, `base`, `lg` | `base` |
| `disabled` | boolean | `false` |
| `name` | string | — |
| `class` | string | `''` |

**Pakai `value` + `onValueChange` untuk mengontrol, bukan `bind:value`.** Kalau
`value` diisi, grup berada dalam mode terkontrol: klik hanya memanggil
`onValueChange`, dan tampilan tetap mengikuti `value` sampai kamu menulisnya
balik. Menulis `bind:value={x}` dengan `x` sudah berisi nilai akan membuat klik
tidak mengubah apa pun. `bind:value` hanya bekerja kalau `value` dibiarkan
kosong (mode tak terkontrol).

### Tiga appearance

| `appearance` | Tampilan |
| --- | --- |
| `default` | Radio bulat biasa, item bertumpuk atau sebaris |
| `card` | Tiap opsi jadi baris kartu yang bisa diklik, dipisah garis |
| `segmented` | Kontrol ringkas satu baris dengan satu ring bersama, seperti tab |

- `default` + `orientation="horizontal"` menyusun sebaris dan **membungkus**
  kalau tidak muat.
- `segmented` **tidak membungkus, tidak mengecil, tidak memotong** labelnya.
  Kalau label panjang atau kontainernya sempit, pakai `default`.
- `card` + `orientation="horizontal"` menyusun dua kolom di dalam satu kartu.
- Appearance hanya mengubah tampilan; nilainya tetap sama.

### Legend dan aksesibilitas

- Grup dirender sebagai `<fieldset>` dengan `<legend>`, dan nama fieldset
  dipasang lewat `aria-labelledby` — baik dari prop `legend` maupun dari
  `<Radio.Legend>` sebagai child. Tanpa ini fieldset tidak punya nama aksesibel.
- `description` dan `error` dihubungkan ke fieldset lewat `aria-describedby`.
  Kalau keduanya ada, `error` yang dipakai.
- Keyboard: panah atas/bawah memindahkan pilihan. Hanya item terpilih yang
  punya `tabindex="0"`, sisanya `-1`.

### Radio.Legend

```svelte
<script>
  import { Radio } from '@dxd/kumo';

  let prefs = $state('email');
</script>

<Radio.Group value={prefs} onValueChange={(v) => (prefs = v)}>
  <Radio.Legend class="sr-only">Notification preference</Radio.Legend>
  <Radio.Item label="Email" value="email" />
  <Radio.Item label="SMS" value="sms" />
</Radio.Group>
```

Untuk legend dengan gaya sendiri. `class="sr-only"` menyembunyikannya secara
visual tapi tetap terbaca screen reader. Ia selalu dirender **di luar** permukaan
segmented.

### Radio.Item

| Prop | Nilai | Default |
| --- | --- | --- |
| `value` | any | — (**wajib**) |
| `label` | string atau snippet | — |
| `description` | string | — |
| `variant` | `default`, `error` | `default` |
| `appearance` | mewarisi grup | — |
| `size` | mewarisi grup | — |
| `disabled` | boolean | `false` |
| `class` | string | `''` |

`description` hanya tampil pada `appearance="card"`.

### Nilai bertipe

`value` menyimpan tipe apa pun yang kamu berikan. Memberi angka pada
`Radio.Item` dan `Radio.Group` mengembalikan angka dari `onValueChange`, bukan
string, jadi tidak perlu di-parse:

```svelte
<script>
  import { Radio } from '@dxd/kumo';

  let size = $state(10);
</script>

<Radio.Group legend="Items per page" value={size} onValueChange={(v) => (size = v)}>
  <Radio.Item label="10" value={10} />
  <Radio.Item label="25" value={25} />
  <Radio.Item label="50" value={50} />
</Radio.Group>
```

Acuan React memerlukan type parameter TypeScript untuk ini; Svelte tidak punya
generics, dan komponennya mengembalikan nilai aslinya.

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

## ResourceList

Layout halaman daftar resource: judul, deskripsi, ikon, konten utama, dan sidebar
untuk panduan pemakaian.

```svelte
<script>
  import { ResourceList, Surface } from '@dxd/kumo';
</script>

{#snippet body()}
  <Surface class="p-6">
    <p>Daftar resource ada di sini.</p>
  </Surface>
{/snippet}

<ResourceList
  title="KV Namespaces"
  description="Store key-value data globally with low-latency access"
>
  {@render body()}
</ResourceList>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `title` | string | — |
| `description` | string | — |
| `icon` | snippet | — |
| `usage` | snippet | — |
| `additionalContent` | snippet | — |
| `children` | snippet (konten utama) | — |
| `class` | string | `''` |

**`ResourceList` adalah block.** Seperti `PageHeader`, ia sudah ikut di dalam
`@dxd/kumo`, tidak ada langkah CLI. Sumbernya di
`src/lib/custom/ResourceList.svelte`.

```js
import { ResourceList } from '@dxd/kumo';
import { ResourceList } from '@dxd/kumo/components/resource-list';
```

### Sidebar

`usage` dan `additionalContent` mengisi sidebar kanan selebar 380px yang
`sticky` mulai breakpoint `xl`:

```svelte
<script>
  import { ResourceList, Surface } from '@dxd/kumo';
</script>

{#snippet usage()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Quick Start</h3>
    <p>Buat namespace pertamamu.</p>
  </Surface>
{/snippet}

{#snippet extra()}
  <Surface class="p-4">
    <h3 class="mb-2 font-semibold">Learn More</h3>
    <p>Baca dokumentasinya.</p>
  </Surface>
{/snippet}

<ResourceList title="API Keys" description="Manage keys" {usage} additionalContent={extra}>
  <p>Konten utama</p>
</ResourceList>
```

`additionalContent` dirender **dua kali** di markup: satu di dalam
`hidden xl:block` untuk sidebar, satu di dalam `xl:hidden` untuk tampilan di
bawah konten saat layar sempit. Hanya satu yang masuk accessibility tree di
viewport mana pun, karena `hidden` adalah `display: none`. Acuan React-nya sama.
**Jangan hapus salah satunya** — yang satu untuk desktop, yang satu untuk mobile.

### Tata letak

- Root memakai `min-h-screen`, jadi blok ini mengisi tinggi viewport.
- Kontainer dalam dibatasi `max-w-[1400px]`.
- Sidebar `xl:w-[380px]`, `sticky` pada `top-22`.
- Di bawah `xl`, sidebar pindah ke atas konten (`flex-col-reverse`).

### Catatan untuk yang mengaudit halaman ini

Preview di halaman dokumen **bukan blok aslinya**. Semua demo memakai
`ResourceListDemo.svelte`, replika ringkas setinggi 400px dengan
`xl:grid-cols-[1fr_2fr]`. Acuan React-nya juga begitu, dan file demo-nya memang
mengatakan "simplified inline version". Konsekuensinya: snippet yang kamu tempel
akan menghasilkan blok yang lebih tinggi dan sidebar yang lebih sempit daripada
preview. Halaman dokumen sekarang menyebutkan itu secara eksplisit.

Untuk menguji blok aslinya, render `ResourceList` langsung, jangan lewat
`ResourceListDemo`.

Blok ini tidak punya `data-kumo-component`, sama seperti acuan React-nya. Jangan
menambahkannya.

## SensitiveInput

Input untuk nilai rahasia: tersamar default, bisa dibuka, dan bisa disalin.

```svelte
<script>
  import { SensitiveInput } from '@dxd/kumo';
</script>

<SensitiveInput label="Secret" defaultValue="my-secret-key" />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string atau snippet | — |
| `description` | string atau snippet | — |
| `error` | string atau `{ message, match }` | — |
| `labelTooltip` | string | — |
| `value` | string | — |
| `defaultValue` | string | — |
| `onValueChange` | `(value) => void` | — |
| `onChange` | `(event) => void` | — |
| `onCopy` | `(value) => void` | — |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `variant` | `default`, `error` | `default` |
| `disabled` | boolean | `false` |
| `readOnly` | boolean | `false` |
| `autoComplete` | string | — |
| `id` | string | dibuat otomatis |
| `class` | string | `''` |

### Tersamar dan terbuka

Saat ada nilainya, komponen merender dua lapis:

- `<input type="password">` yang `aria-hidden="true"` dan `tabindex="-1"`, jadi
  tidak dijangkau screen reader maupun Tab.
- Wrapper `role="button"` dengan `aria-label="<label>, masked."` dan
  `tabindex="0"` yang menjadi target klik dan keyboard.

**Klik di mana pun pada nilai** atau tekan **Enter** untuk membuka. Setelah
terbuka, `aria-hidden` hilang, `tabindex` input menjadi `0`, dan wrapper-nya
hilang — fokus dan nama aksesibel pindah ke input sebenarnya. Klik
**Hide value** untuk menyamarkan lagi.

Saat tersamar, input-nya `readOnly`. Itu cara menegakkan masker, bukan bug:
`readOnly={readOnly || isMaskedWithValue}` sama seperti acuan.

### Aksesibilitas

- `aria-describedby` pada wrapper menunjuk ke instruksi "Click or press Enter to
  reveal." plus satu live region.
- Live region (`aria-live="polite"`) mengumumkan status: **Value hidden** saat
  tersamar, **Copied to clipboard** setelah menyalin.
- `description` dan `error` dihubungkan ke `<input>` lewat `aria-describedby`.
  Kalau keduanya ada, `error` yang dipakai.
- `aria-label` pada wrapper memakai label yang terlihat, ditambah kata
  ", masked.".

### Tombol Reveal dan Copy

Keduanya `pointer-events-none opacity-0` sampai kontainer di-hover atau
di-fokus. **Itu disengaja:** klik di mana pun pada nilai harus membuka nilainya,
jadi tombol tidak boleh menelan klik pertama. Konsekuensinya, skrip otomasi yang
langsung mengklik tombol akan menggantung — klik kontainernya dulu, atau hover.

### Ukuran dan keadaan

- `size` mengatur tinggi wrapper (20/26/36/40px) dan lebar ruang ikon di kanan.
- `variant="error"` memberi ring merah; biasanya tidak perlu diisi sendiri
  karena `error` sudah menyalakannya.
- `disabled` menonaktifkan input dan membuat wrapper tidak bisa difokus.
- `readOnly` menyembunyikan tombol Copy dan mencegah pengeditan.

## Sidebar

Panel navigasi dengan expand/collapse, resize, sheet mobile, dan transisi antar
permukaan navigasi.

```svelte
<script>
  import { Icon, Sidebar } from '@dxd/kumo';
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}

<Sidebar.Provider>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>
      <Sidebar.Trigger />
    </Sidebar.Footer>
  </Sidebar>
  <main class="flex-1">Content</main>
</Sidebar.Provider>
```

Bagian: `Provider`, `Sidebar`, `Header`, `Content`, `Group`, `GroupLabel`,
`Menu`, `MenuButton`, `MenuItem`, `MenuSub`, `MenuSubButton`, `MenuChevron`,
`Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`, `Separator`,
`Footer`, `Trigger`, `Close`, `ResizeHandle`, `Loading`, `SlidingViews`,
`SlidingView`.

### Provider

| Prop | Nilai | Default |
| --- | --- | --- |
| `defaultOpen` | boolean | `true` |
| `open` | boolean (`bind:open`) | — |
| `onOpenChange` | `(open) => void` | — |
| `onOpenChangeComplete` | `(open) => void` | — |
| `side` | `left`, `right` | `left` |
| `variant` | `sidebar`, `floating`, `inset` | `sidebar` |
| `collapsible` | `icon`, `offcanvas`, `none` | `icon` |
| `resizable` | boolean | `false` |
| `defaultWidth` | number (px) | `260` |
| `minWidth` / `maxWidth` | number (px) | `200` / `480` |
| `peekable` | boolean | `false` |
| `contained` | boolean | `false` |
| `mobileBreakpoint` | number (px) | `768` |
| `fullScreenOnMobile` | boolean | `false` |
| `class` | string | `''` |

- `onOpenChange` jalan setiap kali state berubah. `onOpenChangeComplete` jalan
  setelah transisi benar-benar selesai, jadi pakai yang ini kalau perlu mengukur
  layout atau men-scroll isi yang baru terbuka. Ia juga tetap jalan saat
  `prefers-reduced-motion` mematikan animasinya.
- `contained` membuat sidebar memakai `absolute` di dalam parent, bukan `fixed`
  ke viewport. Wajib kalau sidebar-nya bukan shell satu halaman penuh.
- `collapsible="icon"` menyisakan rail ikon 57px saat tertutup.
  `"offcanvas"` menyembunyikan seluruhnya. `"none"` selalu terbuka.
- `side="right"` menempelkan sidebar ke tepi kanan.
- `peekable` membuat rail yang tertutup terbuka sementara saat di-hover, dan
  `state` menjadi `"peeking"` selama itu. Rail-nya sendiri tetap selebar ikon;
  panelnya yang meluas.
- `resizable` menyalakan drag-to-resize. Tarik melewati `minWidth` untuk
  menutup otomatis.

### Lebar dan state

- Lebar ditulis ke CSS variable `--sidebar-width` pada wrapper, jadi isi di
  dalamnya bisa memakainya.
- Atribut `data-state` bernilai `expanded`, `collapsed`, atau `peeking`.
  `data-collapsible` dan `data-side` ikut terpasang. Pakai itu untuk styling
  kondisional, bukan menebak dari lebar.

### Menu

| Bagian | Prop |
| --- | --- |
| `MenuButton` | `icon` (snippet), `active`, `tooltip`, `itemId`, `href` |
| `MenuSubButton` | `active`, `href` |
| `MenuItem` | `itemId` |
| `GroupLabel` | `children` |

- `MenuButton` merender `<a>` kalau diberi `href`, `<button>` kalau tidak.
- `tooltip` menampilkan keterangan saat sidebar dalam mode ikon.
- `itemId` adalah anchor untuk `scrollToItem`.

### Trigger, Close, dan Loading

- `<Sidebar.Trigger />` men-toggle buka/tutup, dengan `aria-label`
  "Collapse sidebar" / "Expand sidebar".
- `<Sidebar.Close />` menutup, untuk dipasang di header sheet mobile.
- `<Sidebar.Loading />` menggantikan nav selama route atau permission belum
  siap. Ia `role="status"` dengan `aria-label="Loading"` dan berisi baris
  skeleton berbentuk nav.

### Sliding Views

```svelte
<script>
  import { Icon, Sidebar } from '@dxd/kumo';

  let surface = $state('account');
</script>

{#snippet houseIcon()}<Icon name="house" size={16} />{/snippet}
{#snippet gearIcon()}<Icon name="gear" size={16} />{/snippet}
{#snippet globeIcon()}<Icon name="globe" size={16} />{/snippet}

<Sidebar.Provider contained defaultOpen>
  <Sidebar>
    <Sidebar.SlidingViews activeKey={surface}>
      <Sidebar.SlidingView value="account">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Account</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={houseIcon} active>Home</Sidebar.MenuButton>
              <Sidebar.MenuButton icon={gearIcon} onclick={() => (surface = 'zone')}>
                Zone settings
              </Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.SlidingView>
      <Sidebar.SlidingView value="zone">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Zone</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={globeIcon} active>example.com</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.SlidingView>
    </Sidebar.SlidingViews>
  </Sidebar>
</Sidebar.Provider>
```

View yang tidak aktif diberi `inert` dan `aria-hidden="true"`, dan transisinya
horizontal. Ganti `surface` untuk berpindah view.

### Scroll ke item

```svelte
<script>
  import { Sidebar } from '@dxd/kumo';
</script>

<Sidebar.Provider>
  <Sidebar>
    <Sidebar.Content>
      <Sidebar.Menu>
        <Sidebar.MenuButton itemId="zero-trust" href="/zt">Zero Trust</Sidebar.MenuButton>
      </Sidebar.Menu>
    </Sidebar.Content>
  </Sidebar>
</Sidebar.Provider>
```

```js
const sidebar = useSidebar();
sidebar.scrollToItem('zero-trust', { align: 'center', behavior: 'smooth' });
```

`align`: `start`, `center`, `end`, atau `auto` (default, tidak melakukan apa-apa
kalau item sudah terlihat). `behavior` default `auto` (instan). Menghormati
`prefers-reduced-motion`.

**`useSidebar()` harus dipanggil di komponen turunan `Sidebar.Provider`, bukan
di file yang sama dengan provider-nya.** Svelte membaca context saat komponen
diinisialisasi, jadi memanggilnya di file yang sama akan melempar
`useSidebar must be used within a Sidebar.Provider`. Kalau butuh tombol yang
memanggil `scrollToItem`, jadikan komponen terpisah.

### Mobile

Di bawah `mobileBreakpoint`, sidebar menjadi sheet: `<nav aria-label="Navigation">`
yang meluncur masuk, plus backdrop yang memudar. Escape dan klik backdrop
menutupnya. `fullScreenOnMobile` membuatnya selebar layar dan menghilangkan
backdrop; pasangkan dengan `<Sidebar.Close />` di header.

## SkeletonLine

Placeholder shimmer untuk konten yang sedang dimuat.

```svelte
<script>
  import { SkeletonLine } from '@dxd/kumo';
</script>

<SkeletonLine />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `minWidth` | number (persen) | `30` |
| `maxWidth` | number (persen) | `100` |
| `minDuration` | number (detik) | `1.3` |
| `maxDuration` | number (detik) | `1.7` |
| `minDelay` | number (detik) | `0` |
| `maxDelay` | number (detik) | `0.5` |
| `blockHeight` | string atau number | — |
| `class` | string | `''` |

**Tidak ada prop `variant`.** Lebar, durasi, dan delay diacak sendiri; tidak ada
varian tampilan yang bisa dipilih.

### Lebar acak

Tiap mount, lebarnya diacak di antara `minWidth` dan `maxWidth` (persen). Ini
yang membuat deretan skeleton terlihat natural, bukan seperti blok seragam.

```svelte
<script>
  import { SkeletonLine } from '@dxd/kumo';
</script>

<SkeletonLine minWidth={80} maxWidth={100} />
<SkeletonLine minWidth={60} maxWidth={80} />
<SkeletonLine minWidth={40} maxWidth={60} />
```

Kalau butuh lebar tetap, set `minWidth` dan `maxWidth` ke angka yang sama.

Durasi shimmer diacak di antara `minDuration` dan `maxDuration`, delay di antara
`minDelay` dan `maxDelay`. Delay acak membuat beberapa baris tidak berkilau
serempak.

### Tinggi

Default-nya `0.5rem`. Ubah lewat utility Tailwind di `class`:

```svelte
<script>
  import { SkeletonLine } from '@dxd/kumo';
</script>

<SkeletonLine class="h-2" />
<SkeletonLine class="h-4" />
<SkeletonLine class="h-8" />
```

Ini bekerja karena aturan dasar `.skeleton-line` ada di `@layer base`, jadi
utility `h-*` menang.

### blockHeight

Membungkus baris dengan kotak setinggi nilai itu, dan barisnya ditengahkan
vertikal. Berguna saat skeleton menggantikan konten yang tingginya sudah
diketahui, supaya layout tidak melompat.

```svelte
<script>
  import { SkeletonLine } from '@dxd/kumo';
</script>

<SkeletonLine blockHeight={48} />
<SkeletonLine blockHeight="3rem" />
```

### Aksesibilitas

Barisnya `div` kosong tanpa `role` dan tanpa `aria-hidden`, jadi screen reader
melewatinya. Jangan menambahkan teks atau role ke skeleton; beri tahu status
memuat lewat elemen lain (`role="status"` atau live region).

## Slider

Slider satu nilai atau rentang, dengan badge nilai di bawah tiap thumb.

```svelte
<script>
  import { Slider } from '@dxd/kumo';
</script>

<Slider label="Volume" min={0} max={100} defaultValue={40} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string | — |
| `aria-label` | string | jatuh ke `label`, lalu `'Slider'` |
| `value` | number atau number[] | — |
| `defaultValue` | number atau number[] | `0` |
| `onValueChange` | `(value) => void` | — |
| `min` / `max` | number | `0` / `100` |
| `step` | number | `1` |
| `format` | objek `Intl.NumberFormat` atau fungsi | — |
| `size` | `sm`, `base` | `base` |
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `thumbPositioning` | `auto`, `contain`, `exact` | `auto` |
| `disabled` | boolean | `false` |
| `class` | string | `''` |

### Satu nilai vs rentang

Bentuk `defaultValue` menentukan jumlah thumb: angka menghasilkan satu thumb,
array menghasilkan satu thumb per elemen.

```svelte
<Slider label="Price range" defaultValue={[25, 75]} />
```

### Nama aksesibel

Elemen yang ber-`role="slider"` adalah **thumb**-nya, jadi nama harus sampai ke
sana. Komponen ini memasangnya sendiri di tiap thumb:

- `aria-label` kalau diberikan,
- kalau tidak, `label`,
- kalau tidak ada keduanya, `'Slider'`.

Tanpa `label` yang terlihat, berikan `aria-label` supaya jelas apa yang diatur.

### Nilai yang dibacakan

`aria-valuetext` diisi hasil `format`, jadi yang diumumkan screen reader sama
dengan yang tampil di badge. Tanpa `format`, nilainya mentah.

```svelte
<Slider
  label="Sampling rate"
  min={0}
  max={1}
  step={0.05}
  defaultValue={0.25}
  format={{ style: 'percent' }}
/>
```

Contoh di atas menampilkan `25%`, dengan label min `0%` dan max `100%`.

**Nilai diformat apa adanya, tidak dibagi 100.** `Intl` dengan
`style: 'percent'` memang memakan fraksi 0-1, jadi pakai skala 0-1 untuk
persen. Ini sama seperti acuan. `format` juga menerima fungsi:

```svelte
<Slider label="Suhu" defaultValue={20} format={(v) => `${v} derajat`} />
```

### Keyboard

- Panah kiri/kanan (atau atas/bawah) menggeser satu `step`.
- `Home` ke `min`, `End` ke `max`.
- `Page Up` / `Page Down` melompat lebih jauh.
- Pada rentang, tiap thumb bergerak sendiri dan tidak melewati thumb lainnya.

### Ukuran dan keadaan

- `size="sm"` untuk layout padat: thumb 18px, `base` 26px.
- `disabled` memberi `aria-disabled="true"` dan `tabindex="-1"` pada thumb.
- Badge nilai dan label min/max diberi `aria-hidden`, karena thumb sudah
  mengumumkan nilainya sendiri.

## Surface

Kartu satu lapis. **Deprecated** — pakai `LayerCard` untuk kode baru.

```svelte
<script>
  import { Surface } from '@dxd/kumo';
</script>

<Surface class="rounded-lg p-4">Card content</Surface>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `color` | `primary`, `secondary` | `primary` |
| `render` | snippet | — |
| `children` | snippet | — |
| `class` | string | `''` |

`Surface` adalah pembungkus kompatibilitas di atas `LayerCard`. Ia menambahkan
`data-deprecated="surface"` dan `data-surface-color` ke root-nya, jadi status
deprecasinya bisa dideteksi dari DOM.

### `color` tidak mengubah warna

**`primary` dan `secondary` tampil identik.** Keduanya memetakan ke class string
kosong di `surface-variants.js`, dan acuan React-nya sama
(`classes: ""` untuk keduanya). Tidak ada CSS yang menargetkan
`[data-surface-color]`. Jangan andalkan `color` untuk mengubah latar.

Kalau kamu butuh variasi latar, beri `class` sendiri, misalnya
`class="bg-kumo-tint"`.

### `class` menang atas bawaan

Wrapper memaksa `rounded-none`, tapi `class` dari pemanggil di-merge setelahnya
oleh `cn`, jadi `class="rounded-lg p-4"` benar-benar menghasilkan radius 8px dan
padding 16px.

### `render`

Mengganti elemen root. Anaknya tetap dirender sekali, di dalam elemen baru itu:

```svelte
<Surface render={sectionSnippet} class="rounded-lg p-6">
  Section content
</Surface>

{#snippet sectionSnippet({ className })}
  <section class={className}>Section content</section>
{/snippet}
```

Hasilnya satu `<section>` dengan class milik Surface.

### Migrasi

```svelte
<script>
  // Sebelum
  import { Surface } from '@dxd/kumo';
  // Sesudah
  import { LayerCard } from '@dxd/kumo';
</script>

<Surface class="rounded-lg p-4">Card content</Surface>

<LayerCard class="rounded-lg p-4">Card content</LayerCard>
```

## Switch

Sakelar nyala/mati. Untuk satu opsi boolean, bukan sekumpulan pilihan (itu
`Radio`).

```svelte
<script>
  import { Switch } from '@dxd/kumo';

  let aktif = $state(false);
</script>

<Switch label="Notifications" bind:checked={aktif} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string atau snippet | — |
| `checked` | boolean (`bind:checked`) | `false` |
| `variant` | `default`, `neutral` | `default` |
| `size` | `sm`, `base`, `lg` | `base` |
| `disabled` | boolean | `false` |
| `required` | boolean | `false` |
| `controlFirst` | boolean | `true` |
| `transitioning` | boolean | — |
| `labelTooltip` | string | — |
| `id` | string | dibuat otomatis |
| `onCheckedChange` | `(checked) => void` | — |
| `class` | string | `''` |

- Elemennya `<button role="switch">` dengan `aria-checked`, bukan
  `<input type="checkbox">`.
- `variant="default"` memakai warna brand saat menyala. `variant="neutral"`
  memakai abu-abu, untuk sakelar yang tidak perlu menonjol.
- Tinggi track: `sm` 16px, `base` 18px, `lg` 20px.
- Dengan `label`, komponen membungkus dirinya dengan `Field`: `<label for>`
  menjadi saudara kontrol, dan kontrolnya juga diberi `aria-label`.
- `id` diteruskan ke tombol dan ke `for` labelnya, jadi bisa dipakai untuk
  menaruh label di tempat lain.

### Switch.Group

```svelte
<script>
  import { Switch } from '@dxd/kumo';
</script>

<Switch.Group legend="Notification settings">
  <Switch.Item label="Email notifications" />
  <Switch.Item label="SMS notifications" />
</Switch.Group>
```

| Prop `Group` | Nilai | Default |
| --- | --- | --- |
| `legend` | string | — |
| `description` | string | — |
| `error` | string | — |
| `disabled` | boolean | `false` |
| `controlFirst` | boolean | `true` |
| `class` | string | `''` |

- Grup dirender sebagai `<fieldset>`.
- **Nama grup** dipasang lewat `aria-labelledby`, baik dari prop `legend`
  maupun dari `<Switch.Legend>` sebagai child.
- **`error` dan `description` terhubung lewat `aria-describedby`**, jadi
  dibacakan screen reader. Kalau keduanya ada, `error` yang dipakai.
- `disabled` pada grup menonaktifkan seluruh isinya.

### Switch.Legend

```svelte
<script>
  import { Switch } from '@dxd/kumo';
</script>

<Switch.Group>
  <Switch.Legend class="sr-only">Notification settings</Switch.Legend>
  <Switch.Item label="Email notifications" />
  <Switch.Item label="SMS notifications" />
</Switch.Group>
```

Untuk legend dengan gaya sendiri. `class="sr-only"` menyembunyikannya secara
visual tapi tetap terbaca screen reader.

**Catatan teknis yang penting kalau kamu mengubah komponen ini:** `Switch.Legend`
dirender di dalam kontainer item, jadi `<legend>`-nya adalah cucu `<fieldset>`,
bukan anak langsung. HTML hanya menganggap `<legend>` sebagai caption fieldset
kalau ia anak langsung. Karena itu legend mendaftarkan `id`-nya ke grup dan
fieldset menunjuk lewat `aria-labelledby`. Kalau `aria-labelledby` dihapus, grup
kehilangan namanya tanpa error apa pun.

### Switch.Item

Sama seperti `Switch` (label, variant, size, checked, disabled), tapi untuk
dipakai di dalam `Switch.Group`. Ia mewarisi `controlFirst` dari grup.

## TagInput

Input yang menampung banyak nilai sebagai chip.

```svelte
<script>
  import { TagInput } from '@dxd/kumo';
</script>

<TagInput
  label="Labels"
  defaultValue={['frontend', 'priority']}
  placeholder="Add a label"
/>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `value` | string[] | — |
| `defaultValue` | string[] | `[]` |
| `onValueChange` | `(value: string[]) => void` | — |
| `validateValue` | `(value, acceptedValues) => boolean` | — |
| `maxValues` | number | — |
| `labels` | `TagInputLabels` | — |
| `label` | string atau snippet | — |
| `description` | string atau snippet | — |
| `error` | string atau `{ message, match }` | — |
| `name` | string | — |
| `readOnly` | boolean | `false` |
| `disabled` | boolean | `false` |
| `required` | boolean | `false` |
| `placeholder` | string | — |
| `id` | string | dibuat otomatis |
| `class` | string | `''` |

### Membuat dan menghapus tag

- **Enter**, **koma**, atau **Tab** membuat tag dari isi input.
- **Blur** juga menyimpan isi input yang belum di-commit. Jadi mengklik tombol
  submit ikut menyertakan teks yang masih diketik.
- **Backspace** saat input kosong menghapus tag terakhir.
- Menempel teks berisi koma atau baris baru dipecah jadi beberapa tag sekaligus.
- Nilai duplikat diabaikan.
- `maxValues` membatasi jumlah tag; tag berikutnya ditolak.

### Form

Set `name` supaya tiap tag dikirim sebagai nilai form terpisah, sehingga
`FormData.getAll(name)` mengembalikan semuanya. `required` terpenuhi begitu ada
satu tag.

### Read-only dan disabled

- `readOnly` menampilkan tag dan menjaga input tetap bisa difokus, tapi tag tidak
  bisa ditambah atau dihapus. Seperti input read-only native, ia dilewati
  validasi form meski `required` diisi.
- `disabled` menonaktifkan seluruh kontrol dan tidak mengirim tag ke form.

### Aksesibilitas

- Input punya nama aksesibel dari `label`, atau dari `labels.input` kalau tidak
  ada label.
- `description` dan `error` dihubungkan ke input lewat `aria-describedby`, dan
  `error` memberi `aria-invalid="true"`.
- Tiap tombol hapus ber-`aria-label` hasil `labels.removeValue(nilai)`, misalnya
  "Remove frontend".

### Menerjemahkan teks bawaan

```svelte
<TagInput
  label="Etiquetas"
  labels={{
    input: 'Agregar etiqueta',
    removeValue: (v) => `Eliminar ${v}`,
    invalidValue: (v) => `${v} no es valido.`,
    maxValuesReached: (max) => `Maximo de ${max} etiquetas.`,
  }}
/>
```

`labels` mengganti semua teks yang dibuat komponen: nama input cadangan, aksi
hapus, pesan nilai tidak valid, dan pesan batas maksimum.

## Table

Tabel semantik dengan header, body, sel, checkbox baris, kolom sticky, dan
handle resize.

```svelte
<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Hello', from: 'a@example.com' },
    { id: '2', subject: 'World', from: 'b@example.com' },
  ];
</script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row>
        <Table.Cell>{row.subject}</Table.Cell>
        <Table.Cell>{row.from}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>
```

### Bagian-bagiannya

| Bagian | Isi |
| --- | --- |
| `Table` | Root `<table>` |
| `Table.Header` | `<thead>` |
| `Table.Body` | `<tbody>` |
| `Table.Row` | `<tr>` |
| `Table.Head` | `<th>` |
| `Table.Cell` | `<td>` |
| `Table.CheckHead` | `<th>` berisi checkbox select-all |
| `Table.CheckCell` | `<td>` berisi checkbox baris |
| `Table.ResizeHandle` | Tombol `aria-label="Resize column"` untuk resize kolom |

### Memilih baris

`Table.CheckHead` dan `Table.CheckCell` menerima `checked`, `indeterminate`, dan
`onCheckedChange`. Kamu yang memegang state-nya.

```svelte
<script>
  import { Table } from '@dxd/kumo';

  const rows = [
    { id: '1', subject: 'Hello' },
    { id: '2', subject: 'World' },
  ];
  let selected = $state(new Set());

  function toggleRow(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selected = next;
  }

  function toggleAll() {
    selected = selected.size === rows.length ? new Set() : new Set(rows.map((r) => r.id));
  }
</script>

<Table>
  <Table.Header>
    <Table.Row>
      <Table.CheckHead
        checked={selected.size === rows.length}
        indeterminate={selected.size > 0 && selected.size < rows.length}
        onCheckedChange={toggleAll}
        aria-label="Select all rows"
      />
      <Table.Head>Subject</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as row (row.id)}
      <Table.Row variant={selected.has(row.id) ? 'selected' : 'default'}>
        <Table.CheckCell
          checked={selected.has(row.id)}
          onCheckedChange={() => toggleRow(row.id)}
          aria-label="Select {row.subject}"
        />
        <Table.Cell>{row.subject}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>
```

`variant="selected"` pada `Table.Row` memberi latar `bg-kumo-tint`. Itu cara
menandai baris terpilih; tidak ada `aria-selected` otomatis.

`onValueChange` masih diterima tapi **deprecated**. Pakai `onCheckedChange`.

### Layout tetap dan ukuran kolom

```svelte
<script>
  import { Table } from '@dxd/kumo';
</script>

<Table layout="fixed">
  <colgroup>
    <col />
    <col class="w-[150px]" />
    <col class="w-[150px]" />
  </colgroup>
  <Table.Header>
    <Table.Row>
      <Table.Head>Subject</Table.Head>
      <Table.Head>From</Table.Head>
      <Table.Head>Date</Table.Head>
    </Table.Row>
  </Table.Header>
</Table>
```

`layout="fixed"` menerapkan `table-fixed`, lalu `<colgroup>` menentukan lebarnya.

### Kolom sticky

Beri `class` sticky pada `Table.Head` dan `Table.Cell` di kolom yang sama. Untuk
kombinasi layout tetap plus kolom sticky, kedua teknik digabung.

### Aksesibilitas

- Markup-nya `<table>`, `<thead>`, `<tbody>`, `<th>`, `<td>` asli, jadi navigasi
  screen reader bekerja normal.
- **Selalu beri `aria-label` pada `Table.CheckHead` dan `Table.CheckCell`.**
  Tanpa itu checkbox-nya tidak punya nama.
- `Tab` memindah fokus antar kontrol; checkbox merespons `Space`.

### Integrasi TanStack Table

Untuk sorting, filtering, dan resize kolom, pakai
[TanStack Table](https://tanstack.com/table). Di Svelte, binding-nya
`@tanstack/svelte-table`:

```js
npm install @tanstack/svelte-table
```

```js
// Requires: npm install @tanstack/svelte-table
// Not a pasteable standalone: the package is not a dependency of @dxd/kumo,
// so this is documented integration code. Shown as one listing on purpose —
// a separate ```svelte block would be rendered by the docs tests, and the
// import cannot resolve here.
import { Table } from '@dxd/kumo';
import { createSvelteTable, getCoreRowModel, FlexRender } from '@tanstack/svelte-table';

// ---- script ----
let { data, columns } = $props();

const table = createSvelteTable({
  get data() { return data; },
  get columns() { return columns; },
  getCoreRowModel: getCoreRowModel(),
  columnResizeMode: 'onChange',
});

// ---- markup ----
// <Table layout="fixed">
//   <Table.Header>
//     {#each $table.getHeaderGroups() as headerGroup (headerGroup.id)}
//       <Table.Row>
//         {#each headerGroup.headers as header (header.id)}
//           <Table.Head>
//             <FlexRender content={header.column.columnDef.header} context={header.getContext()} />
//             <Table.ResizeHandle onmousedown={header.getResizeHandler()} />
//           </Table.Head>
//         {/each}
//       </Table.Row>
//     {/each}
//   </Table.Header>
//   <Table.Body>
//     {#each $table.getRowModel().rows as row (row.id)}
//       <Table.Row>
//         {#each row.getVisibleCells() as cell (cell.id)}
//           <Table.Cell>
//             <FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
//           </Table.Cell>
//         {/each}
//       </Table.Row>
//     {/each}
//   </Table.Body>
// </Table>
```

**Contoh di halaman dokumen ditulis untuk Svelte, bukan React.** Acuan aslinya
memakai `useReactTable` dan JSX; itu tidak bisa dipakai di paket ini.

### Catatan untuk penulis dokumen

Snippet yang mengimpor paket di luar `svelte` dan `@dxd/kumo` **tidak bisa
diverifikasi** oleh `tests/snippet-verify.test.js`, karena paketnya tidak
terpasang di repo ini. Verifier melaporkannya terpisah sebagai "skipped as
third-party integration" alih-alih diam-diam meloloskannya. Kalau kamu menambah
snippet semacam itu, pastikan ia tetap valid dan sebutkan paket yang perlu
dipasang.

Jangan memberi `lang="tsx"` pada blok yang isinya Svelte (`<script>`, `$state`).
Panel kodenya akan menyorot sintaks yang salah.

## TableOfContents

Daftar navigasi "on this page" dengan penanda item aktif.

```svelte
<script>
  import { TableOfContents } from '@dxd/kumo';
</script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    <TableOfContents.Item href="#usage">Usage</TableOfContents.Item>
    <TableOfContents.Item href="#api">API</TableOfContents.Item>
  </TableOfContents.List>
</TableOfContents>
```

Bagian: `TableOfContents`, `.Title`, `.List`, `.Item`, `.Group`.

Komponen ini **murni presentasional**. Ia tidak melacak scroll sendiri; kamu
yang mengatur `active` di tiap item.

### Root

Root merender `<nav aria-label="Table of contents">` berisi `<ul>`.

| Prop | Nilai | Default |
| --- | --- | --- |
| `children` | snippet | — |
| `class` | string | `''` |

### Item

| Prop | Nilai | Default |
| --- | --- | --- |
| `active` | boolean | `false` |
| `href` | string | — |
| `onclick` | `(event) => void` | — |
| `render` | snippet | — |
| `class` | string | `''` |

Item aktif mendapat `aria-current="true"` dan gaya teks tebal dengan border kiri
berwarna brand. Tanpa `active` di item mana pun, semua item memakai gaya subtle
dengan indikator saat hover.

```svelte
<script>
  import { TableOfContents } from '@dxd/kumo';

  const headings = ['Introduction', 'Installation', 'Usage'];
  let active = $state('Introduction');
</script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as heading (heading)}
      <TableOfContents.Item
        active={heading === active}
        onclick={() => (active = heading)}
        class="cursor-pointer"
      >{heading}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>
```

### Group

Mengelompokkan item dengan label dan anak yang menjorok.

| Prop | Nilai | Default |
| --- | --- | --- |
| `label` | string | — |
| `href` | string | — |
| `children` | snippet | — |
| `class` | string | `''` |

- Dengan `href`, label jadi `<a data-kumo-part="group-link" href>` yang bisa
  diklik.
- Tanpa `href`, label jadi `<p>` biasa yang tidak interaktif.

```svelte
<script>
  import { TableOfContents } from '@dxd/kumo';
</script>

<TableOfContents>
  <TableOfContents.List>
    <TableOfContents.Item active href="#overview">Overview</TableOfContents.Item>
    <TableOfContents.Group label="Examples" href="#examples">
      <TableOfContents.Item href="#basic">Basic example</TableOfContents.Item>
      <TableOfContents.Item href="#advanced">Advanced example</TableOfContents.Item>
    </TableOfContents.Group>
    <TableOfContents.Group label="Getting Started">
      <TableOfContents.Item href="#install">Installation</TableOfContents.Item>
    </TableOfContents.Group>
  </TableOfContents.List>
</TableOfContents>
```

### Elemen kustom

Ganti anchor bawaan dengan apa pun lewat `render`. Props primitif (termasuk
`aria-current`) dan `children` dioper ke elemenmu.

```svelte
<script>
  import { TableOfContents } from '@dxd/kumo';
</script>

<TableOfContents.Item active>
  Introduction
  {#snippet render({ props, children })}
    <button {...props} type="button">{@render children?.()}</button>
  {/snippet}
</TableOfContents.Item>
```

### Pelacakan scroll otomatis

Pakai hook `useTableOfContentsActiveId`. Ia mengembalikan `activeId` dan aksi
`selectSection`.

```svelte
<script>
  import { TableOfContents, useTableOfContentsActiveId } from '@dxd/kumo';

  const headings = [
    { slug: 'introduction', text: 'Introduction' },
    { slug: 'usage', text: 'Usage' },
    { slug: 'api-reference', text: 'API Reference' },
  ];

  let container = $state(null);

  const toc = useTableOfContentsActiveId({
    ids: headings.map((h) => h.slug),
    offset: 64,
    root: () => container,
  });
</script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as h (h.slug)}
      <TableOfContents.Item
        href={'#' + h.slug}
        active={toc.activeId === h.slug}
        onclick={() => toc.selectSection(h.slug)}
      >{h.text}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>
```

Opsi hook:

| Opsi | Arti | Default |
| --- | --- | --- |
| `ids` | id anchor section, sesuai urutan dokumen | wajib |
| `offset` | jarak dari atas viewport ke garis aktivasi (px) | `0` |
| `root` | getter elemen scroll container | viewport |
| `trackHash` | pilih section dari `location.hash` saat load dan `hashchange` | `true` |

`root` berupa **getter**, bukan elemen. Itu sebabnya snippet ini bisa berdiri
sendiri tanpa file kedua.

### Catatan untuk penulis dokumen

**Jangan menulis backtick di dalam `<p>`.** Svelte tidak memproses markdown.
Halaman ini pernah menampilkan 13 paragraf dengan backtick mentah. Pakai
`<code>`.

**Demo tanpa panel kode bukan demo.** Empat demo di halaman ini dulu hanya
merender `.component-preview` tanpa `.component-example-code`, jadi pembaca bisa
melihat hasilnya tapi tidak bisa menyalin markupnya. Pakai `ComponentExample`
dengan `code={...}`, atau sertakan `<Snippet>` sendiri.

## Tabs

Tab bar dengan indicator yang bergeser dan scroll otomatis saat sempit.

```svelte
<script>
  import { Tabs } from '@dxd/kumo';

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'settings', label: 'Settings' },
  ];

  let active = $state('overview');
</script>

<Tabs {tabs} bind:value={active} />
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `tabs` | array `{ value, label, disabled? }` | — (**wajib**) |
| `value` | string (`bind:value`) | — |
| `selectedValue` | string, untuk mode tak terkontrol | — |
| `onValueChange` | `(value) => void` | — |
| `variant` | `segmented`, `underline` | `segmented` |
| `size` | `base`, `sm` | `base` |
| `activateOnFocus` | boolean | `false` |
| `class` | string | `''` |
| `listClassName` | string | `''` |
| `indicatorClassName` | string | `''` |
| `labels` | `{ scrollStart, scrollEnd }` | bahasa Inggris |

**Tabs ini hanya bar-nya, tanpa panel.** Tidak ada `role="tabpanel"` dan tidak ada
`aria-controls`, dan itu memang disengaja: upstream merender bar tab saja. Isi
halaman di bawahnya adalah tanggung jawabmu, biasanya dengan `{#if}` pada nilai
yang sama.

Perilaku:

- `role="tablist"` dengan `aria-orientation="horizontal"`. Satu tab punya
  `tabindex="0"`, sisanya `-1` (roving tabindex).
- Klik memilih tab. Panah kiri/kanan memindah pilihan dan fokus, `Home` ke tab
  pertama, `End` ke tab terakhir.
- `activateOnFocus` membuat panah langsung mengaktifkan tab, bukan hanya
  memindahkan fokus.
- Indicator bergeser halus ke tab aktif, warnanya beda per varian.
- `variant="segmented"` memberi latar aksen dan tinggi 36px.
  `variant="underline"` transparan dengan garis bawah dan tinggi 30px.
- `size="sm"` memberi tinggi 30px, tab 24px, teks 14px.
- Kalau tab tidak muat, list bisa di-scroll dan tombol
  ber-`aria-label="Scroll tabs left"` / `"Scroll tabs right"` muncul di tepi yang
  terpotong. Labelnya bisa diganti lewat `labels`.
- `selectedValue` untuk memilih tanpa mengikat state; `bind:value` kalau perlu
  dua arah. Jangan pakai keduanya sekaligus.

### TabsItem

Bentuk tiap entri `tabs`:

| Field | Nilai | Wajib |
| --- | --- | --- |
| `value` | string | ya |
| `label` | string atau snippet | ya |
| `disabled` | boolean | tidak |
| `className` | string | tidak |

## Text

Tipografi: heading, body, monospace, dan warna semantik.

```svelte
<script>
  import { Text } from '@dxd/kumo';
</script>

<Text>Your content here</Text>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `variant` | `heading`, `heading1`, `heading2`, `heading3`, `body`, `secondary`, `success`, `error`, `mono`, `mono-secondary` | `body` |
| `size` | `xs`, `sm`, `base`, `lg` | `base` |
| `bold` | boolean | `false` |
| `truncate` | boolean | `false` |
| `as` | `h1`–`h6`, `p`, `span` | tergantung varian |
| `children` | snippet | — |
| `class` | string | `''` |

### `as` menentukan elemen, `variant` hanya tampilan

Ini yang paling sering salah dipahami. `variant` mengatur gaya visual, bukan tag
HTML.

| Varian | Default elemen |
| --- | --- |
| `body`, `secondary`, `success`, `error` | `<p>` |
| `mono`, `mono-secondary` | `<span>` |
| `heading`, `heading1`, `heading2`, `heading3` | `<span>` |

**Varian heading tidak punya default semantik.** Tanpa `as`, hasilnya `<span>`,
jadi judulnya tidak masuk outline dokumen dan tidak dibacakan sebagai heading.
Selalu tentukan sendiri:

```svelte
<script>
  import { Text } from '@dxd/kumo';
</script>

<!-- Judul halaman -->
<Text variant="heading" size="lg" as="h1">Page Title</Text>

<!-- Judul section -->
<Text variant="heading" as="h2">Section Title</Text>

<!-- Label kartu yang besar dan tebal, TAPI bukan heading -->
<Text variant="heading" size="lg" as="span">Big bold card label</Text>

<!-- Tampilan besar, semantik kecil -->
<Text variant="heading" size="lg" as="h3">Visually large, but semantically h3</Text>
```

### Ukuran

| Varian | `size="xs"` | `sm` | `base` | `lg` |
| --- | --- | --- | --- | --- |
| body dan copy | 12px | 13px | 14px | 16px |
| `heading` | 16px | 16px | 16px | 20px |
| `mono`, `mono-secondary` | 13px | 13px | 13px | 14px |

Monospace sengaja satu poin lebih kecil supaya cocok secara optik dengan teks
body.

### Batasan `bold` dan `size`

- `bold` hanya berpengaruh pada `body`, `secondary`, `success`, dan `error`.
  Pada `heading` dan `mono` nilainya diabaikan diam-diam.
- `mono` dan `mono-secondary` hanya menghormati `size="lg"`; nilai lain
  menghasilkan 13px.
- Varian `heading1`, `heading2`, `heading3` **deprecated**. Pakai
  `variant="heading"` dengan `size` dan `as`.

### Truncate

```svelte
<script>
  import { Text } from '@dxd/kumo';
</script>

<div class="w-64">
  <Text truncate>This is a long piece of text that will be truncated…</Text>
</div>
```

Menambahkan `min-w-0 truncate`, yang perlu saat `Text` berada di dalam kontainer
flex atau grid. Tanpa `min-w-0`, item flex menolak menyusut dan teksnya tidak
pernah terpotong.

### Catatan untuk yang mengubah CSS shell

Aturan `h1`/`h2` bawaan di `src/app.css` **harus berada di dalam `@layer base`**.
Aturan elemen tanpa layer mengalahkan apa pun di dalam `@layer utilities`, berapa
pun spesifisitasnya. Sebelum diperbaiki, `h2 { font-size: var(--text-lg) }`
membuat setiap demo yang merender heading asli terkunci di 16px, termasuk
`<Text variant="heading" size="lg" as="h2">` yang seharusnya 20px.

Kalau kamu menambah aturan elemen baru di `app.css`, bungkus dengan
`@layer base` juga.

## Toast

Notifikasi kecil di pojok layar, dipanggil lewat manager.

```svelte
<script>
  import { Button, Toasty, useKumoToastManager } from '@dxd/kumo';

  const toastManager = useKumoToastManager();
</script>

<Button
  onclick={() =>
    toastManager.add({ title: 'Settings saved', description: 'Changes apply immediately.' })}
>
  Save
</Button>

<Toasty />
```

Bagian: `Toasty` (provider + viewport) dan `useKumoToastManager()`.

### Setup

`Toasty` menyediakan context dan merender viewport-nya sekaligus. Pasang sekali
di layout, bukan di tiap halaman:

```svelte
<script>
  import { Toasty } from '@dxd/kumo';

  let { children } = $props();
</script>

<Toasty>
  {@render children?.()}
</Toasty>
```

`useKumoToastManager()` harus dipanggil di dalam pohon `Toasty`. Di luar pohon
ia memakai manager global, dan toast-nya muncul di `<Toasty>` pertama yang tidak
menerima manager sendiri.

| Prop `Toasty` | Nilai | Default |
| --- | --- | --- |
| `toastManager` | manager buatan `createKumoToastManager()` | dibuat otomatis |
| `container` | HTMLElement | `document.body` |

### Manager

| Method | Keterangan |
| --- | --- |
| `add(options)` | Menampilkan toast, mengembalikan `id` |
| `update(id, fn)` | Mengubah toast yang ada; `fn` menerima toast lama |
| `promise(promise, handlers)` | Toast loading, lalu sukses atau gagal |
| `remove(id)` | Menutup satu toast |
| `removeAll()` | Menutup semua toast |
| `toasts` | Daftar toast yang hidup |

| Option `add()` | Nilai | Default |
| --- | --- | --- |
| `title` | string | — |
| `description` | string | — |
| `variant` | `default`, `success`, `error`, `warning`, `info` | `default` |
| `content` | snippet | — |
| `actions` | snippet | — |
| `timeout` | number (ms), `0` untuk tidak menutup sendiri | `5000` |
| `id` | string | dibuat otomatis |
| `data` | objek bebas | — |

Perilaku:

- **`id` yang sama tidak menumpuk.** Memanggil `add()` dua kali dengan `id` yang
  sama membuat toast yang sudah ada "bump", bukan menambah salinan. Pakai ini
  untuk notifikasi berulang seperti "Connection lost".
- `update(id, fn)` mengubah toast di tempat, termasuk `variant` dan ikonnya,
  tanpa menambah toast baru. Bentuk `fn` menerima toast lama supaya kamu bisa
  membaca `toast.data`.
- `promise()` menampilkan state loading lebih dulu, lalu berganti sendiri saat
  promise selesai.
- Toast menutup sendiri setelah `timeout` (default 5000ms). Arahkan pointer ke
  tumpukan untuk menahannya.
- Tumpukan di pojok kanan bawah. Hover mengekspansi semuanya.
- Tiap toast ber-`role="status"`, viewport-nya ber-`aria-live="polite"`, dan
  tombol tutupnya ber-`aria-label="Close"`.

### `data` dan konten sendiri

`data` adalah tempat menyimpan nilai yang dibaca lagi oleh `update`, bukan
sesuatu yang dirender. Untuk tampilan sendiri, pakai `content` (snippet) dan
`actions` (snippet berisi tombol):

```js
toastManager.add({
  id: 'deploy',
  title: 'Deploying Worker',
  description: 'Uploading your changes.',
  data: { deployment: 'in progress' },
  timeout: 0,
});
```

## Tooltip

Keterangan kecil yang muncul saat elemen di-hover atau di-fokus.

```svelte
<script>
  import { Button, Tooltip, TooltipProvider } from '@dxd/kumo';
</script>

{#snippet child({ props })}
  <Button {...props} shape="square" aria-label="Add">+</Button>
{/snippet}

<TooltipProvider>
  <Tooltip content="Add new item" {child} />
</TooltipProvider>
```

| Prop | Nilai | Default |
| --- | --- | --- |
| `content` | string | — |
| `child` | snippet | — |
| `render` | snippet | — |
| `side` | `top`, `right`, `bottom`, `left` | `top` |
| `align` | `start`, `center`, `end` | `center` |
| `delay` | number (ms) | `600` |
| `closeDelay` | number (ms) | `0` |
| `disabled` | boolean | `false` |
| `triggerAriaLabel` | string | — |
| `open` | boolean (`bind:open`) | — |
| `onOpenChange` | `(open: boolean) => void` | — |
| `container` | HTMLElement | `document.body` |
| `class` | string | `''` |

Perilaku:

- `child` menerima snippet berisi **satu elemen interaktif**. Props trigger
  digabung ke elemen itu, jadi jangan membungkusnya dengan `<button>` sendiri.
- **Jangan menaruh label sebagai children `<Tooltip>` saat memakai `child`.**
  Kalau `child` ada, `children` diabaikan, jadi teksnya hilang dan tombolnya
  tanpa nama aksesibel. Taruh label **di dalam** elemen di snippet `child`:

```svelte
<script>
  import { Button, Tooltip } from '@dxd/kumo';
</script>

{#snippet child({ props })}
  <Button {...props} variant="secondary">Near left edge</Button>
{/snippet}

<Tooltip content="Add new item" {child} />
```

- Tanpa `child`, `Tooltip` merender `<button>` sendiri dan memakai `children`
  sebagai isinya. Untuk tombol ikon, pakai `child` supaya tidak ada `<button>`
  bersarang.
- `delay` adalah jeda sebelum muncul, `closeDelay` adalah jeda sebelum hilang.
- Popup ber-`role="tooltip"` dan trigger mendapat `aria-describedby` yang
  menunjuk ke popup itu, jadi screen reader membacakannya.
- Popup dibatasi selebar ruang tersedia. Teks panjang **memanjang jadi satu baris
  lebar**, tidak membungkus jadi kolom sempit. Untuk tooltip panjang, beri
  `class="max-w-64"` atau pendekkan teksnya.
- `TooltipProvider` mengelompokkan tooltip supaya jeda hanya berlaku sekali saat
  berpindah antar trigger. Bungkus sekali di layout, bukan per tooltip.

### TooltipProvider

```svelte
<TooltipProvider>
  <!-- seluruh app di sini -->
</TooltipProvider>
```

Tanpa provider, setiap tooltip punya grup sendiri dan `delay` diulang dari nol
tiap kali kursor pindah.
