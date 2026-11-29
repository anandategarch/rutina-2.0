import { Plus_Jakarta_Sans } from 'next/font/google'

/**
 * Font identitas Rutina v5 — Plus Jakarta Sans.
 *
 * Redesain v5.0 "Bento Sunrise": tipografi SEKELUARGA mengikuti pairing
 * "Friendly SaaS" (typography.csv #13 dari skill UI UX Pro Max) — satu
 * keluarga geometris-humanis modern untuk display DAN body, menggantikan
 * pasangan Nunito (display) + DM Sans (body) v4.
 *
 * Instance bersama yang sama dipakai RootLayout sebagai --font-jakarta
 * (dipetakan ke --font-display DAN --font-sans di globals.css) — satu
 * unduhan font, dua peran: display operasional & aksen editorial
 * (sapaan Beranda, wordmark splash, kutipan — italic untuk hangat).
 */
export const editorialFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-jakarta',
})
