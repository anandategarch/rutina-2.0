'use client'

import type { HTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { WordReveal } from './word-reveal'

/**
 * RutinaSectionHeader — judul standar setiap bagian layar.
 * Tipografi System v1: judul seksi memakai DM Sans 16px semibold
 * normal case (token --text-section-lg) — hierarki lewat ukuran +
 * weight; display Nunito dikhususkan untuk judul halaman (v6).
 *
 * v6.3 (impeccable, ban kicker di atas heading): prop `eyebrow` dan
 * titik aksen di atas judul dipensiunkan — judul membawa bobotnya
 * sendiri, label kecil di atas heading tidak dipakai lagi di seluruh
 * seksi (identik rutina-3.0 yang nol eyebrow). Aksen domain tetap
 * hidup lewat warna aksi/deskripsi dan konteks data-module.
 *
 * v2.87: `reveal` — judul seksi terungkap per kata (GSAP ScrollTrigger)
 * saat seksi masuk viewport; tanpa prop ini perilaku lama (teks statis)
 * sepenuhnya dipertahankan. Pasangkan `visitKey` untuk gerbang
 * anti-replay kunjungan pertama.
 */
export interface RutinaSectionHeaderProps
  extends HTMLAttributes<HTMLDivElement> {
  /** Judul bagian. */
  title: string
  /** Aksi di sisi kanan (tombol "Lihat semua", pemilih periode, dsb.). */
  action?: ReactNode
  /** Uraian singkat di bawah judul. */
  description?: string
  /** Ungkap judul per kata saat masuk viewport (GSAP, v2.87). */
  reveal?: boolean
  /** Gerbang anti-replay untuk reveal — konvensi '<layar>-<blok>'. */
  visitKey?: string
}

export function RutinaSectionHeader({
  title,
  action,
  description,
  reveal = false,
  visitKey,
  className,
  ...props
}: RutinaSectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-end justify-between gap-3',
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        {reveal ? (
          <WordReveal
            as="h2"
            text={title}
            visitKey={visitKey}
            className={cn(
              'text-section-lg font-semibold leading-tight tracking-tight text-content-primary',
            )}
          />
        ) : (
          <h2
            className={cn(
              'text-section-lg font-semibold leading-tight tracking-tight text-content-primary',
            )}
          >
            {title}
          </h2>
        )}
        {description && (
          <p className="mt-1 text-note leading-snug text-content-muted">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 pb-0.5">{action}</div>}
    </div>
  )
}
