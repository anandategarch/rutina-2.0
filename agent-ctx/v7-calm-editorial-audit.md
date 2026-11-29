# AUDIT v7 — Validasi MASTER PROMPT "Calm Editorial Utility / Personal Life OS"

> Baseline audit Fase 1 (MASTER PROMPT §10 Phase 1) atas repo rutina-2.0
> pada commit `0f39777` (v6.3.0 — tata bahasa kartu rutina-3.0 + lantai
> craft impeccable). Sumber acuan: MASTER PROMPT lengkap yang diunggah
> pengguna ("Pasted Content_1795934056600.txt").
>
> Before screenshots: disimpan di luar repo (`/home/z/audit-shots/`,
> 10 tangkapan — 7 tab mobile terang, desktop terang, desktop gelap,
> splash). Tidak di-commit agar repo bebas biner.

## 1. Baseline kesehatan (Fase 1 QA)

| Gerbang | Hasil |
|---|---|
| `bun run typecheck` | 0 error |
| `bun run lint` | 0 error, 0 warning |
| `bun test` | 156 pass / 0 fail (619 expect) |
| Dev server :3000 | 200 OK |
| Browser 7 tab (mobile 390×844) | Semua render, tanpa error console |
| Dark mode | Hidup via next-themes (Profil → Preferensi); `enableSystem={false}` |

## 2. Rekonsiliasi versi (MASTER PROMPT §2 — WAJIB)

| Dokumen | Kondisi awal | Tindakan v7 |
|---|---|---|
| CHANGELOG.md | v6.3 (terkini) | lanjut v7.0 |
| design-system/rutina/MASTER.md | **tertinggal v6.0 "Sunrise Clay"** | tulis ulang → v7 "Calm Editorial Utility" |
| design-system/rutina/tokens.css | **tertinggal v5.0 "Bento Sunrise"** (latar `#f4f1ea`, kontradiksi `#FFFBEB`) | ekspor ulang selaras runtime |
| src/app/globals.css | v6.3 runtime (satu sumber kebenaran) | lapisan token diperbarui v7 |
| public/sw.js | `rutina-2.0-v6.3` | bump `rutina-2.0-v7.0` |

## 3. Matriks gap terhadap MASTER PROMPT

Status: ✅ terpenuhi v6.x · 🟡 sebagian · ❌ gap (dikerjakan v7 bertahap)

### 3a. Visual (MASTER PROMPT §3, §11 Visual)

| Kriteria | Status | Bukti & tindakan v7 |
|---|---|---|
| Latar ivory/netral hangat | ❌ | Kanvas kini amber-50 pekat `#FFFBEB` + tekstur titik (paper-grid). v7: ivory hangat `#FAF7F1`, tekstur dihapus dari cangkang. |
| Permukaan putih/netral halus | ✅ | kartu putih `#FFFFFF` |
| Border netral lembut | ❌ | `#FAEEE1` amber-100 sangat tint; v7 → warm neutral `#ECE7DF` |
| Bayangan halus, satu sumber | ❌ | `--shadow-card` 3 lapis + sapuan amber `rgb(217 119 6/7%)` (clay). v7 → bayangan netral diredam, glow amber dihapus; `--shadow-clay` dinetralkan |
| Amber terkendali sbg aksi | 🟡 | `#D97706` benar; pemakaian meluap ke hero gradasi penuh (Bugar, Keuangan, Statistik, Profil). v7: hero kembali permukaan tenang |
| Hindari gradasi berlebih | ❌ | Varian `hero` = gradasi 135° amber 3 titik; Vault/Statistik/Profil/Bugar memakainya. v7: hero = permukaan editorial/espresso tenang |
| Radius kartu 14–18px | ✅ | v6.3: 18px inti, 16/14/12 turunan, sheet 24 |
| Sheet radius ±24px | ✅ | 24px |
| Bukan claymorphism | ❌ | v6 masih clay (bayangan hangat, hover-lift, spring bounce). v7: bahasa calm editorial |
| Bukan dashboard AI generik | ✅ | hierarki editorial personal |
| Tidak semua jadi kartu | 🟡 | v6.3 meratakan banyak nested-card; sisa baris-baris operasional OK |
| Tanpa nested card | ✅ | v6.3 meratakan (impeccable ban) |
| Tanpa pill/kapsul berlebih | ❌ | SEMUA tombol `rounded-full`, tab pil. v7 → radius 14–16px (kapsul hanya FAB/ikon) |
| Tipografi konsisten | 🟡 | Pasangan Nunito+DM Sans dipertahankan (MASTER PROMPT: keep); body 14px < target 15–16px → `--text-body` 15px; kickers uppercase masih di kepala 6 layar |
| Ikon Lucide koheren, tanpa emoji | ✅ | |
| Motion berfungsi, tanpa ambient | 🟡 | `interactive` masih spring overshoot `cubic-bezier(0.34,1.56,0.64,1)` + `animate-pop` bounce; WordReveal judul. v7: ease-out tenang, pop tanpa overshoot |

