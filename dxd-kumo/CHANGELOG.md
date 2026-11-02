# Changelog

Semua perubahan user-facing dicatat di sini, ditulis bareng kode di ronde yang sama.

## [Unreleased]

### Added 2026-11-02
- `[loader]` port Loader (sm 16 / base 24 / lg 32 / custom number, role=status, aria-label) + LoaderDoc (Default, Sizes, Installation, API Reference)
- `[m0]` fondasi: `cn()` conflict-aware, `resolveVariant`, App shell + docs routing awal

### Added 2026-11-02
- `[tooltip]` port Tooltip (native hover/focus + delay, side top/bottom/left/right, disabled) + TooltipDoc (Basic, Sides, Multiple, Long Content, Delay Control, API). Catatan: Bits UI Tooltip crash saat mount (disimpan di Tooltip.bits.bak buat investigasi), implementasi pakai native dulu.

### Fixed 2026-11-02
- `[audit]` `cn()`: ganti dedupe handmade (prefix sebelum `-` pertama, salah bunuh `text-sm` + `text-kumo-default`) dengan `tailwind-merge` langsung — setara source `cn.ts` (`export { cn } from "cn"`). Terverifikasi: `text-sm`+`text-kumo-default` keduanya survive, `rounded-lg`+`rounded-full` → `rounded-full`, `px-2`+`py-1` keduanya survive.
