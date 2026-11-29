import localFont from 'next/font/local'

/**
 * Font identitas Rutina v6 — "Sunrise Clay" (SELF-HOSTED).
 *
 * Pasangan KANONIK skill UI UX Pro Max untuk produk Habit Tracker
 * (typography.csv #95 "Claymorphism Mobile (Nunito + DM Sans)"):
 *
 *   · Nunito    → DISPLAY (editorialFont) — ujung huruf membulat,
 *                 hangat & ceria ("Playful + Rounded + Friendly" —
 *                 ui-reasoning.csv #95). Heading TIDAK PERNAH di bawah
 *                 weight 700; identitas memakai 800 (ExtraBold).
 *   · DM Sans   → BODY (bodyFont) — geometris tenang 500, keterbacaan
 *                 tinggi untuk teks operasional & angka tabular.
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
