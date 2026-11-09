# Breadcrumbs — Icon Registration

Komponen breadcrumbs (port by `port-breadcrumbs`) **tidak memerlukan icon baru**. Semua icon yang dipakai sudah ada di `src/lib/custom/icon-paths.js`:

| Icon | Status | Dipakai oleh |
| --- | --- | --- |
| `house` | sudah ada | `Breadcrumbs.Link` / `Breadcrumbs.Current` (icon crumb, demo) |
| `copy` | sudah ada | `Breadcrumbs.Clipboard` (CopyIcon) |
| `check` | sudah ada | `Breadcrumbs.Clipboard` (CheckIcon, state copied) |

Separator chevron (`>`) dirender sebagai inline SVG di `BreadcrumbsSeparator.svelte`, sama seperti upstream (bukan via Icon).
