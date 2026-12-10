import { ArrowRight } from 'lucide-react'
import { mailto, site } from '../content/site'
import { LogoStar } from './LogoMark'

export function RegistrationNotice() {
  return (
    <div className="relative border-2 border-gold bg-deep p-5 md:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="eyebrow flex items-center gap-2 text-gold">
            <LogoStar size={9} />
            REGISTRATION
          </p>
          <p className="display mt-2 text-[24px] font-extrabold leading-tight">
            报名请通过邮件
          </p>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-mute">
            报名问卷已停止收集。请发送邮件至{' '}
            <span className="text-bone">{site.email}</span>
            ，主题注明“报名 - 姓名”；报告申报请在邮件中附上题目与摘要。
          </p>
        </div>

        <a
          href={mailto(site.registrationSubject)}
          className="btn-gold h-12 shrink-0 px-5 text-[14px]"
        >
          邮件报名
          <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
        </a>
      </div>

      <p className="mt-5 border-t-2 border-line pt-4 font-mono text-[12px] leading-relaxed text-mute">
        报告申报邮件主题请注明“报告申报 - 姓名”。我们会在收到邮件后回复确认。
      </p>
    </div>
  )
}
