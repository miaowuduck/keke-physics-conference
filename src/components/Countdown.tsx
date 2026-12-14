import { useEffect, useMemo, useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { site } from '../content/site'
import { pad2 } from '../lib/format'
import { downloadIcs } from '../lib/ics'
import { LogoOrbits, LogoStar } from './LogoMark'

export function Countdown() {
  const target = useMemo(() => {
    const parsed = Date.parse(site.dateISO)
    return Number.isNaN(parsed) ? null : parsed
  }, [])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const hasDate = target !== null
  const targetMs = target ?? 0
  const parsedEnd = Date.parse(site.dateEndISO)
  const eventEnd = Number.isNaN(parsedEnd)
    ? targetMs + 6.5 * 60 * 60 * 1000
    : parsedEnd
  const diff = targetMs - now
  const live = hasDate && now >= targetMs && now < eventEnd
  const ended = hasDate && now >= eventEnd

  const totalSeconds = Math.max(0, Math.floor(diff / 1000))
  const cells = [
    { value: Math.floor(totalSeconds / 86400), label: '天' },
    { value: Math.floor((totalSeconds % 86400) / 3600), label: '时' },
    { value: Math.floor((totalSeconds % 3600) / 60), label: '分' },
    { value: totalSeconds % 60, label: '秒' },
  ]

  const startCalendar = () => {
    if (target === null) return
    downloadIcs({
      title: `${site.nameZh} 2027 · ${site.editionZh}`,
      description: `${site.nameEn} 2027。${site.dateLong}。${site.venue}。${site.online}。`,
      location: `${site.venue}，${site.address}`,
      startISO: site.dateISO,
      endISO: site.dateEndISO,
      filename: 'keke-physics-night-2027.ics',
    })
  }

  const statusLabel = !hasDate
    ? '第三届奇妙夜 · 12 月 19 日'
    : live
      ? '第三届奇妙夜，正在进行'
      : ended
        ? '第三届奇妙夜，已落幕'
        : '距离第三届奇妙夜'

  return (
    <section
      aria-label="活动倒计时"
      className="relative overflow-hidden border-y-2 border-line bg-deeper"
    >
      <LogoOrbits
        size={520}
        className="pointer-events-none absolute -right-[6%] top-1/2 hidden -translate-y-1/2 text-gold opacity-[0.07] md:block"
      />
      <div className="poster-wrap relative flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-2 text-gold">
            <LogoStar size={9} />
            COUNTDOWN
          </p>
          <p className="display mt-2 text-[26px] font-extrabold leading-none">
            {statusLabel}
          </p>
          <p className="mt-2 font-mono text-[12px] tracking-[0.08em] text-mute">
            {hasDate
              ? `${site.dateLong} · ${site.venue}`
              : '具体时段与地点以组委会后续通知为准'}
          </p>
        </div>

        {hasDate && !live && !ended && (
          <div
            className="grid shrink-0 grid-cols-4 gap-2 sm:gap-4"
            aria-live="off"
            role="timer"
          >
            {cells.map((cell) => (
              <div
                key={cell.label}
                className="min-w-[64px] border-2 border-line px-2 py-2 text-center sm:min-w-[86px] sm:px-4"
              >
                <div className="display tabular text-[32px] font-black leading-none text-gold sm:text-[48px]">
                  {pad2(cell.value)}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                  {cell.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {!hasDate && (
          <div className="shrink-0 border-2 border-line px-5 py-4 lg:max-w-[320px]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
              DATE SET · TIME TBA
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-mute">
              日期已定：12 月 19 日（周六）。具体时段与地点确定后，这里会更新倒计时。报名请发送邮件至 phyconf@163.com。
            </p>
          </div>
        )}

        {hasDate && (
          <button
            type="button"
            onClick={startCalendar}
            className="btn-outline h-11 shrink-0 px-4 text-[13px]"
          >
            <CalendarPlus size={16} strokeWidth={1.75} />
            添加到日历
          </button>
        )}
      </div>
    </section>
  )
}
