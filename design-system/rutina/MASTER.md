# RUTINA — MASTER Design System (v4.0 "Warm Clay Play")

> Sumber kebenaran visual global. Dihasilkan mengikuti workflow skill
> **UI UX Pro Max** (nextlevelbuilder/ui-ux-pro-max-skill) — Step 2
> `--design-system` + verifikasi domain (colors.csv, styles.csv,
> typography.csv, motion.csv). File per-halaman di `pages/` (jika ada)
> menimpa MASTER.

## 1. Identitas

- **Produk**: Rutina 2.0 — habit tracker + fitness + finance + jurnal (PWA Indonesia)
- **Arah gaya**: **Claymorphism + Micro-interactions + Bento** (ui-reasoning #94 Habit Tracker; alt terverifikasi: Flat Design untuk fallback performa)
- **Dials**: variance 6/10 (ceria, bukan kabut), motion 6/10 (spring bounce terkontrol), density 5/10
- **Anti-pattern yang ditolak**: muted colors + low energy; dashboard administratif; serifs klasik; kontras di bawah AA

## 2. Warna (colors.csv — Habit Tracker palette + ekstensi modul)

### Terang (default)
| Peran | Nilai | Catatan |
|---|---|---|
| background | `#FFFBEB` | krem amber hangat |
| foreground / ink | `#292524` | batu hangat (adaptasi #0F172A tanpa tint biru) |
| card | `#FFFFFF` | fg `#292524` |
| muted | `#FFF7E6` (linen) | fg `#79716B` |
| secondary / accent-hover | `#FEF6DE` (mist) | fg `#292524` |
| border | amber-900/14% (`rgb(120 53 15 / 14%)`) | strong 26% |
| **primary (aksi)** | `#B45309` amber-700 | fg putih — 4.5:1 AA |
| primary-hover | `#92400E` amber-800 | |
| ring | `#D97706` amber-600 | |
| destructive | `#DC2626` | fg putih |
| success | `#047857` | teks AA di atas terang |
| warning | `#B45309` | |
| hero | gradasi `#B45309 → #92400E` | teks `#FFFBEB`, aksen `#FDE68A` |
| editorial | `#FEF3C7` | kutipan & kartu suasana |
| sidebar | `#451A03` roast | teks `#FFF8E7`, pil aktif `#FDE68A` |

### Modul (per domain)
| Modul | base | strong | soft |
|---|---|---|---|
| kebiasaan (habits) | `#059669` emerald | `#047857` | `#D1FAE5` |
| bugar (fitness) | `#EA580C` orange | `#C2410C` | `#FFEDD5` |
| keuangan (finance) | `#0D9488` teal | `#0F766E` | `#CCFBF1` |
| jurnal (journal) | `#8B5CF6` violet | `#6D28D9` | `#EDE9FE` |
| statistik (stats) | `#C026D3` fuchsia | `#86198F` | `#FAE8FF` |
| profil | `#A16207` cocoa | `#713F12` | `#F5EFE0` |

### Gelap (.dark)
bg `#1A120B` · surface `#282016` / `#332A1D` · teks `#F7F1E5` / `#A8A196` ·
border putih 12% · primary `#F59E0B` (fg `#431407`) · ring `#FBBF24` ·
hero tetap amber (tidak terbalik) · modul memakai varian terang per base.

### Kategori kebiasaan (candy)
kebiasaan `#10B981` · kerja `#84CC16` · kesehatan `#F97316` · pribadi `#EC4899` · belajar `#8B5CF6`

## 3. Tipografi (typography.csv #71 — Claymorphism Mobile)

- **Display/judul**: `Nunito` 800/900 — terminal bulat WAJIB; dipakai via
  `text-fluid-page`, `text-fluid-editorial`, `text-fluid-hero/title`, wordmark.
- **Body operasional**: `DM Sans` 400/500/700 — 14px body (densitas data Rutina
  dipertahankan; deviasi sadar dari rekomendasi 16px agar 4.200 baris layar
  keuangan tidak meluap), line-height 1.55.
- **Aksen editorial**: instance Nunito bersama (`editorialFont`, italic untuk kutipan).
- Angka KPI: `tabular-nums`, weight 600–700.

## 4. Bentuk & elevasi (styles.csv claymorphism)

- Radius: sm 10 · md 14 · lg 18 · xl 22 · 2xl 26 · sheet 30 (penuh clay).
- Bayangan ganda: drop hangat `rgb(120 53 15 / 10%)` + inset highlight
  `inset 0 1px 0 rgb(255 255 255 / 55%)`; mode gelap memakai bayangan hitam.
- Tekan: scale 0.98, lepas mengeluang `cubic-bezier(0.34, 1.56, 0.64, 1)` 200ms.
- Border: hairline amber, bukan garis tegas abu.

## 5. Motion (motion.csv)

| Interaksi | Nilai |
|---|---|
| mikro (chip/ikon) | 150ms |
| tekan tombol | 200ms |
| kartu hover/reveal | 200–300ms |
| entrance hero | 500ms ease-out `[0.22,1,0.36,1]` |
| stagger daftar | 35–50ms |
| screen swap | 240ms; exit 60–70% dari enter |
| perayaan | spring 280/16 (bounce clay) |
| ambient diizinkan | ambientPulse (api streak), gardenSway (pohon) |
| reduced-motion | dihormati global (CSS + MotionConfig + anime.js scope) |

## 6. UX rules terpasang (ux-guidelines.csv)

Target sentuh ≥44px (`--button-height`) · nav bawah 5 item + FAB · fokus
terlihat 2px ring `--ring` · status tidak hanya warna (ikon + teks) ·
toast 3–5s Sonner · konfirmasi AlertDialog untuk aksi destruktif ·
`min-h-dvh` + safe-area (splash/footer) · tabular-nums untuk uang ·
format lokal `id-ID` · skeleton shimmer saat sync · empty state beraksi.

## 7. Pemeriksaan pra-rilis

- [ ] Kontras AA teks di kedua tema (amber-700 di atas putih = 4.5:1)
- [ ] Screenshot 375px & 1440px (desktop: sidebar roast + rail)
- [ ] Tab keyboard melewati nav, FAB, sheet; escape menutup sheet teratas
- [ ] Angka tabular di kartu keuangan; tanggal `id-ID`
- [ ] Splash → Beranda → cek cincin XP & pil nav aktif amber
