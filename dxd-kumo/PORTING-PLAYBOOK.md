# Porting Playbook — Kumo React → Svelte 5

Playbook hasil retrospective porting **Autocomplete** (M2). Berlaku untuk semua
komponen port berikutnya (date-picker, menubar, command-palette, dst.).
Tujuan: pola kerja konsisten, bug yang sama tidak terulang.

## 1. Alur kerja per komponen

```
1. Baca source upstream   packages/kumo/src/components/<name>/*.tsx + demo docs-astro
2. Baca sibling ported    (Select/Combobox/Autocomplete sebagai template)
3. Port komponen          mengikuti pola sibling — jangan reinvent
4. Test jsdom             logic + interaksi (lihat §3 checklist)
5. Verifikasi browser     CDP + pageErrors/console — WAJIB sebelum bilang done
6. Update registry docs   component-registry.js bersamaan dengan komponen
7. Run full suite + build semua hijau → baru serahkan
```

## 2. Konvensi teknis (terpelajari, jangan diubah tanpa alasan)

### Base UI → bits-ui mapping

| Upstream (React/Base UI) | Port (Svelte/bits-ui) |
| --- | --- |
| `Autocomplete/Combobox/Select Root` | `BitsCombobox.Root` / `BitsSelect.Root` |
| Render-prop `{(item) => <Item/>}` | Snippet: `{#snippet render(item)}…{/snippet}` di List |
| Popup positioning | Plain bits-ui Content (pola Select) — `place()` workaround hanya untuk Combobox Trigger-multiple |
| Item selection | `pointerdown` → `pointerup` (BUKAN click) — test helper wajib dispatch keduanya |
| `data-selected` | Hanya render saat `true` (`undefined` saat false). Tailwind variant mendeteksi KEBERADAAN atribut, bukan nilai |
| `state.empty && "hidden"` | Popup auto-hide saat kosong, KECUALI consumer merender Empty part (flag `hasEmpty` via context) |

### Struktur kode

- Context: `setContext('kumo-<name>', ctx)` dengan `$state` object + getter.
- Compound namespace: `Object.assign(Root, { Item, Content, … })` di `index.js`
  **DAN** `<name>-compound.js`. Lupa satu = render kosong diam-diam.
- Export variants pakai nama upstream persis: `KUMO_<NAME>_VARIANTS`,
  `KUMO_<NAME>_DEFAULT_VARIANTS`, `<name>Variants()`.
- Popup portals ke `document.body` → test query `document`, bukan `container`.

## 3. Checklist test per komponen (wajib, semua cabang)

- [ ] Render dasar (atribut, label, class size variants)
- [ ] **String items** DAN **object items `{value,label}`** — bug `labelFor`
      lolos karena hanya string yang dites
- [ ] Compound usage (`<Name.Part />` dari namespace) — pastikan export benar
- [ ] Controlled (`bind:value` + `onValueChange` readout)
- [ ] Selection via `pointerdown`/`pointerup` → nilai masuk input
- [ ] Keyboard nav (ArrowDown/Up, Enter, Escape)
- [ ] Filter/empty state (ketik no-match → Empty muncul, popup tidak hilang)
- [ ] Group (jika ada): heading muncul, nested item bisa dipilih

**Aturan:** setiap bug yang ditemukan = tambah regresi test sebelum lanjut.

## 4. Gotchas jsdom (false confidence)

Test hijau ≠ benar. jsdom tidak menjalankan CSS, jadi:
- Class attribute presence/nilai harus di-assert eksplisit, bukan "ada class"
- Bug render diam (undefined component, typo variabel) hanya muncul di browser
  → langkah §1.5 (verifikasi browser) tidak bisa dilewati
- Cek `pageErrors` + `console` di setiap verifikasi CDP — error stack trace
  langsung menunjukkan file/line

## 5. Gotchas environment

- **HMR staleness**: setelah edit structural (bukan sekadar style), lakukan
  full reload sebelum menarik kesimpulan. Jangan debug ghost.
- **Live site React** tidak bisa di-interact via synthetic events —
  perbandingan visual upstream selalu via source lokal `original/`.
- **`app.css`**: aturan `!important` min-width popup perlu mencakup semua
  komponen popup (`data-kumo-part='popup'`).

## 6. Definition of Done

1. Full suite vitest hijau (semua file, bukan hanya file baru)
2. `npm run build` sukses
3. Verifikasi browser: render + interaksi utama + `pageErrors: []`
4. `component-registry.js` sudah punya entri komponen + sub-parts
5. Docs page: section-by-section parity dengan upstream, tiap demo state
   terpisah (tidak share antar demo)
6. Regresi test untuk setiap bug yang pernah dilaporkan user
