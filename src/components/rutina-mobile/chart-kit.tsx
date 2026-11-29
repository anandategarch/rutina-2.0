'use client'

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'

import { cn } from '@/lib/utils'

/**
 * RUTINA CHART KIT — v7.1 "Calm Editorial Utility"
 * ---------------------------------------------------------------------
 * Visualisasi data ringan pure-SVG/CSS (adaptasi chart kit rutina-3.0
 * ke token tiga lapis Rutina 2.0). Tanpa dependensi chart — konsisten
 * dengan gaya ilustrasi SVG milik `visualizations/`, namun lebih
 * ringan untuk tile bento & KPI.
 *
 * Disiplin palet (satu sumber di globals.css — v7.1 muted):
 *   · --chart-1..5        warna seri (sage/amber/teal/plum/rose)
 *   · --chart-stroke-1..5 varian garis (identik chart-N, ≥3:1 di terang)
 *   · --chart-out(-strong) SEMANTIK keluar/pengeluaran (danger)
 *   · --chart-neutral(-strong) seri pembanding / baseline
 *   · --module-accent     warna domain layar aktif (data-module)
 *
 * Konvensi yang dipatuhi setiap komponen:
 *   1. Animasi HANYA transform/opacity/stroke-dashoffset — layout
 *      tidak pernah dianimasikan; nilai akhir selalu dirender sejak
 *      frame pertama (pola rAF-flip), animasi tidak pernah mengunci
 *      data (skill charts.csv: aria-valuenow final dari awal).
 *   2. Aksesibilitas: role="img" + aria-label Bahasa Indonesia yang
 *      MERANGKUM data (bukan "grafik kosong"); label angka selalu
 *      tabular-nums.
 *   3. `prefers-reduced-motion` dihormati global (globals.css
 *      menjepit semua transition-duration ke 0.01ms).
 *   4. State kosong tidak boleh kanvas hampa — TrendLine/MiniBars
 *      menyediakan pesan jelas.
 */

/* ================= Util bersama ================= */

/** Warna seri default — ramp token chart Rutina. */
export const CHART_RAMP = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
] as const

/** Pilih warna ramp proporsional posisi (i dari n seri). */
export function rampColor(i: number, n: number): string {
  if (n <= 1) return CHART_RAMP[0]
  return CHART_RAMP[Math.min((i * (CHART_RAMP.length - 1)) / (n - 1), CHART_RAMP.length - 1)]!
}

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * Gerbang rAF-flip: render pertama memegang skala awal (0 / path penuh),
 * frame berikutnya meluncur ke nilai akhir. Mengembalikan [terpasang,
 * penanda naik]. Menghindari animasi yang "makan" nilai saat mount.
 */
function useMountFlip(): boolean {
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    const raf = requestAnimationFrame(() => setSettled(true))
    return () => cancelAnimationFrame(raf)
  }, [])
  return settled
}

