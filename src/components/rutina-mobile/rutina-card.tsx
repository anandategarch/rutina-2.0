'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'

import { cn } from '@/lib/utils'
import { MODULE_SOFT_BG, type RutinaModule } from './rutina-module'

/**
 * RutinaCard — komponen kartu standar dengan varian CVA.
 *
 * Governance: kartu di seluruh produk seharusnya memakai varian ini
 * (atau turunannya), bukan menyusun kombinasi warna/radius sendiri —
 * sehingga karakter visual Home, Jurnal, Keuangan, Statistik, dan
 * Profil selalu berasal dari satu sumber.
 *
 * Varian & densitas dipilih lewat prop, semuanya mengacu token
 * semantic (bg-surface-primary, border-border-default, dst.).
 *
 * v7.0 — CALM EDITORIAL UTILITY (thesis MASTER PROMPT §3):
 *   - KULIT tenang: bayangan NETRAL satu sumber (glow amber clay &
 *     highlight inset dihapus), border warm neutral, kanvas ivory.
 *   - Struktur & tata bahasa kartu v6.3 dipertahankan: elevasi sekali,
 *     radius 18px inti, tanpa side-stripe, tanpa nested-card.
 *   - Varian `hero` = permukaan espresso-ink tenang (bukan gradasi
 *     amber — "avoid excessive gradients"), aksen amber di atas ink.
 *   - Hover-lift HANYA lewat kelas opt-in `bento-tile` pada tile
 *     interaktif — kartu statis tidak boleh bergerak.
 *
 * Varian surface ekspresif berdasarkan FUNGSI:
 *   - editorial : permukaan planner kertas (paper-surface) — sapuan
 *                 aksen + hairline penuh; untuk agenda & daftar
 *                 linimasa (Beranda, Kebiasaan).
 *   - botanical : permukaan kebun (garden-surface) — kabut aksen lembut;
 *                 untuk area pertumbuhan (hero progres, streak).
 *   - ledger    : buku kas — kabut aksen domain dari atas + hairline
 *                 penuh; untuk panel keuangan (mutasi, ringkasan).
 *   - data      : panel analitik sunken — bingkai hairline tipis dan
 *                 latar tenggelam; untuk grafik & observatorium.
 *   Ink/espresso tetap dilayani varian `dark` (identitas global).
 */
export const cardVariants = cva('relative overflow-hidden', {
  variants: {
    variant: {
      /** Kartu bento — putih, hairline netral, bayangan tenang. */
      default: 'border border-border-default bg-surface-primary shadow-card',
      /** Kartu terangkat — elevasi sedikit lebih tegas (tetap netral). */
      elevated: 'border border-border-default bg-surface-primary shadow-clay',
      /** Kartu tinta — kanvas gelap espresso. */
      dark: 'bg-surface-inverse text-content-inverse',
      /** Kartu brand — amber fajar penuh, tint ink (AA 6.2:1). */
      brand: 'bg-action-primary text-action-primary-fg',
      /** Hero — permukaan espresso-ink tenang v7 (tanpa gradasi). */
      hero: 'bg-hero-surface text-hero-content shadow-ink',
      /** Tile bertint domain modul — pasangkan prop `module`. */
      module: '',
      /** Kartu rata tanpa bingkai — di atas permukaan sunken. */
      flat: 'bg-surface-sunken',
      /** Kartu editorial — planner kertas: sapuan tint aksen modul
       * (paper-surface) + hairline penuh; v6.3 tanpa garis margin
       * satu sisi (ban side-stripe impeccable). */
      editorial: 'paper-surface border border-border-default',
      /** Kartu botanical — kebun: kabut aksen lembut dari kiri atas
       * (garden-surface); untuk hero progres & area pertumbuhan. */
      botanical: 'garden-surface',
      /** Kartu ledger — buku kas: kabut aksen domain turun dari atas
       * (ledger-surface) di atas putih + hairline penuh; v6.3 garis
       * tebal atas aksen dipensiunkan (ban side-stripe impeccable). */
      ledger: 'ledger-surface border border-border-default',
      /** Kartu data — panel analitik: latar sunken + hairline tipis. */
      data: 'border border-border-default/60 bg-surface-sunken',
    },
    density: {
      compact: 'p-3',
      comfortable: 'p-4',
      spacious: 'p-6',
    },
    radius: {
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      '2xl': 'rounded-2xl',
    },
  },
  defaultVariants: {
    variant: 'default',
    density: 'comfortable',
    /* v6.3: default tetap 2xl, kini = 18px — radius SectionCard
       rutina-3.0 (14px base + 4). Skala v6.0 24px dipensiunkan:
       lantai craft impeccable memandang 24px kartu over-round.
       Context-rail (kartu inspektur padat) tetap lg secara eksplisit. */
    radius: '2xl',
  },
})

export interface RutinaCardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /** Domain warna untuk varian `module` (latar bertint domain). */
  module?: RutinaModule
}

export function RutinaCard({
  className,
  variant,
  density,
  radius,
  module,
  ...props
}: RutinaCardProps) {
  return (
    <div
      data-module={module}
      className={cn(
        cardVariants({ variant, density, radius }),
        variant === 'module' && module && MODULE_SOFT_BG[module],
        className,
      )}
      {...props}
    />
  )
}
