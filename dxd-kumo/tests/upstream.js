import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

/**
 * Akses ke folder acuan upstream di `original/`.
 *
 * Kenapa modul ini ada: `original/` di-gitignore dan hanya dipakai sebagai pembanding.
 * Ia tidak selalu ada — clone bersih tidak punya, dan salinan proyek tanpa folder itu
 * juga tidak. Sebelumnya sebagian test menulis path ABSOLUT ke mesin pengembang:
 *
 *   readFileSync('/home/dian/deepseek/project/km-2/original/…')
 *
 * Akibatnya test itu hanya lulus di satu mesin. Di mesin lain gagal ENOENT, dan di
 * salinan yang tidak menyertakan `original/` ia diam-diam membaca repo asli sehingga
 * "lulus" secara menyesatkan.
 *
 * Semua pembacaan acuan sekarang lewat sini. Fungsi mengembalikan `null` kalau
 * filenya tidak ada, jadi test bisa di-skip dengan jujur alih-alih crash.
 *
 * Vitest dijalankan dari `dxd-kumo/`, jadi akar repo adalah `process.cwd()/..`.
 * `KM2_ROOT` bisa menimpanya kalau struktur foldernya berbeda.
 */
export const KM2_ROOT = process.env.KM2_ROOT
  ? resolve(process.env.KM2_ROOT)
  : resolve(process.cwd(), '..');

export const ORIGINAL_DIR = join(KM2_ROOT, 'original');

/** Path absolut sebuah file acuan, mis. `upstreamPath('packages/kumo/src/…')`. */
export function upstreamPath(relativeToOriginal) {
  return join(ORIGINAL_DIR, relativeToOriginal);
}

/** Isi file acuan, atau `null` kalau folder acuan / filenya tidak ada. */
export function readUpstream(relativeToOriginal) {
  const file = upstreamPath(relativeToOriginal);
  if (!existsSync(file)) return null;
  try {
    return readFileSync(file, 'utf8');
  } catch {
    return null;
  }
}

/** Apakah sebuah path (file atau folder) acuan tersedia. */
export function hasUpstream(relativeToOriginal) {
  return existsSync(upstreamPath(relativeToOriginal));
}

/** Daftar isi sebuah folder acuan, atau `[]` kalau tidak ada. */
export function readdirUpstream(relativeToOriginal) {
  const dir = upstreamPath(relativeToOriginal);
  if (!existsSync(dir)) return [];
  try {
    return readdirSync(dir);
  } catch {
    return [];
  }
}

/** Apakah seluruh folder acuan tersedia sama sekali. */
export const hasOriginal = existsSync(ORIGINAL_DIR);
