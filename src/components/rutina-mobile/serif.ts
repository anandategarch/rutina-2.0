import localFont from 'next/font/local'

/**
 * Font identitas Rutina v7 — "Calm Editorial Utility" (SELF-HOSTED).
 *
 * Pasangan tipografi v7 (dipertahankan dari v6):
 *
 *   · Nunito    → DISPLAY (editorialFont) — ujung huruf membulat,
 *                 hangat & tenang. Heading utama weight 700 (Nunito
 *                 Bold — calm editorial; identitas 800 ExtraBold era
 *                 clay dipensiunkan).
 *   · DM Sans   → BODY (bodyFont) — geometris tenang, keterbacaan
 *                 tinggi untuk teks operasional & angka tabular
 *                 (body 15px).
 *   · Geist Mono → ANGKA TEKNIS (dipasang RootLayout →
 *                 --font-geist-mono): KPI, kode, dan angka finansial
 *                 bila konteksnya membutuhkan mono.
 *
 * Nama export `editorialFont` dipertahankan (pewaris v3–v5) agar seluruh
 * konsumen tetap hidup tanpa perubahan; kini ia adalah instance Nunito.
 * Instance bersama yang sama dipakai RootLayout sebagai --font-nunito
 * (dipetakan ke --font-display) dan --font-dm-sans (dipetakan ke
 * --font-sans) — satu unduhan per peran, tanpa kembaran.
 *
 * MENGAPA SELF-HOST (bukan next/font/google)? Build produksi Vercel
 * gagal intermiten dengan "next/font/google queries have exactly one
 * entry" — bug vercel/next.js#99114: Google Fonts kadang (±1–2% respons)
 * mengembalikan URL tanpa ekstensi `/l/font?kit=…&skey=…` yang tidak
 * bisa diparse replacer font Turbopack. Dengan berkas woff2 lokal
 * (diunduh sekali via `scripts/fetch-fonts.py`, subset latin — paritas
 * `subsets: ['latin']`), build jadi deterministik: tanpa jaringan saat
 * build, tanpa flake, tanpa rate-limit. Variabel CSS tidak berubah.
 *
 * Google menyajikan Nunito & DM Sans sebagai font VARIABEL — satu
 * berkas per gaya menjangkau seluruh rentang weight (Nunito 200–1000,
 * DM Sans 100–1000), sehingga cukup 5 berkas untuk tiga keluarga;
 * deklarasi `weight: '200 1000'` membuat setiap weight dalam rentang
 * dirender sebagai instance asli font variabel (bukan sintesis).
 */
export const editorialFont = localFont({
  src: [
    { path: '../../fonts/nunito-var-normal.woff2', weight: '200 1000', style: 'normal' },
    { path: '../../fonts/nunito-var-italic.woff2', weight: '200 1000', style: 'italic' },
  ],
  variable: '--font-nunito',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

export const bodyFont = localFont({
  src: [
    { path: '../../fonts/dm-sans-var-normal.woff2', weight: '100 1000', style: 'normal' },
    { path: '../../fonts/dm-sans-var-italic.woff2', weight: '100 1000', style: 'italic' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  adjustFontFallback: 'Arial',
})