### 3b. UX per layar (MASTER PROMPT §4, §11 UX)

| Layar | Status | Gap |
|---|---|---|
| Beranda | 🟡 | Hero motivasi generik "Hidup bukan perlombaan." masih menempati viewport pertama — MASTER PROMPT: ganti dgn daily briefing berguna (progres hari, misi, streak, satu aksi). Struktur di bawahnya sudah baik (insight, agenda, recap, finance) |
| Kebiasaan | 🟡 | Kicker "TAMAN KEBIASAANMU · PEKAN 48" di atas heading; strukturnya (agenda/konsistensi/perpustakaan, taman, collapsible) sudah sesuai spesifikasi |
| Bugar | 🟡 | Kicker "GERAK & KEKUATAN"; hero oranye saturasi penuh + panel gelap di dalamnya; hierarki latihan/asupan/tubuh sudah benar |
| Keuangan | 🟡 | Kicker "VAULT & LEDGER"; Vault hero gradasi amber penuh. 4 tab + ledger + anggaran + dompet sudah sesuai |
| Jurnal | ❌→🟡 | Headline Inggris **"Pages of your life."** — MASTER PROMPT eksplisit: ganti copy Indonesia. Kicker tanggal di atas heading |
| Statistik | 🟡 | Kicker "OBSERVATORIUM DATA"; hero gradasi amber (LEVEL ring). 4 tab + kalender + wawasan sudah sesuai |
| Profil | 🟡 | Kicker "AKUN & PREFERENSI"; hero identitas gradasi amber penuh. 5 seksi + scrollspy sudah sesuai |

### 3c. Navigasi & shell (MASTER PROMPT §5)

| Kriteria | Status | Catatan |
|---|---|---|
| 4 nav primer + tombol plus tengah | ✅ | Beranda/Bugar/Keuangan/Kebiasaan + FAB |
| Jurnal/Statistik/Profil sekunder | ✅ | header Beranda (ikon), sidebar desktop |
| AppFrame/BottomNav/DesktopSidebar/Topbar/ContextRail/QuickActionHub didesain ulang v7 | ❌ | gaya clay kini → restyle calm (Tahap 3) |
| Splash | ❌ | boot splash masih "BENTO SUNRISE EDITION" (branding v5) |

### 3d. Responsif & aksesibilitas (MASTER PROMPT §7–8)

| Kriteria | Status | Catatan |
|---|---|---|
| Tanpa overflow horizontal | ✅ | cek visual 390/1440 bersih |
| Target sentuh 44–48px | ✅ | `--button-height` 44, nav 64 |
| Safe area | ✅ | env(safe-area-inset) di nav |
| Dark mode | ✅ | hidup; v7 tetap uji kedua mode |
| Reduced motion | ✅ | media query global + MotionConfig |
| Keyboard/fokus | ✅ | ring 2px + focus-visible |
| Chart screen-reader | ✅ | role="img" + aria-label (v6.2) |
| Angka finansial tabular | ✅ | RutinaMetric tabular-nums |
| Format Rupiah/ID | ✅ | Intl id-ID |

### 3e. Integritas fungsional (MASTER PROMPT §9) — RED LINE

Store contracts, perhitungan streak/XP/keuangan/workout, sinkron cloud,
PWA, ekspor/impor — **tidak disentuh** oleh gelombang v7 (kulit + copy +
struktur presentasi saja). `bun test` 156 pass adalah gerbang tiap tahap.

## 4. Rencana push bertahap v7 "Calm Editorial Utility"

