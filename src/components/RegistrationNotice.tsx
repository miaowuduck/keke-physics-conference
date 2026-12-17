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
            WALK IN
          </p>
          <p className="display mt-2 text-[24px] font-extrabold leading-tight">
            无需报名，欢迎直接 walk in
          </p>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-mute">
            活动免费，无需提前报名。线下请直接到致远学院 204 ClassIn 全球教室；线上直接加入腾讯会议 232-844-392（密码 123456）。想作报告的同学欢迎邮件申报：请发送题目与摘要至{' '}
            <span className="text-bone">{site.email}</span>
            ，主题注明“报告申报 - 姓名”。
          </p>
        </div>

        <a
          href={mailto(site.registrationSubject)}
          className="btn-gold h-12 shrink-0 px-5 text-[14px]"
        >
          邮件申报报告
          <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
        </a>
      </div>

      <p className="mt-5 border-t-2 border-line pt-4 font-mono text-[12px] leading-relaxed text-mute">
        报告申报邮件主题请注明“报告申报 - 姓名”。我们会在收到邮件后回复确认。
      </p>
    </div>
  )
}
