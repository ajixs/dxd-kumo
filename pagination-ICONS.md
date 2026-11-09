# Pagination — Ikon Baru untuk `icon-paths.js`

Ikon dibutuhkan oleh `Pagination.Controls` (tombol first/last page).
Tambahkan entri berikut ke `src/lib/custom/icon-paths.js`:

```js
// Phosphor CaretDoubleLeft (regular, 256x256) — double chevron pointing left.
'caret-double-left': 'M211.32,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L136.97,128Z M131.32,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L56.97,128Z',
// Phosphor CaretDoubleRight (regular, 256x256) — double chevron pointing right.
'caret-double-right': 'M136,133.66l-80,80a8,8,0,0,1-11.32-11.32L119.03,128,44.68,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,136,133.66Z M216,133.66l-80,80a8,8,0,0,1-11.32-11.32L199.03,128,124.68,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,216,133.66Z',
```

Catatan: bentuk chevron diturunkan dari path `caret-left`/`caret-right` yang
sudah ada di `icon-paths.js` (dua salinan digeser horizontal, konsisten dengan
Phosphor `caret-double-left/right` regular: chevron tips di x=40/120 (left)
dan x=136/216 (right)). Keduanya kompatibel dengan render fill-path
`<Icon name="..." size={16} />`.