| Tahap | Isi | Gerbang |
|---|---|---|
| 1 (dokumen ini) | Audit + baseline QA | verify+build |
| 2 | Fondasi: token globals.css (ivory, border netral, bayangan tenang, radius tombol, body 15px, motion tenang) · RutinaCard/Button/Tabs/Sheet · MASTER.md v7 · tokens.css sync · splash · versi 7.0 | verify + browser 7 tab terang/gelap |
| 3 | Shell & navigasi: bottom-nav, desktop-sidebar/topbar, quick-action-hub, context-rail | verify + browser |
| 4 | Beranda: hero motivasi → daily briefing | verify + browser |
| 5 | Kebiasaan + Bugar: kicker, hero tenang | verify + browser |
| 6 | Keuangan + Jurnal: vault tenang, headline Indonesia | verify + browser |
| 7 | Statistik + Profil: observatorium & identitas tenang | verify + browser |
| 8 | QA akhir light/dark + laporan delivery | build + browser penuh |

Setiap tahap: `bun run verify` + `bun run build` + inspeksi browser
(mobile 390 & desktop 1440, terang & gelap) → commit → push.

## 5. Status akhir — SEMUA TAHAP SELESAI (v7.0.0)

| Tahap | Commit | Isi |
|---|---|---|
| 1 | `94a729c` | Audit + baseline (matriks gap §3) |
| 2 | `11e08fa` | Fondasi Calm Editorial Utility (token, komponen, MASTER.md/tokens.css v7, branding) |
| 3 | `454403d` | Shell & navigasi (halo FAB, bayangan hub) |
| 4 | `a6e24dc` | Beranda — Briefing hari ini (§4A) |
| 5 | `6ec5aff` | Kebiasaan + Bugar (kicker, hero putih) |
| 6 | `bee24ab` | Keuangan + Jurnal (kicker, "Halaman hidupmu.") |
| 7 | `58911ad` | Statistik + Profil (kicker) |
| 8 | `b26cb7c` | Forms & overlays (13 CTA) + QA akhir |

Gerbang akhir: `tsc` 0 · `eslint` 0 · 156 test pass · build hijau ·
browser 7 tab terang + dark mode + desktop 1440 terang/gelap tanpa
error console; interaksi nav/hub/sheet-transaksi/kembali terverifikasi.

Sisa opsional (tidak menghalangi rilis v7): normalisasi tombol pil
minor di empty-state inline per layar; penerapan briefing grammar pada
desktop ContextRail; audit lanjutan copy Inggris di teks sekunder.

## 6. Gelombang v7.1 — "Muted Earth-Tone" (penyempurnaan palet, bukan redesign)

Empat commit atas fondasi v7.0 — struktur, fitur, dan alur TIDAK berubah:

| Commit | Isi |
|---|---|
| `a246955` | Fondasi token: enam domain muted earth-tone (sage/terracotta/teal/plum/slate/cocoa) light+dark, status semantic lengkap (+`--info`), chart palette muted, habit-cat earth-tone, primitive harmoni; komentar lama v4–v6 dibersihkan |
| `c099db7` | Layar: titik "terlewat" → danger semantic, DONUT_COLORS keuangan → chart palette, ikon keluar hub → danger; komentar per layar |
| `0b9e4dd` | MASTER.md v7.1 + tokens.css sinkron runtime + CHANGELOG + versi 7.1.0 + SW `rutina-2.0-v7.1` |
| `ef7efb7` | Koreksi rasio kontras terukur (ink di amber = 5.1:1, bukan 6.2:1 klama lama) |

Gerbang QA v7.1: `tsc` 0 · `eslint` 0 · 156 test pass · build produksi hijau ·
browser 7 tab terang+gelap (390×844), 360px, desktop 1440 terang+gelap —
tanpa error console & tanpa overflow horizontal; interaksi terverifikasi:
Quick Action Hub, sheet transaksi (simpan Rp → ledger danger), tab Mutasi,
sheet latihan, kanvas tulis, navigasi kembali, toggle dark mode via UI.

Kontras terukur (skrip luminansi WCAG, /tmp/contrast.mjs saat QA): fg putih
di base modul 5.27–6.46:1 · teks status terang 5.00–5.25:1 · strong di soft
6.37–7.75:1 · chart terang ≥ 3.04:1 · fg ink dark di base modul 7.22–7.52:1 ·
status dark 8.09–12.01:1 · chart dark ≥ 7.72:1. Perbaikan khusus v7.1:
rust di peach 3.09 → 4.77:1 · tan-deep di tan-soft 4.34 → 4.86:1 ·
mood "Baik" pistachio (~1.5:1) → success.