/** Path halus Catmull-Rom → cubic Bézier (cp = ±(p2−p0)/6). */
function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]!
    const p1 = points[i]!
    const p2 = points[i + 1]!
    const p3 = points[i + 2] ?? p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`
  }
  return d
}

/** Skala nilai → tinggi persen (aman terhadap max 0 & NaN). */
function toPct(value: number, max: number): number {
  if (!Number.isFinite(value) || max <= 0) return 0
  return Math.max(0, Math.min(100, (value / max) * 100))
}

const fmt = (n: number) =>
  new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(n)

/* ================= DeltaBadge ================= */

export interface DeltaBadgeProps {
  /** Perubahan bertanda (mis. +2.5, -1200). */
  delta: number
  /** Format tampilan; default angka lokal id-ID. */
  format?: (n: number) => string
  /** Balikkan semantik: turun = baik (mis. berat badan). */
  invert?: boolean
  className?: string
}

/** Pil delta bertanda — ▲/▼/• + angka tabular; semantik warna jelas. */
export function DeltaBadge({
  delta,
  format = fmt,
  invert = false,
  className,
}: DeltaBadgeProps) {
  const flat = Math.abs(delta) < 1e-9
  const good = flat ? null : invert ? delta < 0 : delta > 0
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-eyebrow font-bold tabular-nums',
        good === null && 'bg-surface-sunken text-content-muted',
        good === true && 'bg-success/12 text-success',
        good === false && 'bg-content-danger/12 text-content-danger',
        className,
      )}
      aria-label={
        flat
          ? 'Tidak berubah'
          : `${delta > 0 ? 'Naik' : 'Turun'} ${format(Math.abs(delta))}`
      }
    >
      <span aria-hidden="true">{flat ? '•' : delta > 0 ? '▲' : '▼'}</span>
      {format(Math.abs(delta))}
    </span>
  )
}

/* ================= Sparkline ================= */

export interface SparklineProps {
  /** Deret nilai (≥1). */
  data: number[]
  /** Tinggi viewBox (px unit). */
  height?: number
  /** Warna garis — default aksen modul aktif. */
  color?: string
  strokeWidth?: number
  /** Titik ujung di posisi terakhir (HTML span, tidak melar). */
  showDot?: boolean
  /** Area gradien di bawah garis. */
  area?: boolean
  /** Ringkas label ARIA (mis. "Runtun 7 hari"). */
  label?: string
  className?: string
}

/** Garis tren mini — SVG 100 unit + area gradien + ujung titik. */
export function Sparkline({
  data,
  height = 24,
  color = 'var(--module-accent-strong)',
  strokeWidth = 2,
  showDot = true,
  area = true,
  label,
  className,
}: SparklineProps) {
  const id = useMemo(
    () => `spark-${Math.random().toString(36).slice(2, 9)}`,
    [],
  )
  const w = 100
  const h = height
  const { points, line } = useMemo(() => {
    const max = Math.max(...data, 1)
    const min = Math.min(...data, 0)
    const span = max - min || 1
    const pts = data.map((v, i) => ({
      x: data.length === 1 ? w / 2 : (i / (data.length - 1)) * w,
      y: h - 2 - ((v - min) / span) * (h - 4),
    }))
    return { points: pts, line: buildSmoothPath(pts) }
  }, [data, h])
  const last = points[points.length - 1]

  return (
    <span
      role="img"
      aria-label={label ?? `Tren ${data.length} titik`}
      className={cn('relative block w-full', className)}
      style={{ height }}
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.22} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        {area && line && (
          <path
            d={`${line} L ${last?.x ?? 0} ${h} L ${points[0]?.x ?? 0} ${h} Z`}
            fill={`url(#${id})`}
            stroke="none"
          />
        )}
        {line && (
          <path
            d={line}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      {showDot && last && (
        <span
          aria-hidden="true"
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${(last.x / w) * 100}%`,
            top: `${(last.y / h) * 100}%`,
            background: color,
          }}
        />
      )}
    </span>
  )
}

/* ================= MiniBars ================= */

export interface MiniBarsDatum {
  /** Nilai seri utama. */
  value: number
  /** Nilai seri pembanding (opsional — mis. pekan lalu). */
  alt?: number
  /** Label kolom (ditampilkan tiap `labelEvery`). */
  label?: string
}

export interface MiniBarsProps {
  data: MiniBarsDatum[]
  /** Indeks kolom yang disorot penuh (hari ini / pekan ini). */
  highlightIndex?: number
  /** Warna seri utama. */
  color?: string
  /** Warna seri pembanding. */
  altColor?: string
  /** Tinggi maksimum area bar (px). */
  height?: number
  /** Tampilkan seri pembanding. */
  showAlt?: boolean
  /** Tampilkan label setiap N kolom. */
  labelEvery?: number
  label?: string
  className?: string
}

/**
 * Bar vertikal CSS (bukan SVG) — animasi scaleY dari dasar via rAF-flip;
 * nilai 0 = celah hantu 2px (tetap terbaca sebagai hari tanpa data).
 */
export function MiniBars({
  data,
  highlightIndex,
  color = 'var(--module-accent-strong)',
  altColor = 'var(--chart-neutral-strong)',
  height = 64,
  showAlt = false,
  labelEvery = 1,
  label,
  className,
}: MiniBarsProps) {
  const settled = useMountFlip()
  const max = Math.max(...data.map((d) => Math.max(d.value, showAlt ? (d.alt ?? 0) : 0)), 1)

  const summary = data
    .map((d, i) => `${d.label ?? i + 1}: ${fmt(d.value)}`)
    .join(', ')

  return (
    <div
      role="img"
      aria-label={label ?? `Grafik batang: ${summary}`}
      className={cn('flex flex-col gap-1.5', className)}
    >
      <div className="flex items-end gap-1" style={{ height }}>
        {data.map((d, i) => {
          const mainPct = toPct(d.value, max)
          const altPct = toPct(d.alt ?? 0, max)
          const hl = i === highlightIndex
          const transition = settled
            ? `transform 0.5s ${EASE_OUT}`
            : 'none'
          return (
            <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1">
              <div className="flex w-full items-end justify-center gap-[2px]" style={{ height }}>
                <div
                  className="relative w-full max-w-[14px] overflow-hidden rounded-t-[4px]"
                  style={{ height: d.value === 0 ? 2 : `${mainPct}%` }}
                >
                  <div
                    className="absolute inset-x-0 bottom-0 h-full rounded-t-[4px]"
                    style={{
                      background: color,
                      opacity: hl ? 1 : d.value === 0 ? 0.18 : 0.72,
                      transform: settled ? 'scaleY(1)' : 'scaleY(0.12)',
                      transformOrigin: 'bottom',
                      transition,
                    }}
                  />
                </div>
                {showAlt && (
                  <div
                    className="relative w-full max-w-[14px] overflow-hidden rounded-t-[4px]"
                    style={{ height: (d.alt ?? 0) === 0 ? 2 : `${altPct}%` }}
                  >
                    <div
                      className="absolute inset-x-0 bottom-0 h-full rounded-t-[4px]"
                      style={{
                        background: altColor,
                        opacity: 0.5,
                        transform: settled ? 'scaleY(1)' : 'scaleY(0.12)',
                        transformOrigin: 'bottom',
                        transition,
                      }}
                    />
                  </div>
                )}
              </div>
              {d.label && (
                <span
                  className="text-chart-label font-medium text-content-muted"
                  style={{
                    visibility:
                      i % labelEvery === 0 ? 'visible' : 'hidden',
                  }}
                >
                  {d.label}
                </span>
              )}
            </div>
          )
        })}
      </div>
      {showAlt && (
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-chart-label text-content-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-sm" style={{ background: color }} />
            Sekarang
          </span>
          <span className="flex items-center gap-1.5 text-chart-label text-content-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-sm" style={{ background: altColor }} />
            Sebelumnya
          </span>
        </div>
      )}
    </div>
  )
}

/* ================= MetricBar ================= */

export interface MetricBarProps {
  /** Progres 0–1 (boleh >1 → mode lewat batas). */
  progress: number
  color?: string
  /** Label ARIA (mis. "Anggaran makan: 72%"). */
  label?: string
  height?: number
  className?: string
}

/**
 * Bar progres menuju batas/target — gradien menyatu ke warna kartu;
 * lewat batas berubah merah clay (dikonveyan lewat aria, bukan warna saja).
 */
export function MetricBar({
  progress,
  color = 'var(--module-accent-strong)',
  label,
  height = 8,
  className,
}: MetricBarProps) {
  const settled = useMountFlip()
  const clamped = Math.max(0, Math.min(progress, 1))
  const over = progress > 1
  const finalColor = over ? 'var(--chart-out-strong)' : color

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(Math.max(0, Math.min(progress, 1.5) * 100))}
      aria-label={label}
      className={cn(
        'relative w-full overflow-hidden rounded-full bg-surface-sunken',
        className,
      )}
      style={{ height }}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          width: `${clamped * 100}%`,
          background: over
            ? finalColor
            : `linear-gradient(90deg, ${color}, color-mix(in srgb, ${color} 72%, var(--surface-primary)) 130%)`,
          boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 25%, transparent)`,
          transform: settled ? 'scaleX(1)' : 'scaleX(0.05)',
          transformOrigin: 'left',
          transition: settled ? `transform 0.7s ${EASE_OUT}` : 'none',
        }}
      />
      {over && <span className="sr-only">Melebihi batas</span>}
    </div>
  )
}

