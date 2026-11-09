# Toast — Ikon baru untuk icon-paths.js

Merge baris berikut ke `src/lib/custom/icon-paths.js` (diperlukan komponen toast, dipakai sebagai ikon varian `error`):

```js
  // Phosphor "warning-octagon" (regular), dikonversi ke path tunggal.
  // Aslinya multi-elemen (stroke) — di sini direkonstruksi sebagai compound
  // path fill: cincin oktagon (luar CW + dalam CCW, nonzero winding) + bar
  // seru + titik. Sudut tidak dibulatkan (aslinya stroke-linejoin round).
  'warning-octagon': 'M167.76,24 L232,88.24 L232,167.76 L167.76,232 L88.24,232 L24,167.76 L24,88.24 L88.24,24 Z M94.86,40 L40,94.86 L40,161.14 L94.86,216 L161.14,216 L216,161.14 L216,94.86 L161.14,40 Z M128,80 a8,8,0,0,1,8,8 v40 a8,8,0,0,1,-16,0 v-40 a8,8,0,0,1,8,-8 Z M128,160 a12,12,0,1,0,12,12 a12,12,0,1,0,-12,-12 Z',
```

Ikon lain yang dipakai toast sudah ada: `check-circle`, `warning`, `info`, `x`.
