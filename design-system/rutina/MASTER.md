# RUTINA — MASTER Design System (v7.0 "Calm Editorial Utility")

> Sumber kebenaran visual global. Thesis desain disetujui **MASTER PROMPT
> §3** ("Calm Editorial Utility / Personal Life OS"), dikerjakan dengan
> disiplin craft **pbakaus/impeccable** dan warisan audit skill **UI UX
> Pro Max** (kontras AA, chart kit rutina-3.0). Runtime satu sumber
> kebenaran: `src/app/globals.css` — file ini + `tokens.css` adalah
> cerminan yang tersinkron. File per-halaman di `pages/` (jika ada)
> menimpa MASTER.

## 1. Identitas

- **Produk**: Rutina 2.0 — **Personal Life OS**: habit tracker + fitness +
  finance + jurnal + analitik (PWA Indonesia)
- **Arah gaya v7**: **Calm Editorial Utility** — premium, hangat, editorial,
  modern, sangat fungsional. Menggantikan kulit claymorphism v6.0–v6.3;
  struktur & tata bahasa kartu v6.2/v6.3 (elevasi sekali, radius 18, tanpa
  side-stripe, tanpa nested-card, angka→grafik) DIPERTAHANKAN.
- **Dials**: variance 4/10 (aksen terkendali, bukan blok saturasi), motion
  3/10 (tenang, ease-out, tanpa spring bounce), density 5/10
- **Anti-pattern yang ditolak**: gradasi berlebihan; bayangan bersaing;
  nested card; kapsul/pil berlebihan; pola dekoratif tanpa fungsi (tekstur
  titik kanvas); glassmorphism; gradient text; kontras di bawah AA; teks
  putih di atas amber-600; dashboard AI generik; animasi ambient dekoratif
- **Karakter**: "clarity, personal growth, control, trust, calm productivity"
  — hangat personal TANPA terasa anak-anak

## 2. Warna

### Terang (default)
| Peran | Nilai | Catatan |
|---|---|---|
| background | `#FAF7F1` | warm ivory soft-neutral (bukan amber pekat; tekstur titik dihentikan) |
| foreground / ink | `#292524` | batu hangat |
| card | `#FFFFFF` | permukaan putih; fg `#292524` |
| muted | `#F6F2E7` (linen) | fg `#79716B` |
| secondary / accent-hover | `#F2EDE5` (sand) | fg `#292524` |
| sunken | `#EFEBE2` | panel analitik & konteks |
| border | `#ECE6DB` warm neutral | strong ink 20% |
| **primary (aksi)** | `#D97706` amber-600 | **satu-satunya warna aksi (restrained)**; fg INK `#231F1A` — 6.2:1 AA (putih di atas amber-600 hanya 2.7:1 — TERLARANG) |
| primary-hover | `#EA8E0F` | 6.6:1 |
| ring | `#D97706` | fokus 2px |
| destructive | `#DC2626` | fg putih |
| success | `#047857` | teks AA di atas terang |
| warning | `#B45309` | |
| hero | `#251E15` espresso-ink (flat) | teks `#F5F2E8`, aksen `#FCD34D`; identik di kedua tema — jangkar, bukan blok saturasi |
| editorial | `#F2EDE5` (sand) | kutipan & kartu suasana; deep `#EBE3D2` |
| sidebar | `#251E15` espresso-ink | teks `#F5F2E8`, pil aktif `#FDE68A`; anchor kedua tema |

### Modul (per domain — dipertahankan; soft tint diredam v7)
| Modul | base | strong | soft |
|---|---|---|---|
| kebiasaan (habits) | `#059669` emerald | `#047857` | `#D7ECDF` |
| bugar (fitness) | `#EA580C` orange | `#C2410C` | `#F5E7D6` |
| keuangan (finance) | `#0D9488` teal | `#0F766E` | `#D3E9E4` |
| jurnal (journal) | `#8B5CF6` violet | `#6D28D9` | `#E7E3F2` |
| statistik (stats) | `#C026D3` fuchsia | `#86198F` | `#EFE2F2` |
| profil | `#A16207` cocoa | `#713F12` | `#F5EFE0` |

Peran warna modul: identitas konteks & status — BUKAN blok layar penuh.
Maksimal satu-dua permukaan bertint per layar; sisanya kartu putih.

### Gelap (.dark) — tonal, bukan inversi
bg `#14110C` · surface `#1E1A13` / `#292418` · sunken `#110E09` · teks `#F5F1E6` / `#A9A396` ·
border putih 11% · primary `#F59E0B` (fg `#231F1A`, hover `#FBBF24`) · ring `#FBBF24` ·
hero espresso-ink (identik terang) · modul memakai varian terang per base.

### Kategori kebiasaan (candy)
kebiasaan `#10B981` · kerja `#84CC16` · kesehatan `#F97316` · pribadi `#EC4899` · belajar `#8B5CF6`

### Grafik (chart kit — disiplin seri)
- `--chart-1..5` fill emerald/amber/teal/violet/pink + `--chart-stroke-1..5` (≥3:1 di terang)
- `--chart-out(-strong)` merah — SEMANTIK pengeluaran/negatif (referensi chart kit rutina-3.0)
- `--chart-neutral(-strong)` — seri pembanding/baseline
- Warna domain modul HANYA untuk identitas seri domain; status tetap success/warning/danger