/* ================= Donut ================= */

export interface DonutSlice {
  /** Nilai irisan (proporsi dihitung otomatis). */
  value: number
  /** Label irisan (untuk ARIA & legenda). */
  label: string
  /** Warna irisan — default ramp otomatis. */
  color?: string
}

export interface DonutProps {
  slices: DonutSlice[]
  size?: number
  thickness?: number
  /** Slot tengah (total, ikon). */
  center?: ReactNode
  /** Tampilkan legenda samping. */
  legend?: boolean
  label?: string
  className?: string
}

/**
 * Cincin komposisi — ≤6 irisan, dasharray/dashoffset, ujung bulat;
 * slot tengah absolut. Selalu sertakan % di legenda (skill charts.csv).
 */
export function Donut({
  slices,
  size = 112,
  thickness = 14,
  center,
  legend = true,
  label,
  className,
}: DonutProps) {
  const settled = useMountFlip()
  const total = slices.reduce((s, x) => s + x.value, 0)
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  /* Offset kumulatif tanpa mutasi variabel luar (aturan react-hooks):
     offset irisan i = -(akumulasi dash irisan 0..i-1). n ≤ 6 → O(n²) tak masalah. */
  const segs = slices.map((s, i) => {
    const frac = total > 0 ? s.value / total : 0
    const dash = frac * c
    const prevDash = slices
      .slice(0, i)
      .reduce((sum, x) => sum + (total > 0 ? x.value / total : 0) * c, 0)
    const offset = -prevDash
    return { ...s, frac, dash, offset, color: s.color ?? rampColor(i, slices.length) }
  })

  return (
    <div className={cn('flex items-center gap-4', className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="-rotate-90"
          role="img"
          aria-label={
            label ??
            `Grafik komposisi: ${slices
              .map((s) => `${s.label} ${Math.round((s.value / (total || 1)) * 100)}%`)
              .join(', ')}`
          }
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--surface-sunken)"
            strokeWidth={thickness}
          />
          {segs.map((seg, i) => (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={thickness}
              strokeLinecap={seg.frac > 0.985 ? 'butt' : 'round'}
              strokeDasharray={`${seg.dash} ${c - seg.dash}`}
              strokeDashoffset={settled ? seg.offset : c}
              style={{
                transition: settled
                  ? `stroke-dashoffset 0.6s ${EASE_OUT} ${i * 0.06}s`
                  : 'none',
              }}
            />
          ))}
        </svg>
        {center && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {center}
          </div>
        )}
      </div>
      {legend && (
        <ul className="flex min-w-0 flex-col gap-1.5">
          {segs.map((seg, i) => (
            <li key={i} className="flex items-center gap-2 text-note">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: seg.color }}
              />
              <span className="min-w-0 flex-1 truncate text-content-secondary">
                {seg.label}
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-content-primary">
                {Math.round(seg.frac * 100)}%
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ================= StackBar ================= */

export interface StackBarProps {
  /** [nilai, warna] berurutan — total = 100%. */
  segments: { value: number; color: string; label?: string }[]
  height?: number
  label?: string
  className?: string
}

/** Strip komposisi horizontal — proporsi statis, isi scaleX. */
export function StackBar({
  segments,
  height = 10,
  label,
  className,
}: StackBarProps) {
  const settled = useMountFlip()
  const total = segments.reduce((s, x) => s + x.value, 0) || 1
  return (
    <div
      role="img"
      aria-label={
        label ??
        `Komposisi: ${segments
          .map((s) => `${s.label ?? ''} ${Math.round((s.value / total) * 100)}%`)
          .join(', ')}`
      }
      className={cn(
        'flex w-full overflow-hidden rounded-full bg-surface-sunken',
        className,
      )}
      style={{ height }}
    >
      {segments.map((s, i) => (
        <div
          key={i}
          className="h-full"
          style={{
            width: `${(s.value / total) * 100}%`,
            background: s.color,
            transform: settled ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transition: settled ? `transform 0.55s ${EASE_OUT} ${i * 0.05}s` : 'none',
          }}
        />
      ))}
    </div>
  )
}

/* ================= HBarList ================= */

export interface HBarItem {
  label: string
  value: number
  /** Keterangan kanan (mis. "Rp1,2jt"); default angka. */
  display?: string
  color?: string
}

export interface HBarListProps {
  items: HBarItem[]
  color?: string
  label?: string
  className?: string
}

/** Daftar bar horizontal berlabel — top-kategori & distribusi. */
export function HBarList({
  items,
  color = 'var(--module-accent-strong)',
  label,
  className,
}: HBarListProps) {
  const settled = useMountFlip()
  const max = Math.max(...items.map((i) => i.value), 1)
  return (
    <div
      role="img"
      aria-label={
        label ??
        `Perbandingan: ${items.map((i) => `${i.label} ${i.display ?? fmt(i.value)}`).join(', ')}`
      }
      className={cn('flex flex-col gap-2.5', className)}
    >
      {items.map((item, i) => (
        <div key={i}>
          <div className="mb-1 flex items-baseline justify-between gap-2">
            <span className="truncate text-note font-medium text-content-secondary">
              {item.label}
            </span>
            <span className="shrink-0 text-note font-semibold tabular-nums text-content-primary">
              {item.display ?? fmt(item.value)}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
            <div
              className="h-full w-full rounded-full"
              style={{
                width: `${toPct(item.value, max)}%`,
                background: item.color ?? color,
                transform: settled ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: 'left',
                transition: settled ? `transform 0.6s ${EASE_OUT} ${i * 0.05}s` : 'none',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ================= TrendLine ================= */

export interface TrendLineProps {
  data: number[]
  /** Label sumbu bawah per titik (opsional). */
  labels?: string[]
  /** Garis target putus-putus (nilai). */
  target?: number
  /** Format nilai min/max di bawah grafik. */
  format?: (n: number) => string
  height?: number
  color?: string
  label?: string
  /** Pesan state kosong. */
  emptyMessage?: string
  className?: string
}

/**
 * Garis tren berlabel + area + garis target; min/max ditulis sebagai
 * teks HTML di bawah (bukan SVG — tidak melar di layar sempit).
 */
export function TrendLine({
  data,
  labels,
  target,
  format = fmt,
  height = 96,
  color = 'var(--chart-stroke-1)',
  label,
  emptyMessage = 'Belum ada data untuk periode ini.',
  className,
}: TrendLineProps) {
  const id = useMemo(() => `trend-${Math.random().toString(36).slice(2, 9)}`, [])
  const w = 100
  const h = height

  if (data.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-xl border border-dashed border-border-default px-4 py-6 text-note text-content-muted',
          className,
        )}
      >
        {emptyMessage}
      </div>
    )
  }

  const max = Math.max(...data, target ?? -Infinity)
  const min = Math.min(...data, target ?? Infinity)
  const span = max - min || 1
  const points = data.map((v, i) => ({
    x: data.length === 1 ? w / 2 : (i / (data.length - 1)) * w,
    y: h - 6 - ((v - min) / span) * (h - 12),
  }))
  const line = buildSmoothPath(points)
  const targetY =
    target != null ? h - 6 - ((target - min) / span) * (h - 12) : null

  return (
    <div
      role="img"
      aria-label={
        label ??
        `Tren dari ${format(data[0]!)} ke ${format(data[data.length - 1]!)}`
      }
      className={cn('flex flex-col gap-1.5', className)}
    >
      <span className="relative block w-full" style={{ height }}>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.18} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          {targetY != null && (
            <line
              x1="0"
              x2={w}
              y1={targetY}
              y2={targetY}
              stroke="var(--chart-neutral-strong)"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          )}
          <path
            d={`${line} L ${points[points.length - 1]!.x} ${h} L ${points[0]!.x} ${h} Z`}
            fill={`url(#${id})`}
            stroke="none"
          />
          <path
            d={line}
            fill="none"
            stroke={color}
            strokeWidth={2.25}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          aria-hidden="true"
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface-primary"
          style={{
            left: `${(points[points.length - 1]!.x / w) * 100}%`,
            top: `${(points[points.length - 1]!.y / h) * 100}%`,
            background: color,
          }}
        />
      </span>
      <div className="flex items-baseline justify-between gap-2 text-chart-label text-content-muted">
        <span className="tabular-nums">{format(min)}</span>
        {labels && (
          <span className="truncate">
            {labels[0]} · {labels[labels.length - 1]}
          </span>
        )}
        <span className="tabular-nums">{format(max)}</span>
      </div>
    </div>
  )
}

/* ================= ProgressRing ================= */

export interface ProgressRingProps {
  /** Progres 0–1. */
  progress: number
  size?: number
  thickness?: number
  color?: string
  /** Isi tengah (nilai besar). */
  center?: ReactNode
  label?: string
  className?: string
}

/** Cincin progres dengan nilai tengah — dashoffset mount-fill. */
export function ProgressRing({
  progress,
  size = 104,
  thickness = 10,
  color = 'var(--module-accent-strong)',
  center,
  label,
  className,
}: ProgressRingProps) {
  const settled = useMountFlip()
  const clamped = Math.max(0, Math.min(progress, 1))
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r

  return (
    <div
      role="img"
      aria-label={label ?? `Progres ${Math.round(clamped * 100)}%`}
      className={cn('relative shrink-0', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--surface-sunken)"
          strokeWidth={thickness}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={settled ? c * (1 - clamped) : c}
          style={{
            transition: `stroke-dashoffset 0.8s ${EASE_OUT}`,
            filter: `drop-shadow(0 1px 2px color-mix(in srgb, ${color} 25%, transparent))`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {center}
      </div>
    </div>
  )
}

/* ================= ActivityRings ================= */

export interface ActivityRing {
  /** Progres 0–1. */
  progress: number
  color?: string
}

export interface ActivityRingsProps {
  rings: ActivityRing[]
  size?: number
  thickness?: number
  label?: string
  className?: string
}

/**
 * Tiga cincin konsentris gaya Apple Fitness — sesi/menit/hari aktif.
 * Opasitas bergradasi agar cincin dalam tetap terbaca.
 */
export function ActivityRings({
  rings,
  size = 96,
  thickness = 9,
  label,
  className,
}: ActivityRingsProps) {
  const settled = useMountFlip()
  const gap = 4
  return (
    <div
      role="img"
      aria-label={label ?? `Cincin aktivitas: ${rings.map((r) => `${Math.round(Math.min(r.progress, 1) * 100)}%`).join(', ')}`}
      className={cn('relative shrink-0', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        {rings.map((ring, i) => {
          const r = (size - thickness) / 2 - i * (thickness + gap)
          const c = 2 * Math.PI * r
          const clamped = Math.max(0, Math.min(ring.progress, 1))
          return (
            <g key={i}>
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke="var(--surface-sunken)"
                strokeWidth={thickness}
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={ring.color ?? rampColor(i, Math.max(rings.length, 2))}
                strokeWidth={thickness}
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={settled ? c * (1 - clamped) : c}
                opacity={0.55 + (rings.length > 1 ? (i / (rings.length - 1)) * 0.45 : 0.45)}
                style={{
                  transition: `stroke-dashoffset 0.8s ${EASE_OUT} ${i * 0.1}s`,
                }}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ================= RadarChart ================= */

export interface RadarAxis {
  label: string
  /** Skor 0–1. */
  value: number
}

export interface RadarChartProps {
  axes: RadarAxis[]
  size?: number
  color?: string
  label?: string
  className?: string
}

/** Radar keseimbangan hidup — poligon murni SVG + gradien diagonal. */
export function RadarChart({
  axes,
  size = 200,
  color = 'var(--module-accent-strong)',
  label,
  className,
}: RadarChartProps) {
  const id = useMemo(() => `radar-${Math.random().toString(36).slice(2, 9)}`, [])
  const n = axes.length
  const cx = size / 2
  const cy = size / 2
  const rMax = size / 2 - 26

  const angle = (i: number) => (2 * Math.PI * i) / n - Math.PI / 2
  const pointAt = (i: number, r: number) => ({
    x: cx + Math.cos(angle(i)) * r,
    y: cy + Math.sin(angle(i)) * r,
  })

  const levels = [0.25, 0.5, 0.75, 1]
  const valuePoly = axes
    .map((a, i) => {
      const p = pointAt(i, rMax * Math.max(0, Math.min(a.value, 1)))
      return `${p.x},${p.y}`
    })
    .join(' ')

  return (
    <div
      role="img"
      aria-label={
        label ??
        `Radar: ${axes.map((a) => `${a.label} ${Math.round(a.value * 100)}%`).join(', ')}`
      }
      className={cn('flex flex-col items-center', className)}
    >
      <svg width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0.12} />
          </linearGradient>
        </defs>
        {levels.map((lv) => (
          <polygon
            key={lv}
            points={axes
              .map((_, i) => {
                const p = pointAt(i, rMax * lv)
                return `${p.x},${p.y}`
              })
              .join(' ')}
            fill="none"
            stroke="var(--border-default)"
            strokeWidth={1}
          />
        ))}
        {axes.map((a, i) => {
          const p = pointAt(i, rMax)
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="var(--border-default)"
              strokeWidth={1}
            />
          )
        })}
        <polygon
          points={valuePoly}
          fill={`url(#${id})`}
          stroke={color}
          strokeWidth={2.5}
          strokeLinejoin="round"
          style={{ transition: `all 0.5s ${EASE_OUT}` }}
        />
        {axes.map((a, i) => {
          const p = pointAt(i, rMax * Math.max(0, Math.min(a.value, 1)))
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={3.5}
              fill={color}
              stroke="var(--surface-primary)"
              strokeWidth={2}
            />
          )
        })}
        {axes.map((a, i) => {
          const p = pointAt(i, rMax + 14)
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor={p.x < cx - 6 ? 'end' : p.x > cx + 6 ? 'start' : 'middle'}
              dominantBaseline="middle"
              fontSize={10}
              fill="var(--content-muted)"
            >
              {a.label}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

/* ================= HeatGrid ================= */

export interface HeatCell {
  /** Intensitas 0–1 (0 = kosong). */
  value: number
  /** Tooltip/aria per sel (mis. "12 Mei — 3 misi"). */
  title?: string
}

export interface HeatGridProps {
  cells: HeatCell[]
  columns?: number
  color?: string
  /** Label ARIA per sel otomatis bila title absen. */
  label?: string
  className?: string
}

/**
 * Kalender heatmap — grid sel persegi dengan interpolasi opasitas
 * (0.25 + t·0.75); kosong = permukaan sunken. Sertakan legenda angka
 * di kartu induk (aturan charts.csv heatmap).
 */
export function HeatGrid({
  cells,
  columns = 7,
  color = 'var(--module-accent-strong)',
  label,
  className,
}: HeatGridProps) {
  return (
    <div
      role="img"
      aria-label={label ?? `Peta intensitas ${cells.length} hari`}
      className={cn('grid gap-1', className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {cells.map((cell, i) => {
        const t = Math.max(0, Math.min(cell.value, 1))
        return (
          <span
            key={i}
            title={cell.title}
            aria-hidden="true"
            className="aspect-square rounded-[4px]"
            style={{
              background: cell.value <= 0 ? 'var(--surface-sunken)' : color,
              opacity: cell.value <= 0 ? 1 : 0.25 + t * 0.75,
            }}
          />
        )
      })}
    </div>
  )
}

/* ================= StatTile ================= */

export interface StatTileProps {
  label: string
  value: ReactNode
  sub?: ReactNode
  /** Grafik kecil (Sparkline/MiniBars) di bagian bawah tile. */
  chart?: ReactNode
  /** Ikon lucide — chip bulat di kiri label. */
  icon?: ReactNode
  /** Kelas tint chip ikon (mis. bg-module-accent/15). */
  iconClassName?: string
  className?: string
  style?: CSSProperties
}

/**
 * Tile statistik bento 1×1 — label mikro uppercase, nilai KPI tabular,
 * slot grafik opsional. Pasangkan `bento-tile` bila tile bisa diklik.
 */
export function StatTile({
  label,
  value,
  sub,
  chart,
  icon,
  iconClassName,
  className,
  style,
}: StatTileProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col justify-between gap-2 rounded-2xl border border-border-default bg-surface-primary p-3.5 shadow-soft',
        className,
      )}
      style={style}
    >
      <div className="flex items-center gap-1.5">
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'flex size-6 shrink-0 items-center justify-center rounded-full [&_svg]:size-3.5',
              iconClassName ?? 'bg-surface-secondary text-content-secondary',
            )}
          >
            {icon}
          </span>
        )}
        <span className="truncate text-eyebrow font-bold uppercase tracking-[0.08em] text-content-muted">
          {label}
        </span>
      </div>
      <div className="text-kpi-sm font-bold leading-tight tracking-tight tabular-nums text-content-primary">
        {value}
      </div>
      {sub && (
        <div className="text-meta leading-snug text-content-muted">{sub}</div>
      )}
      {chart && <div className="-mx-0.5 mt-0.5">{chart}</div>}
    </div>
  )
}
