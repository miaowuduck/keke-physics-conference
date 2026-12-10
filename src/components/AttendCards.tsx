import { ArrowRight } from 'lucide-react'
import { attend, mailto, tiers } from '../content/site'
import { cn } from '../lib/format'

const toneClasses: Record<string, string> = {
  gold: 'bg-gold text-night',
  volt: 'bg-voltlight text-night',
  ember: 'bg-gold text-night',
}

export function AttendCards() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {tiers.map((tier) => {
          const featured = Boolean(tier.featured)
          const buttonClass = cn('w-full', featured ? 'btn-ink' : 'btn-gold')

          return (
            <div
              key={tier.id}
              className={cn(
                'relative flex flex-col border-2 p-6 md:p-7',
                featured
                  ? 'border-gold bg-bone text-night'
                  : 'border-line bg-night text-bone',
              )}
            >
              <span
                className={cn(
                  'absolute -top-3 right-5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em]',
                  toneClasses[tier.tone],
                )}
              >
                {tier.tag}
              </span>

              <p className="font-mono text-[12px] uppercase tracking-[0.16em]">
                {tier.name}
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="display tabular whitespace-nowrap text-[clamp(40px,6vw,76px)] font-black leading-none">
                  {tier.price}
                </span>
                {tier.priceNote && (
                  <span className="shrink-0 text-[13px] opacity-70">
                    {tier.priceNote}
                  </span>
                )}
              </div>

              <div
                className={cn(
                  'mt-5 border-t-2',
                  featured ? 'border-night/25' : 'border-line',
                )}
              />

              <p className="mt-4 text-[16px] font-medium leading-snug">
                {tier.desc}
              </p>
              <p
                className={cn(
                  'mt-3 text-[13px] leading-relaxed',
                  featured ? 'text-night/70' : 'text-mute',
                )}
              >
                {tier.detail}
              </p>

              <div className="mt-auto pt-6">
                <a
                  href={mailto(tier.subject ?? '咨询 - 2027 咯咯物理奇妙夜')}
                  className={buttonClass}
                >
                  {tier.cta}
                  <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-6 font-mono text-[12px] leading-relaxed text-mute">
        {attend.note}
      </p>
    </div>
  )
}
