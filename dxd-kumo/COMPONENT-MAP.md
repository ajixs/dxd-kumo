# PETA KOMPONEN — di mana file-nya

> Digenerate oleh `npm run catalog:map` (`scripts/generate-component-map.mjs`).
> Jangan edit manual: jalankan ulang setelah menambah, memindahkan, atau
> menamai ulang komponen.
>
> Semua path relatif terhadap `dxd-kumo/`.

Dokumen ini menjawab **"saya mau mengedit X, buka file mana?"**. Untuk daftar
props dan contoh pakai, lihat `KUMO-COMPONENTS.md`. Untuk aturan kerja, lihat
`AGENTS.md`.

---

## Lookup cepat

| Mau mengubah | File |
| --- | --- |
| Perilaku/struktur satu komponen | `src/lib/custom/<Nama>.svelte` (lihat tabel per komponen di bawah) |
| Kelas/varian Tailwind | `src/lib/custom/<nama>-variants.js` + `src/lib/styles/binding.css` |
| Compound namespace (mis. `Dialog.Root`) | `src/lib/custom/<nama>-compound.js` |
| Nama ekspor publik (barrel per komponen) | `src/lib/components/<nama>.js` |
| Ekspor paket utama | `src/lib/custom/index.js` |
| Halaman dokumentasi | `src/lib/docs/<Nama>Doc.svelte` |
| Props di tabel API | `src/lib/docs/component-registry.js` |
| Urutan/daftar menu sidebar | `src/lib/docs/nav-data.js` |
| Route hash (`#slug`) | `src/App.svelte` → map `PAGES` |
| Test komponen | `tests/<nama>.test.js` + `tests/<nama>-audit.test.js` |
| Snippet yang bisa di-copy-paste | blok `usageCode` di `*Doc.svelte`, lalu `npm run catalog:snippets` |
| Token warna | `src/tokens.css`, daftar: `src/lib/docs/color-tokens.js` |
| CSS shell dokumentasi | `src/app.css`, `src/lib/styles/binding.css` |

---

## Ringkasan komponen

Komponen publik = barrel di `src/lib/components/`. Kolom **File utama** adalah
target pertama saat mengedit; daftar lengkap part ada di bagian berikutnya.

