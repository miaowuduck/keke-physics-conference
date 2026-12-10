import { ArrowUpRight, MapPin } from 'lucide-react'
import { topics, type Speaker } from '../content/site'
import { Portrait } from './Portrait'
import { TopicMark } from './TopicMark'

export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  const topic = topics[speaker.topic]

  return (
    <article className="speaker-card group relative flex flex-col border-b-2 border-r-2 border-line bg-night transition-colors hover:bg-deep/40">
      <div className="relative aspect-[4/5] overflow-hidden border-b-2 border-line">
        <Portrait
          name={speaker.name}
          topic={speaker.topic}
          visual={speaker.visual}
        />
        <span
          className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 bg-night/85 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] backdrop-blur-sm"
          style={{ color: topic.color }}
        >
          <TopicMark topic={speaker.topic} size={7} />
          {topic.zh}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="display text-[22px] font-extrabold leading-none">
            {speaker.homepage ? (
              <a
                href={speaker.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${speaker.name}的学术主页（新窗口打开）`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
              >
                {speaker.name}
                <ArrowUpRight size={14} strokeWidth={2} className="text-gold/70" />
              </a>
            ) : (
              speaker.name
            )}
          </h3>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-mute/70">
            第三届
          </span>
        </div>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-mute">
          {speaker.pinyin}
        </p>

        <p className="mt-3 flex items-start gap-1.5 text-[11.5px] font-medium leading-snug text-bone/90">
          <MapPin size={11} strokeWidth={1.9} className="mt-[3px] shrink-0 text-gold" />
          {speaker.affiliation}
        </p>
        <p className="mt-1.5 pl-[18px] text-[11px] leading-relaxed text-mute">
          {speaker.background}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
          {speaker.links.length > 0 ? (
            speaker.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-line px-1.5 py-1 font-mono text-[9px] tracking-[0.03em] text-mute transition-colors hover:border-gold hover:text-gold"
              >
                {link.label}
                <ArrowUpRight size={9} strokeWidth={2} />
              </a>
            ))
          ) : (
            <span className="font-mono text-[9px] text-mute/60">暂无公开学术主页</span>
          )}
          {!speaker.homepage && speaker.links.length > 0 && (
            <span className="font-mono text-[9px] text-mute/60">暂无个人主页</span>
          )}
        </div>
      </div>
    </article>
  )
}