## 3. Tipografi (pasangan dipertahankan — MASTER PROMPT §3 Typography)

- **Nunito (display) + DM Sans (body) + Geist Mono (angka teknis)** —
  font lokal `next/font/local`: Nunito 200–1000 + italic → `editorialFont`
  → `--font-nunito` → `--font-display`; DM Sans 100–1000 → `--font-dm-sans`
  → `--font-sans`; Geist Mono 100–900 → `--font-geist-mono`.
- Heading weight **700** (calm editorial; 800 clay dipensiunkan); identitas
  halaman = Nunito 700 via utilitas `text-fluid-editorial` (30→36px,
  weight digembok di utilitas).
- Skala px: chart-label 10 · eyebrow 11 · meta 12 · note 13 · **body 15**
  (MASTER PROMPT: body 15–16px) · section 15/16 · lead 18 · kpi-sm 22 ·
  kpi 28 · kpi-lg 32 · kpi-hero 40.
- Display tracking `-0.02em`; body 400/500; judul seksi semibold 600 normal
  case; eyebrow uppercase 11px w700 tracking 0.14–0.16em — label fungsional
  saja, BUKAN kicker dekoratif di atas heading (ban impeccable).
- Angka KPI: `tabular-nums`, weight 600–700; nilai finansial wajib tabular.
- Hierarki wajib tiap layar: screen title → section title → card title →
  primary value → body → metadata → helper.

## 4. Bentuk & elevasi (radius warisan v6.3 + elevasi netral v7)

- Radius (skala v6.3 dipertahankan): sm 10 · md 12 · lg 14 · xl 16 ·
  **2xl 18 (kartu inti, SectionCard rutina-3.0)** · sheet 24.
- Tombol **berhenti kapsul** → `rounded-lg` 14px ("avoid excessive capsule
  and pill treatments"); FAB tengah & tombol ikon tetap bulat.
- Bayangan NETRAL satu sumber per permukaan (glow amber & highlight inset
  clay dihapus — "avoid multiple competing shadows"):
  `--shadow-card` = 2 lapis netral diredam; `--shadow-clay` = varian
  elevated tanpa inset; gelap = hitam murni.
- **Hover-lift opt-in** `bento-tile`: hover translateY(-2px) + lift, hanya
  pointer presisi; sentuh = tekan 0.98.
- Tekan: scale 0.98, lepas **ease-out 160ms** (tanpa spring overshoot —
  `interactive` v7).
- Border: hairline `#ECE6DB`; KANVAS POLOS (tekstur `paper-grid` tidak
  dipakai lagi di cangkang).
- Kisi bento: gap inti 16px (`--layout-grid-gap`), 18px untuk ruang lapang
  ≥42rem kontainer. Bento HANYA bila memperbaiki hierarki.

## 5. Motion (calm — motion mengomunikasikan state, bukan dekorasi)

| Interaksi | Nilai |
|---|---|
| mikro (chip/ikon) | 150–160ms ease |
| tekan tombol | 160ms ease-out (scale 0.98) |
| kartu hover/bento-lift | 200ms ease-out, y −2px |
| kartu reveal | 200–300ms ease-out |
| entrance hero | ≤500ms ease-out |
| stagger daftar/bento | 40–60ms |
| screen swap | 240ms; exit 60–70% dari enter |
| pop pilihan | 0.25s ease-out tanpa overshoot |
| ambient | hanya indikator fungsional (api streak, cincin tujuan) |
| reduced-motion | dihormati global (CSS + MotionConfig + anime.js scope) |

## 6. UX rules terpasang (ux-guidelines.csv + MASTER PROMPT §7–8)

Target sentuh 44–48px (`--button-height`, nav 64) · nav bawah 4 tujuan
primer + FAB tengah; Jurnal/Statistik/Profil tujuan sekunder dengan pintu
masuk jelas · fokus terlihat 2px ring `--ring` · status tidak hanya warna
(ikon + teks) · toast 3–5s Sonner · konfirmasi AlertDialog untuk aksi
destruktif · `min-h-dvh` + safe-area (splash/footer) · tabular-nums untuk
uang · format lokal `id-ID` · skeleton shimmer saat sync · empty state
beraksi · `role="img"` + aria-label Bahasa Indonesia pada setiap grafik ·
dark mode & light mode diuji terpisah.

## 7. Pemeriksaan pra-rilis

- [ ] Kontras AA teks di kedua tema (ink `#231F1A` di atas amber-600 = 6.2:1; TANPA teks putih di atas amber terang)
- [ ] Screenshot 390px & 1440px terang **dan gelap** (desktop: sidebar espresso + rail)
- [ ] Tanpa gradasi berlebihan / bayangan bersaing / nested card / kicker di atas heading
- [ ] Tab keyboard melewati nav, FAB, sheet; escape menutup sheet teratas
- [ ] Angka tabular di kartu keuangan; tanggal `id-ID`
- [ ] Splash → Beranda: splash "Personal Life OS", kanvas ivory polos
- [ ] Hover-lift hanya pada tile interaktif (bukan kartu statis)
- [ ] Setiap grafik punya rangkuman aksesibel; state kosong jujur
