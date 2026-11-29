# RUTINA — MASTER Design System (v7.1 "Calm Editorial Utility — Muted Earth-Tone")

> Sumber kebenaran visual global. Thesis desain disetujui **MASTER PROMPT
> §3** ("Calm Editorial Utility / Personal Life OS"), disempurnakan v7.1
> dengan palet **muted earth-tone** enam domain, dikerjakan dengan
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
| **primary (aksi)** | `#D97706` amber-600 | **satu-satunya warna aksi global (restrained)**; fg INK `#231F1A` — 5.1:1 AA terukur (putih di atas amber-600 hanya 2.7:1 — TERLARANG); warna modul TIDAK menjadi CTA global |
| primary-hover | `#EA8E0F` | 6.5:1 (terukur) |
| ring | `#D97706` | fokus 2px |
| destructive | `#B9433A` | fg putih (5.4:1) — sejajar status danger |
| success | `#047857` | teks AA di atas terang |
| warning | `#985814` | teks AA 5.3:1 di atas terang |
| danger | `#B9433A` | status semantic — keluar/pengeluaran/aksi risiko |
| info | `#3D6F8B` | informasi & bantuan; makna konsisten seluruh halaman |
| hero | `#251E15` espresso-ink (flat) | teks `#F5F2E8`, aksen `#FCD34D`; identik di kedua tema — jangkar, bukan blok saturasi |
| editorial | `#F2EDE5` (sand) | kutipan & kartu suasana; deep `#EBE3D2` |
| sidebar | `#251E15` espresso-ink | teks `#F5F2E8`, pil aktif `#FDE68A`; anchor kedua tema |

### Modul (v7.1 muted earth-tone — base/strong/soft; fg di atas base = `#FFFFFF`, AA ≥ 4.5:1)
| Modul | base | strong | soft | Kontras fg |
|---|---|---|---|---|
| kebiasaan (habits) — sage | `#42765D` | `#315B47` | `#E6EFE8` | 5.3:1 |
| bugar (fitness) — terracotta | `#A94F2D` | `#873D26` | `#F5E7DE` | 5.5:1 |
| keuangan (finance) — teal | `#2E6F68` | `#245853` | `#E2EEEC` | 5.9:1 |
| jurnal (journal) — plum | `#695681` | `#514064` | `#EEE9F2` | 6.5:1 |
| statistik (stats) — slate mineral | `#4E687C` | `#3B5264` | `#E7EDF1` | 5.8:1 |
| profil — cocoa | `#785A36` | `#5D442A` | `#F1EAE0` | 6.3:1 |

### Modul — dark mode (tonal; fg ink di atas base, ≥ 7:1)
| Modul | base | strong | soft | fg di base |
|---|---|---|---|---|
| kebiasaan | `#8AB99D` | `#B8D8C4` | `#203128` | `#17231B` |
| bugar | `#D69A7C` | `#F0BDA3` | `#35251E` | `#241812` |
| keuangan | `#82B8B2` | `#B3D8D3` | `#1D3330` | `#14211F` |
| jurnal | `#B7A6CE` | `#D6C8E4` | `#2D2538` | `#211A29` |
| statistik | `#9DB2C1` | `#CAD7E0` | `#23303A` | `#18222A` |
| profil | `#C1A67D` | `#DFCBA8` | `#34291E` | `#241B12` |

Peran warna modul: identitas konteks & status — BUKAN blok layar penuh.
Maksimal satu-dua permukaan bertint per layar; sisanya kartu putih.
Dark mode tidak memakai warna modul terang sebagai latar besar —
permukaan gelap bertint dengan fg sesuai.

### Gelap (.dark) — tonal, bukan inversi
bg `#14110C` · surface `#1E1A13` / `#292418` · sunken `#110E09` · teks `#F5F1E6` / `#A9A396` ·
border putih 11% · primary `#F59E0B` (fg `#231F1A`, hover `#FBBF24`) · ring `#FBBF24` ·
danger `#F29A91` · info `#A9C7D8` · hero espresso-ink (identik terang) ·
modul memakai varian tonal per tabel dark di atas.

### Kategori kebiasaan (earth-tone terkoordinasi v7.1 — sejajar chart)
terang: kebiasaan `#42765D` sage · kerja `#B9852F` amber · kesehatan `#A94F2D` terracotta ·
pribadi `#A56C7C` dusty rose · belajar `#695681` plum
gelap: `#8AB99D` · `#E1B86A` · `#D69A7C` · `#D1A0AF` · `#B7A6CE`

### Grafik (chart palette v7.1 — terkoordinasi muted)
- Terang: sage `#42765D` · amber `#B9852F` · teal `#2E6F68` · plum `#695681` · dusty rose `#A56C7C`
  · neutral `#D7D1C6` (strong `#78716C`) · **negative/pengeluaran `#B9433A`** (= danger)
- Gelap: sage `#8AB99D` · amber `#E1B86A` · teal `#82B8B2` · plum `#B7A6CE` · dusty rose `#D1A0AF`
  · neutral `#514A40` (strong `#A9A396`) · negative `#F29A91`
- Disiplin: warna SAMA untuk variabel sama; semua ≥ 3:1 non-teks di permukaannya;
  pengeluaran tidak pernah disamarkan warna netral; angka tetap tampil di samping visual;
  warna bukan satu-satunya penanda (label/legend ikut). `--chart-stroke-N` = varian garis.
- Warna domain modul HANYA untuk identitas seri domain; status tetap success/warning/danger/info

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

- [ ] Kontras AA teks di kedua tema (ink `#231F1A` di atas amber-600 = 5.1:1 terukur; TANPA teks putih di atas amber terang; fg putih di base modul 5.3–6.5:1 terukur)
- [ ] Screenshot 390px & 1440px terang **dan gelap** (desktop: sidebar espresso + rail)
- [ ] Tanpa gradasi berlebihan / bayangan bersaing / nested card / kicker di atas heading
- [ ] Tab keyboard melewati nav, FAB, sheet; escape menutup sheet teratas
- [ ] Angka tabular di kartu keuangan; tanggal `id-ID`
- [ ] Splash → Beranda: splash "Personal Life OS", kanvas ivory polos
- [ ] Hover-lift hanya pada tile interaktif (bukan kartu statis)
- [ ] Setiap grafik punya rangkuman aksesibel; state kosong jujur
