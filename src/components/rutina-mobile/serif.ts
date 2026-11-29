import { DM_Sans, Nunito } from 'next/font/google'

/**
 * Font identitas Rutina v6 — "Sunrise Clay".
 *
 * Kembali ke pasangan KANONIK skill UI UX Pro Max untuk produk Habit
 * Tracker (typography.csv #95 "Claymorphism Mobile (Nunito + DM Sans)"):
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
 */
export const editorialFont = Nunito({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-nunito',
})

export const bodyFont = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
})
