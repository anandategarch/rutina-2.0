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
 * Aturan Bento-Clay (v6.0 "Sunrise Clay" — styles.csv #39 + #82): kartu
 * biasa = putih melayang + hairline #FAEEE1 + bayangan berlapis dengan
 * sapuan hangat amber dari bawah (kartu "diterangi fajar"); variasi
 * hierarki lewat UKURAN tile (RutinaBentoItem), bukan warna. Varian
 * `module` memakai latar bertint domain (token module-*-soft) —
 * maksimal satu dua tile per layar agar tidak ramai. Hover-lift HANYA
 * lewat kelas opt-in `bento-tile` pada tile interaktif — kartu statis
 * tidak boleh bergerak (disiplin rutina-3.0).
 *
 * Varian surface ekspresif berdasarkan FUNGSI:
 *   - editorial : permukaan planner kertas (paper-surface) — garis
 *                 margin kiri + sapuan aksen; untuk agenda & daftar
 *                 linimasa (Beranda, Kebiasaan).
 *   - botanical : permukaan kebun (garden-surface) — kabut aksen lembut;
 *                 untuk area pertumbuhan (hero progres, streak).
 *   - ledger    : buku kas — putih dengan garis tebal atas aksen
 *                 domain; untuk panel keuangan (mutasi, ringkasan).
 *   - data      : panel analitik sunken — bingkai hairline tipis dan
 *                 latar tenggelam; untuk grafik & observatorium.
 *   Ink/espresso tetap dilayani varian `dark` (identitas global).
 */
export const cardVariants = cva('relative overflow-hidden', {
  variants: {
    variant: {
      /** Kartu bento — putih melayang, bayangan hangat 3 lapis. */
      default: 'border border-border-default bg-surface-primary shadow-card',
      /** Kartu terangkat — clay penuh: highlight inset + glow amber. */
      elevated: 'border border-border-default bg-surface-primary shadow-clay',
      /** Kartu tinta — kanvas gelap espresso. */
      dark: 'bg-surface-inverse text-content-inverse',
      /** Kartu brand — amber fajar penuh, tint ink (AA 6.2:1). */
      brand: 'bg-action-primary text-action-primary-fg',
      /** Hero sunrise amber (identitas global, tak terbalik dark). */
      hero: 'bg-[linear-gradient(135deg,var(--hero-surface)_0%,var(--hero-surface-raised)_46%,var(--hero-surface)_100%)] text-hero-content shadow-ink-deep',
      /** Tile bertint domain modul — pasangkan prop `module`. */
      module: '',
      /** Kartu rata tanpa bingkai — di atas permukaan sunken. */
      flat: 'bg-surface-sunken',
      /** Kartu editorial — planner kertas: garis margin kiri aksen modul
       * (paper-surface); pas di dalam wilayah data-module. */
      editorial: 'paper-surface',
      /** Kartu botanical — kebun: kabut aksen lembut dari kiri atas
       * (garden-surface); untuk hero progres & area pertumbuhan. */
      botanical: 'garden-surface',
      /** Kartu ledger — buku kas: garis tebal atas aksen domain di atas
       * putih (hairline di sisi lain). */
      ledger: 'border border-border-default border-t-2 border-t-module-accent bg-surface-primary',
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
    /* v2.37: default lg → 2xl — audit menemukan SEMUA kartu seksi layar
       (home/kebiasaan/stats/day-detail) menulis radius="2xl" eksplisit;
       default kini mencerminkan realitas. Context-rail (kartu inspektur
       padat) tetap lg secara eksplisit. v6.0: rounded-2xl = 24px —
       radius inti Bento Box Grid di atas kanvas clay. */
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
