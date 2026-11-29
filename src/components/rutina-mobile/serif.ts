import { Nunito } from 'next/font/google'

/**
 * Font aksen editorial Rutina v4 — Nunito.
 *
 * Redesain v4.0 "Warm Clay Play": suara editorial aplikasi (wordmark
 * splash, sapaan Beranda, judul kartu jurnal, kutipan) kini memakai
 * Nunito — terminal bulat wajib gaya claymorphism (pedoman typography.csv
 * #71 "Claymorphism Mobile" dari skill UI UX Pro Max). Nunito Black 900
 * untuk momen brand terbesar, italic untuk kutipan yang hangat.
 *
 * Instance yang sama juga dipakai RootLayout sebagai --font-nunito
 * (dipetakan ke --font-display di globals.css) — satu unduhan font,
 * dua peran: display operasional & aksen editorial.
 */
export const editorialFont = Nunito({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-nunito',
})