| Komponen | Barrel | File utama | Docs | Test |
| --- | --- | --- | --- | --- |
| [Autocomplete](#autocomplete) | `src/lib/components/autocomplete.js` | `src/lib/custom/autocomplete-compound.js` | `src/lib/docs/AutocompleteDoc.svelte`<br>`#autocomplete` | `tests/autocomplete-audit.test.js`<br>`tests/autocomplete-interaction.test.js`<br>`tests/autocomplete.test.js` |
| [Badge](#badge) | `src/lib/components/badge.js` | `src/lib/custom/Badge.svelte` | `src/lib/docs/BadgeDoc.svelte`<br>`#badge` | `tests/badge-audit.test.js`<br>`tests/badge.test.js` |
| [Banner](#banner) | `src/lib/components/banner.js` | `src/lib/custom/banner-compound.js` | `src/lib/docs/BannerDoc.svelte`<br>`#banner` | `tests/banner-audit.test.js`<br>`tests/banner.test.js` |
| [Breadcrumbs](#breadcrumbs) | `src/lib/components/breadcrumbs.js` | `src/lib/custom/breadcrumbs-compound.js` | `src/lib/docs/BreadcrumbsDoc.svelte`<br>`#breadcrumbs` | `tests/breadcrumbs-audit.test.js`<br>`tests/breadcrumbs.test.js` |
| [Button](#button) | `src/lib/components/button.js` | `src/lib/custom/Button.svelte` | `src/lib/docs/ButtonDoc.svelte`<br>`#button` | `tests/button-audit.test.js`<br>`tests/button-tooltip.test.js` |
| [ButtonGroup](#button-group) | `src/lib/components/button-group.js` | `src/lib/custom/ButtonGroup.svelte` | `src/lib/docs/ButtonGroupDoc.svelte`<br>`#button-group` | `tests/button-group-audit.test.js`<br>`tests/button-group.test.js` |
| [Chart](#chart) | `src/lib/components/chart.js` | `src/lib/custom/EChart.svelte` | `src/lib/docs/ChartsDoc.svelte`<br>`#charts`<br>`src/lib/docs/ColorsDoc.svelte`<br>`#charts/colors`<br>`src/lib/docs/CustomChartDoc.svelte`<br>`#charts/custom`<br>`src/lib/docs/MapsDoc.svelte`<br>`#charts/maps`<br>`src/lib/docs/SankeyDoc.svelte`<br>`#charts/sankey`<br>`src/lib/docs/TimeseriesDoc.svelte`<br>`#charts/timeseries` | `tests/charts-audit.test.js` |
| [Checkbox](#checkbox) | `src/lib/components/checkbox.js` | `src/lib/custom/Checkbox.svelte` | `src/lib/docs/CheckboxDoc.svelte`<br>`#checkbox` | `tests/checkbox-audit.test.js`<br>`tests/checkbox.test.js` |
| [ClipboardText](#clipboard-text) | `src/lib/components/clipboard-text.js` | `src/lib/custom/ClipboardText.svelte` | `src/lib/docs/ClipboardTextDoc.svelte`<br>`#clipboard-text` | `tests/clipboard-text-audit.test.js`<br>`tests/clipboard-text.test.js` |
| [CloudflareLogo](#cloudflare-logo) | `src/lib/components/cloudflare-logo.js` | `src/lib/custom/CloudflareLogo.svelte` | `src/lib/docs/CloudflareLogoDoc.svelte`<br>`#cloudflare-logo` | `tests/cloudflare-logo-audit.test.js`<br>`tests/cloudflare-logo.test.js` |
| [Code](#code) | `src/lib/components/code.js` | `src/lib/custom/code-compound.js` | `src/lib/docs/CodeDoc.svelte`<br>`#code`<br>`src/lib/docs/CodeHighlightedDoc.svelte`<br>`#code-highlighted` | `tests/code-audit.test.js`<br>`tests/code-highlighted-audit.test.js`<br>`tests/code.test.js` |
| [Collapsible](#collapsible) | `src/lib/components/collapsible.js` | `src/lib/custom/collapsible-compound.js` | `src/lib/docs/CollapsibleDoc.svelte`<br>`#collapsible` | `tests/collapsible-audit.test.js`<br>`tests/collapsible-compound.test.js`<br>`tests/collapsible-docs-snippets.test.js`<br>`tests/collapsible-handlers.test.js`<br>`tests/collapsible-state.test.js`<br>`tests/collapsible.test.js` |
| [Combobox](#combobox) | `src/lib/components/combobox.js` | `src/lib/custom/Combobox.svelte` | `src/lib/docs/ComboboxDoc.svelte`<br>`#combobox` | `tests/combobox-audit.test.js`<br>`tests/combobox.test.js` |
| [CommandPalette](#command-palette) | `src/lib/components/command-palette.js` | `src/lib/custom/command-palette-compound.js` | `src/lib/docs/CommandPaletteDoc.svelte`<br>`#command-palette` | `tests/command-palette-audit.test.js`<br>`tests/command-palette.test.js` |
| [DatePicker](#date-picker) | `src/lib/components/date-picker.js` | `src/lib/custom/DatePicker.svelte` | `src/lib/docs/DatePickerDoc.svelte`<br>`#date-picker` | `tests/date-picker-audit.test.js`<br>`tests/datepicker-year.test.js`<br>`tests/datepicker.test.js` |
| [DateRangePicker](#date-range-picker) | `src/lib/components/date-range-picker.js` | `src/lib/custom/DateRangePicker.svelte` | — | `tests/date-range-picker.test.js` |
| [DeleteResource](#delete-resource) | `src/lib/components/delete-resource.js` | `src/lib/custom/DeleteResource.svelte` | `src/lib/docs/DeleteResourceDoc.svelte`<br>`#blocks/delete-resource` | `tests/delete-resource-audit.test.js`<br>`tests/delete-resource.test.js` |
| [Dialog](#dialog) | `src/lib/components/dialog.js` | `src/lib/custom/dialog-compound.js` | `src/lib/docs/DialogDoc.svelte`<br>`#dialog` | `tests/dialog-audit.test.js`<br>`tests/dialog.test.js` |
| [DropdownMenu](#dropdown) | `src/lib/components/dropdown.js` | `src/lib/custom/dropdown-compound.js` | `src/lib/docs/DropdownDoc.svelte`<br>`#dropdown` | `tests/dropdown-audit.test.js`<br>`tests/dropdown-routing.test.js`<br>`tests/dropdown-submenu-offsets.test.js`<br>`tests/dropdown.test.js` |
| [Empty](#empty) | `src/lib/components/empty.js` | `src/lib/custom/Empty.svelte` | `src/lib/docs/EmptyDoc.svelte`<br>`#empty` | `tests/empty-audit.test.js`<br>`tests/empty.test.js` |
| [Field](#field) | `src/lib/components/field.js` | `src/lib/custom/Field.svelte` | `src/lib/docs/FieldDoc.svelte`<br>`#field` | `tests/field-audit.test.js`<br>`tests/field-skeleton-parity.test.js`<br>`tests/field.test.js` |
| [Flow](#flow) | `src/lib/components/flow.js` | `src/lib/custom/flow-compound.js` | `src/lib/docs/FlowDoc.svelte`<br>`#flow` | `tests/flow-audit.test.js`<br>`tests/flow.test.js` |
| [Grid](#grid) | `src/lib/components/grid.js` | `src/lib/custom/Grid.svelte` | `src/lib/docs/GridDoc.svelte`<br>`#grid` | `tests/grid-audit.test.js`<br>`tests/grid.test.js` |
| [Icon](#icon) | `src/lib/components/icon.js` | `src/lib/custom/Icon.svelte` | `src/lib/docs/IconDoc.svelte`<br>`#icon` | `tests/icon-audit.test.js`<br>`tests/icon-unwrap.test.js` |
| [InlineCopyText](#inline-copy-text) | `src/lib/components/inline-copy-text.js` | `src/lib/custom/InlineCopyText.svelte` | `src/lib/docs/InlineCopyTextDoc.svelte`<br>`#inline-copy-text` | `tests/inline-copy-text-audit.test.js`<br>`tests/inline-copy-text.test.js` |
| [Input](#input) | `src/lib/components/input.js` | `src/lib/custom/Input.svelte` | `src/lib/docs/InputDoc.svelte`<br>`#input` | `tests/input-area-audit.test.js`<br>`tests/input-area-doc.smoke.test.js`<br>`tests/input-audit.test.js`<br>`tests/input.test.js` |
| [InputGroup](#input-group) | `src/lib/components/input-group.js` | `src/lib/custom/InputGroup.svelte` | `src/lib/docs/InputGroupDoc.svelte`<br>`#input-group` | `tests/input-group-audit.test.js`<br>`tests/input-group.test.js` |
| [Label](#label) | `src/lib/components/label.js` | `src/lib/custom/Label.svelte` | `src/lib/docs/LabelDoc.svelte`<br>`#label` | `tests/label-audit.test.js` |
| [LayerCard](#layer-card) | `src/lib/components/layer-card.js` | `src/lib/custom/layer-card-compound.js` | `src/lib/docs/LayerCardDoc.svelte`<br>`#layer-card` | `tests/layercard-audit.test.js` |
| [LayerDialog](#layer-dialog) | `src/lib/components/layer-dialog.js` | `src/lib/custom/layer-dialog-compound.js` | `src/lib/docs/LayerDialogDoc.svelte`<br>`#layer-dialog` | `tests/layer-dialog-audit.test.js`<br>`tests/layer-dialog-doc.smoke.test.js`<br>`tests/layer-dialog.test.js` |
| [Link](#link) | `src/lib/components/link.js` | `src/lib/custom/link-compound.js` | `src/lib/docs/LinkDoc.svelte`<br>`#link` | `tests/link-audit.test.js`<br>`tests/link-button.test.js`<br>`tests/link.test.js` |
| [Loader](#loader) | `src/lib/components/loader.js` | `src/lib/custom/Loader.svelte` | `src/lib/docs/LoaderDoc.svelte`<br>`#loader` | `tests/loader-audit.test.js` |
| [KumoLocaleProvider](#locale-provider) | `src/lib/components/locale-provider.js` | `src/lib/custom/KumoLocaleProvider.svelte` | — | `tests/locale-provider.test.js` |
| [Meter](#meter) | `src/lib/components/meter.js` | `src/lib/custom/Meter.svelte` | `src/lib/docs/MeterDoc.svelte`<br>`#meter` | `tests/meter-audit.test.js`<br>`tests/meter.test.js` |
| [PageHeader](#page-header) | `src/lib/components/page-header.js` | `src/lib/custom/PageHeader.svelte` | `src/lib/docs/PageHeaderDoc.svelte`<br>`#blocks/page-header` | `tests/page-header-audit.test.js`<br>`tests/page-header.test.js` |
| [Pagination](#pagination) | `src/lib/components/pagination.js` | `src/lib/custom/pagination-compound.js` | `src/lib/docs/PaginationDoc.svelte`<br>`#pagination` | `tests/pagination-audit.test.js`<br>`tests/pagination.test.js` |
| [Popover](#popover) | `src/lib/components/popover.js` | `src/lib/custom/popover-compound.js` | `src/lib/docs/PopoverDoc.svelte`<br>`#popover` | `tests/popover-audit.test.js`<br>`tests/popover.test.js` |
| [Radio](#radio) | `src/lib/components/radio.js` | `src/lib/custom/RadioGroup.svelte` | `src/lib/docs/RadioDoc.svelte`<br>`#radio` | `tests/radio-audit.test.js`<br>`tests/radio.test.js` |
| [ResourceList](#resource-list) | `src/lib/components/resource-list.js` | `src/lib/custom/ResourceList.svelte` | `src/lib/docs/ResourceListDoc.svelte`<br>`#blocks/resource-list` | `tests/resource-list-audit.test.js`<br>`tests/resource-list.test.js` |
| [Select](#select) | `src/lib/components/select.js` | `src/lib/custom/Select.svelte` | `src/lib/docs/SelectDoc.svelte`<br>`#select` | `tests/select-audit.test.js`<br>`tests/select.test.js` |
| [SensitiveInput](#sensitive-input) | `src/lib/components/sensitive-input.js` | `src/lib/custom/SensitiveInput.svelte` | `src/lib/docs/SensitiveInputDoc.svelte`<br>`#sensitive-input` | `tests/sensitive-input-audit.test.js`<br>`tests/sensitive-input.test.js` |
| [Sidebar](#sidebar) | `src/lib/components/sidebar.js` | `src/lib/custom/sidebar-compound.js` | `src/lib/docs/SidebarDoc.svelte`<br>`#sidebar` | `tests/sidebar-audit.test.js`<br>`tests/sidebar-exports.test.js`<br>`tests/sidebar-registry.test.js` |
| [Slider](#slider) | `src/lib/components/slider.js` | `src/lib/custom/Slider.svelte` | `src/lib/docs/SliderDoc.svelte`<br>`#slider` | `tests/slider-audit.test.js`<br>`tests/slider.test.js` |
| [Surface](#surface) | `src/lib/components/surface.js` | `src/lib/custom/Surface.svelte` | `src/lib/docs/SurfaceDoc.svelte`<br>`#surface` | `tests/surface-audit.test.js`<br>`tests/surface.test.js` |
| [Switch](#switch) | `src/lib/components/switch.js` | `src/lib/custom/Switch.svelte` | `src/lib/docs/SwitchDoc.svelte`<br>`#switch` | `tests/switch-audit.test.js`<br>`tests/switch.test.js` |
| [Table](#table) | `src/lib/components/table.js` | `src/lib/custom/table-compound.js` | `src/lib/docs/TableDoc.svelte`<br>`#table` | `tests/table-audit.test.js`<br>`tests/table-doc.smoke.test.js`<br>`tests/table.test.js` |
| [TableOfContents](#table-of-contents) | `src/lib/components/table-of-contents.js` | `src/lib/custom/table-of-contents-compound.js` | `src/lib/docs/TableOfContentsDoc.svelte`<br>`#table-of-contents` | `tests/table-of-contents-audit.test.js`<br>`tests/table-of-contents.test.js` |
| [Tabs](#tabs) | `src/lib/components/tabs.js` | `src/lib/custom/tabs-compound.js` | `src/lib/docs/TabsDoc.svelte`<br>`#tabs` | `tests/tabs-audit.test.js`<br>`tests/tabs.test.js` |
| [TagInput](#tag-input) | `src/lib/components/tag-input.js` | `src/lib/custom/TagInput.svelte` | `src/lib/docs/TagInputDoc.svelte`<br>`#tag-input` | `tests/tag-input-audit.test.js`<br>`tests/tag-input.test.js` |
| [Text](#text) | `src/lib/components/text.js` | `src/lib/custom/Text.svelte` | `src/lib/docs/TextDoc.svelte`<br>`#text` | `tests/text-audit.test.js` |
| [Toast](#toast) | `src/lib/components/toast.js` | `src/lib/custom/Toasty.svelte` | `src/lib/docs/ToastDoc.svelte`<br>`#toast` | `tests/toast-audit.test.js`<br>`tests/toast.test.js` |
| [Toolbar](#toolbar) | `src/lib/components/toolbar.js` | `src/lib/custom/toolbar-compound.js` | `src/lib/docs/ToolbarDoc.svelte`<br>`#toolbar` | `tests/toolbar-audit.test.js`<br>`tests/toolbar.test.js` |
| [Tooltip](#tooltip) | `src/lib/components/tooltip.js` | `src/lib/custom/Tooltip.svelte` | `src/lib/docs/TooltipDoc.svelte`<br>`#tooltip` | `tests/tooltip-audit.test.js` |

---

## Detail per komponen

Setiap tabel memetakan **nama ekspor** ke file implementasinya. Nama ekspor
adalah yang dipakai dari barrel (`import { X } from '@dxd/kumo/components/<nama>'`).

### autocomplete

- **Ekspor utama:** `Autocomplete`
- **Barrel:** `src/lib/components/autocomplete.js`
- **Compound:** `src/lib/custom/autocomplete-compound.js`
- **Varian/kelas:** `src/lib/custom/autocomplete-variants.js`
- **Docs:** `src/lib/docs/AutocompleteDoc.svelte` (`#autocomplete`)
- **Test:** `tests/autocomplete-audit.test.js`, `tests/autocomplete-interaction.test.js`, `tests/autocomplete.test.js`
- **Registry:** `Autocomplete`, `Autocomplete.InputGroup`, `Autocomplete.Content`, `Autocomplete.Item`

| Ekspor | File |
| --- | --- |
| `Autocomplete` | `src/lib/custom/autocomplete-compound.js` |
| `AutocompleteCollection` | `src/lib/custom/AutocompleteCollection.svelte` |
| `AutocompleteContent` | `src/lib/custom/AutocompleteContent.svelte` |
| `AutocompleteEmpty` | `src/lib/custom/AutocompleteEmpty.svelte` |
| `AutocompleteGroup` | `src/lib/custom/AutocompleteGroup.svelte` |
| `AutocompleteGroupLabel` | `src/lib/custom/AutocompleteGroupLabel.svelte` |
| `AutocompleteInputGroup` | `src/lib/custom/AutocompleteInputGroup.svelte` |
| `AutocompleteItem` | `src/lib/custom/AutocompleteItem.svelte` |
| `AutocompleteList` | `src/lib/custom/AutocompleteList.svelte` |
| `AutocompleteSeparator` | `src/lib/custom/AutocompleteSeparator.svelte` |
| `autocompleteVariants` | `src/lib/custom/autocomplete-variants.js` |
| `KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS` | `src/lib/custom/autocomplete-variants.js` |
| `KUMO_AUTOCOMPLETE_VARIANTS` | `src/lib/custom/autocomplete-variants.js` |
| `useFilter` | `src/lib/custom/combobox-filter.js` |

### badge

- **Ekspor utama:** `Badge`
- **Barrel:** `src/lib/components/badge.js`
- **Varian/kelas:** `src/lib/custom/badge-variants.js`
- **Docs:** `src/lib/docs/BadgeDoc.svelte` (`#badge`)
- **Test:** `tests/badge-audit.test.js`, `tests/badge.test.js`
- **Registry:** `Badge`

| Ekspor | File |
| --- | --- |
| `Badge` | `src/lib/custom/Badge.svelte` |
| `KUMO_BADGE_BASE_STYLES` | `src/lib/custom/badge-variants.js` |
| `KUMO_BADGE_DEFAULT_VARIANTS` | `src/lib/custom/badge-variants.js` |
| `KUMO_BADGE_DOT_COLORS` | `src/lib/custom/badge-variants.js` |
| `KUMO_BADGE_VARIANTS` | `src/lib/custom/badge-variants.js` |

### banner

- **Ekspor utama:** `Banner`
- **Barrel:** `src/lib/components/banner.js`
- **Compound:** `src/lib/custom/banner-compound.js`
- **Varian/kelas:** `src/lib/custom/banner-variants.js`
- **File internal:** `src/lib/custom/Banner.svelte`
- **Docs:** `src/lib/docs/BannerDoc.svelte` (`#banner`)
- **Test:** `tests/banner-audit.test.js`, `tests/banner.test.js`
- **Registry:** `Banner`

| Ekspor | File |
| --- | --- |
| `Banner` | `src/lib/custom/banner-compound.js` |
| `BannerAction` | `src/lib/custom/BannerAction.svelte` |
| `bannerVariants` | `src/lib/custom/banner-variants.js` |
| `KUMO_BANNER_BASE_STYLES` | `src/lib/custom/banner-variants.js` |
| `KUMO_BANNER_DEFAULT_VARIANTS` | `src/lib/custom/banner-variants.js` |
| `KUMO_BANNER_VARIANTS` | `src/lib/custom/banner-variants.js` |

### breadcrumbs

- **Ekspor utama:** `Breadcrumbs`
- **Barrel:** `src/lib/components/breadcrumbs.js`
- **Compound:** `src/lib/custom/breadcrumbs-compound.js`
- **Varian/kelas:** `src/lib/custom/breadcrumbs-variants.js`
- **File internal:** `src/lib/custom/Breadcrumbs.svelte`
- **Docs:** `src/lib/docs/BreadcrumbsDoc.svelte` (`#breadcrumbs`)
- **Test:** `tests/breadcrumbs-audit.test.js`, `tests/breadcrumbs.test.js`
- **Registry:** `Breadcrumbs`, `Breadcrumbs.Link`, `Breadcrumbs.Current`, `Breadcrumbs.Separator`, `Breadcrumbs.Clipboard`

| Ekspor | File |
| --- | --- |
| `Breadcrumbs` | `src/lib/custom/breadcrumbs-compound.js` |
| `BreadcrumbsClipboard` | `src/lib/custom/BreadcrumbsClipboard.svelte` |
| `BreadcrumbsCurrent` | `src/lib/custom/BreadcrumbsCurrent.svelte` |
| `BreadcrumbsLink` | `src/lib/custom/BreadcrumbsLink.svelte` |
| `BreadcrumbsSeparator` | `src/lib/custom/BreadcrumbsSeparator.svelte` |
| `breadcrumbsVariants` | `src/lib/custom/breadcrumbs-variants.js` |
| `KUMO_BREADCRUMBS_DEFAULT_VARIANTS` | `src/lib/custom/breadcrumbs-variants.js` |
| `KUMO_BREADCRUMBS_VARIANTS` | `src/lib/custom/breadcrumbs-variants.js` |

### button

- **Ekspor utama:** `Button`
- **Barrel:** `src/lib/components/button.js`
- **Varian/kelas:** `src/lib/custom/button-variants.js`
- **File internal:** `src/lib/custom/RefreshButton.svelte`
- **Docs:** `src/lib/docs/ButtonDoc.svelte` (`#button`)
- **Test:** `tests/button-audit.test.js`, `tests/button-tooltip.test.js`
- **Registry:** `Button`

| Ekspor | File |
| --- | --- |
| `Button` | `src/lib/custom/Button.svelte` |

### button-group

- **Ekspor utama:** `ButtonGroup`
- **Barrel:** `src/lib/components/button-group.js`
- **Varian/kelas:** `src/lib/custom/button-group-variants.js`
- **Docs:** `src/lib/docs/ButtonGroupDoc.svelte` (`#button-group`)
- **Test:** `tests/button-group-audit.test.js`, `tests/button-group.test.js`
- **Registry:** `ButtonGroup`

| Ekspor | File |
| --- | --- |
| `ButtonGroup` | `src/lib/custom/ButtonGroup.svelte` |
| `KUMO_BUTTON_GROUP_DEFAULT_VARIANTS` | `src/lib/custom/button-group-variants.js` |
| `KUMO_BUTTON_GROUP_STYLING` | `src/lib/custom/button-group-variants.js` |
| `KUMO_BUTTON_GROUP_VARIANTS` | `src/lib/custom/button-group-variants.js` |

### chart

- **Ekspor utama:** `Chart`
- **Barrel:** `src/lib/components/chart.js`
- **File internal:** `src/lib/custom/BubbleMap.svelte`, `src/lib/custom/ChoroplethMap.svelte`, `src/lib/custom/TimeseriesTooltip.svelte`, `src/lib/custom/globe-land-mask.js`, `src/lib/custom/maps-utils.js`, `src/lib/custom/timeseries-markers.js`, `src/lib/custom/timeseries-thresholds.js`
- **Docs:** `src/lib/docs/ChartsDoc.svelte` (`#charts`), `src/lib/docs/ColorsDoc.svelte` (`#charts/colors`), `src/lib/docs/CustomChartDoc.svelte` (`#charts/custom`), `src/lib/docs/MapsDoc.svelte` (`#charts/maps`), `src/lib/docs/SankeyDoc.svelte` (`#charts/sankey`), `src/lib/docs/TimeseriesDoc.svelte` (`#charts/timeseries`)
- **Test:** `tests/charts-audit.test.js`
- **Registry:** `Chart`

| Ekspor | File |
| --- | --- |
| `BubbleMap` | `src/lib/custom/Maps.svelte` |
| `Chart` | `src/lib/custom/EChart.svelte` |
| `CHART_DARK_COLORS` | `src/lib/custom/Color.js` |
| `CHART_LIGHT_COLORS` | `src/lib/custom/Color.js` |
| `ChartLegend` | `src/lib/custom/ChartLegend.svelte` |
| `ChartPalette` | `src/lib/custom/Color.js` |
| `ChoroplethMap` | `src/lib/custom/Maps.svelte` |
| `defaultValueFormat` | `src/lib/custom/Color.js` |
| `escapeHtml` | `src/lib/custom/Color.js` |
| `GlobeMap` | `src/lib/custom/GlobeMap.svelte` |
| `SankeyChart` | `src/lib/custom/SankeyChart.svelte` |
| `TimeseriesChart` | `src/lib/custom/TimeseriesChart.svelte` |

### checkbox

- **Ekspor utama:** `Checkbox`
- **Barrel:** `src/lib/components/checkbox.js`
- **Compound:** `src/lib/custom/checkbox-compound.js`
- **Varian/kelas:** `src/lib/custom/checkbox-variants.js`
- **Docs:** `src/lib/docs/CheckboxDoc.svelte` (`#checkbox`)
- **Test:** `tests/checkbox-audit.test.js`, `tests/checkbox.test.js`
- **Registry:** `Checkbox`, `Checkbox.Group`, `Checkbox.Legend`, `Checkbox.Item`

| Ekspor | File |
| --- | --- |
| `Checkbox` | `src/lib/custom/Checkbox.svelte` |
| `CheckboxGroup` | `src/lib/custom/CheckboxGroup.svelte` |
| `CheckboxItem` | `src/lib/custom/CheckboxItem.svelte` |
| `CheckboxLegend` | `src/lib/custom/CheckboxLegend.svelte` |

### clipboard-text

- **Ekspor utama:** `ClipboardText`
- **Barrel:** `src/lib/components/clipboard-text.js`
- **Varian/kelas:** `src/lib/custom/clipboard-text-variants.js`
- **File internal:** `src/lib/custom/clipboard-text-variants.js`, `src/lib/custom/clipboard.js`
- **Docs:** `src/lib/docs/ClipboardTextDoc.svelte` (`#clipboard-text`)
- **Test:** `tests/clipboard-text-audit.test.js`, `tests/clipboard-text.test.js`
- **Registry:** `ClipboardText`

| Ekspor | File |
| --- | --- |
| `ClipboardText` | `src/lib/custom/ClipboardText.svelte` |

### cloudflare-logo

- **Ekspor utama:** `CloudflareLogo`
- **Barrel:** `src/lib/components/cloudflare-logo.js`
- **Varian/kelas:** `src/lib/custom/cloudflare-logo-variants.js`
- **Docs:** `src/lib/docs/CloudflareLogoDoc.svelte` (`#cloudflare-logo`)
- **Test:** `tests/cloudflare-logo-audit.test.js`, `tests/cloudflare-logo.test.js`
- **Registry:** `CloudflareLogo`

| Ekspor | File |
| --- | --- |
| `CloudflareLogo` | `src/lib/custom/CloudflareLogo.svelte` |
| `generateCloudflareLogoSvg` | `src/lib/custom/cloudflare-logo.js` |
| `KUMO_CLOUDFLARE_LOGO_DEFAULT_VARIANTS` | `src/lib/custom/cloudflare-logo-variants.js` |
| `KUMO_CLOUDFLARE_LOGO_VARIANTS` | `src/lib/custom/cloudflare-logo-variants.js` |
| `PoweredByCloudflare` | `src/lib/custom/PoweredByCloudflare.svelte` |

### code

- **Ekspor utama:** `Code`
- **Barrel:** `src/lib/components/code.js`
- **Compound:** `src/lib/custom/code-compound.js`
- **Varian/kelas:** `src/lib/custom/code-variants.js`
- **File internal:** `src/lib/custom/Code.svelte`
- **Docs:** `src/lib/docs/CodeDoc.svelte` (`#code`), `src/lib/docs/CodeHighlightedDoc.svelte` (`#code-highlighted`)
- **Test:** `tests/code-audit.test.js`, `tests/code-highlighted-audit.test.js`, `tests/code.test.js`
- **Registry:** `Code`

| Ekspor | File |
| --- | --- |
| `Code` | `src/lib/custom/code-compound.js` |
| `CodeBlock` | `src/lib/custom/CodeBlock.svelte` |
| `CodeHighlighted` | `src/lib/custom/CodeHighlighted.svelte` |
| `KUMO_CODE_DEFAULT_VARIANTS` | `src/lib/custom/code-variants.js` |
| `KUMO_CODE_STYLING` | `src/lib/custom/code-variants.js` |
| `KUMO_CODE_VARIANTS` | `src/lib/custom/code-variants.js` |
| `KUMO_CODEBLOCK_STYLING` | `src/lib/custom/code-variants.js` |

### collapsible

- **Ekspor utama:** `Collapsible`
- **Barrel:** `src/lib/components/collapsible.js`
- **Compound:** `src/lib/custom/collapsible-compound.js`
- **Varian/kelas:** `src/lib/custom/collapsible-variants.js`
- **File internal:** `src/lib/custom/Collapsible.svelte`
- **Docs:** `src/lib/docs/CollapsibleDoc.svelte` (`#collapsible`)
- **Test:** `tests/collapsible-audit.test.js`, `tests/collapsible-compound.test.js`, `tests/collapsible-docs-snippets.test.js`, `tests/collapsible-handlers.test.js`, `tests/collapsible-state.test.js`, `tests/collapsible.test.js`
- **Registry:** `Collapsible`

| Ekspor | File |
| --- | --- |
| `Collapsible` | `src/lib/custom/collapsible-compound.js` |
| `CollapsibleContent` | `src/lib/custom/CollapsiblePanel.svelte` |
| `CollapsibleDefaultPanel` | `src/lib/custom/CollapsibleDefaultPanel.svelte` |
| `CollapsibleDefaultTrigger` | `src/lib/custom/CollapsibleDefaultTrigger.svelte` |
| `CollapsiblePanel` | `src/lib/custom/CollapsiblePanel.svelte` |
| `CollapsibleTrigger` | `src/lib/custom/CollapsibleTrigger.svelte` |
| `KUMO_COLLAPSIBLE_DEFAULT_VARIANTS` | `src/lib/custom/collapsible-variants.js` |
| `KUMO_COLLAPSIBLE_VARIANTS` | `src/lib/custom/collapsible-variants.js` |

### combobox

- **Ekspor utama:** `Combobox`
- **Barrel:** `src/lib/components/combobox.js`
- **Varian/kelas:** `src/lib/custom/combobox-variants.js`
- **Docs:** `src/lib/docs/ComboboxDoc.svelte` (`#combobox`)
- **Test:** `tests/combobox-audit.test.js`, `tests/combobox.test.js`
- **Registry:** `Combobox`, `Combobox.Content`, `Combobox.Item`

| Ekspor | File |
| --- | --- |
| `Combobox` | `src/lib/custom/Combobox.svelte` |
| `ComboboxChip` | `src/lib/custom/ComboboxChip.svelte` |
| `ComboboxCollection` | `src/lib/custom/ComboboxCollection.svelte` |
| `ComboboxContent` | `src/lib/custom/ComboboxContent.svelte` |
| `ComboboxEmpty` | `src/lib/custom/ComboboxEmpty.svelte` |
| `ComboboxGroup` | `src/lib/custom/ComboboxGroup.svelte` |
| `ComboboxGroupLabel` | `src/lib/custom/ComboboxGroupLabel.svelte` |
| `ComboboxIcon` | `src/lib/custom/ComboboxIcon.svelte` |
| `ComboboxInput` | `src/lib/custom/ComboboxInput.svelte` |
| `ComboboxItem` | `src/lib/custom/ComboboxItem.svelte` |
| `ComboboxList` | `src/lib/custom/ComboboxList.svelte` |
| `ComboboxTrigger` | `src/lib/custom/ComboboxTrigger.svelte` |
| `ComboboxTriggerInput` | `src/lib/custom/ComboboxTriggerInput.svelte` |
| `ComboboxTriggerMultipleWithInput` | `src/lib/custom/ComboboxTriggerMultipleWithInput.svelte` |
| `ComboboxTriggerValue` | `src/lib/custom/ComboboxTriggerValue.svelte` |
| `ComboboxValue` | `src/lib/custom/ComboboxValue.svelte` |
| `contains` | `src/lib/custom/combobox-filter.js` |
| `createItems` | `src/lib/custom/combobox-items.js` |
| `endsWith` | `src/lib/custom/combobox-filter.js` |
| `KUMO_COMBOBOX_CHIP` | `src/lib/custom/combobox-variants.js` |
| `KUMO_COMBOBOX_DEFAULT_VARIANTS` | `src/lib/custom/combobox-variants.js` |
| `KUMO_COMBOBOX_SIZE_MIN_HEIGHT` | `src/lib/custom/combobox-variants.js` |
| `KUMO_COMBOBOX_TRIGGER_INPUT_ICONS` | `src/lib/custom/combobox-variants.js` |
| `KUMO_COMBOBOX_TRIGGER_VALUE_ICONS` | `src/lib/custom/combobox-variants.js` |
| `KUMO_COMBOBOX_VARIANTS` | `src/lib/custom/combobox-variants.js` |
| `startsWith` | `src/lib/custom/combobox-filter.js` |
| `useFilter` | `src/lib/custom/combobox-filter.js` |

### command-palette

- **Ekspor utama:** `CommandPalette`
- **Barrel:** `src/lib/components/command-palette.js`
- **Compound:** `src/lib/custom/command-palette-compound.js`
- **File internal:** `src/lib/custom/CommandPalette.svelte`, `src/lib/custom/CommandPaletteDialog.svelte`, `src/lib/custom/CommandPaletteEmpty.svelte`, `src/lib/custom/CommandPaletteFooter.svelte`, `src/lib/custom/CommandPaletteGroup.svelte`, `src/lib/custom/CommandPaletteGroupLabel.svelte`, `src/lib/custom/CommandPaletteHighlightedText.svelte`, `src/lib/custom/CommandPaletteInput.svelte`, `src/lib/custom/CommandPaletteItem.svelte`, `src/lib/custom/CommandPaletteItems.svelte`, `src/lib/custom/CommandPaletteList.svelte`, `src/lib/custom/CommandPaletteLoading.svelte`, `src/lib/custom/CommandPalettePanel.svelte`, `src/lib/custom/CommandPaletteResultItem.svelte`, `src/lib/custom/CommandPaletteResults.svelte`
- **Docs:** `src/lib/docs/CommandPaletteDoc.svelte` (`#command-palette`)
- **Test:** `tests/command-palette-audit.test.js`, `tests/command-palette.test.js`
- **Registry:** `CommandPalette`, `CommandPalette.ResultItem`

| Ekspor | File |
| --- | --- |
| `CommandPalette` | `src/lib/custom/command-palette-compound.js` |
| `CommandPaletteHighlightedText` | `src/lib/custom/command-palette-compound.js` |
| `KUMO_COMMAND_PALETTE_DEFAULT_VARIANTS` | `src/lib/custom/command-palette-compound.js` |
| `KUMO_COMMAND_PALETTE_VARIANTS` | `src/lib/custom/command-palette-compound.js` |

### date-picker

- **Ekspor utama:** `DatePicker`
- **Barrel:** `src/lib/components/date-picker.js`
- **File internal:** `src/lib/custom/DatePickerYear.svelte`
- **Docs:** `src/lib/docs/DatePickerDoc.svelte` (`#date-picker`)
- **Test:** `tests/date-picker-audit.test.js`, `tests/datepicker-year.test.js`, `tests/datepicker.test.js`
- **Registry:** `DatePicker`

| Ekspor | File |
| --- | --- |
| `addDays` | `src/lib/custom/date-utils.js` |
| `addMonths` | `src/lib/custom/date-utils.js` |
| `DatePicker` | `src/lib/custom/DatePicker.svelte` |
| `diffInDays` | `src/lib/custom/date-utils.js` |
| `getMonthMatrix` | `src/lib/custom/date-utils.js` |
| `isBetweenDays` | `src/lib/custom/date-utils.js` |
| `isDateDisabled` | `src/lib/custom/date-utils.js` |
| `isSameDay` | `src/lib/custom/date-utils.js` |

### date-range-picker

- **Ekspor utama:** `DateRangePicker`
- **Barrel:** `src/lib/components/date-range-picker.js`
- **Docs:** —
- **Test:** `tests/date-range-picker.test.js`

| Ekspor | File |
| --- | --- |
| `DateRangePicker` | `src/lib/custom/DateRangePicker.svelte` |

### delete-resource

- **Ekspor utama:** `DeleteResource`
- **Barrel:** `src/lib/components/delete-resource.js`
- **Varian/kelas:** `src/lib/custom/delete-resource-variants.js`
- **Docs:** `src/lib/docs/DeleteResourceDoc.svelte` (`#blocks/delete-resource`)
- **Test:** `tests/delete-resource-audit.test.js`, `tests/delete-resource.test.js`
- **Registry:** `DeleteResource`

| Ekspor | File |
| --- | --- |
| `DeleteResource` | `src/lib/custom/DeleteResource.svelte` |
| `KUMO_DELETE_RESOURCE_DEFAULT_VARIANTS` | `src/lib/custom/delete-resource-variants.js` |
| `KUMO_DELETE_RESOURCE_VARIANTS` | `src/lib/custom/delete-resource-variants.js` |

### dialog

- **Ekspor utama:** `Dialog`
- **Barrel:** `src/lib/components/dialog.js`
- **Compound:** `src/lib/custom/dialog-compound.js`
- **Varian/kelas:** `src/lib/custom/dialog-variants.js`
- **Docs:** `src/lib/docs/DialogDoc.svelte` (`#dialog`)
- **Test:** `tests/dialog-audit.test.js`, `tests/dialog.test.js`
- **Registry:** `Dialog.Root`, `Dialog`, `Dialog.Trigger`, `Dialog.Title`, `Dialog.Description`, `Dialog.Close`

| Ekspor | File |
| --- | --- |
| `Dialog` | `src/lib/custom/dialog-compound.js` |
| `DialogClose` | `src/lib/custom/DialogClose.svelte` |
| `DialogContent` | `src/lib/custom/Dialog.svelte` |
| `DialogDescription` | `src/lib/custom/DialogDescription.svelte` |
| `DialogRoot` | `src/lib/custom/DialogRoot.svelte` |
| `DialogTitle` | `src/lib/custom/DialogTitle.svelte` |
| `DialogTrigger` | `src/lib/custom/DialogTrigger.svelte` |
| `dialogVariants` | `src/lib/custom/dialog-variants.js` |
| `KUMO_DIALOG_DEFAULT_VARIANTS` | `src/lib/custom/dialog-variants.js` |
| `KUMO_DIALOG_STYLING` | `src/lib/custom/dialog-variants.js` |
| `KUMO_DIALOG_VARIANTS` | `src/lib/custom/dialog-variants.js` |

### dropdown

- **Ekspor utama:** `DropdownMenu`
- **Barrel:** `src/lib/components/dropdown.js`
- **Compound:** `src/lib/custom/dropdown-compound.js`
- **Varian/kelas:** `src/lib/custom/dropdown-variants.js`
- **File internal:** `src/lib/custom/DropdownMenuIcon.svelte`, `src/lib/custom/dropdown-offsets.js`
- **Docs:** `src/lib/docs/DropdownDoc.svelte` (`#dropdown`)
- **Test:** `tests/dropdown-audit.test.js`, `tests/dropdown-routing.test.js`, `tests/dropdown-submenu-offsets.test.js`, `tests/dropdown.test.js`
- **Registry:** `DropdownMenu`

| Ekspor | File |
| --- | --- |
| `DropdownMenu` | `src/lib/custom/dropdown-compound.js` |
| `DropdownMenuCheckboxItem` | `src/lib/custom/DropdownMenuCheckboxItem.svelte` |
| `DropdownMenuContent` | `src/lib/custom/DropdownMenuContent.svelte` |
| `DropdownMenuGroup` | `src/lib/custom/dropdown-compound.js` |
| `DropdownMenuItem` | `src/lib/custom/DropdownMenuItem.svelte` |
| `DropdownMenuLabel` | `src/lib/custom/DropdownMenuLabel.svelte` |
| `DropdownMenuLinkItem` | `src/lib/custom/DropdownMenuLinkItem.svelte` |
| `DropdownMenuPopup` | `src/lib/custom/DropdownMenuPopup.svelte` |
| `DropdownMenuPortal` | `src/lib/custom/DropdownMenuPortal.svelte` |
| `DropdownMenuPositioner` | `src/lib/custom/DropdownMenuPositioner.svelte` |
| `DropdownMenuRadioGroup` | `src/lib/custom/DropdownMenuRadioGroup.svelte` |
| `DropdownMenuRadioItem` | `src/lib/custom/DropdownMenuRadioItem.svelte` |
| `DropdownMenuRadioItemIndicator` | `src/lib/custom/DropdownMenuRadioItemIndicator.svelte` |
| `DropdownMenuRoot` | `src/lib/custom/DropdownMenu.svelte` |
| `DropdownMenuSeparator` | `src/lib/custom/DropdownMenuSeparator.svelte` |
| `DropdownMenuShortcut` | `src/lib/custom/DropdownMenuShortcut.svelte` |
| `DropdownMenuSub` | `src/lib/custom/DropdownMenuSub.svelte` |
| `DropdownMenuSubContent` | `src/lib/custom/DropdownMenuSubContent.svelte` |
| `DropdownMenuSubTrigger` | `src/lib/custom/DropdownMenuSubTrigger.svelte` |
| `DropdownMenuTrigger` | `src/lib/custom/DropdownMenuTrigger.svelte` |
| `dropdownVariants` | `src/lib/custom/dropdown-variants.js` |
| `KUMO_DROPDOWN_DEFAULT_VARIANTS` | `src/lib/custom/dropdown-variants.js` |
| `KUMO_DROPDOWN_VARIANTS` | `src/lib/custom/dropdown-variants.js` |

### empty

- **Ekspor utama:** `Empty`
- **Barrel:** `src/lib/components/empty.js`
- **Varian/kelas:** `src/lib/custom/empty-variants.js`
- **Docs:** `src/lib/docs/EmptyDoc.svelte` (`#empty`)
- **Test:** `tests/empty-audit.test.js`, `tests/empty.test.js`
- **Registry:** `Empty`

| Ekspor | File |
| --- | --- |
| `Empty` | `src/lib/custom/Empty.svelte` |
| `emptyVariants` | `src/lib/custom/empty-variants.js` |
| `KUMO_EMPTY_DEFAULT_VARIANTS` | `src/lib/custom/empty-variants.js` |
| `KUMO_EMPTY_VARIANTS` | `src/lib/custom/empty-variants.js` |

### field

- **Ekspor utama:** `Field`
- **Barrel:** `src/lib/components/field.js`
- **Varian/kelas:** `src/lib/custom/field-variants.js`
- **File internal:** `src/lib/custom/FieldContextProbe.svelte`
- **Docs:** `src/lib/docs/FieldDoc.svelte` (`#field`)
- **Test:** `tests/field-audit.test.js`, `tests/field-skeleton-parity.test.js`, `tests/field.test.js`
- **Registry:** `Field`

| Ekspor | File |
| --- | --- |
| `Field` | `src/lib/custom/Field.svelte` |
| `fieldVariants` | `src/lib/custom/field-variants.js` |
| `KUMO_FIELD_DEFAULT_VARIANTS` | `src/lib/custom/field-variants.js` |
| `KUMO_FIELD_VARIANTS` | `src/lib/custom/field-variants.js` |
| `normalizeFieldError` | `src/lib/custom/field-variants.js` |
| `uniqueId` | `src/lib/custom/field-variants.js` |

### flow

- **Ekspor utama:** `Flow`
- **Barrel:** `src/lib/components/flow.js`
- **Compound:** `src/lib/custom/flow-compound.js`
- **Varian/kelas:** `src/lib/custom/flow-variants.js`
- **File internal:** `src/lib/custom/FlowConnectors.svelte`, `src/lib/custom/flow-connectors.js`, `src/lib/custom/flow-layout.js`, `src/lib/custom/flow-state.svelte.js`
- **Docs:** `src/lib/docs/FlowDoc.svelte` (`#flow`)
- **Test:** `tests/flow-audit.test.js`, `tests/flow.test.js`
- **Registry:** `Flow`, `Flow.Node`, `Flow.Parallel`, `Flow.List`, `Flow.Anchor`

| Ekspor | File |
| --- | --- |
| `Anchor` | `src/lib/custom/FlowAnchor.svelte` |
| `Flow` | `src/lib/custom/flow-compound.js` |
| `flowVariants` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_CONNECTORS_CLASSES` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_CONTENT_CLASSES` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_DEFAULT_VARIANTS` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_DISABLED_CONNECTOR_CLASSES` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_NODE_CLASSES` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_VARIANTS` | `src/lib/custom/flow-variants.js` |
| `KUMO_FLOW_WRAPPER_CLASSES` | `src/lib/custom/flow-variants.js` |
| `List` | `src/lib/custom/FlowList.svelte` |
| `Node` | `src/lib/custom/FlowNode.svelte` |
| `Parallel` | `src/lib/custom/FlowParallel.svelte` |
| `Root` | `src/lib/custom/Flow.svelte` |

### grid

- **Ekspor utama:** `Grid`
- **Barrel:** `src/lib/components/grid.js`
- **Docs:** `src/lib/docs/GridDoc.svelte` (`#grid`)
- **Test:** `tests/grid-audit.test.js`, `tests/grid.test.js`
- **Registry:** `Grid`

| Ekspor | File |
| --- | --- |
| `Grid` | `src/lib/custom/Grid.svelte` |
| `GridItem` | `src/lib/custom/GridItem.svelte` |

### icon

- **Ekspor utama:** `Icon`
- **Barrel:** `src/lib/components/icon.js`
- **Docs:** `src/lib/docs/IconDoc.svelte` (`#icon`)
- **Test:** `tests/icon-audit.test.js`, `tests/icon-unwrap.test.js`
- **Registry:** `Icon`

| Ekspor | File |
| --- | --- |
| `Icon` | `src/lib/custom/Icon.svelte` |

### inline-copy-text

- **Ekspor utama:** `InlineCopyText`
- **Barrel:** `src/lib/components/inline-copy-text.js`
- **Varian/kelas:** `src/lib/custom/inline-copy-text-variants.js`
- **Docs:** `src/lib/docs/InlineCopyTextDoc.svelte` (`#inline-copy-text`)
- **Test:** `tests/inline-copy-text-audit.test.js`, `tests/inline-copy-text.test.js`
- **Registry:** `InlineCopyText`

| Ekspor | File |
| --- | --- |
| `COPIED_FEEDBACK_MS` | `src/lib/custom/inline-copy-text-variants.js` |
| `InlineCopyText` | `src/lib/custom/InlineCopyText.svelte` |
| `KUMO_INLINE_COPY_TEXT_DEFAULT_VARIANTS` | `src/lib/custom/inline-copy-text-variants.js` |
| `KUMO_INLINE_COPY_TEXT_STYLING` | `src/lib/custom/inline-copy-text-variants.js` |
| `KUMO_INLINE_COPY_TEXT_VARIANTS` | `src/lib/custom/inline-copy-text-variants.js` |

### input

- **Ekspor utama:** `Input`
- **Barrel:** `src/lib/components/input.js`
- **Varian/kelas:** `src/lib/custom/input-variants.js`
- **File internal:** `src/lib/custom/InputAreaControl.svelte`, `src/lib/custom/InputControl.svelte`
- **Docs:** `src/lib/docs/InputDoc.svelte` (`#input`)
- **Test:** `tests/input-area-audit.test.js`, `tests/input-area-doc.smoke.test.js`, `tests/input-audit.test.js`, `tests/input.test.js`
- **Registry:** `Input`

| Ekspor | File |
| --- | --- |
| `Input` | `src/lib/custom/Input.svelte` |
| `InputArea` | `src/lib/custom/InputArea.svelte` |
| `inputVariants` | `src/lib/custom/input-variants.js` |
| `KUMO_INPUT_DEFAULT_VARIANTS` | `src/lib/custom/input-variants.js` |
| `KUMO_INPUT_VARIANTS` | `src/lib/custom/input-variants.js` |
| `Textarea` | `src/lib/custom/InputArea.svelte` |

### input-group

- **Ekspor utama:** `InputGroup`
- **Barrel:** `src/lib/components/input-group.js`
- **Varian/kelas:** `src/lib/custom/input-group-variants.js`
- **Docs:** `src/lib/docs/InputGroupDoc.svelte` (`#input-group`)
- **Test:** `tests/input-group-audit.test.js`, `tests/input-group.test.js`
- **Registry:** `InputGroup`

| Ekspor | File |
| --- | --- |
| `COMPACT_BUTTON_SIZE` | `src/lib/custom/input-group-variants.js` |
| `INPUT_GROUP_HAS_CLASSES` | `src/lib/custom/input-group-variants.js` |
| `INPUT_GROUP_MODE_CLASSES` | `src/lib/custom/input-group-variants.js` |
| `INPUT_GROUP_SIZE` | `src/lib/custom/input-group-variants.js` |
| `INPUT_GROUP_SIZES` | `src/lib/custom/input-group-variants.js` |
| `InputGroup` | `src/lib/custom/InputGroup.svelte` |
| `InputGroupAddon` | `src/lib/custom/InputGroupAddon.svelte` |
| `InputGroupButton` | `src/lib/custom/InputGroupButton.svelte` |
| `InputGroupInput` | `src/lib/custom/InputGroupInput.svelte` |
| `InputGroupSuffix` | `src/lib/custom/InputGroupSuffix.svelte` |
| `KUMO_INPUT_GROUP_DEFAULT_VARIANTS` | `src/lib/custom/input-group-variants.js` |
| `KUMO_INPUT_GROUP_VARIANTS` | `src/lib/custom/input-group-variants.js` |

### label

- **Ekspor utama:** `Label`
- **Barrel:** `src/lib/components/label.js`
- **Varian/kelas:** `src/lib/custom/label-variants.js`
- **Docs:** `src/lib/docs/LabelDoc.svelte` (`#label`)
- **Test:** `tests/label-audit.test.js`
- **Registry:** `Label`, `Label.FormLabel`

| Ekspor | File |
| --- | --- |
| `Label` | `src/lib/custom/Label.svelte` |

### layer-card

- **Ekspor utama:** `LayerCard`
- **Barrel:** `src/lib/components/layer-card.js`
- **Compound:** `src/lib/custom/layer-card-compound.js`
- **Varian/kelas:** `src/lib/custom/layer-card-variants.js`
- **File internal:** `src/lib/custom/LayerCard.svelte`
- **Docs:** `src/lib/docs/LayerCardDoc.svelte` (`#layer-card`)
- **Test:** `tests/layercard-audit.test.js`
- **Registry:** `LayerCard`

| Ekspor | File |
| --- | --- |
| `LayerCard` | `src/lib/custom/layer-card-compound.js` |
| `LayerCardPrimary` | `src/lib/custom/LayerCardPrimary.svelte` |
| `LayerCardSecondary` | `src/lib/custom/LayerCardSecondary.svelte` |

### layer-dialog

- **Ekspor utama:** `LayerDialog`
- **Barrel:** `src/lib/components/layer-dialog.js`
- **Compound:** `src/lib/custom/layer-dialog-compound.js`
- **Varian/kelas:** `src/lib/custom/layer-dialog-variants.js`
- **Docs:** `src/lib/docs/LayerDialogDoc.svelte` (`#layer-dialog`)
- **Test:** `tests/layer-dialog-audit.test.js`, `tests/layer-dialog-doc.smoke.test.js`, `tests/layer-dialog.test.js`
- **Registry:** `LayerDialog.Root`, `LayerDialog.Alert`, `LayerDialog.Trigger`, `LayerDialog.Content`, `LayerDialog.Title`, `LayerDialog.Description`, `LayerDialog.Body`, `LayerDialog.Separator`, `LayerDialog.Actions`, `LayerDialog.Action`

| Ekspor | File |
| --- | --- |
| `KUMO_LAYER_DIALOG_DEFAULT_VARIANTS` | `src/lib/custom/layer-dialog-variants.js` |
| `KUMO_LAYER_DIALOG_VARIANTS` | `src/lib/custom/layer-dialog-variants.js` |
| `LayerDialog` | `src/lib/custom/layer-dialog-compound.js` |
| `LayerDialogAction` | `src/lib/custom/LayerDialogAction.svelte` |
| `LayerDialogActions` | `src/lib/custom/LayerDialogActions.svelte` |
| `LayerDialogAlert` | `src/lib/custom/LayerDialogAlert.svelte` |
| `LayerDialogBody` | `src/lib/custom/LayerDialogBody.svelte` |
| `LayerDialogContent` | `src/lib/custom/LayerDialogContent.svelte` |
| `LayerDialogDescription` | `src/lib/custom/LayerDialogDescription.svelte` |
| `layerDialogPopupClasses` | `src/lib/custom/layer-dialog-variants.js` |
| `LayerDialogRoot` | `src/lib/custom/LayerDialogRoot.svelte` |
| `LayerDialogSeparator` | `src/lib/custom/LayerDialogSeparator.svelte` |
| `LayerDialogTitle` | `src/lib/custom/LayerDialogTitle.svelte` |
| `LayerDialogTrigger` | `src/lib/custom/LayerDialogTrigger.svelte` |
| `layerDialogViewportClasses` | `src/lib/custom/layer-dialog-variants.js` |

### link

- **Ekspor utama:** `Link`
- **Barrel:** `src/lib/components/link.js`
- **Compound:** `src/lib/custom/link-compound.js`
- **Varian/kelas:** `src/lib/custom/link-variants.js`
- **File internal:** `src/lib/custom/Link.svelte`
- **Docs:** `src/lib/docs/LinkDoc.svelte` (`#link`)
- **Test:** `tests/link-audit.test.js`, `tests/link-button.test.js`, `tests/link.test.js`
- **Registry:** `Link`

| Ekspor | File |
| --- | --- |
| `KUMO_LINK_DEFAULT_VARIANTS` | `src/lib/custom/link-variants.js` |
| `KUMO_LINK_VARIANTS` | `src/lib/custom/link-variants.js` |
| `Link` | `src/lib/custom/link-compound.js` |
| `LinkExternalIcon` | `src/lib/custom/LinkExternalIcon.svelte` |
| `LinkProvider` | `src/lib/custom/LinkProvider.svelte` |
| `linkVariants` | `src/lib/custom/link-variants.js` |

### loader

- **Ekspor utama:** `Loader`
- **Barrel:** `src/lib/components/loader.js`
- **Varian/kelas:** `src/lib/custom/loader-variants.js`
- **Docs:** `src/lib/docs/LoaderDoc.svelte` (`#loader`)
- **Test:** `tests/loader-audit.test.js`
- **Registry:** `Loader`

| Ekspor | File |
| --- | --- |
| `Loader` | `src/lib/custom/Loader.svelte` |
| `SkeletonLine` | `src/lib/custom/SkeletonLine.svelte` |

### locale-provider

- **Ekspor utama:** `KumoLocaleProvider`
- **Barrel:** `src/lib/components/locale-provider.js`
- **Docs:** —
- **Test:** `tests/locale-provider.test.js`

| Ekspor | File |
| --- | --- |
| `KumoLocaleProvider` | `src/lib/custom/KumoLocaleProvider.svelte` |

### meter

- **Ekspor utama:** `Meter`
- **Barrel:** `src/lib/components/meter.js`
- **Docs:** `src/lib/docs/MeterDoc.svelte` (`#meter`)
- **Test:** `tests/meter-audit.test.js`, `tests/meter.test.js`
- **Registry:** `Meter`

| Ekspor | File |
| --- | --- |
| `Meter` | `src/lib/custom/Meter.svelte` |

### page-header

- **Ekspor utama:** `PageHeader`
- **Barrel:** `src/lib/components/page-header.js`
- **Docs:** `src/lib/docs/PageHeaderDoc.svelte` (`#blocks/page-header`)
- **Test:** `tests/page-header-audit.test.js`, `tests/page-header.test.js`
- **Registry:** `PageHeader`

| Ekspor | File |
| --- | --- |
| `KUMO_PAGE_HEADER_DEFAULT_VARIANTS` | `src/lib/custom/PageHeader.svelte` |
| `KUMO_PAGE_HEADER_VARIANTS` | `src/lib/custom/PageHeader.svelte` |
| `PageHeader` | `src/lib/custom/PageHeader.svelte` |
| `pageHeaderVariants` | `src/lib/custom/PageHeader.svelte` |

### pagination

- **Ekspor utama:** `Pagination`
- **Barrel:** `src/lib/components/pagination.js`
- **Compound:** `src/lib/custom/pagination-compound.js`
- **Varian/kelas:** `src/lib/custom/pagination-variants.js`
- **File internal:** `src/lib/custom/Pagination.svelte`
- **Docs:** `src/lib/docs/PaginationDoc.svelte` (`#pagination`)
- **Test:** `tests/pagination-audit.test.js`, `tests/pagination.test.js`
- **Registry:** `Pagination`, `Pagination.Info`, `Pagination.PageSize`, `Pagination.Controls`, `Pagination.Separator`

| Ekspor | File |
| --- | --- |
| `DEFAULT_PAGE_SIZE_OPTIONS` | `src/lib/custom/pagination-variants.js` |
| `KUMO_PAGINATION_DEFAULT_VARIANTS` | `src/lib/custom/pagination-variants.js` |
| `KUMO_PAGINATION_VARIANTS` | `src/lib/custom/pagination-variants.js` |
| `Pagination` | `src/lib/custom/pagination-compound.js` |
| `PaginationControls` | `src/lib/custom/pagination-compound.js` |
| `PaginationInfo` | `src/lib/custom/pagination-compound.js` |
| `PaginationPageSize` | `src/lib/custom/pagination-compound.js` |
| `PaginationRoot` | `src/lib/custom/pagination-compound.js` |
| `PaginationSeparator` | `src/lib/custom/pagination-compound.js` |
| `paginationVariants` | `src/lib/custom/pagination-variants.js` |

### popover

- **Ekspor utama:** `Popover`
- **Barrel:** `src/lib/components/popover.js`
- **Compound:** `src/lib/custom/popover-compound.js`
- **Varian/kelas:** `src/lib/custom/popover-variants.js`
- **Docs:** `src/lib/docs/PopoverDoc.svelte` (`#popover`)
- **Test:** `tests/popover-audit.test.js`, `tests/popover.test.js`
- **Registry:** `Popover`, `Popover.Trigger`, `Popover.Portal`, `Popover.Backdrop`, `Popover.Positioner`, `Popover.Popup`, `Popover.Arrow`, `Popover.Viewport`, `Popover.Content`, `Popover.Title`, `Popover.Description`, `Popover.Close`

| Ekspor | File |
| --- | --- |
| `KUMO_POPOVER_DEFAULT_VARIANTS` | `src/lib/custom/popover-variants.js` |
| `KUMO_POPOVER_VARIANTS` | `src/lib/custom/popover-variants.js` |
| `Popover` | `src/lib/custom/popover-compound.js` |
| `PopoverArrow` | `src/lib/custom/PopoverArrow.svelte` |
| `PopoverBackdrop` | `src/lib/custom/PopoverBackdrop.svelte` |
| `PopoverClose` | `src/lib/custom/PopoverClose.svelte` |
| `PopoverContent` | `src/lib/custom/PopoverContent.svelte` |
| `PopoverDescription` | `src/lib/custom/PopoverDescription.svelte` |
| `PopoverPopup` | `src/lib/custom/PopoverPopup.svelte` |
| `PopoverPortal` | `src/lib/custom/PopoverPortal.svelte` |
| `PopoverPositioner` | `src/lib/custom/PopoverPositioner.svelte` |
| `PopoverRoot` | `src/lib/custom/PopoverRoot.svelte` |
| `PopoverTitle` | `src/lib/custom/PopoverTitle.svelte` |
| `PopoverTrigger` | `src/lib/custom/PopoverTrigger.svelte` |
| `popoverVariants` | `src/lib/custom/popover-variants.js` |
| `PopoverViewport` | `src/lib/custom/PopoverViewport.svelte` |

### radio

- **Ekspor utama:** `Radio`
- **Barrel:** `src/lib/components/radio.js`
- **Compound:** `src/lib/custom/radio-compound.js`
- **Varian/kelas:** `src/lib/custom/radio-variants.js`
- **Docs:** `src/lib/docs/RadioDoc.svelte` (`#radio`)
- **Test:** `tests/radio-audit.test.js`, `tests/radio.test.js`
- **Registry:** `Radio`, `Radio.Group`, `Radio.Legend`, `Radio.Item`

| Ekspor | File |
| --- | --- |
| `Radio` | `src/lib/custom/RadioGroup.svelte` |
| `RadioGroup` | `src/lib/custom/RadioGroup.svelte` |
| `RadioItem` | `src/lib/custom/RadioItem.svelte` |
| `RadioLegend` | `src/lib/custom/RadioLegend.svelte` |

### resource-list

- **Ekspor utama:** `ResourceList`
- **Barrel:** `src/lib/components/resource-list.js`
- **Docs:** `src/lib/docs/ResourceListDoc.svelte` (`#blocks/resource-list`)
- **Test:** `tests/resource-list-audit.test.js`, `tests/resource-list.test.js`
- **Registry:** `ResourceList`

| Ekspor | File |
| --- | --- |
| `ResourceList` | `src/lib/custom/ResourceList.svelte` |

### select

- **Ekspor utama:** `Select`
- **Barrel:** `src/lib/components/select.js`
- **Compound:** `src/lib/custom/select-compound.js`
- **Varian/kelas:** `src/lib/custom/select-variants.js`
- **File internal:** `src/lib/custom/select-compound.js`
- **Docs:** `src/lib/docs/SelectDoc.svelte` (`#select`)
- **Test:** `tests/select-audit.test.js`, `tests/select.test.js`
- **Registry:** `Select`, `Select.Option`, `Select.Group`, `Select.GroupLabel`, `Select.Separator`

| Ekspor | File |
| --- | --- |
| `KUMO_SELECT_DEFAULT_VARIANTS` | `src/lib/custom/select-variants.js` |
| `KUMO_SELECT_TRIGGER_ICONS` | `src/lib/custom/select-variants.js` |
| `KUMO_SELECT_VARIANTS` | `src/lib/custom/select-variants.js` |
| `Select` | `src/lib/custom/Select.svelte` |
| `SelectGroup` | `src/lib/custom/SelectGroup.svelte` |
| `SelectGroupLabel` | `src/lib/custom/SelectGroupLabel.svelte` |
| `SelectOption` | `src/lib/custom/SelectOption.svelte` |
| `SelectSeparator` | `src/lib/custom/SelectSeparator.svelte` |
| `selectVariants` | `src/lib/custom/select-variants.js` |

### sensitive-input

- **Ekspor utama:** `SensitiveInput`
- **Barrel:** `src/lib/components/sensitive-input.js`
- **Varian/kelas:** `src/lib/custom/sensitive-input-variants.js`
- **Docs:** `src/lib/docs/SensitiveInputDoc.svelte` (`#sensitive-input`)
- **Test:** `tests/sensitive-input-audit.test.js`, `tests/sensitive-input.test.js`
- **Registry:** `SensitiveInput`

| Ekspor | File |
| --- | --- |
| `KUMO_SENSITIVE_INPUT_DEFAULT_VARIANTS` | `src/lib/custom/sensitive-input-variants.js` |
| `KUMO_SENSITIVE_INPUT_VARIANTS` | `src/lib/custom/sensitive-input-variants.js` |
| `SensitiveInput` | `src/lib/custom/SensitiveInput.svelte` |
| `useCopyFeedback` | `src/lib/custom/use-copy-feedback.svelte.js` |

### sidebar

- **Ekspor utama:** `Sidebar`
- **Barrel:** `src/lib/components/sidebar.js`
- **Compound:** `src/lib/custom/sidebar-compound.js`
- **Varian/kelas:** `src/lib/custom/sidebar-variants.js`
- **File internal:** `src/lib/custom/SidebarRoot.svelte`, `src/lib/custom/sidebar-collapse-context.svelte.js`, `src/lib/custom/sidebar-item-context.svelte.js`
- **Docs:** `src/lib/docs/SidebarDoc.svelte` (`#sidebar`)
- **Test:** `tests/sidebar-audit.test.js`, `tests/sidebar-exports.test.js`, `tests/sidebar-registry.test.js`
- **Registry:** `Sidebar`, `Sidebar.Provider`, `Sidebar.MenuSubButton`, `Sidebar.MenuButton`

| Ekspor | File |
| --- | --- |
| `KUMO_SIDEBAR_DEFAULT_VARIANTS` | `src/lib/custom/sidebar-variants.js` |
| `KUMO_SIDEBAR_STYLING` | `src/lib/custom/sidebar-variants.js` |
| `KUMO_SIDEBAR_VARIANTS` | `src/lib/custom/sidebar-variants.js` |
| `Sidebar` | `src/lib/custom/sidebar-compound.js` |
| `SidebarClose` | `src/lib/custom/SidebarClose.svelte` |
| `SidebarCollapsible` | `src/lib/custom/SidebarCollapsible.svelte` |
| `SidebarCollapsibleContent` | `src/lib/custom/SidebarCollapsibleContent.svelte` |
| `SidebarCollapsibleTrigger` | `src/lib/custom/SidebarCollapsibleTrigger.svelte` |
| `SidebarContent` | `src/lib/custom/SidebarContent.svelte` |
| `SidebarFooter` | `src/lib/custom/SidebarFooter.svelte` |
| `SidebarGroup` | `src/lib/custom/SidebarGroup.svelte` |
| `SidebarGroupLabel` | `src/lib/custom/SidebarGroupLabel.svelte` |
| `SidebarHeader` | `src/lib/custom/SidebarHeader.svelte` |
| `SidebarLoading` | `src/lib/custom/SidebarLoading.svelte` |
| `SidebarMenu` | `src/lib/custom/SidebarMenu.svelte` |
| `SidebarMenuBadge` | `src/lib/custom/SidebarMenuBadge.svelte` |
| `SidebarMenuButton` | `src/lib/custom/SidebarMenuButton.svelte` |
| `SidebarMenuChevron` | `src/lib/custom/SidebarMenuChevron.svelte` |
| `SidebarMenuItem` | `src/lib/custom/SidebarMenuItem.svelte` |
| `SidebarMenuSub` | `src/lib/custom/SidebarMenuSub.svelte` |
| `SidebarMenuSubButton` | `src/lib/custom/SidebarMenuSubButton.svelte` |
| `SidebarMenuSubItem` | `src/lib/custom/SidebarMenuSubItem.svelte` |
| `SidebarPanelIcon` | `src/lib/custom/SidebarPanelIcon.svelte` |
| `SidebarProvider` | `src/lib/custom/SidebarProvider.svelte` |
| `SidebarRail` | `src/lib/custom/SidebarRail.svelte` |
| `SidebarResizeHandle` | `src/lib/custom/SidebarResizeHandle.svelte` |
| `SidebarRoot` | `src/lib/custom/sidebar-compound.js` |
| `SidebarSeparator` | `src/lib/custom/SidebarSeparator.svelte` |
| `SidebarSlidingView` | `src/lib/custom/SidebarSlidingView.svelte` |
| `SidebarSlidingViews` | `src/lib/custom/SidebarSlidingViews.svelte` |
| `SidebarTrigger` | `src/lib/custom/SidebarTrigger.svelte` |
| `useSidebar` | `src/lib/custom/sidebar-context.svelte.js` |

### slider

- **Ekspor utama:** `Slider`
- **Barrel:** `src/lib/components/slider.js`
- **Varian/kelas:** `src/lib/custom/slider-variants.js`
- **Docs:** `src/lib/docs/SliderDoc.svelte` (`#slider`)
- **Test:** `tests/slider-audit.test.js`, `tests/slider.test.js`
- **Registry:** `Slider`

| Ekspor | File |
| --- | --- |
| `KUMO_SLIDER_DEFAULT_VARIANTS` | `src/lib/custom/slider-variants.js` |
| `KUMO_SLIDER_VARIANTS` | `src/lib/custom/slider-variants.js` |
| `Slider` | `src/lib/custom/Slider.svelte` |
| `sliderVariants` | `src/lib/custom/slider-variants.js` |

### surface

- **Ekspor utama:** `Surface`
- **Barrel:** `src/lib/components/surface.js`
- **Varian/kelas:** `src/lib/custom/surface-variants.js`
- **Docs:** `src/lib/docs/SurfaceDoc.svelte` (`#surface`)
- **Test:** `tests/surface-audit.test.js`, `tests/surface.test.js`
- **Registry:** `Surface`

| Ekspor | File |
| --- | --- |
| `KUMO_SURFACE_DEFAULT_VARIANTS` | `src/lib/custom/surface-variants.js` |
| `KUMO_SURFACE_VARIANTS` | `src/lib/custom/surface-variants.js` |
| `Surface` | `src/lib/custom/Surface.svelte` |
| `surfaceVariants` | `src/lib/custom/surface-variants.js` |

### switch

- **Ekspor utama:** `Switch`
- **Barrel:** `src/lib/components/switch.js`
- **Compound:** `src/lib/custom/switch-compound.js`
- **Varian/kelas:** `src/lib/custom/switch-variants.js`
- **File internal:** `src/lib/custom/SwitchRender.svelte`
- **Docs:** `src/lib/docs/SwitchDoc.svelte` (`#switch`)
- **Test:** `tests/switch-audit.test.js`, `tests/switch.test.js`
- **Registry:** `Switch`, `Switch.Group`, `Switch.Legend`, `Switch.Item`

| Ekspor | File |
| --- | --- |
| `Switch` | `src/lib/custom/Switch.svelte` |
| `SwitchGroup` | `src/lib/custom/SwitchGroup.svelte` |
| `SwitchItem` | `src/lib/custom/SwitchItem.svelte` |
| `SwitchLegend` | `src/lib/custom/SwitchLegend.svelte` |

### table

- **Ekspor utama:** `Table`
- **Barrel:** `src/lib/components/table.js`
- **Compound:** `src/lib/custom/table-compound.js`
- **Varian/kelas:** `src/lib/custom/table-variants.js`
- **Docs:** `src/lib/docs/TableDoc.svelte` (`#table`)
- **Test:** `tests/table-audit.test.js`, `tests/table-doc.smoke.test.js`, `tests/table.test.js`
- **Registry:** `Table`, `Table.Header`, `Table.Body`, `Table.Head`, `Table.Row`, `Table.Cell`, `Table.CheckHead`, `Table.CheckCell`, `Table.ResizeHandle`

| Ekspor | File |
| --- | --- |
| `Body` | `src/lib/custom/TableBody.svelte` |
| `Cell` | `src/lib/custom/TableCell.svelte` |
| `CheckCell` | `src/lib/custom/TableCheckCell.svelte` |
| `CheckHead` | `src/lib/custom/TableCheckHead.svelte` |
| `Footer` | `src/lib/custom/TableFooter.svelte` |
| `Head` | `src/lib/custom/TableHead.svelte` |
| `Header` | `src/lib/custom/TableHeader.svelte` |
| `KUMO_TABLE_DEFAULT_VARIANTS` | `src/lib/custom/table-variants.js` |
| `KUMO_TABLE_VARIANTS` | `src/lib/custom/table-variants.js` |
| `ResizeHandle` | `src/lib/custom/TableResizeHandle.svelte` |
| `Root` | `src/lib/custom/TableRoot.svelte` |
| `Row` | `src/lib/custom/TableRow.svelte` |
| `stickyColumnClasses` | `src/lib/custom/table-variants.js` |
| `Table` | `src/lib/custom/table-compound.js` |

### table-of-contents

- **Ekspor utama:** `TableOfContents`
- **Barrel:** `src/lib/components/table-of-contents.js`
- **Compound:** `src/lib/custom/table-of-contents-compound.js`
- **Varian/kelas:** `src/lib/custom/table-of-contents-variants.js`
- **Docs:** `src/lib/docs/TableOfContentsDoc.svelte` (`#table-of-contents`)
- **Test:** `tests/table-of-contents-audit.test.js`, `tests/table-of-contents.test.js`
- **Registry:** `TableOfContents`, `TableOfContents.Title`, `TableOfContents.List`, `TableOfContents.Item`, `TableOfContents.Group`

| Ekspor | File |
| --- | --- |
| `Group` | `src/lib/custom/TableOfContentsGroup.svelte` |
| `Item` | `src/lib/custom/TableOfContentsItem.svelte` |
| `KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS` | `src/lib/custom/table-of-contents-variants.js` |
| `KUMO_TABLE_OF_CONTENTS_ITEM_BASE` | `src/lib/custom/table-of-contents-variants.js` |
| `KUMO_TABLE_OF_CONTENTS_NESTED_LIST_CLASSES` | `src/lib/custom/table-of-contents-variants.js` |
| `KUMO_TABLE_OF_CONTENTS_VARIANTS` | `src/lib/custom/table-of-contents-variants.js` |
| `List` | `src/lib/custom/TableOfContentsList.svelte` |
| `Root` | `src/lib/custom/TableOfContentsRoot.svelte` |
| `TableOfContents` | `src/lib/custom/table-of-contents-compound.js` |
| `Title` | `src/lib/custom/TableOfContentsTitle.svelte` |
| `tocVariants` | `src/lib/custom/table-of-contents-variants.js` |

### tabs

- **Ekspor utama:** `Tabs`
- **Barrel:** `src/lib/components/tabs.js`
- **Compound:** `src/lib/custom/tabs-compound.js`
- **Varian/kelas:** `src/lib/custom/tabs-variants.js`
- **Docs:** `src/lib/docs/TabsDoc.svelte` (`#tabs`)
- **Test:** `tests/tabs-audit.test.js`, `tests/tabs.test.js`
- **Registry:** `Tabs`

| Ekspor | File |
| --- | --- |
| `Content` | `src/lib/custom/TabsContent.svelte` |
| `Indicator` | `src/lib/custom/TabsIndicator.svelte` |
| `isTabsVariant` | `src/lib/custom/tabs-variants.js` |
| `KUMO_TABS_DEFAULT_VARIANTS` | `src/lib/custom/tabs-variants.js` |
| `KUMO_TABS_VARIANTS` | `src/lib/custom/tabs-variants.js` |
| `List` | `src/lib/custom/TabsList.svelte` |
| `Root` | `src/lib/custom/TabsRoot.svelte` |
| `Tabs` | `src/lib/custom/tabs-compound.js` |
| `tabsVariants` | `src/lib/custom/tabs-variants.js` |
| `Trigger` | `src/lib/custom/TabsTrigger.svelte` |

### tag-input

- **Ekspor utama:** `TagInput`
- **Barrel:** `src/lib/components/tag-input.js`
- **Varian/kelas:** `src/lib/custom/tag-input-variants.js`
- **Docs:** `src/lib/docs/TagInputDoc.svelte` (`#tag-input`)
- **Test:** `tests/tag-input-audit.test.js`, `tests/tag-input.test.js`
- **Registry:** `TagInput`

| Ekspor | File |
| --- | --- |
| `KUMO_TAG_INPUT_DEFAULT_VARIANTS` | `src/lib/custom/tag-input-variants.js` |
| `KUMO_TAG_INPUT_STYLING` | `src/lib/custom/tag-input-variants.js` |
| `KUMO_TAG_INPUT_VARIANTS` | `src/lib/custom/tag-input-variants.js` |
| `TagInput` | `src/lib/custom/TagInput.svelte` |

### text

- **Ekspor utama:** `Text`
- **Barrel:** `src/lib/components/text.js`
- **Varian/kelas:** `src/lib/custom/text-variants.js`
- **Docs:** `src/lib/docs/TextDoc.svelte` (`#text`)
- **Test:** `tests/text-audit.test.js`
- **Registry:** `Text`

| Ekspor | File |
| --- | --- |
| `Text` | `src/lib/custom/Text.svelte` |

### toast

- **Ekspor utama:** `Toasty`
- **Barrel:** `src/lib/components/toast.js`
- **Varian/kelas:** `src/lib/custom/toast-variants.js`
- **Docs:** `src/lib/docs/ToastDoc.svelte` (`#toast`)
- **Test:** `tests/toast-audit.test.js`, `tests/toast.test.js`
- **Registry:** `Toasty`

| Ekspor | File |
| --- | --- |
| `createKumoToastManager` | `src/lib/custom/toast-manager.svelte.js` |
| `KUMO_TOAST_DEFAULT_VARIANTS` | `src/lib/custom/toast-variants.js` |
| `KUMO_TOAST_STYLING` | `src/lib/custom/toast-variants.js` |
| `KUMO_TOAST_VARIANTS` | `src/lib/custom/toast-variants.js` |
| `ToastProvider` | `src/lib/custom/Toasty.svelte` |
| `toastVariants` | `src/lib/custom/toast-variants.js` |
| `Toasty` | `src/lib/custom/Toasty.svelte` |
| `useKumoToastManager` | `src/lib/custom/toast-manager.svelte.js` |

### toolbar

- **Ekspor utama:** `Toolbar`
- **Barrel:** `src/lib/components/toolbar.js`
- **Compound:** `src/lib/custom/toolbar-compound.js`
- **Varian/kelas:** `src/lib/custom/toolbar-variants.js`
- **Docs:** `src/lib/docs/ToolbarDoc.svelte` (`#toolbar`)
- **Test:** `tests/toolbar-audit.test.js`, `tests/toolbar.test.js`
- **Registry:** `Toolbar`

| Ekspor | File |
| --- | --- |
| `KUMO_TOOLBAR_DEFAULT_VARIANTS` | `src/lib/custom/toolbar-variants.js` |
| `KUMO_TOOLBAR_VARIANTS` | `src/lib/custom/toolbar-variants.js` |
| `Toolbar` | `src/lib/custom/toolbar-compound.js` |
| `TOOLBAR_CONTROL_STYLES` | `src/lib/custom/toolbar-variants.js` |
| `ToolbarButton` | `src/lib/custom/ToolbarButton.svelte` |
| `ToolbarInput` | `src/lib/custom/ToolbarInput.svelte` |
| `ToolbarInputGroup` | `src/lib/custom/ToolbarInputGroup.svelte` |
| `ToolbarLink` | `src/lib/custom/ToolbarLink.svelte` |
| `ToolbarRoot` | `src/lib/custom/Toolbar.svelte` |

### tooltip

- **Ekspor utama:** `Tooltip`
- **Barrel:** `src/lib/components/tooltip.js`
- **Varian/kelas:** `src/lib/custom/tooltip-variants.js`
- **Docs:** `src/lib/docs/TooltipDoc.svelte` (`#tooltip`)
- **Test:** `tests/tooltip-audit.test.js`
- **Registry:** `Tooltip`, `Tooltip.Provider`

| Ekspor | File |
| --- | --- |
| `Tooltip` | `src/lib/custom/Tooltip.svelte` |
| `TooltipProvider` | `src/lib/custom/TooltipProvider.svelte` |

---

## Route dokumentasi

Semua route yang terdaftar di `PAGES` (`src/App.svelte`). Slug dipakai di URL:
`http://localhost:5173/#<slug>`.

| Slug | Halaman |
| --- | --- |
| `accessibility` | `src/lib/docs/AccessibilityDoc.svelte` |
| `autocomplete` | `src/lib/docs/AutocompleteDoc.svelte` |
| `badge` | `src/lib/docs/BadgeDoc.svelte` |
| `banner` | `src/lib/docs/BannerDoc.svelte` |
| `blocks/dashboard` | `src/lib/docs/DashboardDoc.svelte` |
| `blocks/delete-resource` | `src/lib/docs/DeleteResourceDoc.svelte` |
| `blocks/page-header` | `src/lib/docs/PageHeaderDoc.svelte` |
| `blocks/resource-list` | `src/lib/docs/ResourceListDoc.svelte` |
| `blocks/trading-dashboard` | `src/lib/docs/TradingDoc.svelte` |
| `breadcrumbs` | `src/lib/docs/BreadcrumbsDoc.svelte` |
| `button` | `src/lib/docs/ButtonDoc.svelte` |
| `button-group` | `src/lib/docs/ButtonGroupDoc.svelte` |
| `charts` | `src/lib/docs/ChartsDoc.svelte` |
| `charts/colors` | `src/lib/docs/ColorsDoc.svelte` |
| `charts/custom` | `src/lib/docs/CustomChartDoc.svelte` |
| `charts/maps` | `src/lib/docs/MapsDoc.svelte` |
| `charts/sankey` | `src/lib/docs/SankeyDoc.svelte` |
| `charts/timeseries` | `src/lib/docs/TimeseriesDoc.svelte` |
| `checkbox` | `src/lib/docs/CheckboxDoc.svelte` |
| `cli` | `src/lib/docs/CliDoc.svelte` |
| `clipboard-text` | `src/lib/docs/ClipboardTextDoc.svelte` |
| `cloudflare-logo` | `src/lib/docs/CloudflareLogoDoc.svelte` |
| `code` | `src/lib/docs/CodeDoc.svelte` |
| `code-highlighted` | `src/lib/docs/CodeHighlightedDoc.svelte` |
| `collapsible` | `src/lib/docs/CollapsibleDoc.svelte` |
| `colors` | `src/lib/docs/SemanticColorsDoc.svelte` |
| `combobox` | `src/lib/docs/ComboboxDoc.svelte` |
| `command-palette` | `src/lib/docs/CommandPaletteDoc.svelte` |
| `components-vs-blocks` | `src/lib/docs/ComponentsVsBlocksDoc.svelte` |
| `contributing` | `src/lib/docs/ContributingDoc.svelte` |
| `date-picker` | `src/lib/docs/DatePickerDoc.svelte` |
| `dialog` | `src/lib/docs/DialogDoc.svelte` |
| `dropdown` | `src/lib/docs/DropdownDoc.svelte` |
| `empty` | `src/lib/docs/EmptyDoc.svelte` |
| `field` | `src/lib/docs/FieldDoc.svelte` |
| `figma` | `src/lib/docs/FigmaDoc.svelte` |
| `flow` | `src/lib/docs/FlowDoc.svelte` |
| `grid` | `src/lib/docs/GridDoc.svelte` |
| `icon` | `src/lib/docs/IconDoc.svelte` |
| `inline-copy-text` | `src/lib/docs/InlineCopyTextDoc.svelte` |
| `input` | `src/lib/docs/InputDoc.svelte` |
| `input-area` | `src/lib/docs/InputAreaDoc.svelte` |
| `input-group` | `src/lib/docs/InputGroupDoc.svelte` |
| `installation` | `src/lib/docs/InstallationDoc.svelte` |
| `label` | `src/lib/docs/LabelDoc.svelte` |
| `layer-card` | `src/lib/docs/LayerCardDoc.svelte` |
| `layer-dialog` | `src/lib/docs/LayerDialogDoc.svelte` |
| `link` | `src/lib/docs/LinkDoc.svelte` |
| `loader` | `src/lib/docs/LoaderDoc.svelte` |
| `meter` | `src/lib/docs/MeterDoc.svelte` |
| `pagination` | `src/lib/docs/PaginationDoc.svelte` |
| `popover` | `src/lib/docs/PopoverDoc.svelte` |
| `radio` | `src/lib/docs/RadioDoc.svelte` |
| `registry` | `src/lib/docs/RegistryDoc.svelte` |
| `select` | `src/lib/docs/SelectDoc.svelte` |
| `sensitive-input` | `src/lib/docs/SensitiveInputDoc.svelte` |
| `sidebar` | `src/lib/docs/SidebarDoc.svelte` |
| `skeleton-line` | `src/lib/docs/SkeletonLineDoc.svelte` |
| `slider` | `src/lib/docs/SliderDoc.svelte` |
| `streaming` | `src/lib/docs/StreamingDoc.svelte` |
| `surface` | `src/lib/docs/SurfaceDoc.svelte` |
| `switch` | `src/lib/docs/SwitchDoc.svelte` |
| `table` | `src/lib/docs/TableDoc.svelte` |
| `table-of-contents` | `src/lib/docs/TableOfContentsDoc.svelte` |
| `tabs` | `src/lib/docs/TabsDoc.svelte` |
| `tag-input` | `src/lib/docs/TagInputDoc.svelte` |
| `text` | `src/lib/docs/TextDoc.svelte` |
| `toast` | `src/lib/docs/ToastDoc.svelte` |
| `toolbar` | `src/lib/docs/ToolbarDoc.svelte` |
| `tooltip` | `src/lib/docs/TooltipDoc.svelte` |

---

## File bersama & pendukung

Bukan komponen, tapi sering ikut tersentuh saat mengedit.

| Kebutuhan | File |
| --- | --- |
| Shell & route aplikasi | `src/App.svelte`, `src/main.js`, `index.html` |
| CSS shell dokumentasi | `src/app.css` |
| Token warna | `src/tokens.css` |
| Binding CSS komponen | `src/lib/styles/binding.css` |
| Entry style Tailwind / standalone | `src/lib/styles/tailwind.css`, `src/lib/styles/standalone.css` |
| Helper `cn`, media query, render arg | `src/utils/cn.js`, `src/utils/media-query.js`, `src/utils/render-arg.js`, `src/utils/resolve-variant.js`, `src/utils/unwrap-lazy-element.js` |
| Registry props | `src/lib/docs/component-registry.js` |
| Navigasi sidebar | `src/lib/docs/nav-data.js` |
| Komponen docs (preview, snippet, props, search) | `src/lib/docs/ComponentExample.svelte`, `Snippet.svelte`, `PropsTable.svelte`, `SearchDialog.svelte`, `TableOfContents.svelte`, `ThemeToggle.svelte`, `ColorTokenReference.svelte` |
| Highlighter & parser snippet | `src/lib/docs/code-highlighter.js`, `src/lib/docs/parse-snippet.js`, `src/lib/docs/button-group-snippets.js` |
| Daftar token hasil generate | `src/lib/docs/color-tokens.js` |
| Setup test | `tests/setup.js`, `tests/global-setup.js`, `tests/upstream.js` |
| Konvensi komponen / test | `src/lib/custom/AGENTS.md`, `tests/AGENTS.md` |

### Script

| Perintah | Script | Yang dihasilkan / dilakukan |
| --- | --- | --- |
| `npm run dev` | `scripts/bump-build.js` → Vite | Naikkan build number, jalankan docs di `:5173` |
| `npm run build` | `scripts/bump-build.js`, `scripts/build-styles.mjs` | `dist/` + `dist/styles/standalone.css` |
| `npm run catalog` | `scripts/generate-component-catalog.js` | `KUMO-COMPONENTS.md` |
| `npm run catalog:map` | `scripts/generate-component-map.mjs` | Dokumen ini |
| `npm run catalog:tokens` | `scripts/generate-color-tokens.mjs` | `src/lib/docs/color-tokens.js` |
| `npm run catalog:snippets` | `scripts/gen-pasted-snippets.mjs` | `tests/fixtures/pasted/*.svelte` |
| `npm run test:layout` | `scripts/check-layout-overflow.mjs` | Audit overflow di Chrome nyata |
| `npm run check:tokens` / `check:styles` | generator terkait dengan `--check` | Gagal kalau hasil generate basi |
| Analisis snippet | `scripts/analyse-snippet-fragments.mjs` | Laporan snippet yang belum utuh |
| Parity heading | `scripts/check-heading-parity.mjs` | Bandingkan heading docs dengan `original/` |
| Audit responsif | `scripts/responsive-audit.mjs` | Tangkapan/ukur lebar viewport |


> `original/` tidak ada di clone bersih (di-gitignore). Test paritas upstream
> otomatis di-skip lewat `tests/upstream.js`.

