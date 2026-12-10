import { useEffect, useRef, useState, type ReactNode } from 'react'

/** 文章内嵌图表的统一配色，与站点夜蓝 / 金 / 骨白一致。 */
export const C = {
  bg: '#10162F',
  card: '#212A54',
  bone: '#E7E4D2',
  mute: '#9AA3C4',
  line: '#3A4470',
  gold: '#F0CE7B',
  golddeep: '#D9B45E',
  blue: '#7CC4F0',
  ember: '#EB6100',
  green: '#6FCF97',
  violet: '#A78BFA',
  red: '#E45B5B',
}

export const font =
  "'Inter Variable', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif"

/** 进入视野一次后返回 true；尊重 prefers-reduced-motion。 */
export function useInView<T extends Element>() {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView] as const
}

export function Svg({
  title,
  viewBox,
  children,
  className,
}: {
  title: string
  viewBox: string
  children: ReactNode
  className?: string
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={title}
      className={['block h-auto w-full', className].filter(Boolean).join(' ')}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{title}</title>
      <rect width="100%" height="100%" fill={C.bg} />
      {children}
    </svg>
  )
}

export function Toolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t-2 border-line px-4 py-3">
      {children}
    </div>
  )
}

export function Toggle({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={[
        'border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors',
        active
          ? 'border-gold bg-gold text-night'
          : 'border-line text-mute hover:border-gold hover:text-gold',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  display,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  display: string
  onChange: (value: number) => void
}) {
  return (
    <label className="flex min-w-[180px] flex-1 items-center gap-2">
      <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.12em] text-mute">
        {label}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ accentColor: C.gold }}
        className="h-1 min-w-0 flex-1 cursor-pointer"
      />
      <span className="shrink-0 font-mono text-[10px] tabular-nums text-gold">
        {display}
      </span>
    </label>
  )
}

export function Readout({ children }: { children: ReactNode }) {
  return (
    <p className="border-t border-line/60 px-4 py-3 text-[12px] leading-relaxed text-mute">
      {children}
    </p>
  )
}

/** 千分位 / 万 / 亿 的中文紧凑数字格式。 */
export function compact(value: number) {
  if (value >= 1e8) return `${(value / 1e8).toFixed(1)} 亿`
  if (value >= 1e4) return `${(value / 1e4).toFixed(1)} 万`
  if (value >= 10) return value.toFixed(0)
  if (value >= 1) return String(Math.round(value * 10) / 10)
  return String(Math.round(value * 100) / 100)
}
