# RUTINA — MASTER Design System (v6.0 "Sunrise Clay")

> Sumber kebenaran visual global. Dihasilkan mengikuti workflow skill
> **UI UX Pro Max** (nextlevelbuilder/ui-ux-pro-max-skill) — Step 2
> `--design-system` + verifikasi domain (colors.csv, styles.csv,
> typography.csv, motion.csv, ui-reasoning.csv). File per-halaman di
> `pages/` (jika ada) menimpa MASTER.

## 1. Identitas

- **Produk**: Rutina 2.0 — habit tracker + fitness + finance + jurnal (PWA Indonesia)
- **Arah gaya v6**: **Claymorphism + Vibrant & Block-based + Bento Box Grid** —
  vonis skill untuk produk Habit Tracker (ui-reasoning.csv #95): "Playful +
  Rounded + Friendly"; bento tetap tulang punggung komposisi (styles.csv #39),
  kini berjiwa clay (styles.csv #82: bayangan multi-layer, spring bounce,
  soft press 200ms)
- **Dials**: variance 7/10 (vibrant blocks ceria), motion 6/10 (spring bounce
  clay pada tekan/lepas), density 5/10
- **Anti-pattern yang ditolak**: muted colors + low energy; dashboard
  administratif; glassmorphism; gradient text; kontras di bawah AA; putih di
  atas amber-600
- **Warisan v5**: bento grid 12-kolom container-aware, layout grammar 5
  ruang kerja, disiplin chart kit — yang berubah v6 adalah KULIT (kanvas
  amber-50, bayangan clay hangat, pasangan font Nunito+DM Sans), bukan
  kerangkanya

## 2. Warna (colors.csv #94 — Habit Tracker palette, adaptasi hangat)

### Terang (default)
| Peran | Nilai | Catatan |
|---|---|---|
| background | `#FFFBEB` | amber-50 fajar (colors.csv #94 PERSIS) + tekstur titik (`paper-grid` 22px, 6%) |
| foreground / ink | `#292524` | batu hangat |
| card | `#FFFFFF` | kartu bento melayang; fg `#292524` |
| muted | `#F6F2E7` (linen) | fg `#79716B` |
| secondary / accent-hover | `#F5F0E4` (mist) | fg `#292524` |
| sunken | `#ECE7DB` | panel analitik & konteks |
| border | `#FAEEE1` amber-100 (colors.csv #94 PERSIS) | strong ink 20% |
| **primary (aksi)** | `#D97706` amber-600 | **fg INK `#231F1A`** — 6.2:1 AA (putih di atas amber-600 hanya 2.7:1 — TERLARANG) |
| primary-hover | `#EA8E0F` | "memanas" terang — 6.6:1 |
| ring | `#D97706` | fokus 2px |
| destructive | `#DC2626` | fg putih |
| success | `#047857` | teks AA di atas terang |
| warning | `#B45309` | |
| hero | gradasi `#C96805 → #92400E` | teks `#FFF9EA` (≥3.7:1), aksen `#FDE68A`; TIDAK terbalik dark |
| editorial | `#F1EBDD` (sand) | kutipan & kartu suasana; deep `#F6E7C8` |
| sidebar | `#251E15` espresso-ink | teks `#F5F2E8`, pil aktif `#FDE68A`; anchor kedua tema |

### Modul (per domain — dipertahankan dari v4)
| Modul | base | strong | soft |
|---|---|---|---|
| kebiasaan (habits) | `#059669` emerald | `#047857` | `#D1FAE5` |
| bugar (fitness) | `#EA580C` orange | `#C2410C` | `#FFEDD5` |
| keuangan (finance) | `#0D9488` teal | `#0F766E` | `#CCFBF1` |
| jurnal (journal) | `#8B5CF6` violet | `#6D28D9` | `#EDE9FE` |
| statistik (stats) | `#C026D3` fuchsia | `#86198F` | `#FAE8FF` |
| profil | `#A16207` cocoa | `#713F12` | `#F5EFE0` |

### Gelap (.dark) — tonal, bukan inversi
bg `#14110C` · surface `#1E1A13` / `#292418` · sunken `#110E09` · teks `#F5F1E6` / `#A9A396` ·
border putih 11% · primary `#F59E0B` (fg `#231F1A`, hover `#FBBF24`) · ring `#FBBF24` ·
hero tetap sunrise amber (tidak terbalik) · modul memakai varian terang per base.

### Kategori kebiasaan (candy)
kebiasaan `#10B981` · kerja `#84CC16` · kesehatan `#F97316` · pribadi `#EC4899` · belajar `#8B5CF6`

### Grafik (chart kit v5 — disiplin seri)
- `--chart-1..5` fill emerald/amber/teal/violet/pink + `--chart-stroke-1..5` (≥3:1 di terang)
- `--chart-out(-strong)` merah clay — SEMANTIK pengeluaran/negatif (referensi chart kit rutina-3.0)
- `--chart-neutral(-strong)` — seri pembanding/baseline
- Warna domain modul HANYA untuk identitas seri domain; status tetap success/warning/danger

## 3. Tipografi (typography.csv #95 — "Claymorphism Mobile", profil Habit Tracker)

- **Nunito (display) + DM Sans (body)** — pasangan kanonik skill untuk
  Habit Tracker: Nunito 600–900 + italic → `editorialFont` → `--font-nunito`
  → `--font-display`; DM Sans 400–700 → `--font-dm-sans` → `--font-sans`.
- Heading TIDAK PERNAH di bawah weight 700; identitas halaman = Nunito 800
  via utilitas `text-fluid-editorial` (30→36px, weight digembok di utilitas).
- Skala px dipertahankan (v1): chart-label 10 · eyebrow 11 · meta 12 · note 13 · body 14 ·
  section 15/16 · lead 18 · kpi-sm 22 · kpi 28 · kpi-lg 32 · kpi-hero 40.
- Display tracking `-0.02em`; body 400/500; judul seksi semibold 600 normal case;
  eyebrow uppercase 11px **w700** tracking 0.14–0.16em (typography.csv #66:
  labels w700 uppercase ls +1).
- Angka KPI: `tabular-nums`, weight 600–700; angka teknis Geist Mono.
- Body 14px dipertahankan sadar (densitas data tinggi; deviasi terdokumentasi v4).

## 4. Bentuk & elevasi (styles.csv #39 + #82 — clay-bento)

- Radius: sm 10 · md 14 · lg 18 · xl 22 · **2xl 24 (inti bento)** · sheet 28.
- Bayangan clay multi-layer (styles.csv #82, tanpa inset keras):
  `--shadow-card` = hairline + `0 4px 16px` + **glow amber dari bawah
  `0 12px 32px rgb(217 119 6 / 8%)`** — kartu "diterangi fajar";
  `--shadow-clay` = highlight inset putih + glow amber (varian elevated);
  gelap = hitam murni + inset 7%.
- **Hover-lift bento**: kelas opt-in `bento-tile` — hover translateY(-3px) + lift +
  border menebal (240ms `[0.22,1,0.36,1]`), hanya pointer presisi; sentuh = tekan 0.98;
  MotionCard hover y −4 (motion.csv band kartu).
- Tekan: scale 0.98, lepas mengeluang spring `cubic-bezier(0.34,1.56,0.64,1)` 200ms
  (`interactive` — soft press 200ms ui-reasoning.csv #95).
- Border: hairline `#FAEEE1` (colors.csv #94); tekstur kanvas `paper-grid`.
- Kisi bento: gap inti 16px (`--layout-grid-gap`), 18px untuk ruang lapang ≥42rem kontainer.

## 5. Motion (motion.csv)

| Interaksi | Nilai |
|---|---|
| mikro (chip/ikon) | 150ms |
| tekan tombol | 200ms |
| kartu hover/bento-lift | 240ms `[0.22,1,0.36,1]` |
| kartu reveal | 200–300ms |
| entrance hero | 500ms ease-out `[0.22,1,0.36,1]` |
| stagger daftar/bento | 40–60ms |
| screen swap | 240ms; exit 60–70% dari enter |
| perayaan | spring 280/16 |
| ambient diizinkan | ambientPulse (api streak), gardenSway (pohon) |
| reduced-motion | dihormati global (CSS + MotionConfig + anime.js scope) |

## 6. UX rules terpasang (ux-guidelines.csv)

Target sentuh ≥44px (`--button-height`) · nav bawah 5 item + FAB · fokus
terlihat 2px ring `--ring` · status tidak hanya warna (ikon + teks) ·
toast 3–5s Sonner · konfirmasi AlertDialog untuk aksi destruktif ·
`min-h-dvh` + safe-area (splash/footer) · tabular-nums untuk uang ·
format lokal `id-ID` · skeleton shimmer saat sync · empty state beraksi.

## 7. Pemeriksaan pra-rilis

- [ ] Kontras AA teks di kedua tema (ink `#231F1A` di atas amber-600 = 6.2:1; TANPA teks putih di atas amber terang)
- [ ] Screenshot 375px & 1440px (desktop: sidebar espresso + rail)
- [ ] Tab keyboard melewati nav, FAB, sheet; escape menutup sheet teratas
- [ ] Angka tabular di kartu keuangan; tanggal `id-ID`
- [ ] Splash → Beranda → cek cincin XP & pil nav aktif amber
- [ ] Hover-lift hanya pada tile interaktif (bukan kartu statis)
