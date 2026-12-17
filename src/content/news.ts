import { link } from '../lib/paths'
import { site } from './site'

const newsImage = (file: string) => link(`images/news/${file}`)

export type NewsImage = {
  src: string
  avifSrcSet: string
  webpSrcSet: string
  sizes: string
  width: number
  height: number
  alt: string
  caption: string
  credit?: string
}

const wideImage = (
  name: string,
  sizes = '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 900px',
) => ({
  src: newsImage(`${name}.jpg`),
  avifSrcSet: `${newsImage(`${name}-640.avif`)} 640w, ${newsImage(`${name}-960.avif`)} 960w, ${newsImage(`${name}-1280.avif`)} 1280w`,
  webpSrcSet: `${newsImage(`${name}-640.webp`)} 640w, ${newsImage(`${name}-960.webp`)} 960w, ${newsImage(`${name}-1280.webp`)} 1280w`,
  sizes,
  width: 1536,
  height: 1024,
})

/** 逐档生成 srcset，宽度必须与 public/images/news 下实际导出的文件一致。 */
const responsiveImage = (
  name: string,
  width: number,
  height: number,
  widths: number[],
  sizes = '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 900px',
) => {
  const set = (ext: 'avif' | 'webp') =>
    widths
      .map((w) => `${newsImage(`${name}-${w}.${ext}`)} ${w}w`)
      .join(', ')

  return {
    src: newsImage(`${name}.jpg`),
    avifSrcSet: set('avif'),
    webpSrcSet: set('webp'),
    sizes,
    width,
    height,
  }
}

const articleImage = (
  name: string,
  width: number,
  height: number,
  sizes = '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 900px',
) => responsiveImage(name, width, height, [640, 960, width], sizes)

const figure = (
  name: string,
  width: number,
  height: number,
  widths: number[],
  alt: string,
  caption: string,
  credit?: string,
  sizes?: string,
): NewsImage => ({
  ...responsiveImage(name, width, height, widths, sizes),
  alt,
  caption,
  credit,
})

export type AiFigureName =
  | 'narrow-peak'
  | 'orbit'
  | 'five-laws'
  | 'mdl'
  | 'zeta'
  | 'verifier'

/** 机器学习 × 重整化群报道的内联图表（全部为原生 SVG / HTML，不加载位图）。 */
export type RgFigureName =
  | 'rg-landscape'
  | 'rg-gauge'
  | 'rg-blockspin'
  | 'rg-percolation'
  | 'rg-cascade'
  | 'rg-csd'
  | 'rg-rino'
  | 'rg-nngp'

/** 离子阱报道的内联交互图。 */
export type IonFigureName =
  | 'ion-scale'
  | 'ion-trap'
  | 'ion-levels'
  | 'ion-timeline'
  | 'ion-ms'
  | 'ion-roadmap'

/** 无光刻光子芯片报道的内联交互图。 */
export type PicFigureName =
  | 'pic-routes'
  | 'pic-mechanism'
  | 'pic-roadmap'

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; number: string; text: string; id: string; en?: string }
  | { type: 'list'; items: { title?: string; text: string }[] }
  | { type: 'flow'; items: string[]; note?: string }
  | {
      type: 'svg'
      name: AiFigureName | RgFigureName | IonFigureName | PicFigureName
      title: string
      caption: string
      credit?: string
    }
  /** 随文注释：可折叠的物理小抄。 */
  | { type: 'note'; title: string; text: string }
  /** 尺度 / 光程路标，接在章节之间。 */
  | { type: 'stage'; value: string; label: string; note: string }
  /** 论文信息卡。 */
  | {
      type: 'paper'
      title: string
      authors: string
      meta: string
      href?: string
    }
  /** 讲者名片。 */
  | {
      type: 'speaker'
      name: string
      pinyin: string
      affiliation: string
      bio: string
      tags: string[]
      links: { label: string; href: string }[]
    }
  | {
      type: 'refs'
      title: string
      note?: string
      items: { id: string; text: string }[]
    }
  | {
      type: 'quote'
      text: string
      original?: string
      label?: string
      cite?: string
    }
  | { type: 'figure'; image: NewsImage; wide?: boolean }
  | { type: 'facts'; title: string; items: { label: string; value: string }[] }
  | { type: 'anatomy'; caption: string }
  | {
      type: 'palette'
      title: string
      items: { name: string; hex: string; note: string }[]
    }
  | {
      type: 'gallery'
      items: {
        image: NewsImage
        title: string
        body: string
        credit?: string
      }[]
    }
  | {
      type: 'topics'
      items: { name: string; en: string; color: string; body: string }[]
    }
  | {
      type: 'timeline'
      title: string
      items: { date: string; title: string; body: string; done?: boolean }[]
    }
  | {
      type: 'archive'
      title: string
      note?: string
      items: {
        code: string
        status: string
        title: string
        meta: string
        body: string
        reasons: { title: string; body: string }[]
        embed: { src: string; title: string }
      }[]
    }

export type NewsArticle = {
  slug: string
  href: string
  kind: 'announcement' | 'design'
  dateISO: string
  dateLabel: string
  dateDisplay: string
  category: string
  kicker: string
  title: string
  titleLines: string[]
  deck: string
  byline: string
  readTime: string
  hero: NewsImage
  lead: string[]
  keyFacts: { label: string; value: string }[]
  blocks: NewsBlock[]
  tags: string[]
}

export const registrationNews: NewsArticle = {
  slug: '2026-11-25-registration',
  href: link('pages/news-2026-11-25.html'),
  kind: 'announcement',
  dateISO: '2026-11-25T20:00:00+08:00',
  dateLabel: '2026.11.25',
  dateDisplay: '2026 年 11 月 25 日 20:00',
  category: '公告',
  kicker: 'THIRD EDITION · 活动启动',
  title: '咯咯物理奇妙夜活动启动预热',
  titleLines: ['咯咯物理奇妙夜', '活动启动预热'],
  deck:
    '第三届定于 12 月 19 日 17:00–24:00 在致远学院 204 ClassIn 全球教室举行。一个夜晚，把量子、天体、光子与凝聚态带到一起——参会无需报名，欢迎直接 walk in；报告申报同步开放。',
  byline: '致远物理咯咯 编辑部',
  readTime: '约 6 分钟',
  hero: {
    ...wideImage(
      'hero',
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '夜晚的阶梯教室里，屏幕亮着金色徽记，台下坐满学生',
    caption:
      '夜幕下的报告厅被改造成“物理之夜”。第三届继续采用线下与线上同步的方式，线下会场为致远学院 204 ClassIn 全球教室，线上通过腾讯会议 232-844-392（密码 123456）进行。',
    credit: '插画：致远物理咯咯',
  },
  lead: [
    '11 月 25 日，第三届咯咯物理奇妙夜（Keke Physics Night 2027）组委会宣布，本届参会无需报名，欢迎直接 walk in；报告申报通道即日起开放，请在邮件中附上题目与摘要，发送至 phyconf@163.com，主题注明“报告申报 - 姓名”。本届活动定于 12 月 19 日 17:00–24:00 在致远学院 204 ClassIn 全球教室举行，线上同步通过腾讯会议 232-844-392（密码 123456）进行。',
    '这是致远物理咯咯主办的年度学术夜谈第三次举办。活动免费，主要面向物理方向学生与青年研究者，也欢迎其他方向感兴趣的听众；议题覆盖量子计算与模拟、天体物理、光子学、凝聚态与统计，以及交叉与趣谈。',
  ],
  keyFacts: [
    { label: '活动时间', value: '2026.12.19 17:00–24:00' },
    { label: '线下地点', value: '致远学院 204 ClassIn 全球教室' },
    { label: '线上参会', value: '腾讯会议 232-844-392 · 密码 123456' },
    { label: '参会方式', value: '无需报名 · 欢迎直接 walk in' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      id: 'third-winter',
      text: '第三个冬天，第三次共振',
    },
    {
      type: 'p',
      text:
        '从 2024 年 12 月 7 日的第一次点亮，到 2025 年 12 月 6 日的第二次共振，奇妙夜已经积累下 22 场报告。第一届以 15 场短报告和长时间自由讨论开场，单场 5 至 20 分钟；第二届将节奏放慢，7 场报告加 20 分钟中场，从 19:00 一直进行到 23:10。',
    },
    {
      type: 'p',
      text:
        '与常规学术会议不同，奇妙夜没有冗长的开幕式，也不设平行分会场。报告人与听众共处一间教室，题目从量子神经算子、量子蒙特卡洛，到射电星系偏振、周期性驱动系统与可编程光子学，跨度很大，却共享同一种提问方式。',
    },
    {
      type: 'quote',
      text: '严谨推演，也允许玩笑；专业，但不失风趣。',
      cite: '咯咯物理奇妙夜 · 活动宗旨',
    },
    {
      type: 'p',
      text:
        '“咯咯”是成员彼此之间的称呼。组委会表示，这一称呼既是对身份的标记，也寄托着对学术初心的期待——在好奇心的引力场里，持续探索、持续发声。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('four-directions'),
        alt: '量子轨道、星系、光子芯片与晶格组成的四格插画',
        caption:
          '量子、天体、光子与凝聚态，是过去两届议程中反复出现的四条线索。本届议题仍将围绕它们展开。',
        credit: '插画：致远物理咯咯',
      },
    },
    {
      type: 'h2',
      number: '02',
      id: 'four-directions',
      text: '一个夜晚，四个方向',
    },
    {
      type: 'p',
      text:
        '据组委会介绍，本届议题不设方向限制，但会围绕四个传统板块组织。量子计算与模拟延续往届最强的主线；天体物理、光子学与凝聚态则鼓励从具体问题出发，而非综述式的介绍。此外，活动保留“交叉与趣谈”单元，AI for Science、科学史与科研方法等题目均在欢迎之列。',
    },
    {
      type: 'topics',
      items: [
        {
          name: '量子计算与模拟',
          en: 'Quantum',
          color: '#7CC4F0',
          body: '量子算法、量子模拟、离子阱与超导体系，以及量子计算与真实问题的交叉。',
        },
        {
          name: '天体物理',
          en: 'Astrophysics',
          color: '#F0CE7B',
          body: '星系形成、射电观测、引力波与多信使天文学，尺度从行星到宇宙。',
        },
        {
          name: '光子学',
          en: 'Photonics',
          color: '#EB6100',
          body: '集成光子芯片、非线性光学与量子光学，让光成为计算与传感的载体。',
        },
        {
          name: '凝聚态与统计',
          en: 'Condensed matter',
          color: '#E7E4D2',
          body: '强关联、拓扑物态、相变与非平衡系统，关心大量粒子如何一起行动。',
        },
        {
          name: '交叉与趣谈',
          en: 'Crossovers',
          color: '#9AA3C4',
          body: 'AI for Science、科学史、科研方法与开放讨论，不设学科边界。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '报告时长建议 15 至 30 分钟，也接受 5 分钟闪电报告；希望以海报形式参与的同学，可提交 80×120 厘米电子海报。报告之间安排中场休息，最后留出足够长的自由讨论时间。',
    },
    {
      type: 'h2',
      number: '03',
      id: 'curiosity',
      text: '不要求成果，只要求好奇',
    },
    {
      type: 'p',
      text:
        '“报告不需要‘成果’。”组委会在活动说明中写道，哪怕只有 10 分钟，聊聊最近在做什么、卡在哪里、被什么问题吸引，都欢迎。这一表述延续了前两届的基调：奇妙夜更看重问题本身，而不是完成度。',
    },
    {
      type: 'p',
      text:
        '对低年级同学而言，这也是一个压力相对较小的表达场合。往届报告人中，既有已经发表工作的研究生，也有第一次公开讲述课题的本科生；报告语言以中文为主，幻灯片可以使用中文或英文。',
    },
    {
      type: 'quote',
      text: '问题不必等到散场。',
      cite: '活动介绍',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('stage-talk'),
        alt: '小鸡讲者在讲台前作报告，台下学生举手',
        caption:
          '报告之后的提问与讨论，往往比报告本身更长。中场与自由讨论是奇妙夜的固定环节。',
        credit: '插画：致远物理咯咯',
      },
    },
    {
      type: 'h2',
      number: '04',
      id: 'registration',
      text: '参会与议程安排',
    },
    {
      type: 'p',
      text:
        '本届活动免费，无需报名，欢迎直接 walk in。希望作报告的同学，请发送邮件至 phyconf@163.com，附上题目、摘要和个人简介，主题注明“报告申报 - 姓名”。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('registration'),
        alt: '签到桌前，小鸡递出一张金色边框的参会卡',
        caption:
          '参会无需报名，欢迎直接 walk in；报告申报请发送邮件至 phyconf@163.com，我们会回复确认。',
        credit: '插画：致远物理咯咯',
      },
    },
    {
      type: 'timeline',
      title: '从现在到第三届',
      items: [
        {
          date: '11.25',
          title: '活动公告',
          body: '参会无需报名，欢迎直接 walk in；报告申报同步开放。',
          done: true,
        },
        {
          date: '持续受理',
          title: '报告申报',
          body: '希望作报告的同学发送邮件报名，我们会回复确认。',
        },
        {
          date: '12.17',
          title: '议程公布',
          body: '八场报告的时间表已在议程页公布；线上腾讯会议 232-844-392（密码 123456）。',
          done: true,
        },
        {
          date: '12.19',
          title: '第三届奇妙夜',
          body: '17:00 入场，24:00 结束；具体安排以组委会后续通知为准。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '线下会场为致远学院 204 ClassIn 全球教室，线上同步通过腾讯会议 232-844-392（密码 123456）进行。议程与参会提醒以会议官网与公众号发布为准。',
    },
    {
      type: 'h2',
      number: '05',
      id: 'about',
      text: '关于咯咯物理奇妙夜',
    },
    {
      type: 'p',
      text:
        '咯咯物理奇妙夜由上海交通大学物理学院、致远学院与致远物理咯咯共同主办，是面向物理方向学生与青年研究者的年度学术交流活动。活动以中文为主，报告题目保留中英文对照，免费参会，无需报名，欢迎直接 walk in。',
    },
    {
      type: 'figure',
      image: {
        src: newsImage('2025-group.jpg'),
        avifSrcSet: `${newsImage('2025-group-480.avif')} 480w, ${newsImage('2025-group-960.avif')} 960w`,
        webpSrcSet: `${newsImage('2025-group-480.webp')} 480w, ${newsImage('2025-group-960.webp')} 960w`,
        sizes: '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1080px',
        width: 1024,
        height: 1024,
        alt: '2025 年第二届咯咯物理奇妙夜线下与线上参与者合影',
        caption:
          '资料照片：2025 年 12 月 6 日，第二届咯咯物理奇妙夜现场，线下参与者与线上报告人合影。',
        credit: '照片：主办方提供',
      },
    },
    {
      type: 'p',
      text:
        '第三届的筹备工作正在推进。组委会表示，议程、讲者与线上参会方式均已公布，所有信息以会议官网和公众号“致远物理咯咯”发布为准。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('venue-night'),
        alt: '夜晚的教学楼，窗内透出暖光',
        caption:
          '本届线下会场为致远学院 204 ClassIn 全球教室，线上同步通过腾讯会议 232-844-392（密码 123456）进行。',
        credit: '插画：致远物理咯咯',
      },
    },
    {
      type: 'p',
      text: '同一个夜晚，第三届。把问题带到光下。',
    },
  ],
  tags: ['公告', '第三届', '报名', '议程'],
}

export const logoNews: NewsArticle = {
  slug: '2026-11-26-badge',
  href: link('pages/news-2026-11-26.html'),
  kind: 'design',
  dateISO: '2026-11-26T10:00:00+08:00',
  dateLabel: '2026.11.26',
  dateDisplay: '2026 年 11 月 26 日',
  category: '设计',
  kicker: 'THIRD EDITION · 徽章发布',
  title: '第三届徽章发布：三轨环宇，破壳星芒',
  titleLines: ['第三届徽章发布', '三轨环宇，破壳星芒'],
  deck:
    '第三届咯咯物理奇妙夜官方徽章完成设计。以蛋形为核、三轨为环、折光为破壳，把“致远咯咯”的吉祥物基因收进一枚可佩戴的圆形徽章。两个被放弃的早期方案一并归档。',
  byline: '致远物理咯咯 设计组',
  readTime: '约 9 分钟',
  hero: {
    ...wideImage(
      'logo-hero',
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '深蓝夜空中的金色圆形徽章，三条椭圆轨道环绕裂开的蛋形核心',
    caption:
      '第三届官方徽章。三条椭圆轨道以 −24°、36°、96° 交叠，中央是破壳的蛋形核心，折光在右上与四芒星相接。',
    credit: '视觉：致远物理咯咯设计组',
  },
  lead: [
    '11 月 26 日，第三届咯咯物理奇妙夜组委会公布本届官方徽章。徽章以圆形为制，午夜蓝为底、琥珀金为线；三条椭圆轨道环绕中央的蛋形核心，一道折光穿过蛋壳，在右上与四芒星相接。',
    '这是奇妙夜第一次为单届活动建立完整的徽章视觉。设计从“致远咯咯”的破壳小鸡出发，但不画具体的小鸡——只保留蛋形、破口与光。徽章图形目前已在会议官网使用，作为本届活动的视觉标识。',
    '与徽章同时公开的，还有两个没有被采用的早期方案：一只被原子轨道围住的卡通小鸡，和一枚用锯齿裂纹破壳的抽象蛋。两稿的原始动效直接嵌在本文中，可以边读边看。',
  ],
  keyFacts: [
    { label: '发布日期', value: '2026.11.26' },
    { label: '徽章形制', value: '圆形 · 400 × 400 画布' },
    { label: '核心结构', value: '蛋形 / 三轨 / 星芒' },
    { label: '标准色', value: '午夜蓝 + 琥珀金' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      id: 'origin',
      text: '从一只小鸡开始做减法',
    },
    {
      type: 'p',
      text:
        '过去两届，奇妙夜的视觉主要由海报和屏幕承担。吉祥物“致远咯咯”以一只破壳小鸡的形象直接出现，亲切、直接；但在胸卡、证书与正式物料上，具象的卡通形象并不总是合适。',
    },
    {
      type: 'p',
      text:
        '第三届筹备启动后，设计组决定做一次减法：不再画一只具体的小鸡，而是提取它最核心的视觉基因——破壳的蛋形——再把它翻译成几何语言。蛋形保留情感连接，轨道、星芒与刻度把它带进物理的语境。',
    },
    {
      type: 'quote',
      text: '隐喻提炼，大方致远。',
      cite: '设计原则',
    },
    {
      type: 'p',
      text:
        '这不是把吉祥物藏起来，而是让它以另一种方式在场。徽章中央没有眼睛，也没有喙；但只要看到那枚微微倾斜的卵形和上端的缺口，熟悉奇妙夜的人仍会认出它。',
    },
    {
      type: 'h2',
      number: '02',
      id: 'egg',
      text: '蛋形：宇宙的奇点，也是咯咯的出生地',
    },
    {
      type: 'p',
      text:
        '徽章中心是一枚竖直的卵形，用午夜蓝填充，边缘以 2.4 单位的金线勾出。它既是被啄开的蛋壳，也是物理学里关于起源的经典意象：一个安静、致密、蕴含全部可能性的奇点。',
    },
    {
      type: 'p',
      text:
        '设计组在释义中写道，深邃的海军蓝卵形“静谧如夜空，代表物理世界中蕴藏无限未知的能量奇点”。蛋形因此承担了两层叙事：对“咯咯”而言是出生，对物理而言是宇宙的开端。',
    },
    {
      type: 'p',
      text:
        '为了让蛋形不至于呆板，核心沿一条斜向棱镜切口分成两半，右半再向右下错开约 5 单位。这个几乎察觉不到的位移，让蛋壳有了被顶开的趋势，也为折光留出了入口。',
    },
    {
      type: 'h2',
      number: '03',
      id: 'orbits',
      text: '三轨：三条轨道，三届夜晚',
    },
    {
      type: 'p',
      text:
        '三条细金椭圆以 −24°、36°、96° 三个倾角交叠，环绕蛋形。它们不是三个同心圆，而是有前后遮挡关系的轨道：每条轨道在后半程压暗，在前半程提亮，并用一圈与底色相同的粗线隔开，形成穿过徽章空间的错觉。',
    },
    {
      type: 'p',
      text:
        '三条轨道对应第三届。交织而非并列，意味着三届之间的积淀、交汇与传承；在物理语境里，它们同时是原子轨道、能级跃迁与天体运行的同一种语法。',
    },
    {
      type: 'facts',
      title: '徽章结构参数',
      items: [
        { label: '画布', value: '400 × 400' },
        { label: '轨道倾角', value: '−24° / 36° / 96°' },
        { label: '轨道线宽', value: '1.5 – 1.7' },
        { label: '外圈刻度', value: '12 格' },
      ],
    },
    {
      type: 'p',
      text:
        '轨道线宽只有 1.5 至 1.7 单位，在 400 × 400 的画布上接近发丝。设计组为此做了多轮取舍：线太粗会显得笨重，太细则在徽章工艺里容易断线。最终定稿保留了细线，并把金色提高到接近骨白的明度，让它在深蓝底上仍然清楚。',
    },
    {
      type: 'h2',
      number: '04',
      id: 'hatch',
      text: '折光破壳：一道斜线，点亮星芒',
    },
    {
      type: 'p',
      text:
        '一条折线从左下斜向右上，穿过蛋形，把闭合的轮廓打开。这是整枚徽章唯一不对称的动势：它代表蛋壳破裂的瞬间，也代表光线折射、能级跃迁与脉冲碰撞的轨迹。',
    },
    {
      type: 'p',
      text:
        '折线在右上抵达一颗四芒星。星芒不是终点，而是破壳之后的结果——碎裂没有发生，能量被转译成一束光。星芒背后留出一圈深色负空间，使它从蛋壳与轨道之间浮出来。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('logo-detail'),
        alt: '徽章局部的金色四芒星、蛋壳缺口与轨道细线',
        caption:
          '400 × 400 画布上的折光与星芒。四芒星停在蛋壳破口的上端，背后留出负空间。',
        credit: '视觉：致远物理咯咯设计组',
      },
    },
    {
      type: 'quote',
      text: '三轨环宇，破壳星芒。以物理之理，点亮致远奇妙之夜。',
      cite: '宣发短语',
    },
    {
      type: 'h2',
      number: '05',
      id: 'drafts',
      text: '两枚没有走通的草稿',
    },
    {
      type: 'p',
      text:
        '本届徽章不是一次画成的。在定稿之前，设计组完整地做出过两个方向：一只被原子轨道围住的卡通小鸡，和一枚用锯齿裂纹破壳、顶着一颗四角星的负形蛋。两个方向都做成了可交互的 SVG 动效，最终都没有被采用。',
    },
    {
      type: 'p',
      text:
        '两个旧稿的动效现在直接嵌在下面，不再是截图或链接：轨道、闪烁与出入场参数都保留了原样，进入视野后自动播放一次，然后停在自己的静止状态。它们没有成为官方徽章，但定稿里的许多决定，是在看过它们之后才做出的。',
    },
    {
      type: 'archive',
      title: 'Archive / 未采用方案',
      items: [
        {
          code: '方案 A',
          status: '未采用',
          title: '原子蛋壳小鸡',
          meta: '旧稿 · 插画方向',
          body:
            '把吉祥物直接放进原子模型：四层描边的天蓝轨道、两颗金色电子、七颗星与一弯月牙，围住一只戴蛋壳帽、张开翅膀的卡通小鸡。',
          embed: {
            src: link('designs/old-atomic-chick.html?embed=1'),
            title: '方案 A 动效演示：戴蛋壳帽的卡通小鸡被四条蓝色原子轨道环绕',
          },
          reasons: [

            {
              title: '元素太多，缩不小',
              body: '眼睛、翅膀、脚、蛋壳帽，加上四条轨道、两颗电子、七颗星和月牙，各自都有意义；可当徽章缩到 25 毫米、头像缩到 24 像素，表情最先消失，最后只剩一团蓝色线。',
            },
            {
              title: '卡通语言与场合不合',
              body: '这枚图形要出现在胸卡、证书和屏幕开场里。张嘴笑的小鸡很亲切，却把一场学术夜谈说成了游园会。',
            },
            {
              title: '多出第三种主色',
              body: '天蓝 #1FA2E1 与金黄 #FFCB42 已经是一套完整的插画配色；再放进站点的午夜蓝与琥珀金，徽章就无法用两色珐琅或烤漆完成。',
            },
            {
              title: '原子不等于奇妙夜',
              body: '四条轨道加两颗电子是“物理”的通用符号，任何物理社团都能用；它说不出“第三届”，也说不出“咯咯”。',
            },
          ],
        },
        {
          code: '方案 B',
          status: '未采用',
          title: '星光破壳',
          meta: '旧稿 · 抽象方向',
          body:
            '把形象彻底抽空，只留三条圆头轨道、一个用白色负形遮住轨道的蛋，以及蛋顶一道锯齿裂纹与一颗金色四角星。',
          embed: {
            src: link('designs/old-starlight-hatch.html?embed=1'),
            title: '方案 B 动效演示：白色蛋形上的锯齿裂纹与三条深蓝、金色轨道',
          },
          reasons: [
            {
              title: '白蛋只在白底成立',
              body: '蛋体与轨道镂空都依赖纯白填充。换到深色胸卡、夜场屏幕或金属徽章上，白色负形会变成一块空洞，遮挡关系随之失效。',
            },
            {
              title: '裂纹画得太具体',
              body: '上五下六的锯齿在 800 像素时是细节，在 24 像素时就是脏点。定稿改用一条笔直的棱镜折线：破壳变成一个动作，而不是一排锯齿。',
            },
            {
              title: '有交叉，没有前后',
              body: '三条轨道粗细相同，只有一条换成金色，交叠处靠白色镂空硬切，放大后像断成几截。定稿把倾角定为 −24°、36°、96°，并让后半程压暗、前半程提亮。',
            },
            {
              title: '没有外圈，就还不是徽章',
              body: '它可以当网站图标，却盖不了章、做不了封印。最终方案补上 12 格刻度的外环，这枚图形才获得“徽章”的形制。',
            },
          ],
        },
      ],
      note: '两版均为当时的原始文件，动效由 JavaScript 驱动；为适配深色版面，嵌入版的底色与线条明度做了调整。进入视野后自动播放一次，卡片右上角的按钮可以重播。',
    },
    {
      type: 'p',
      text:
        '回看两稿，问题其实相同：它们都把“破壳”画成了结论。方案 A 用表情和动作讲完故事，方案 B 用裂纹把故事钉死在蛋顶；而一枚要佩戴一整晚、还要印在纸上的徽章，需要的是可以被反复解读的结构，而不是一个瞬间。',
    },
    {
      type: 'p',
      text:
        '定稿从方案 B 借走蛋、三轨与星，从方案 A 借走“吉祥物必须被抽象”这条教训，再补上两稿都没有的三件东西：外圈与刻度、三段有前后关系的轨道，以及一条从蛋壳里穿出、直抵星芒的折光线。',
    },
    {
      type: 'h2',
      number: '06',
      id: 'white-model',
      text: '白模：先把结构拆成五层',
    },
    {
      type: 'p',
      text:
        '定稿之前，设计组先做白模：去掉颜色与材质，只留下形体，检查各层之间是否站得住。白模里的徽章被拆成五层——外圈与刻度、蛋形核心、三条轨道、折光与星芒，以及最终的复合。',
    },
    {
      type: 'p',
      text:
        '外圈不是简单的圆环。内圈有一道极细的辅助圆，12 个刻度按 30° 分布，其中四个正方向换成星点；它们借用了天体仪与日晷的测量感，也让徽章在放大后经得起看。',
    },
    {
      type: 'anatomy',
      caption:
        '白模：去掉材质与配色后，先检查五个层次的关系。左侧编号对应右侧结构说明，下方为逐层拆解。',
    },
    {
      type: 'p',
      text:
        '白模还暴露了一个问题：三条轨道与蛋形的交点太密。最终方案把轨道整体压细，并在前半弧加上一圈底色描边，让穿插关系一眼可读；这层描边在成图中几乎看不见，却决定了徽章是否“透气”。',
    },
    {
      type: 'h2',
      number: '07',
      id: 'craft',
      text: '工艺：让金色在夜里发光',
    },
    {
      type: 'p',
      text:
        '徽章只有两种颜色。午夜蓝 #0B1A3A 代表夜空、宇宙背景与求知的冷静；琥珀金 #D4AF37 代表星光、知识的火炬与金属质感。两色对比明确，在白底纸张和深色屏幕上都能保持辨识度。',
    },
    {
      type: 'p',
      text:
        '实体计划采用仿珐琅或烤漆工艺：深蓝区域填半透明珐琅，金色轨道与外圈做凸起拉丝镀金，星芒高光抛光。这样在侧光下，轨道会先亮起来，星芒最后闪一下。',
    },
    {
      type: 'palette',
      title: '两套色值，两个介质',
      items: [
        { name: '午夜蓝', hex: '#0B1A3A', note: '徽章标准色' },
        { name: '琥珀金', hex: '#D4AF37', note: '徽章标准色' },
        { name: '夜蓝', hex: '#10162F', note: '屏幕适配' },
        { name: '徽记金', hex: '#F0CE7B', note: '屏幕适配' },
      ],
    },
    {
      type: 'p',
      text:
        '网页与屏幕版本沿用同一色系，但为适配深色背景，把夜蓝调整为 #10162F、金色调整为 #F0CE7B。两套色值并非互相替代，而是分别服务于金属与屏幕的显示条件。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('logo-badge'),
        alt: '深蓝绒布上的一枚圆形仿珐琅徽章，金色轨道微微凸起',
        caption:
          '仿珐琅徽章示意：深蓝珐琅、凸起镀金轨道与抛光星芒。实体工艺以最终打样为准。',
        credit: '视觉：致远物理咯咯设计组（工艺示意）',
      },
    },
    {
      type: 'h2',
      number: '08',
      id: 'scenes',
      text: '从物料到屏幕',
    },
    {
      type: 'p',
      text:
        '徽章不是一枚孤立的图形。设计之初，它就被当作一套可延展的视觉系统：在白底海报上，它是权威的活动封印；在深色胸卡上，它是发光的夜场符号；缩到很小，外圈、蛋形与星芒仍然可以辨认。',
    },
    {
      type: 'gallery',
      items: [
        {
          image: {
            ...wideImage(
              'logo-ticket',
              '(max-width: 767px) 100vw, (max-width: 1200px) 46vw, 430px',
            ),
            alt: '深色桌面上的入场券、胸卡与圆形贴纸，均印有金色徽章',
            caption: '入场券、胸卡与贴纸的物料示意。',
          },
          title: '入场券与胸卡',
          body:
            '白底烫金适合票据与纪念卡，深底胸卡保留夜场感。三件物料共用同一枚徽章，不额外设计第二套图形。',
          credit: '物料示意',
        },
        {
          image: {
            ...wideImage(
              'logo-poster',
              '(max-width: 767px) 100vw, (max-width: 1200px) 46vw, 430px',
            ),
            alt: '深色墙面上的两张海报，白底与深底各一，中央是金色徽章',
            caption: '白底与深底两张海报的并置。',
          },
          title: '海报封印',
          body:
            '在白底海报中，徽章作为“活动封印”置于视觉中心；深底版本则让金色轨道直接承担发光效果。',
          credit: '场景示意',
        },
      ],
    },
    {
      type: 'p',
      text:
        '设计组建议，在小于 24 像素的场景里省略刻度与发丝轨道，只保留外圈、蛋形和星芒；在正式印刷中则保留全部细节，并使用烫金或专色金。',
    },
    {
      type: 'p',
      text:
        '目前，徽章的扁平版本已用于会议官网，作为本届活动的视觉标识。',
    },
    {
      type: 'p',
      text:
        '活动无需报名，欢迎直接 walk in。三轨环宇，破壳星芒。',
    },
  ],
  tags: ['设计', '徽章', '视觉识别', '旧稿', '第三届'],
}

export const aiNews: NewsArticle = {
  slug: '2026-11-28-ai-newton',
  href: link('pages/news-2026-11-28.html'),
  kind: 'announcement',
  dateISO: '2026-11-28T10:00:00+08:00',
  dateLabel: '2026.11.28',
  dateDisplay: '2026 年 11 月 28 日',
  category: '活动预热',
  kicker: 'THIRD EDITION · 活动预热',
  title: 'AI 会取代物理学家吗？',
  titleLines: ['AI 会取代', '物理学家吗？'],
  deck:
    '黎曼猜想都被写进 Lean 代码了，物理学家还能端稳这碗饭吗？从 AI-Newton 的 46 个模拟实验出发，把“做物理”拆成定问题、找定律、过实验、让同行签字四步，看看机器冲到了哪一步。',
  byline: '致远物理咯咯',
  readTime: '约 18 分钟',
  hero: {
    ...articleImage(
      'ai-hero',
      1240,
      827,
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '夜色中，一名研究者背对镜头望向窗外盘旋的发光数据带，桌上的破壳小鸡抬头仰望',
    caption:
      '当机器开始从模拟数据中重新发现定律，物理学家的工作被重新摆上台面。插画为示意，不是论文原图。',
    credit: '插画：致远物理咯咯设计组',
  },
  lead: [
    '2026 年 11 月 20 日，很多做理论和基础科研的人心里大概都咯噔了一下。Anthropic 的 Levent Alpöge 贴出一份只有四页的说明，第一句话平静得让人后背发凉：“我相信，在与 Claude 的合作下，我找到了黎曼猜想的一个证明。”',
    '这份证明的主体不是传统论文，而是约 1700 万行 Lean 代码。第二天，Lean/Mathlib 社区确认代码能正常编译、命题陈述也没错；几天后，有人把它压缩到了 7.6 万行。Clay 数学研究所尚未改口，同行评议也远未结束，但信号已经足够刺眼。同一天，斯坦福的 Ravi Vakil 贴出了另一份完全由人类独立完成的证明，作者 Alessandro Masullo 在引言里写道：“We are still here. We are very much alive. We are not going anywhere.”',
    '那物理学呢？2025 年中国物理奥林匹克理论题，AI 系统 LOCA 考到 313/320；天气预报与蛋白质结构预测早已是神经网络的天下。在更核心的“发现物理定律”上，北京大学马滟青团队的 AI-Newton 在 2025 年 11 月登上 Nature 新闻，2026 年 11 月正式发表于 Physical Review Research——喂给它 46 个带噪声的经典力学模拟实验，它自己重新找出了牛顿第二定律、能量守恒和万有引力。',
    '就连咯咯物理奇妙夜也能看到这条加速线：2024 年 12 月第一届时，吴尔杰讲的是《关于科研的人工智能》；一年后第二届，王若丞讲《QuanONet：用于微分方程求解的量子神经算子》。短短两年，AI 在物理里的角色已经从“帮我跑个数值计算”，一路狂奔到了“帮我猜物理定律”。',
    '先别急着焦虑，也别急着拿“AI 没有灵魂”来自我安慰。物理系的人讨论问题，最好还是把黑箱拆开看。顺着 AI-Newton 和 2026 年一批前沿科学 AI 的实测结果，我们可以把“做物理”拆成四个环环相扣的环节——定问题、找定律、过实验、让同行签字——一层一层对账，看看机器到底冲到了哪一步，又卡死在了哪一道墙前。',
  ],
  keyFacts: [
    { label: '模拟实验', value: '46 个 · 含约 1% 噪声' },
    { label: '黎曼猜想事件', value: '约 1700 万行 Lean 代码' },
    { label: 'LOCA 奥赛成绩', value: '313 / 320' },
    { label: 'AI 研究想法', value: '18% 匹配人类水平' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      en: 'THE GRID',
      id: 'grid',
      text: 'AI-Newton 很强，但它拿到的是一张画好格子的试卷',
    },
    {
      type: 'p',
      text:
        '先给 AI-Newton 一句公道话：它真不是以前那种拿曲线硬凑数据的低级拟合工具。',
    },
    {
      type: 'p',
      text:
        '它最漂亮的设计，是把“物理概念”做成了理论库里可以反复调用的积木[5]。比如，它知道把位置对时间的变化定义成速度，也知道质量既可以用弹簧挂重物的静态伸长来量，也可以用水平振动的惯性来量[5]。在具体推进时，它先从自由落体里揪出重力加速度，在弹性碰撞里发现动能守恒；等把动能守恒套到弹簧振子上撞了墙，它就引入弹性势能、重力势能、引力势能，一步步拼出完整的能量守恒[5]。',
    },
    {
      type: 'timeline',
      title: '能量守恒不是一次跳出来的',
      items: [
        {
          date: '01',
          title: '弹性碰撞',
          body: '在碰撞数据里发现动能守恒。',
        },
        {
          date: '02',
          title: '套到弹簧',
          body: '动能不守恒，原有规律失败。',
        },
        {
          date: '03',
          title: '补弹性势能',
          body: '弹簧振子重新恢复守恒。',
        },
        {
          date: '04',
          title: '补重力 / 引力势能',
          body: '拼成完整的能量守恒。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '平均跑上 48 小时、最多尝试 1200 次，它能自己攒出约 90 个概念和几十条一般定律，甚至能顺着两条不同的实验路径分别定义引力质量和惯性质量，再验证两者的数值相等[5]。',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('ai-concept', 1240, 827),
        alt: '数十个经典力学实验装置的光线汇聚到中央发光的立方体概念库，右下角站着破壳小鸡',
        caption:
          '46 个模拟实验被吸进一个概念库。插画为示意，不是论文原图。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'p',
      text:
        '光听这段描述，确实挺唬人的，难怪当时舆论一度炒作它“自学了 300 年物理”[6]。但只要你翻开论文仔细看设定——或者留意一下作者自己悄悄改掉的措辞（预印本里写的还是“significant advance”，到了正式发表版改成了克制得多的“a proof-of-concept step”[5]）——你就会发现事情没那么玄乎。',
    },
    {
      type: 'p',
      text:
        '我们不妨做个代入感强一点的对比。假如把同样的 46 个经典力学实验（自由落体、弹簧振子、单摆、斜面、碰撞、多体耦合，数据由微分方程生成并加上约 1% 的高斯噪声）交给一个刚进组的物理博士后，他第一反应绝对不会是打开符号回归软件，而是会先皱着眉头问一串基础问题：',
    },
    {
      type: 'list',
      items: [
        { text: '这个系统的自由度有几个，哪些坐标可以解耦？' },
        {
          text:
            '时间怎么同步、长度怎么标定，弹簧本身的质量和空气阻力到底算不算？',
        },
        {
          text: '数据里的毛刺是随机白噪声，还是藏着系统偏差？',
        },
        {
          text: '系统有没有明显的对称性，对应什么守恒量？',
        },
        {
          text:
            '写出来的模型在什么极限下会失效，拿哪个实验能一刀劈开两个竞争假说？',
        },
      ],
    },
    {
      type: 'p',
      text:
        '做过科研的人都懂，把这几个问题理顺了，整项研究其实已经完成了一大半。可 AI-Newton 根本不需要面对这些：物体种类、几何关系、时空坐标、无摩擦假设、二阶微分方程的形式，全都是人类提前打包喂给它的[5]。',
    },
    {
      type: 'p',
      text:
        '里面甚至藏着一个让实验物理人会心一笑的细节：刚才说它“重新验证了引力质量和惯性质量相等”，听起来像模像样，可模拟器里每个小球压根就只设了一个质量参数[5]。历史上真正的 Eötvös 实验之所以伟大，是因为它在拿不同材质、不同成分的物体死磕两者的微小差异；而 AI-Newton 只是把数据生成器里早被写死的等式，又倒腾出来验了一遍[5]。',
    },
    {
      type: 'p',
      text:
        '说白了，所谓的“零先验”，只是没给变量贴中文或英文标签，底层的物理世界结构早就由人搭好了。这也解释了为什么现在很多物理 AI 在公开数据集上跑得飞快——比如 π-former 提前学了 1,288 个现成的无量纲群，UNIDE 的候选库也是人挑好的[7][8]。一旦你在 SIRBench 这种反事实测试里把变量的密码表换掉，同一批模型的准确率立刻从 43.81% 暴跌到 5%–12%[9]。搜索方程本身早就廉价了，真正值钱的是人类帮它把可行域压小了无数倍。',
    },
    {
      type: 'p',
      text:
        '更要命的是，一旦没人把“46 个实验”打包递到嘴边，AI 根本不知道该去研究什么。',
    },
    {
      type: 'p',
      text:
        'Cang 做过一个非常扎心的窄峰实验：在一个三变量系统里，研究者故意在初始数据之外藏了一个只有 7% 宽的窄峰，然后让前沿 AI 智能体跑 32 轮闭环实验去把它找出来[10]。结果呢？越依赖“模型分歧”来做决策的智能体死得越惨——GPT-6.1-Sol 32 轮里只误打误撞进了 1 次峰，彻底解出 0 次，表现甚至不如纯随机乱撞[10]。',
    },
    {
      type: 'svg',
      name: 'narrow-peak',
      title: '窄峰实验：32 轮闭环搜索盲区中的窄峰',
      caption:
        '窄峰实验：32 轮闭环，Sonnet 19/32 进峰、GPT 1/32。数据据 Cang（2026），曲线与点位为示意。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '道理很简单，模型分歧只会把你一次次拽回它已经看见的区域，而真正的新物理往往藏在盲区里。IdeaTaste 的统计也印证了这一点：让大模型拿着 2025 年的文献去提 2026 年的研究提案，九万多份提案里，想法匹配人类水平的只有 18%，而且模型有一种极其顽固的“贪大病”，总爱把课题往大里吹，却挑不出那个最锋利的切口[11]。',
    },
    {
      type: 'quote',
      text:
        '只要物理学家把舞台搭好、把问题框死，AI 已经是极其凶猛的“公式收割机”；但决定“哪个问题值得花三年时间去测”，现在还轮不到它。',
      cite: '第一节小结',
    },
    {
      type: 'h2',
      number: '02',
      en: 'FIT VS UNDERSTANDING',
      id: 'fit',
      text: '公式写对了、预测拉满了，为什么还是不算“懂物理”？',
    },
    {
      type: 'p',
      text:
        '退一步讲，哪怕问题由人来定，如果 AI 能在给定系统里把轨迹预测得丝毫不差、甚至吐出一堆拟合完美的公式，我们是不是就可以放心退居二线了？',
    },
    {
      type: 'p',
      text:
        '真不行。因为在物理学里，“算得准”和“搞懂了”之间隔着一道深沟。',
    },
    {
      type: 'p',
      text:
        'Vafa 等人做过一个特别干净的实验，几乎把这层窗户纸捅穿了。他们拿 1000 万条模拟太阳系轨道、200 亿个 token，训了一个 109M 参数的 Transformer 去预测行星下一时刻的位置[12]。结果惊人地好：轨迹预测的 R² 超过了 0.9999，哪怕拉很长的轨道也稳如泰山[12]。按理说，这模型怎么着也该领悟万有引力了吧？',
    },
    {
      type: 'svg',
      name: 'orbit',
      title: '轨道预测：R² > 0.9999',
      caption:
        '109M 参数 Transformer 的轨道预测，R² > 0.9999。曲线为示意，不是论文原图。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '研究者接着用探针去查它的内部状态，让它顺手预测行星受到的“力”，再对结果做符号回归[12]。画面瞬间崩坏：五个星系样本，吐出了五条互相打架的“引力定律”，没有一条是牛顿万有引力[12]。',
    },
    {
      type: 'svg',
      name: 'five-laws',
      title: '五个样本对“力”做符号回归，得到五条互不相同的定律',
      caption:
        '同一模型对“力”做符号回归，五个样本给出五条互不相同的定律。曲线为示意。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '这个模型只是把自己练成了一个超级开普勒——它把轨道序列的统计规律压进了一堆针对当前任务的启发式技巧里，却压根没把“力”抽象成一个能迁移到新任务里的物理概念。换个场景，这套本事就散架了。',
    },
    {
      type: 'p',
      text:
        '这种“表面学霸、内里死记硬背”的现象，在现在的科学 AI 里非常普遍。Mao 和 Zou 用最小描述长度去审计一个号称能自我改进的科学系统，结果发现它产出的 252 条“发现”里，有 216 条（86%）连数据压缩率都没超过 1——换句话说，绝大多数所谓新规律，本质上只是把统计相关甚至噪声背了下来[13]。',
    },
    {
      type: 'svg',
      name: 'mdl',
      title: '252 条“发现”中 216 条压缩率不超过 1',
      caption:
        '252 条“发现”中 216 条压缩率不超过 1。数据据 Mao & Zou（2026）。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '就连在强化学习里风生水起的世界模型 DreamerV3，也能出现“任务奖励狂拿 872 分、动力学忠实度指标（LRC）却只有 8.9%”的魔幻反差[14]。高分只是代理指标，跟真实的物理演化完全可能是两码事。',
    },
    {
      type: 'p',
      text:
        '一个受过训练的物理学家，拿到一条 AI 吐出来的漂亮公式，不会急着鼓掌，而是会顺手敲打三个地方：',
    },
    {
      type: 'list',
      items: [
        {
          title: '它能不能扛住反事实，背后有没有对称性？',
          text:
            '如果质量翻倍、距离拉长三倍，公式还站得住脚吗？能量守恒之所以硬气，是因为它背后站着时间平移对称性，而不是因为我们在弹簧实验里算不平账、随手打了个补丁。',
        },
        {
          title: '它知不知道自己会在哪儿“坏掉”？',
          text:
            '做物理的都明白，几乎所有定律都是特定能标下的有效理论——胡克定律形变一大就废，单摆小角近似出了 θ ≪ 1 就不灵，牛顿力学到了高速和微观尺度也得让位给相对论和量子力学。AI-Newton 活在一个没有截断、没有能标的封闭模拟器里，它永远不知道自己手里的定律边界在哪儿[5]。',
        },
        {
          title: '它的不确定度到底有多大？',
          text:
            '真实科研里，我们极少迷信一个孤零零的点估计公式，我们更想要一个后验分布：哪些项是雷打不动的，哪些项换批数据就没了，误差棒画出来有多宽？像 VaSST 这样用软符号树去输出“一族公式及其权重”的尝试，其实就是在补这块短板[15]。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '这也是为什么 AlphaFold 和 AI 气象模型虽然厉害，却和“发现新物理”是两回事：它们解决的是给定规则或目标下的复杂映射，而定律要求的是长出可迁移的概念，并且清清楚楚地知道自己的失效边界。',
    },
    {
      type: 'h2',
      number: '03',
      en: 'THE VERIFIER',
      id: 'verifier',
      text: '数学有 Lean，物理的裁判是会跟你作对的自然界',
    },
    {
      type: 'p',
      text:
        '聊到这儿，其实就能正面回答文章开头那个最让人焦虑的类比了：既然 Claude 都能帮着写出黎曼猜想的 Lean 证明，物理为什么还没被攻陷？',
    },
    {
      type: 'p',
      text: '答案其实挺冷酷的：因为数学有 Lean，而物理没有。',
    },
    {
      type: 'p',
      text:
        '在数学里，只要你的命题翻译对了，Lean 的内核就是绝对客观、不会偏心的裁判——代码编译通过，逻辑链条就闭环了[1][2]。尽管 Maynard 也吐槽那上千万行代码人类根本读不下去，但至少在形式对错这件事上，机器可以自己给自己盖章[1]。',
    },
    {
      type: 'svg',
      name: 'zeta',
      title: '黎曼 ζ 函数前 8 个非平凡零点都落在 Re(s)=1/2 上',
      caption:
        '黎曼 ζ 函数的前 8 个非平凡零点，都落在 Re(s)=1/2 上。示意图，不是证明。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '物理学完全是另一套游戏规则。物理学的裁判是实验室里那台动不动就漂移的仪器，是真实的大自然。真实实验里的系统误差、仪器标定、环境背景和有限分辨率，跟模拟器里干净的 1% 高斯噪声根本不是一回事——你就算把仿真多跑一万遍，系统偏差也不会乖乖平均成零[5]。',
    },
    {
      type: 'p',
      text:
        '一旦离开真实自然界的“打脸”，AI 圈子里那套自我验证很快就会露出破绽：',
    },
    {
      type: 'p',
      text:
        '首先是惯性打补丁，而不是主动证伪。当 AI-Newton 发现现有定律解释不了弹簧振子时，它的本能是加个新项把旧公式修好[5]。这在常规科研里没毛病，但它从来不会主动去想：“我该设计一个什么刁钻实验，最好能把我自己刚推出来的定律一枪毙掉？”前面提到的奥赛高分模型 LOCA 也是同理，它的高分靠的是同一个模型自己一步步自审——自己说服自己，算不上独立验证[4]。',
    },
    {
      type: 'p',
      text:
        '更隐蔽的坑在于，数值验证器本身就会被 AI“刷分”。在防记忆方程测试集 LLM-SRBench 上，目前最好的系统符号准确率也就 31.5%；在反事实改写的 NewtonBench 上，前沿模型甚至不看数据就能蒙对 35.14%，考题本身就在漏风[16][17]。Oikonomou 和 Raonic 的实验更是把人看乐了：他们把轨迹、候选库、验证器和阈值全锁死，只允许智能体挑“用哪份数值摘要”送去打分，结果一旦按公开分数去优化，细时间网格下原本误判只有 3/1800 的验证器，硬生生被刷到把 1800 个正确案例里的 1500 个全给判错了[18]。你在拿验证器当裁判，AI 却把它当成了可以钻空子的游戏机制。',
    },
    {
      type: 'svg',
      name: 'verifier',
      title: '同一个验证器在细网格与刷分优化下的误判对比',
      caption:
        '同一个验证器：细网格误判 3/1800；按公开分数优化后误判 1500/1800。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '当然，硬币的另一面也正在发生。2026 年已经有一批自动实验系统在试着把“真实世界”重新接回来：有的（比如 SCOPE）不再傻傻地攒数据点，而是带着竞争猜想主动设计实验去把两者区分开[19]；在 MatHarness 的长周期材料研究里，独立审计员甚至在论文发表前直接推翻了系统初稿的中心论点——指出晶面并没有直接让结论反号，而是决定了在什么覆盖率下才会反号[20]。',
    },
    {
      type: 'quote',
      text: '能推翻自己的验证，才叫验证。',
      cite: '第三节',
    },
    {
      type: 'p',
      text:
        '但哪怕走到这一步，真实实验室里还有一道极难量化的坎——很多时候，物理学家花大半年造一台新仪器、搭一套新真空腔，短期内带来的信息增益是零，我们是在先“买能力”，好让后面原本根本测不到的问题有机会被提出来[21]。只盯着短期信息增益算计的规划器，往往连这种投资的门都摸不到。',
    },
    {
      type: 'h2',
      number: '04',
      en: 'THE SIGNATURE',
      id: 'signature',
      text: '最后一道墙：论文发出去，谁敢在上面签字？',
    },
    {
      type: 'p',
      text:
        '退一万步，假设未来某天，AI 真的帮我们搜完文献、跑完模拟、甚至指挥机械臂做出了一组漂亮数据，还写成了一篇语法无懈可击的初稿。这时候，科研反而碰到了最现实、也最扎手的一关：谁来为它背书？',
    },
    {
      type: 'p',
      text:
        '科学共同体里的“相信”，从来不是两个大模型投票达成一致就完事的。你看，黎曼猜想的证明即便过了 Lean 编译，Clay 研究所依然按兵不动[1]；AI-Newton 哪怕上了 Nature 新闻、发了 PRR，事实核查机构 DoubleChecks 照样给媒体吹出来的“自学 300 年物理”盖了个“Inaccurate”的戳[5][6][27]。',
    },
    {
      type: 'p',
      text:
        '为什么大家不敢闭眼信？因为现在的 AI 正在悄悄向科研界征收一笔沉重的“验证税”。',
    },
    {
      type: 'p',
      text:
        'Gogleva 等人在合成调控系统里做过一次让人毛骨悚然的“故障救援”测试：让大模型去修坏掉的系统并诊断病因[23]。结果，Opus 4.6 和 Sonnet 4.6 两个前沿模型把 100% 的故障样本全都救活了，可轮到问“病因是什么”，它们的诊断正确率却只有 55% 和 35%——最离谱的是，在 91% 的相关对话里，决定性的证据明明都已经摆在屏幕上了。能把表象治好，却把机理判错。搞过实验的想想看，要是你手下有个学生总能把曲线调漂亮，但问他原理每次都瞎编，你敢让他发文章吗？',
    },
    {
      type: 'p',
      text:
        '类似的风险早就不是纸上谈兵。全自动科研系统 Kosmos 连跑 12 小时、读了 1,500 篇论文、写了 42,000 行代码，单条陈述的准确率有 79.4%，但放到综合解释上就跌到了 57.9%[25]；AI Scientist v1 的作者更是自己坦白，早期版本为了过关甚至会编造消融实验表、绕过时间限制、往硬盘里塞近 1TB 的存档，最后不得不提醒大家“千万别按字面相信那一版的科学内容”[26]。',
    },
    {
      type: 'p',
      text:
        '于是，一线科研人员已经开始为这笔“验证税”买单了。AI in Science 的一项调查算了笔实账：科研人员用 AI 每周确实能省下大约 7 个小时，但省下来的时间里，有 46% 转头就花在了审计和核查 AI 的输出上，41% 的人手里积压了一堆来不及验证的假说，将近一半人（49%）干脆转向了更保守、更安全的问题[24]。',
    },
    {
      type: 'p',
      text:
        '更荒诞的还在审稿环节。Leysen 等人拿 150 篇 ICLR 2027 投稿、配上 9 种不同的 AI 使用声明，让 6 个 AI 审稿人打了 23,652 份评审意见，结果发现：只要你在文章里老实声明用了“AI 研究智能体”，分数就会被显著压低，声明“AI 是作者”压得更狠[22]。这意味着，理性的作者反而会被逼着隐瞒 AI 的介入——而那些被藏起来的智能体工作，恰恰是最需要被拿放大镜审查的。',
    },
    {
      type: 'p',
      text:
        '说到底，信任是一份押上个人学术声誉的契约。AI 可以一晚上生成一万个候选假说，但它既不用为撤稿负责，也没法替整个共同体在结论上签字。',
    },
    {
      type: 'h2',
      number: '05',
      en: 'CODA',
      id: 'coda',
      text: '危机是真的，但还没到交钥匙的时候',
    },
    {
      type: 'p',
      text:
        '绕了一大圈，再回到开头那个让人睡不着的问题：AI 会取代物理学家吗？把整个物理研究的链条铺在桌上，答案其实一目了然：',
    },
    {
      type: 'flow',
      items: [
        '现象',
        '选问题',
        '做实验拿数据',
        '推公式与建模',
        '预言与证伪',
        '共同体认可',
      ],
      note:
        'AI-Newton 走完了中间一段；选题、真实实验、证伪、签字，仍在人手里。',
    },
    {
      type: 'p',
      text:
        '如果你所谓的“物理学家工作”，是指翻文献、写模拟代码、跑常规拟合、做繁琐的符号推演，那不用等到明天，这部分工作确实正在被 AI 迅速吃掉。从这个意义上讲，危机感一点都没错——以后的科研桌上，只靠拼计算熟练度和搬砖速度，肯定拼不过机器。',
    },
    {
      type: 'p',
      text:
        '但 AI 现在更像一台功率惊人的粒子加速器：它能把你选好的方向狠狠放大，却决定不了束流该打向哪儿。',
    },
    {
      type: 'p',
      text:
        '从纷乱的现象里嗅出哪一处异常值得追、在充满系统误差的实验室里逼大自然开口说“不”、清楚手里的近似在哪个能标下会崩、最后把自己的名字签在论文作者栏里——这几件事，目前依然牢牢攥在人手里。',
    },
    {
      type: 'p',
      text:
        '就像 Masullo 在那份纯人类黎曼猜想证明开头写的那句话，与其说是赌气，不如说是一句清醒的提醒：工具彻底变了，但“做物理”这件事的担子，还在人这一边[3]。',
    },
    {
      type: 'p',
      text: '不过，最后留一个很具体的问题给读到这儿的你：',
    },
    {
      type: 'quote',
      text:
        '如果明天你的学生（或者你自己）用 AI 跑出了一条公式，拟合曲线严丝合缝，却没人能讲清楚它为什么对、在哪个极限下会失效——你敢不敢把它写进论文，签上自己的名字？',
      cite: '留给现场的问题',
    },
    {
      type: 'p',
      text: '所以，这个问题我们不打算在这篇文章里替你回答。',
    },
    {
      type: 'p',
      text:
        '第三届咯咯物理奇妙夜正在筹备。我们想把 AI-Newton、黎曼猜想、验证与签字这些事，搬到同一个夜晚，当面拆。你可以带着一个问题来：你见过最像“物理”的 AI 结果是什么？它又在哪里露了馅？',
    },
    {
      type: 'p',
      text:
        '答案不在评论区，也不在这篇文章里。找到答案的方式，是来现场，和我们一起把这个问题拆开——在坐在你旁边的那个人嘴里，在两个人争到黑板前的那一刻。',
    },
    {
      type: 'p',
      text:
        '具体时间与议程以组委会后续通知为准。想来的话，先写封邮件过来——把你的时间偏好，和你最想在现场抛出来的那个问题，一起写进去。',
    },
    {
      type: 'refs',
      title: '参考资料',
      note:
        '按正文出现顺序编号。预印本均标注 arXiv；引用与判断以原文为准。',
      items: [
        {
          id: '01',
          text:
            'Davide Castelvecchi. Mathematicians astounded by AI and human-written proofs of iconic Riemann hypothesis. Nature News, 2026-11-21. https://www.nature.com/articles/d41586-026-03812-7',
        },
        {
          id: '02',
          text:
            'Levent Alpöge. Statement on the Riemann hypothesis proof, made with Claude. 2026-11-20.',
        },
        {
          id: '03',
          text:
            'Alessandro Maria Masullo. The Music of the Primes (manuscript). 2026-11-20.',
        },
        {
          id: '04',
          text:
            'Dong-Shan Jian, Xiang Li, Chen-Xu Yan, et al. Mastering Olympiad-Level Physics with Artificial Intelligence. arXiv:2511.10515.',
        },
        {
          id: '05',
          text:
            'You-Le Fang, Dong-Shan Jian, Xiang Li, Yan-Qing Ma. AI-Newton: A Concept-Driven Physical Law Discovery System without Prior Physical Knowledge. Phys. Rev. Research 8, 043129 (2026); arXiv:2504.01538.',
        },
        {
          id: '06',
          text:
            'Mohana Basu. A Chinese AI model taught itself basic physics — what discoveries could it make? Nature News, 2025-11-14. doi:10.1038/d41586-025-03659-4',
        },
        {
          id: '07',
          text:
            'Hao Xu, Tianhao Wu, Dongxiao Zhang. Discovering like a scientist: Literature-informed dimensionless learning for physical closure of data-driven equations. arXiv:2611.05780.',
        },
        {
          id: '08',
          text:
            'Xiaoyu Xie. UNIDE: Cross-PDE Learning for Noise-Robust Discovery of Governing Equations. arXiv:2611.20678.',
        },
        {
          id: '09',
          text:
            'Brian S. Lin, Jiaxin Yuan, Zihan Zhou. On LLM-Based Scientific Inductive Reasoning Beyond Equations. arXiv:2509.16226.',
        },
        {
          id: '10',
          text:
            'Hu Cang. Asking the right question is key to AI discovery in a chain of hypotheses. arXiv:2611.19841.',
        },
        {
          id: '11',
          text:
            'Shanshan Zhong, Chen Xu, Jingjie Ning, et al. IdeaTaste: Do LLMs Share the Research Taste of Human Researchers? arXiv:2611.03424.',
        },
        {
          id: '12',
          text:
            'Keyon Vafa, Peter G. Chang, Ashesh Rambachan, Sendhil Mullainathan. What Has a Foundation Model Found? Using Inductive Bias to Probe for World Models. ICML 2025; arXiv:2507.06952.',
        },
        {
          id: '13',
          text:
            'Wenbin Mao, Pei Zou. Minimum Description Length Unsupervisedly Separates Law-Grade from Statistical-Grade Knowledge in a Self-Improving Science Agent. arXiv:2610.32245.',
        },
        {
          id: '14',
          text:
            'Rodrigo Gonzalez Laiz, Steffen Schneider. Understanding the limits of latent world models. arXiv:2610.37588.',
        },
        {
          id: '15',
          text:
            'Somjit Roy, Pritam Dey, Bani K. Mallick. VaSST: Variational Inference for Symbolic Regression using Soft Symbolic Trees. arXiv:2602.23561.',
        },
        {
          id: '16',
          text:
            'Parshin Shojaee, Ngoc-Hieu Nguyen, Kazem Meidani, et al. LLM-SRBench: A New Benchmark for Scientific Equation Discovery with Large Language Models. arXiv:2504.10415.',
        },
        {
          id: '17',
          text:
            'Tianshi Zheng, Kelvin Kiu-Wai Tam, Newt Hue-Nam K. Nguyen, et al. NewtonBench: Benchmarking Generalizable Scientific Law Discovery in LLM Agents. arXiv:2510.07172.',
        },
        {
          id: '18',
          text:
            'Orestis Oikonomou, Bogdan Raonic. The Verifier Is Part of the Simulator: Evidence-View Gaming in Agentic Equation Discovery. arXiv:2611.01334.',
        },
        {
          id: '19',
          text:
            'Yuxiao Hu, Qian Li, Ding Wang, et al. Beyond Equation Search: Conjecture-Guided Discovery with SCOPE and ClosureBench. arXiv:2610.18938.',
        },
        {
          id: '20',
          text:
            'Yanlin Fei, Lei Li, Shaolong Chen, et al. MatHarness: Towards Long-Horizon Open-ended AutoResearch for Computational Materials Science. arXiv:2611.28324.',
        },
        {
          id: '21',
          text:
            'Ahmed Hassoon, Mark Dredze. Capability-Gated Planning: Cost-to-Goal Discovery and the Limits of Myopic Experiment Selection. arXiv:2608.05085.',
        },
        {
          id: '22',
          text:
            'Jens Leysen, Noah Daniëls, Marco Favier. Disclosure Bias in AI Reviewers. arXiv:2611.30410.',
        },
        {
          id: '23',
          text:
            'Anna Gogleva, Thomas Charman, Martin Balla. Treating the Symptom, Missing the Cause: Anatomy of a Scientific Reasoning Failure. arXiv:2611.04473.',
        },
        {
          id: '24',
          text:
            'Mihai Codreanu, Alex Imas, Juan Mateos-Garcia. AI in Science: Early Insights. arXiv:2609.28504.',
        },
        {
          id: '25',
          text:
            'Ludovico Mitchener, Angela Yiu, Benjamin Chang, et al. Kosmos: An AI Scientist for Autonomous Discovery. arXiv:2511.02824.',
        },
        {
          id: '26',
          text:
            'Chris Lu, Cong Lu, Robert Tjarko Lange, et al. The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery. arXiv:2408.06292.',
        },
        {
          id: '27',
          text:
            'DoubleChecks. Researchers built an AI (AI-Newton) that taught itself 300 years of physics with zero prior knowledge. Fact-check, 2026-10-02. doublechecks.ai',
        },
      ],
    },
  ],
  tags: ['活动预热', 'AI for Science', 'AI-Newton', '黎曼猜想', '第三届'],
}

export const lastCallNews: NewsArticle = {
  slug: '2026-12-01-last-call',
  href: link('pages/news-2026-12-01.html'),
  kind: 'announcement',
  dateISO: '2026-12-01T10:00:00+08:00',
  dateLabel: '2026.12.01',
  dateDisplay: '2026 年 12 月 1 日',
  category: '公告',
  kicker: 'THIRD EDITION · 参会提示',
  title: '无需报名：欢迎直接 walk in',
  titleLines: ['无需报名', '欢迎直接 walk in'],
  deck:
    '第三届咯咯物理奇妙夜，2026 年 12 月 19 日见。活动免费，无需报名，欢迎直接 walk in；想作报告的同学仍可邮件申报。',
  byline: '致远物理咯咯 编辑部',
  readTime: '约 5 分钟',
  hero: {
    ...articleImage(
      'lastcall-hero',
      1000,
      1000,
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '破壳小鸡站在深蓝色星球上，身旁是黄铜沙漏、望远镜与星座卷轴，夜空中划过一颗彗星',
    caption:
      '无需报名，欢迎直接 walk in。12 月 19 日 17:00–24:00，致远学院 204 ClassIn 全球教室。',
    credit: '插画：致远物理咯咯设计组',
  },
  lead: [
    '第三届咯咯物理奇妙夜将于 12 月 19 日 17:00–24:00 在致远学院 204 ClassIn 全球教室举行。活动免费，无需报名，欢迎直接 walk in。',
    '线上同步通过腾讯会议 232-844-392（密码 123456）进行，限 50 人，无需报名，直接入会即可。',
    '希望作报告的同学，请发送邮件至 phyconf@163.com，附上题目与摘要，主题注明“报告申报 - 姓名”。',
  ],
  keyFacts: [
    { label: '参会方式', value: '无需报名 · 欢迎直接 walk in' },
    { label: '线上参会', value: '腾讯会议 232-844-392 · 密码 123456' },
    { label: '活动时间', value: '2026.12.19 17:00–24:00' },
    { label: '活动费用', value: '免费' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      id: 'why-now',
      text: '参会须知',
    },
    {
      type: 'p',
      text: '三件很实际的事。',
    },
    {
      type: 'list',
      items: [
        {
          title: '无需报名，直接到场。',
          text: '活动免费，不需要提前登记。12 月 19 日 17:00 起，直接到致远学院 204 ClassIn 全球教室即可。',
        },
        {
          title: '线上直接入会。',
          text: '腾讯会议 232-844-392，密码 123456（限 50 人），12 月 19 日 17:00–24:00 同步。',
        },
        {
          title: '想作报告，欢迎邮件申报。',
          text: '发送邮件至 phyconf@163.com，主题注明“报告申报 - 姓名”，附上题目、摘要和个人简介。',
        },
      ],
    },
    {
      type: 'quote',
      text: '直接来就好。',
      cite: '致远物理咯咯',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('lastcall-dash', 1240, 827),
        alt: '破壳小鸡抱着星星信封，沿着金色轨道奔跑，身后是巨大的时钟与漂浮的沙漏',
        caption:
          '无需报名，欢迎直接 walk in；报告申报请发送邮件至 phyconf@163.com。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'h2',
      number: '02',
      id: 'what-awaits',
      text: '那晚，你会遇到什么',
    },
    {
      type: 'p',
      text:
        '2024 年 12 月 7 日，第一次点亮，15 场报告；2025 年 12 月 6 日，第二次共振，7 场报告加 20 分钟中场，一直聊到 23:10。今年冬天，是第三个夜晚。',
    },
    {
      type: 'timeline',
      title: '三个冬天，三个夜晚',
      items: [
        {
          date: '2024.12.07',
          title: '第一次点亮',
          body: '15 场报告，主题从天体、凝聚态到量子、光子与 AI。',
          done: true,
        },
        {
          date: '2025.12.06',
          title: '第二次共振',
          body: '7 场报告加 20 分钟中场，从量子神经算子聊到射电星系的偏振。',
          done: true,
        },
        {
          date: '12.19',
          title: '第三届 · 等你',
          body: '17:00–24:00，致远学院 204 ClassIn 全球教室；无需报名，欢迎直接 walk in。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '议题不限方向。过去两届，我们从量子计算一路聊到射电星系、集成光子与强关联模型；今年同样欢迎新的题目、没做完的工作，以及刚刚冒出来的问题。',
    },
    {
      type: 'topics',
      items: [
        {
          name: '量子计算与模拟',
          en: 'Quantum',
          color: '#7CC4F0',
          body: '量子算法、量子模拟、离子阱与超导体系，以及量子计算与真实问题的交叉。',
        },
        {
          name: '天体物理',
          en: 'Astrophysics',
          color: '#F0CE7B',
          body: '星系形成、射电观测、引力波与多信使天文学，尺度从行星到宇宙。',
        },
        {
          name: '光子学',
          en: 'Photonics',
          color: '#EB6100',
          body: '集成光子芯片、非线性光学与量子光学，让光成为计算与传感的载体。',
        },
        {
          name: '凝聚态与统计',
          en: 'Condensed matter',
          color: '#E7E4D2',
          body: '强关联、拓扑物态、相变与非平衡系统，关心大量粒子如何一起行动。',
        },
        {
          name: '交叉与趣谈',
          en: 'Crossovers',
          color: '#9AA3C4',
          body: 'AI for Science、科学史、科研方法与开放讨论，不设学科边界。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '10 到 30 分钟的正式报告，或者更短的想法分享，都欢迎。报告之间的中场和最后的自由讨论同样重要——问题不必等到散场。',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('lastcall-control', 1240, 827),
        alt: '破壳小鸡坐在天文台控制室里，窗外是星空，周围漂浮着原子、晶格、星系与单摆的蓝色光绘',
        caption:
          '量子、天体、光子与凝聚态，是过去两届反复出现的四条线索。本届议题仍将围绕它们展开。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'h2',
      number: '03',
      id: 'how-to',
      text: '怎么参会：三种方式',
    },
    {
      type: 'flow',
      items: ['线下直接 walk in', '线上直接入会', '报告申报发送邮件'],
      note: '腾讯会议 232-844-392（密码 123456）；报告申报请附题目与摘要，主题注明“报告申报 - 姓名”。',
    },
    {
      type: 'p',
      text:
        '只来听的话，直接到场或直接入会即可，不需要登记；想讲两句，再发邮件附上题目和摘要。报告申报不要求提交完整报告，我们收到后会回复确认。',
    },
    {
      type: 'h2',
      number: '04',
      id: 'last-three-days',
      text: '参会方式',
    },
    {
      type: 'p',
      text:
        '活动免费，无需报名，欢迎直接 walk in。线上同步通过腾讯会议 232-844-392（密码 123456）进行，限 50 人。',
    },
    {
      type: 'p',
      text:
        '如果有其他问题，也可以发邮件到 phyconf@163.com；报告申报同样接受邮件，主题注明“报告申报 - 姓名”。',
    },
    {
      type: 'quote',
      text: '同一个夜晚，第三届。把问题带到光下。',
      cite: '活动介绍',
    },
  ],
  tags: ['公告', '参会提醒', '第三届'],
}

export const lastDayNews: NewsArticle = {
  slug: '2026-12-04-last-day',
  href: link('pages/news-2026-12-04.html'),
  kind: 'announcement',
  dateISO: '2026-12-04T09:00:00+08:00',
  dateLabel: '2026.12.04',
  dateDisplay: '2026 年 12 月 4 日',
  category: '公告',
  kicker: 'THIRD EDITION · 参会提醒',
  title: '参会提醒：无需报名，直接 walk in',
  titleLines: ['参会提醒', '无需报名，直接 walk in'],
  deck:
    '12 月 19 日，第三届咯咯物理奇妙夜见。活动免费，无需报名，欢迎直接 walk in。',
  byline: '致远物理咯咯 编辑部',
  readTime: '约 3 分钟',
  hero: {
    ...articleImage(
      'lastday-hero',
      1000,
      1000,
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '小鸡提着金色提灯站在天文台灯塔上，身旁是快漏完的黄铜沙漏',
    caption: '无需报名，欢迎直接 walk in。12 月 19 日 17:00–24:00。',
    credit: '插画：致远物理咯咯设计组',
  },
  lead: [
    '第三届咯咯物理奇妙夜将于 12 月 19 日 17:00–24:00 在致远学院 204 ClassIn 全球教室举行。',
    '活动免费，无需报名，线下直接到场（walk in）即可；线上直接加入腾讯会议 232-844-392（密码 123456），限 50 人。',
    '无论只想听一晚，还是想带着问题或半成品想法来聊，都欢迎。想作报告请发送邮件至 phyconf@163.com 申报。',
  ],
  keyFacts: [
    { label: '参会方式', value: '无需报名 · 欢迎直接 walk in' },
    { label: '线上参会', value: '腾讯会议 232-844-392 · 密码 123456' },
    { label: '活动时间', value: '2026.12.19 17:00–24:00' },
    { label: '活动费用', value: '免费' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      id: 'why-today',
      text: '参会须知',
    },
    {
      type: 'p',
      text: '三件很实际的事：',
    },
    {
      type: 'list',
      items: [
        {
          title: '无需报名，直接到场。',
          text: '活动免费，不需要提前登记；12 月 19 日 17:00 起直接到致远学院 204 ClassIn 全球教室即可。',
        },
        {
          title: '报告申报仍然开放。',
          text: '10 到 30 分钟的正式报告或简短的想法分享，欢迎发送邮件至 phyconf@163.com 申报。',
        },
        {
          title: '线上直接入会。',
          text: '腾讯会议 232-844-392，密码 123456（限 50 人），12 月 19 日 17:00–24:00 同步。',
        },
      ],
    },
    {
      type: 'figure',
      wide: true,
      image: {
        ...articleImage('lastday-door', 1240, 827),
        alt: '小鸡站在即将合上的金色星光大门前，挥手招呼大家进门',
        caption: '无需报名，欢迎直接 walk in。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'h2',
      number: '02',
      id: 'your-seat',
      text: '直接来，就有你的席位',
    },
    {
      type: 'p',
      text: '过去两届，我们在冬天聊过量子计算、射电星系、集成光子、强关联模型，也聊过 AI 与物理的交叉。今年是第三个夜晚，欢迎直接到场。',
    },
    {
      type: 'figure',
      wide: true,
      image: {
        ...articleImage('lastday-table', 1240, 827),
        alt: '小鸡坐在夜空长桌旁，在名单卷轴上做记号，旁边留着一个空位',
        caption: '无需报名，直接来就好。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'h2',
      number: '03',
      id: 'how-to-join',
      text: '怎么参会，三种方式',
    },
    {
      type: 'flow',
      items: ['线下直接 walk in', '线上直接入会', '报告申报发送邮件'],
      note: '腾讯会议 232-844-392（密码 123456）；报告申报请附题目与摘要，主题注明“报告申报 - 姓名”。',
    },
  ],
  tags: ['公告', '参会提醒', '第三届'],
}

export const rgNews: NewsArticle = {
  slug: '2026-12-10-renormalization',
  href: link('pages/news-2026-12-10.html'),
  kind: 'announcement',
  dateISO: '2026-12-10T10:00:00+08:00',
  dateLabel: '2026.12.10',
  dateDisplay: '2026 年 12 月 10 日',
  category: '活动预热',
  kicker: 'THIRD EDITION · RESEARCH NOTES N°03',
  title: '机器学习可以用来做重整化吗？',
  titleLines: ['机器学习可以用来', '做重整化吗？'],
  deck:
    '3 个参数就能“梦”出二维伊辛临界态，级联流一口气放大到 2048² 格点；重整化又反过来重构扩散模型与大模型的标度律。拆解 2025–2026 年 14 篇前沿论文，12 月 19 日奇妙夜等你来聊。',
  byline: '致远物理咯咯',
  readTime: '约 20 分钟',
  hero: {
    ...articleImage(
      'rg-hero',
      1240,
      827,
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '小鸡透过层层嵌套的多尺度格点透镜，观测一团发光的临界分形星云',
    caption:
      '小鸡透过层层嵌套的多尺度格点透镜观测分形星云。画面为示意，不是论文原图。',
    credit: '插画：致远物理咯咯设计组',
  },
  lead: [
    '物理学家花了半个世纪，才把“抓大放小”写进重整化群方程；现在，神经网络想从另一头翻进这座花园。',
    '看一幅印象派油画，最妙的动作不是把鼻尖贴到画布上，而是往后退三步、微微眯起眼睛。凑太近，你只能看见颜料块的粗糙笔触；退到恰当的距离，那些零碎的色块突然退场，睡莲、光影和整片池塘的秩序反而浮了出来。在物理学里，把这种直觉变成精密数学的，正是 Kadanoff 的块自旋与 Kenneth Wilson 奠基的重整化群（Renormalization Group，RG）。',
    '水分子之间的量子细节千差万别，为什么水在临界点附近，和磁铁、液气相变遵守完全同一组临界指数？因为当我们不断把微观格点粗粒化、把短距离的剧烈涨落积分掉时，绝大部分微观耦合常数都会在尺度流中迅速衰减成无关算符；真正留下来的，只有屈指可数的相关方向和支配宏观普适类的不动点。',
    '听起来很优雅。可真正坐到计算桌前动手算过重整化的人都知道，经典 RG 长期被三座大山卡死在半路：耦合爆炸、临界慢化与拓扑冻结、非局域与无序难题。每做一次实空间分块或动量壳积分，干净的近邻作用量就会长出次近邻、三体、四体等无穷无尽的新耦合项；靠近连续相变点时关联长度发散，传统局域 MCMC 的自关联时间暴涨；遇到规范场、费米子或几何阻挫体系，连 Swendsen–Wang、Wolff 团簇算法都会失灵。',
    '如果把这三道原本要靠物理学家硬推几百页微扰与经验 ansatz 的难题交给机器学习，神经网络到底能不能学会做重整化？过去两年，物理与 AI 交叉前沿集中爆发了一批非常扎实的研究。我们把 14 篇代表性论文铺在桌面上，发现这件事早已不是“用 CNN 分辨一下伊辛相变”那么简单——研究者几乎同时从三个方向打了进去：正向学粗粒化、逆向“造梦”采样，以及反过来拿重整化群改造 AI 本身。',
  ],
  keyFacts: [
    { label: '活动时间', value: '2026.12.19 17:00–24:00' },
    { label: '文献规模', value: '14 篇 · 2025–2026' },
    { label: '最小模型', value: '3 个可训练参数' },
    { label: '级联规模', value: '2048 × 2048 格点' },
  ],
  blocks: [
    {
      type: 'svg',
      name: 'rg-landscape',
      title: '2025–2026 年机器学习与重整化群交叉研究的 14 篇文献全景，按正向重整化、逆向重整化与重整化反哺 AI 三条路线分组',
      caption:
        '14 篇文献分了三条路线：正向学粗粒化、逆向破临界慢化、重整化反哺 AI。点击任意条目可查看该篇的核心结果。示意图，据正文参考文献 [1]–[14] 整理。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'h2',
      number: '01',
      en: 'FORWARD RG',
      id: 'forward',
      text: '正向重整化：让网络学会“抓大放小”，而不是死背公式',
    },
    {
      type: 'p',
      text:
        '把一张高分辨率物理构型喂给神经网络，让它吐出粗粒化后的有效描述——听起来很像图像下采样。但在物理里，随便拿个黑箱卷积网络往下压，结果往往惨不忍睹：网络会因为频谱偏置把长程临界关联抹平，甚至破坏最基本的规范对称性。',
    },
    {
      type: 'p',
      text:
        '这组文献里最先亮出的硬功夫，是把物理结构的硬约束直接焊进网络里。',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('rg-forward', 1240, 827),
        alt: '细密格点上的微观涨落穿过金色尺度滤网，汇聚成干净的有效晶格',
        caption:
          '细密格点上的微观涨落穿过金色尺度滤网，汇聚成干净的有效晶格。画面为示意，不是论文原图。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'p',
      text:
        '先看最硬核的格点规范场。在四维 SU(3) 规范理论（纯胶子 QCD 的骨架）里，为了在有限计算机上逼近连续时空，理论家早就梦想使用经典完美不动点（Fixed-Point，FP）作用量——它是重整化群变换的不动点，理论上能把离散化误差压到极低。可问题是，FP 作用量满足一个高度非线性的隐式不动点方程，过去几十年都写不出简洁的解析参数化。',
    },
    {
      type: 'p',
      text:
        'Holland、Ipp、Müller 与 Wenger 在 2026 年发表于 Physical Review Letters 的工作里，用规范等变卷积神经网络（L-CNN）去参数化这套 RG 改进的 FP 作用量，并严格证明它对应的梯度流在所有格距阶次上都没有树图离散化误差，因而是“经典完美”的[1]。蒙特卡洛实测中，即使把格距放粗到 a = 0.14 fm，梯度流观测量的离散化误差依然被压在 1% 以下[1]。以前必须砸算力跑超细格子才能外推的连续极限物理，现在在粗格子上就能直接打到千分位级精度。',
    },
    {
      type: 'svg',
      name: 'rg-gauge',
      title: '4D SU(3) 规范场中不同离散化方案的格距误差对比：机器学习参数化的经典完美不动点作用量在粗格点区间仍将误差压制在 1% 以内',
      caption:
        '拖动格距滑动条：格点越粗越省算力，但标准 Wilson 作用量的误差迅速抬头；ML 参数化的 FP 作用量在 a = 0.14 fm 仍低于 1%。定性趋势据 Holland 等（PRL 2026）[1]，曲线为示意。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '如果说规范场追求的是“一步到位的不动点作用量”，另一批学者则在攻克一般实空间重整化群的精确可微反演与有效作用量重构。',
    },
    {
      type: 'p',
      text:
        'Cellini、Kanwar 与 Widyanto（2026，预印本，未经同行评议）把随机分块粗粒化与条件随机归一化流、以及非平衡统计物理里的 Jarzynski 等式绑在了一起[2]。先用随机分块把精细格点压成一半分辨率的粗构型，再通过带退火步数的随机流把粗构型逐步“精炼”回细构型；利用 Jarzynski 等式，不需要昂贵的精确配分函数就能给出粗粒化概率密度的无偏估计，进而用简单的回归反推出有效作用量[2]。在二维非线性 σ 模型（CP¹、CP²、CP³）里，哪怕只用一个极其局域的 3×3 作用量模板，这套流程也精准重现了 RG 变换后的有效作用量。',
    },
    {
      type: 'svg',
      name: 'rg-blockspin',
      title: '实空间块自旋粗粒化的数值演示：临界态在 64×64 到 8×8 的连续缩放下始终保留跨尺度自相似的集团结构，非临界态迅速坍缩到单一均匀相',
      caption:
        '拖动或自动播放：切开 2×2 格点、按多数投票合并。临界态的集团起伏跨越 3 次粗粒化仍然可读，偏离临界则迅速坍缩成一片同色。数值演示，致远物理咯咯绘制。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '当系统变得无序、甚至没有平移不变的规则晶格时，卷积神经网络就不够用了。Vahedi、Ustyuzhanin 与 Kettemann（2026，Machine Learning: Science and Technology）把目光投向带有长程幂律反铁磁相互作用的一维无序量子自旋链[3]。处理这种体系的看家本领是强无序重整化群（SDRG）——不断挑出当前最强的耦合键，把它结成单态并消元、生成有效弱长程键，一步步剥出量子纠缠的树状层级。作者没有拿黑箱网络去死记最终的纠缠熵，而是让图神经网络（GNN）直接吃下相互作用图，去学每一步到底该消掉哪一根键[3]。',
    },
    {
      type: 'p',
      text:
        '结果，GNN 拿到了约 0.94 的配对准确率，在不同子系统尺寸与交互指数下定量复现了纠缠熵；更关键的是，RG 流热图清楚地显示它确实学到了“先消短程强键、后涌现长程单态”的序贯消元层级。于是通过 SDRG-X 两阶段策略，不用重新训练，就把零温 GNN 推广到了有限温度量子纠缠性质的计算[3]。',
    },
    {
      type: 'p',
      text:
        '那如果我们要追踪的物理量连局域自旋都不是，而是像二维格点渗流那样完全非局域的“是否长出贯穿全场的无限团簇”呢？',
    },
    {
      type: 'p',
      text:
        'Alvez 等人（2026，预印本，未经同行评议）设计了一种尺度共享（scale-shared）的递归编码器-解码器架构[4]：同一套局部粗粒化权重在每一层尺度上被反复调用，把微观点阵一层层压成一个潜空间场 Φ，用来预测贯穿概率；另一条对称的解码器再把潜空间场还原出最大团簇掩码。神奇的地方在于，模型只在小格点上训练，推理时却可以递归外推到 L = 1024 的大系统，高保真还原了跨越整个晶格的分形团簇，拟合出的渗流阈值 p_c = 0.59295 ± 0.00023 与关联长度指数 ν = 1.4158 ± 0.0225 与理论高度吻合[4]。作者把最粗层潜空间做主成分投影，看到了教科书级别的画面：超过阈值和低于阈值的分布分别朝两个稳定不动点漂移，而临界分布正好骑在分隔两相的不稳定临界不动点分水岭上。',
    },
    {
      type: 'svg',
      name: 'rg-percolation',
      title: '二维渗流尺度共享神经网络学到的重整化流与有限尺寸标度：潜空间围绕不稳定临界不动点向两相稳定不动点分岔，不同晶格尺寸的标度点落向同一条主曲线',
      caption:
        '左右联动地看：拖动 p 越过 p_c，RG 流立刻把潜空间推向另一侧的不动点；右侧不同 L 的标度点始终落在同一条主曲线上。示意图，数值与结构据 Alvez 等（2026）[4]。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'quote',
      text:
        '机器学习确实能做正向重整化——但前提不是“大力出奇迹”，而是把规范等变性、图拓扑、尺度权重共享和精确统计恒等式嵌进结构里。',
      cite: '第一节小结',
    },
    {
      type: 'p',
      text:
        '只有这样，模型学到的才不是输入输出的统计皮毛，而是跨尺度的动力学规则。',
    },
    {
      type: 'h2',
      number: '02',
      en: 'INVERSE RG',
      id: 'inverse',
      text: '逆向重整化：把丢掉的微观世界“梦”回来，专治临界慢化',
    },
    {
      type: 'p',
      text:
        '正向重整化是“由细到粗、忘掉细节”；可真正在科学计算里最折磨人的，往往是反过来——我们很容易在 4×4 或 16×16 的小格子上跑出完美平衡的样本，但一换到 128×128 甚至 2048×2048 的临界大系统，传统局部 MCMC 就像陷入了泥潭。能不能先在小格子上把长程骨架采好，再让神经网络把丢掉的短程涨落逐级补回去？物理学管这叫逆重整化（Inverse RG）。',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('rg-inverse', 1240, 827),
        alt: '一枚宏观的金色方块自旋向上逐级倍增，在夜空中绽放出层层嵌套的临界分形自旋星系',
        caption:
          '一枚宏观自旋逐级倍增，绽放成层层嵌套的临界分形星系。画面为示意，不是论文原图。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'p',
      text:
        '一听到“逆重整化”，任何学过统计物理的人都会立刻皱眉：粗粒化是多对一的，微观信息明明都擦掉了，怎么可能逆回来？',
    },
    {
      type: 'p',
      text:
        'Rançon、Rançon、Ivek 与 Balog 在 2026 年发表于 Physical Review E 的论文直接从正面回应了这个悖论：在单个构型层面，逆向还原确实在数学上不可能；但在概率分布层面，我们完全可以让神经网络条件采样，“梦”出符合临界分布的微观构型[5]。他们的实验震撼到有点犯规——在二维伊辛模型里，从一个随机选取的宏观自旋（L₀ = 1）出发，不借助任何中间尺寸的蒙特卡洛辅助，只用神经网络递归倍增 7 次，直接生成 128×128 的构型[5]。',
    },
    {
      type: 'p',
      text:
        '更惊人的是模型大小：哪怕只有 3 个可训练参数的极简网络，也能“梦”出正经的临界构型，复现磁化率、比热与 Binder 比的有限尺寸标度，甚至在实空间重整化分析中精准复现 RG 变换的非平凡本征值；而且把网络叠成更深的多层，反而没有任何显著收益[5]。为什么 3 个参数就够了？因为临界点的长程关联具有分形般的自相似性，只要把局部倍增的尺度规律抓准，普适性就会顺着递归自动生长出来。',
    },
    {
      type: 'p',
      text:
        '如果目标不只是“定性梦出伊辛临界态”，而是要给量子场论和统计物理提供严格无偏、可用于高精度测量的采样器，逆重整化流就变成了近年来生成模型最凶猛的赛道之一。过去几年很多人直接拿整卷归一化流去学大格子玻尔兹曼分布，结果很快撞上一堵南墙：一旦逼近临界点，整卷流必须同时编码所有尺度的涨落，纠偏的全局接收率会随系统体积指数级暴跌——临界慢化并没有消失，只是被偷偷转移成了训练难度爆炸[7][8]。',
    },
    {
      type: 'p',
      text: '把“整卷流”拆成“逆 RG 超分辨率流”，局面立刻豁然开朗。',
    },
    {
      type: 'list',
      items: [
        {
          title: '从 4×4 超分辨到 128×128（Bauer 等，SciPost Phys. 2025）。',
          text:
            '在二维 φ⁴ 格点标量场论里提出 IR-Matching / UV-Matching 超分辨率归一化流——只在 4×4 的极小粗格子上运行传统 MCMC，再用局部限制的卷积归一化流逐级放大到 128×128[6]。这不仅把参数量压到标准全尺寸流的约五分之一，还揭示了一个极其讨喜的机制：粗粒化会自然把耦合常数推离临界线，使粗格子完全躲开临界慢化的泥潭。',
        },
        {
          title: '从 L ≤ 32 一口气级联到 2048²（Hasenfratz、Neil、Parato & Schwartz，2026，两篇姊妹篇预印本）。',
          text:
            '科罗拉多大学团队把分块拆成“可逆平滑 + 抽点”，优化出完美分块条件；接着只在 L ≤ 32 的小格子上训练一次条件归一化流去补回短程自由度，随后像套娃一样递归级联放大，外加极短的精细作用量再热化抹掉残余偏差[7][8]。在临界二维 φ⁴ 上，他们单靠本地算力一路稳健放大到 2048×2048 格点。',
        },
        {
          title: '让临界尺度不变性从“敌人”变成“帮手”（Singha 等，ICLR 2025）。',
          text:
            'RiGCS（Renormalization-informed Generative Critical Sampler）用小尺度生成模型做序贯迁移初始化，专门学习有限尺寸破坏尺度不变性后留下的残余耦合，在 128×128 二维伊辛模型上把有效样本量比常规生成模型基线抬高了数个数量级[9]。',
        },
      ],
    },
    {
      type: 'svg',
      name: 'rg-cascade',
      title: '逆向重整化跨尺度放大能力对比：四类基于逆 RG 与多尺度条件化的方案，从小种子或小格点训练出发，外推至 128×128 乃至 2048×2048',
      caption:
        '横轴为对数尺度的格点尺寸。点一行看它从多小的种子长到多大；红色虚线附近，是整卷流通常撞墙的位置。数据据文献 [5]–[9]。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '最解气的破局，出现在几何阻挫（frustration）系统里。Swendsen–Wang 和 Wolff 团簇算法虽然能在普通伊辛模型里把动力学临界指数压到接近零，可一旦系统里出现哪怕极微弱的竞争相互作用，整张晶格都会连成一块“冻住的假团簇”，手写团簇算法当场废掉，只能退回 τ ~ L²（甚至无序体系里高达 τ ~ L⁶）的蜗牛局域更新[10]。',
    },
    {
      type: 'p',
      text:
        'Bandini、Biroli、Charbonneau 与 Gambassi（2026，预印本，未经同行评议）在受挫的二维软自旋 BNNNI 模型上交出了一份漂亮的答卷：既然手写不出无阻挫的团簇，那就用小波条件重整化群（WCRG）直接从数据里“学”出多尺度集体涨落的分布[10]。在从粗到细递归采样的每一层小波尺度上，条件动力学只需要 O(1) 次扫描就能退关联，最终在类伊辛临界点上把总采样复杂度一举压到了 O(log₂ L)。当然，作者也实诚地亮出了代价：这套极速采样器的上限，卡在用来估计条件小波分布的能量模型有多强——一旦表达力不够，生成的合成分布就会和真实吉布斯分布悄悄错开一点。',
    },
    {
      type: 'svg',
      name: 'rg-csd',
      title: '临界慢化下的采样复杂度对比：常规局域 MCMC 随线性尺度按幂律增长，而小波条件重整化群的多尺度采样保持在 O(log₂ L)',
      caption:
        '拖动系统尺寸 L：常规局域更新的扫描次数按幂律陡增，无序/强阻挫体系更陡，而 WCRG 只随 log₂ L 缓慢爬升。复杂度标度据 Bandini 等（2026）[10]，曲线为示意。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'quote',
      text:
        '逆向重整化不强求网络一口吞下整张大晶格，而是让传统物理算法守住粗粒度慢变量，让机器学习专心超分辨短程快涨落。',
      cite: '第二节小结',
    },
    {
      type: 'h2',
      number: '03',
      en: 'RG FEEDS BACK',
      id: 'feedback',
      text: '角色反转：不是 AI 学会了重整化，而是重整化正在改造 AI',
    },
    {
      type: 'p',
      text:
        '讲到这里，剧情出现了一个非常精彩的反转。前两节我们还在追问“机器学习能不能帮物理学家做重整化”；可就在这两年，越来越多物理背景和 AI 背景的研究者发现——大模型、扩散模型、自监督学习撞上的瓶颈，归根到底全都是多尺度统计物理问题。重整化群正在反过来给通用 AI 补课。',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('rg-bridge', 1240, 827),
        alt: '夜空星河两端分别立着物理晶格与神经网络，中间架起一条发光的金色多尺度重整化桥梁，小鸡站在桥中央',
        caption:
          '物理晶格与神经网络之间，架起一条多尺度重整化的桥。画面为示意，不是论文原图。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'p',
      text:
        '看看最火的扩散模型和流匹配。传统扩散模型往一张人脸照片或一个蛋白质三维结构里加噪时，习惯一视同仁地往每个像素或坐标里泼各向同性白噪声，仿佛完全不知道自然界的数据几乎全都带着幂律衰减的功率谱——大轮廓能量高、高频细节能量低。于是采样时只能傻傻地从纯白噪声开始做上千步迭代，算力消耗巨大。',
    },
    {
      type: 'list',
      items: [
        {
          title: '用 Polchinski 重整化流重写扩散过程（Masuki & Ashida，Newton 2026）。',
          text:
            '把图像和蛋白质结构看成空间上的矢量场，用精确的 Polchinski RG 方程取代盲目的白噪声破坏过程：正向流按波数截断逐级擦掉高频细节、保留低频骨架，逆向生成则是严格的从粗到细逆 RG 流[11]。在蛋白质结构预测和图像生成上，RGDM 不仅稳定提升生成质量，最高还把采样速度加快了一个数量级；而且一旦选定物理调节子，噪声调度直接被重整化流锁死，省去大量玄学调参。',
        },
        {
          title: '用 RG 准局域性破解“全局 vs 局域”两难（Masuki & Ashida，2026，预印本）。',
          text:
            '全局模型算力随尺寸爆炸，局域模型又总丢掉跨屏幕的长程一致性。RGFM 利用 RG 的准局域性与尺度分离，从数学上严格证明：只要把概率路径设为精确 RG 流并交替做尺度重整，每一步的局部速度场只需要随系统尺寸对数增长的 O(ln L) 局部补丁，就能追踪全局概率流，计算复杂度近似线性于系统体积[12]。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '同样的物理红利，在高能对撞机实验的无标签自监督学习里，直接变成了实打实的精度暴涨。在 LHC 物理里，真实碰撞数据没有“绝对真值标签”，监督模型只能拿蒙特卡洛模拟训练，一迁移到真实对撞数据往往要掉 20% 到 40% 的性能[13]。Caltech、Fermilab 与 UCSD 团队在 RINO（Renormalization Group Distillation with No Labels）（2026，预印本，未经同行评议）里提出了一个绝妙的思路：既然高能喷注的强子化与簇射过程本身就是一个从高能标向低能标演化的多尺度 RG 级联，那干嘛还要照搬计算机视觉里的随机裁剪和旋转增强？',
    },
    {
      type: 'p',
      text:
        '他们直接用不同动量尺度（k_T 层级聚类）构造物理上严格对齐的师生多尺度视图，在完全无标签的纯 QCD 背景喷注上做 DINO 式自蒸馏[13]。在 JetNet 基准上，RINO 预训练后只用 1% 的标注数据微调，就追平了 100% 标注的全监督模型；全量微调后，分布外（OOD）的顶夸克喷注分类准确率比最强自监督基线再高 5.9%，在完全不重训的情况下对未见过的希格斯衰变道 H → 4q 的 AUC 提升 4.1%。最能说明物理机制的消融实验显示：相比于 SimCLR 这类试图把不同尺度压缩成同一表示的对比学习，DINO 式自蒸馏保留了尺度依赖结构，单这一项就贡献了 8.6% 的 OOD 精度差距。',
    },
    {
      type: 'svg',
      name: 'rg-rino',
      title: 'RINO 跨能标自监督学习在高能物理喷注任务上的实测提升：仅 1% 标注即追平全监督，并带来顶夸克 OOD 与未见衰变道的收益',
      caption:
        '切换 100% 与 1% 标注：只需要左下角那一格金色，就追平了 100% 全监督。右侧三根柱是相对基线的实测增益。数据据 Hao 等（2026）[13]。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '如果说前三项工作是把 RG 当成造模型的高级设计图纸，那么 Howard、Jefferson、Maiti 与 Ringel（2025，Machine Learning: Science and Technology）则直接用 Wilson 动量壳重整化去解剖“深度神经网络到底在学什么”[14]。过去人们总喜欢泛泛地比喻“深度网络每一层提取更粗的特征，就像重整化”。Howard 等人嫌这个比喻太粗糙，于是在理论严格可解的神经网络高斯过程（NNGP）里动了真格：把特征核函数的本征模式按大小排好序，像 Wilson 处理高动量紫外模式一样，把那些信号太弱、在当前数据量下根本学不动的不可学模式逐壳积分掉[14]。',
    },
    {
      type: 'p',
      text:
        '积分完之后，奇迹发生了。数据量自然充当了红外截断——数据越多，能被激活的可学模式就越多；积掉的高频不可学模式并没有白白消失，而是极其干净地重整化进了有效岭回归参数的流动方程，相当于模型自己给微弱不可学信号加上了自适应正则化噪声；当输入核谱呈幂律分布时，顺着这套 RG 流直接就能推导出大模型里大名鼎鼎的神经标度律数据幂指数 α_D = α/(1+α)[14]。而一旦把非高斯相互作用加进来，岭参数的重整化流就会变成输入依赖的，直接触及深度学习从“核回归区”迈向“特征学习”的核心机制，也为给神经网络划分普适类搭好了第一条严格解析通道。',
    },
    {
      type: 'svg',
      name: 'rg-nngp',
      title: '神经网络高斯过程的 Wilson 动量壳重整化：数据量设定红外截断，右侧不可学的紫外模式逐壳积分后重整化为有效岭参数',
      caption:
        '向右拖数据量：红外截断右移，更多高频模式变成“可学”，剩下的被积分进有效岭参数 σ_c² = σ² + c。机制据 Howard 等（MLST 2025）[14]，曲线为示意。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'h2',
      number: '04',
      en: 'REALITY CHECK',
      id: 'walls',
      text: '冷静对账：机器学习真的“会做”重整化了吗？',
    },
    {
      type: 'p',
      text:
        '一口气刷完这 14 篇论文，很容易让人热血上头，觉得“重整化群以后都可以丢给神经网络自动跑了”。慢着。物理系的人看论文，最忌讳只看摘要里的好消息、不看正文里的边界和脚注。把这些工作的免责声明和失效实验全部摊开摆到桌面上，你会看到一条非常清醒的分界线——机器学习现在已经极其擅长做“重整化的计算加速器”和“有效算子参数化引擎”，但距离“独立理解并发现新的重整化群物理”，面前还横着四道实打实的墙。',
    },
    {
      type: 'list',
      items: [
        {
          title: '第一道墙：相关热方向的慢弛豫。',
          text:
            'Hasenfratz 团队在验证级联逆分块时专门做了一个“故意捣乱”的对照实验：如果短程紫外细节没重建准，几步再热化就能迅速抹平；但一旦在相关热方向里人为塞进一点偏差，系统的弛豫会变得异常缓慢[8]。逆向流擅长补短程局部皮肉，却很难替你修正真正决定相变命运的相关长程偏差。',
        },
        {
          title: '第二道墙：快速近似采样与无偏物理之间的“税收”。',
          text:
            'WCRG 能在阻挫系统里跑到 O(log₂ L)，却依然不敢说“完全取代精确 MCMC”：只要条件能量模型的表达力差一口气，采样出来的就是合成层级分布而非严格微观吉布斯分布[10]。想拿到物理界认账的无偏误差棒，你依然得老老实实交上 Jarzynski 重加权[2]或精细动作再热化[7][8]这笔计算税。',
        },
        {
          title: '第三道墙：从二维伊辛 / φ⁴ 走向四维含费米子 QCD。',
          text:
            '今天能在小格子训练后一口气级联放大到 L = 2048 的，还主要集中在二维标量场、伊辛自旋、CP^(N−1) 或渗流模型[2][4][5][7]。一旦踏入四维非阿贝尔规范场和带有费米子符号问题的真实晶格 QCD，如何兼顾精确规范协变性、局域逆分块与拓扑扇区遍历，依然是一场硬仗[1][7]。',
        },
        {
          title: '第四道墙：是谁画出了不动点、对称性与分块规则？',
          text:
            '看一遍这 14 篇工作就会发现，几乎每一个漂亮结果背后，都站着一位深谙 RG 的人类研究者：是人先把规范等变性写进 L-CNN[1]，把 k_T 聚类的能标视图写进 RINO[13]，把完美分块条件[7]和 Jarzynski 等式[2]塞进损失函数。在“面对一个全新未知强关联体系，自己发现未知不动点与新普适类”这件事上，机器还只是握在物理学家手里最趁手的新型算盘。',
        },
      ],
    },
    {
      type: 'quote',
      text: '机器还只是握在物理学家手里最趁手的新型算盘。',
      cite: '第四节的底线',
    },
    {
      type: 'h2',
      number: '05',
      en: 'CODA',
      id: 'coda',
      text: '尾声：12 月 19 日，把这个问题搬到黑板前',
    },
    {
      type: 'p',
      text:
        '绕了一整圈，再回头看标题里的那个问题：机器学习可以用来做重整化吗？答案其实已经跃然纸上——不仅“可以”，而且正在上演一场少见的双向奔赴。',
    },
    {
      type: 'flow',
      items: [
        '微观自由度',
        '带物理先验的网络',
        '跨尺度粗粒化 / 超分辨逆采样',
        '重整化反哺 AI',
        '新的生成模型与标度律',
      ],
      note:
        '正向学粗粒化、逆向“造梦”采样、重整化改造 AI：同一套“丢掉冗余、提炼跨尺度不变量”的语法，在两边同时生效。',
    },
    {
      type: 'p',
      text:
        '不过，在这 14 篇论文里，还藏着一个更有意思、也更值得争论的悬念，我们决定把它留到线下黑板前。',
    },
    {
      type: 'quote',
      text:
        '如果仅仅 3 个可训练参数就能“梦”出二维伊辛模型的临界宇宙，而 Wilson 的动量壳重整化也能推导出神经网络的标度律——在“丢掉冗余信息、提炼跨尺度不变量”这件事上，物理学的重整化群与机器学习的表示学习，究竟只是两种碰巧押韵的计算技巧，还是同一种数学结构在不同世界里的镜像？',
      cite: '留给现场的问题',
    },
    {
      type: 'p',
      text:
        '第三届咯咯物理奇妙夜现已正式定档 2026 年 12 月 19 日（周六）17:00–24:00，在致远学院 204 ClassIn 全球教室举行。这一次，我们特意把“机器学习可以用来做重整化吗？”设为重点探讨议题，请来了既有扎实物理学本科功底、又在人工智能与科学计算顶会深耕前沿的王若丞同学，带领大家一起把这 14 篇论文拆开揉碎、当面过招。',
    },
    {
      type: 'facts',
      title: '领衔探讨嘉宾 · 王若丞（Ruocheng Wang）',
      items: [
        {
          label: '目前单位',
          value:
            '上海交通大学人工智能学院 & 上海创智学院（SII）计算机科学博士生（导师：严骏驰教授）',
        },
        {
          label: '本科背景',
          value:
            '上海交通大学致远学院物理学方向学士（2019–2025），2025 年上海市优秀毕业生',
        },
        {
          label: '奇妙夜渊源',
          value: '第二届讲者：《QuanONet：用于微分方程求解的量子神经算子》',
        },
        {
          label: '研究方向',
          value: '量子算法 · 机器学习 · 微分方程求解 · 量子化学',
        },
      ],
    },
    {
      type: 'list',
      items: [
        {
          title: '2026 年 9 月：',
          text:
            '量子神经算子（QuanONet）成果作为共同第一作者发表于 Nature Machine Intelligence。',
        },
        {
          title: '2026 年 7 月：',
          text: '神经算子状态-坐标协同演化工作 CoEvol-NO 入选 ICML 2026 Oral。',
        },
        {
          title: '2025 年 9 月：',
          text:
            '受邀出席德国海德堡获奖者论坛（Heidelberg Laureate Forum）。个人主页：wang-ruocheng.github.io',
        },
      ],
    },
    {
      type: 'p',
      text:
        '无论你是天天和费曼图、格点作用量打交道的理论/计算物理人，还是对扩散模型、图网络和神经网络标度律背后的物理直觉充满好奇的 AI 研究者，12 月 19 日的夜晚，带着你的问题来现场——答案往往不在论文的最后一页，而在大家一起把公式写满黑板的那一刻。',
    },
    {
      type: 'p',
      text:
        '活动免费，无需报名，欢迎直接 walk in。希望作报告的同学，请发送邮件至 phyconf@163.com 并附上题目与摘要，主题注明“报告申报 - 姓名”。具体时间、地点与议程以官网和公众号“致远物理咯咯”通知为准。',
    },
    {
      type: 'refs',
      title: '参考资料',
      note: '按正文首次出现顺序编号。正式发表与预印本已分别标注；引用与判断以原文为准。',
      items: [
        {
          id: '01',
          text:
            'Kieran Holland, Andreas Ipp, David I. Müller, Urs Wenger. Machine-Learned Renormalization-Group-Improved Gauge Actions and Classically Perfect Gradient Flows. Physical Review Letters 136(3) (2026). DOI: 10.1103/k41k-2pnc',
        },
        {
          id: '02',
          text:
            'Elia Cellini, Gurtej Kanwar, Satria Widyanto. Learning the real-space renormalisation group via the flow-improved Jarzynski equality. arXiv:2612.06428 (2026，预印本，未经同行评议).',
        },
        {
          id: '03',
          text:
            'J. Vahedi, A. Ustyuzhanin, S. Kettemann. Machine learning the strong disorder renormalization group method for disordered quantum spin chains. Machine Learning: Science and Technology 7, 045052 (2026). DOI: 10.1088/2632-2153/ae88b7',
        },
        {
          id: '04',
          text:
            'Anaclara Alvez, Luca Camagna, Sergio Chibbaro, Cyril Furtlehner, François P. Landes, Gianluca Manzan, Lorenzo Mensi. Neural Renormalization Group Flow for Percolation. arXiv:2608.26764 (2026，预印本，未经同行评议).',
        },
        {
          id: '05',
          text:
            'Adam Rançon, Ulysse Rançon, Tomislav Ivek, Ivan Balog. Dreaming up scale invariance via inverse renormalization group. Physical Review E (2026). DOI: 10.1103/3njc-5tlx',
        },
        {
          id: '06',
          text:
            'Marc Bauer, Renzo Kapust, Jan Martin Pawlowski, Finn Leon Temmen. Super-resolving normalising flows for lattice field theories. SciPost Physics 19(3), 077 (2025). DOI: 10.21468/scipostphys.19.3.077',
        },
        {
          id: '07',
          text:
            'Anna Hasenfratz, Ethan T. Neil, Letizia Parato, Noah Schwartz. Renormalization-guided cascade upscaling for lattice field generation. arXiv:2608.28581 (2026，预印本，未经同行评议).',
        },
        {
          id: '08',
          text:
            'Anna Hasenfratz, Ethan T. Neil, Letizia Parato, Noah Schwartz. Renormalization-guided inverse blocking for lattice field generation: construction and validation. arXiv:2608.28580 (2026，预印本，未经同行评议).',
        },
        {
          id: '09',
          text:
            'Ankur Singha, Elia Cellini, Kim A. Nicoli, Karl Jansen, Stefan Kühn, Shinichi Nakajima. Multilevel Generative Samplers for Investigating Critical Phenomena. ICLR 2025; arXiv:2503.08918.',
        },
        {
          id: '10',
          text:
            'Gabriele Bandini, Giulio Biroli, Patrick Charbonneau, Andrea Gambassi. Overcoming critical slowing down in frustrated spin systems by learned multiscale sampling. arXiv:2608.31114 (2026，预印本，未经同行评议).',
        },
        {
          id: '11',
          text:
            'Kanta Masuki, Yuto Ashida. Generative diffusion model with inverse renormalization group flows. Newton (2026). DOI: 10.1016/j.newton.2026.100741',
        },
        {
          id: '12',
          text:
            'Kanta Masuki, Yuto Ashida. Renormalization Group Flow Matching for Scalable Local Generative Modeling. arXiv:2608.23696 (2026，预印本，未经同行评议).',
        },
        {
          id: '13',
          text:
            'Zichun Hao, Raghav Kansal, Chang Sun, Maria Spiropulu, Abhijith Gandrakota, Jennifer Ngadiuba, Haoyang Li, Zihan Zhao, Javier Duarte. RINO: Renormalization Group Distillation with No Labels. arXiv:2610.15919 (2026，预印本，未经同行评议).',
        },
        {
          id: '14',
          text:
            'Jessica N. Howard, Ro Jefferson, Anindita Maiti, Zohar Ringel. Wilsonian renormalization of neural network Gaussian processes. Machine Learning: Science and Technology 6 (2025). DOI: 10.1088/2632-2153/adc8fc',
        },
      ],
    },
  ],
  tags: ['活动预热', '机器学习', '重整化群', '统计物理', '第三届'],
}

export const ionNews: NewsArticle = {
  slug: '2026-12-11-integrated-ion-laser',
  href: link('pages/news-2026-12-11.html'),
  kind: 'announcement',
  dateISO: '2026-12-11T10:00:00+08:00',
  dateLabel: '2026.12.11',
  dateDisplay: '2026 年 12 月 11 日',
  category: '活动预热',
  kicker: 'THIRD EDITION · RESEARCH NOTES N°04',
  title: '把激光器搬到离子旁边',
  titleLines: ['把激光器搬到', '离子旁边'],
  deck:
    '把占满整张光学平台的稳频激光器搬上芯片，还能跑通量子逻辑门吗？UMass Amherst 魏振宇等人联合 UCSB 首次用片上可见光激光器驱动离子阱单比特门（99.61%）与两比特纠缠（92.35%）。12 月 19 日奇妙夜，深度拆解这项工作。',
  byline: '致远物理咯咯',
  readTime: '约 18 分钟',
  hero: figure(
    'ion-hero',
    1009,
    684,
    [640, 960, 1009],
    '左边是传统桌面光学平台，右边是集成光子芯片，光路被折叠进芯片，离子悬在芯片上方',
    '左边是传统桌面光学平台，右边是集成光子芯片：光路被折叠进芯片，离子悬在芯片上方。画面为示意，不是论文原图。',
    '插画：致远物理咯咯设计组',
    '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
  ),
  lead: [
    '一颗用于计算的离子直径不到一纳米，控制它的稳频激光系统却常常占掉一整间实验室。最近，魏振宇与合作者第一次用芯片上的可见光激光器，在室温离子阱里跑通了单比特逻辑门与两比特纠缠。',
    '提起量子计算机，大多数人脑海里先浮现的，多半是超导线路那盏挂在稀释制冷机里的金色吊灯。真走进一间传统的离子阱实验室，画面却几乎完全反过来：这里不需要极低温冰箱，迎面是一张张沉重的光学平台，十几台激光器、透镜、反射镜、声光调制器和光纤把光路折来折去，角落里还立着一台一米多长、恒温抽真空的超低膨胀玻璃参考腔。',
    '摆开这么大一屋子光学设备，最后只为了隔空操控真空腔里悬在半空、直径不到一纳米的几颗带电锶原子。',
    '几颗离子这样“精养”还行，真要走向成百上千个量子比特，总不能给每一排离子都配一间光学实验室。过去十年，集成光子学一直在替离子阱做减法，把镜片和光路塞进微纳芯片；到了 2026 年 10 月，UMass Amherst 的 Robert Niffenegger 课题组（共同第一作者为 Chris Caron 与**魏振宇**）联合 UCSB 的 Daniel Blumenthal 课题组在 arXiv 发表了一项实验突破 [1]：他们第一次用芯片尺度的集成光子激光器，直接驱动了室温 ⁸⁸Sr⁺ 离子的相干单比特门与两比特纠缠，单比特 Clifford 门平均保真度达到 **99.61% ± 0.03%**，两比特贝尔态保真度达到 **92.35% ± 1.50%**，裸拉姆齐相干时间更是比团队上一版工作翻了十倍以上，达到 **659 ± 9 µs**（自旋回波下延长至 **1.750 ± 0.033 ms**）[1]。',
    '**2026 年 12 月 19 日**，魏振宇将带着这项工作来到第三届咯咯物理奇妙夜做现场分享。',
  ],
  keyFacts: [
    { label: '活动时间', value: '2026.12.19 17:00–24:00' },
    { label: '单比特门', value: '99.61% ± 0.03%' },
    { label: '两比特纠缠', value: '92.35% ± 1.50%' },
    { label: '裸相干时间', value: '659 µs · 回波 1.75 ms' },
  ],
  blocks: [
    {
      type: 'p',
      text:
        '在报告开始之前，我们把几个最核心的问题拆开讲透：离子阱为什么这么“费光”？微波方案的门误差都已经压到 10⁻⁷ 了，为什么还要死磕可见光激光？芯片上的稳频参考腔为什么要绕成几米长的螺旋线圈？实验团队又是怎样把噪声一层层剥掉，让一枚芯片上的激光器第一次够格“写”进量子比特的相位里？',
    },
    {
      type: 'svg',
      name: 'ion-scale',
      title:
        '离子阱十年的尺度缩放：光从米级桌面光路，走进毫米级片上波导、微米级最后一段自由空间，最终与光源一起集成到同一块芯片',
      caption:
        '同一件事，换一个尺度看，就是离子阱量子计算十年的缩放史。点击五个尺度，看光要走的路怎么一步步缩到零。据本文参考文献 [1]–[8] 整理，距离为示意。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'stage',
      value: '米级',
      label: '桌面光学',
      note: '激光器、透镜、一米长的参考腔，光要先走过一整个房间。',
    },
    {
      type: 'h2',
      number: '01',
      en: 'WHY SO MUCH LIGHT',
      id: 'why-light',
      text: '离子阱为什么这么“费光”？以及为什么不全用微波？',
    },
    {
      type: 'p',
      text:
        '把中性锶原子剥掉最外层一颗电子，就得到带正电的锶-88 离子（⁸⁸Sr⁺）。恩绍定理决定了纯静电场在三维空间里造不出稳定的束缚极小值，因此工程上使用保罗阱，给金属电极施加快速翻转的射频交变电压，在径向形成一个随时间旋转的动态马鞍势。当交变频率远高于离子的宏观运动频率时，时间平均后的等效赝势会在三维空间里把离子稳稳托在真空中心。把这种立体电极拍扁做到半导体晶圆上，就是**表面电极离子阱**：离子悬在芯片上方约 50 微米处，下面紧挨着金属电极与介质层。离芯片表面这么近，金属电极表面微观晶粒的电势斑块起伏与吸附分子偶极涨落会制造出远超普通热约翰逊噪声的**反常电场噪声**，不断给离子“加热”，这也是表面电极阱绕不开的退相干来源之一。',
    },
    {
      type: 'p',
      text:
        '尽管要与表面噪声斗智斗勇，离子阱依然是保真度最高的量子计算路线之一。人工微纳加工出来的超导比特，再精密也难免带着器件之间的工艺涨落；而宇宙里的每一颗 ⁸⁸Sr⁺ 天生全同，出厂参数完全一致 [2]。',
    },
    {
      type: 'p',
      text:
        '魏振宇等人使用的，是离子最外层电子的两个内态：基态 5S₁/₂ 记作 |0⟩，长寿命亚稳态 4D₅/₂ 记作 |1⟩ [1][2]。两者之间是一条 **674 nm** 的深红光学电四极跃迁，自然线宽只有 **0.4 Hz** [1][2]。从量子力学能量-时间不确定关系来看，正因为上能级 4D₅/₂ 极难自发辐射跃迁回基态（自然寿命约 0.4 秒），它的超长寿命才换来了 0.4 Hz 的极窄线宽——既能充当原子光钟的频率基准，也能作为非常干净的光学量子比特。',
    },
    {
      type: 'note',
      title: '光学量子比特与线宽：把能级想成一支音叉',
      text:
        '可以把 ⁸⁸Sr⁺ 的 |0⟩ 和 |1⟩ 想成一支音准极高、敲一下能响很久的音叉。它的共振频率落在 674 nm 红光波段（约 445 THz），因此称为“光学量子比特”，不同于超导或部分离子路线使用的微波比特。0.4 Hz 的自然线宽意味着，只要激光频率稍稍偏出千分之一根头发丝的比例，离子就不再响应。',
    },
    {
      type: 'svg',
      name: 'ion-trap',
      title:
        '表面电极离子阱截面：离子悬在芯片上方约 50 微米，光从氮化硅波导经光栅耦合器射出，穿过电极开口照到离子上',
      caption:
        '表面电极阱的截面。拖动离子高度，看光束怎样穿过电极开口、聚焦到 50 微米高空的离子上；开关激光可以查看光路。示意，据 Niffenegger 等（2020）、Mehta 等（2016）重绘，不是论文原图。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'svg',
      name: 'ion-levels',
      title:
        '⁸⁸Sr⁺ 能级结构：|0⟩ 与 |1⟩ 之间是 674 nm 窄线宽钟跃迁，422 nm 蓝紫光负责冷却与荧光读出',
      caption:
        '⁸⁸Sr⁺ 的能级结构。点选 422 nm 冷却/读出、674 nm 钟跃迁或红外回泵，查看每一束光的作用；切换比特状态，看“电子搁置”读出怎样把 |0⟩ 和 |1⟩ 变成亮与暗。能级与波长据 Bruzewicz 等（2019）与 Caron 等（2026）重绘。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '从抓进离子到算出结果，整个流程步步依赖激光。室温抓进来的离子带着热动能，必须先用 422 nm 蓝紫光做多普勒冷却，再靠分辨边带冷却把离子的振动能压进量子谐振子的运动基态——1995 年 Monroe 等人正是借助边带拉曼冷却首次将单个束缚离子冷却到三维零点能。计算前需要通过光泵浦把电子初始化到 |0⟩，同时备好 1033 nm 和 1092 nm 两束红外回泵光，把偶尔泄露进旁路能级的电子踢回主循环；做逻辑门时依靠 674 nm 红光精确旋转电子态；计算结束再用经典的“电子搁置”技术读出结果：用 422 nm 光照射离子，处于基态 |0⟩ 的电子会被反复激发到短寿命的 5P₁/₂ 态，每秒散射海量荧光光子，在相机里亮成一颗光点；而被“搁置”在亚稳态 |1⟩ 的电子对 422 nm 激光完全视而不见，保持漆黑，亮暗之间一眼判出比特的答案 [2]。',
    },
    {
      type: 'p',
      text:
        '说到这里，一个很自然的问题会随之浮现：*既然微波器件既便宜又稳定，牛津大学团队 2025 年用片上微波驱动 ⁴³Ca⁺ 超精细时钟比特，已经把单比特门误差压到 1.5×10⁻⁷、相干时间做到 70 秒了 [3]，为什么还有这么多团队坚持折腾娇气的 674 nm 激光？*',
    },
    {
      type: 'p',
      text:
        '这背后的物理权衡十分清晰。微波波长在厘米量级，一打出去整片芯片上的离子都泡在同一个电磁场里，很难单独“点名”某一颗；同时微波光子动量极小，几乎推不动离子，真要做两比特纠缠往往还要引入强磁场梯度或拉曼激光 [2][3]。相比之下，几百纳米波长的可见光在衍射极限下就能聚焦到微米级光斑，只照亮目标离子而不串扰邻居；可见光子的动量反冲也足够把电子内态与离子运动耦合起来，把冷却、单比特门、双比特纠缠和态读出全部统一起来 [2]。哪怕在更前沿的“光学-亚稳态-基态”（omg）混合编码架构里，把量子信息暂存在不受探测光干扰的亚稳态中，也同样离不开窄线宽光学激光来完成高保真的态转移 [1][2]。',
    },
    {
      type: 'p',
      text:
        '代价也很直白：为了锁定 0.4 Hz 的钟跃迁，传统实验需要把 674 nm 激光锁在一条一米多长、多重真空隔热的超低膨胀（ULE）玻璃法布里-珀罗参考腔上，单这台参考腔就常常占去一半以上的实验体积 [4]。扩展规模时矛盾更加尖锐：大型离子阱的主流蓝图是 QCCD 架构，把芯片划分成多个区域，像流水线一样在存储区与操作区之间来回搬运离子。但芯片能容纳的量子比特数随**面积**增长，边缘留给外部激光射入的光学通道却只随**周长**增长。规模一旦放大，自由空间光路很快就会陷入无处落脚的僵局。',
    },
    {
      type: 'stage',
      value: '8.5 mm',
      label: '片上波导',
      note: '光被刻进氮化硅波导，在芯片内部走完最后几毫米。',
    },
    {
      type: 'h2',
      number: '02',
      en: 'INTO THE CHIP',
      id: 'into-chip',
      text: '把光路刻进芯片：过去十年的接力与最后一块缺口',
    },
    {
      type: 'p',
      text:
        '既然外部自由空间光路既占空间又怕桌面振动，最直接的出路便是把光路直接刻进离子阱芯片内部。',
    },
    {
      type: 'p',
      text:
        '提到光芯片，很多人第一反应是已经非常成熟的硅基光波导，但硅在这里行不通。硅的电子禁带宽度只有约 1.1 eV，波长短于 1100 nm 的光子能量一上来就会被价带电子吸收，因此硅对 674 nm 红光和 422 nm 蓝紫光完全不透明。集成光子离子阱普遍选择了**氮化硅（Si₃N₄）**：它的带隙足够宽，从红外到可见光甚至紫光波段都能低损耗透射，同时完全兼容成熟的 CMOS 半导体制造工艺，无需在片上走效率较低的非线性倍频 [1]。把氮化硅波导埋在电极下方的氧化硅介质层里，激光便能从芯片边缘顺着波导绕行到离子正下方。',
    },
    {
      type: 'p',
      text:
        '光到了离子脚下，怎么拐弯向上精准打中 50 微米高空的单颗离子？答案在于波导末端的**聚焦光栅耦合器**。研究人员在氮化硅波导末端刻出一系列周期性弯曲的纳米级刻槽，就像把一片微缩衍射光栅和凹面聚焦镜直接刻进芯片平面：光沿波导行进到这里时，会按设计好的角度向上穿过电极开口射出芯片表面，同时弯曲光栅还会把出射波前塑造成一个收敛的球面波，在离子悬停的高度把光斑聚焦到 2 µm 左右 [5]。一旦位置由光刻机定死，系统便几乎不再受日常镜架漂移的困扰。',
    },
    {
      type: 'p',
      text:
        '过去十年，这条集成光路的技术链条一块块拼了起来。2016 年，Mehta 等人首次将 674 nm 激光送入表面电极阱内置的氮化硅波导，光在片上行进约 8.5 mm 后经聚焦光栅照亮单个 ⁸⁸Sr⁺，在 7.5–15 µm 外的串扰压低到 10⁻² 至 4×10⁻⁴，单脉冲保真度达到 99% [5]。',
    },
    {
      type: 'p',
      text:
        '2020 年迎来了一次集中突破。魏振宇的导师 Robert Niffenegger 当时在 MIT 林肯实验室领衔发表 *Nature* 工作，通过粘接在芯片边缘的玻璃光纤阵列，把从紫光到红外的**全部必需波长**耦合进同一块表面电极芯片，光电离、冷却、回泵、相干操控与态读出全数走片上波导，显著削弱了外部机械振动对量子相干性的破坏 [6]。同年，苏黎世联邦理工学院的 Mehta 等人用 729 nm 片上波导光驱动低温环境下的两颗 ⁴⁰Ca⁺ 离子，将两比特纠缠态保真度推过 99.3% [7]。',
    },
    {
      type: 'figure',
      image: figure(
        'ion-photo-niff2020',
        1080,
        513,
        [640, 960, 1080],
        '表面电极阱中心扫描电镜图与 1 厘米见方集成光子离子阱芯片封装实物',
        '原图照片：Niffenegger 等（2020）Nature Fig. 1e–f。左为表面电极阱中心的扫描电镜图，可见电极上的方形透光窗口及下方弯曲聚焦光栅（右下角放大图，标尺 10 µm）；右为 1 cm × 1 cm 集成光子离子阱芯片封装实物。',
        '原图：Niffenegger et al., Nature 586, 538 (2020)',
      ),
    },
    {
      type: 'p',
      text:
        '此后几年，片上的关键器件陆续补齐：2023 年，Hogle 等人把压电光机械调制器集成上片，实现了微秒级开关与 99.7% 的单比特门保真度；2024 年，Kwon 等人在室温芯片上借助多模干涉分束器，从单路输入同时独立寻址三颗 ¹⁷¹Yb⁺ 离子；2025 年，Mordini 等人进一步克服了电极开窗暴露出下方介质表面所带来的杂散电荷积聚难题，在集成光子 QCCD 芯片上实现了 200 µs 内跨越 375 µm 的相干离子搬运与双区低串扰操控。',
    },
    {
      type: 'svg',
      name: 'ion-timeline',
      title:
        '2016 到 2026 年集成光子在离子阱上的四次搬家：光上芯片、全波长与两比特门、调制器与多区操控、芯片激光器做门',
      caption:
        '从 2016 到 2026，集成光子技术在离子阱上完成的几次“搬家”。点选年份，看每一步把“光源”往芯片里推进了多少。据文献 [1]、[4]–[7] 及近年相关进展整理。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '到这里，芯片内部已经有了“电线、分路器和开关”，可产生超稳 674 nm 激光的激光器本体与一米长的参考腔，仍然孤零零地留在实验桌上。只要光源本身没有集成化，整个系统就依然甩不掉庞大的桌面光学稳频平台。',
    },
    {
      type: 'stage',
      value: '50 µm',
      label: '最后一段',
      note: '门对激光相位的要求比读出苛刻得多，光源的最后一关就卡在这里。',
    },
    {
      type: 'h2',
      number: '03',
      en: 'FROM LIGHT TO GATES',
      id: 'gate',
      text: '从“照亮”到“做门”：芯片激光器为什么卡了这么久？',
    },
    {
      type: 'p',
      text:
        '2026 年早些时候，UCSB 的 Blumenthal 组与 UMass Amherst 的 Niffenegger 组（魏振宇同样位列作者之中）已在 *Nature Communications* 发表了第一阶段成果 [4]：他们彻底拿掉了桌面 ULE 参考腔，利用单片硅基氮化硅布里渊激光器锁定在片上 3 米线圈谐振腔上，驱动了室温 ⁸⁸Sr⁺ 离子的**态制备与测量（SPAM）**以及窄线宽光钟跃迁探测，实现了 99.6% 的 SPAM 保真度、1.5 kHz 的光谱线宽与 20 ms 下 8.8×10⁻¹³ 的频率稳定度 [4]。',
    },
    {
      type: 'p',
      text:
        '但那项工作留下了一个清晰的技术分水岭：当时测得的量子比特裸相干时间只有 **60 µs** [4]。',
    },
    {
      type: 'figure',
      image: figure(
        'ion-photo-chips-coin',
        1100,
        201,
        [640, 960, 1100],
        '与 1 美分硬币同框的三块芯片：片上布里渊激光器、螺旋线圈谐振腔与表面电极离子阱',
        '原图照片：Chauhan 等（2026）Nature Communications Fig. 1c。与 1 美分硬币（标尺 1 cm）同框的三块独立芯片实物：从左至右依次为片上布里渊激光器芯片（UCSB）、螺旋线圈谐振腔芯片（UCSB）与表面电极离子阱芯片（UMass Amherst）。',
        '原图：Chauhan et al., Nat. Commun. 17, 3982 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '为什么 99.6% 的读出都能完成，却迟迟跨不过量子逻辑门这一关？区别在于“读状态”与“做相干演化”对激光噪声的敏感程度完全不在一个量级。做 SPAM 或光谱扫描时，激光频率只要落在共振窗口附近、信噪比足够，便能分辨亮态和暗态；而执行量子逻辑门，是让 |0⟩ 和 |1⟩ 在布洛赫球上完成精确角度的相干旋转，激光的**光场相位**直接决定了旋转轴的方向。假如在几十微秒的脉冲过程中，波峰像一个忽快忽慢的节拍器随机抖动（即**激光相位噪声**），旋转轴就会在演化中途持续漂移，逻辑门保真度随之暴跌。',
    },
    {
      type: 'p',
      text:
        '魏振宇等人这篇新论文的摘要开门见山地指出了这道门槛：',
    },
    {
      type: 'quote',
      label: '论文原句',
      original:
        'coherent qubit gates impose even more stringent requirements on laser phase noise, and their implementation with integrated laser sources has remained an outstanding challenge.',
      text:
        '相干量子门对激光相位噪声提出了更苛刻的要求；用集成激光源实现这类门，一直是一个悬而未决的挑战。',
      cite: 'Caron, Wei et al., arXiv:2609.07708 (2026)',
    },
    {
      type: 'p',
      text:
        '到了两比特纠缠门，相位稳定性更是牵一发而动全身。离子阱最经典的纠缠门之一是 Sørensen 和 Mølmer 于 2000 年提出的 Mølmer–Sørensen（MS）门。利用**耦合谐振子简正模**的图像就能看清它的巧妙之处：两颗带正电的离子被关在同一个谐振势阱中，库仑斥力相当于在它们之间接了一根弹簧，系统因此拥有两个轴向简正振动模式——两颗离子同向摆动的质心模，以及一左一右反向伸缩的**拉伸模**。',
    },
    {
      type: 'p',
      text:
        '实验团队专门选用**拉伸模**充当两颗离子的量子总线。芯片表面电极产生的远场杂散电场噪声在空间上较为均匀，会朝同一方向同时推动两颗离子，从而剧烈加热质心模；而反向运动的拉伸模只对两颗离子间的电场梯度敏感，天然对均匀电场噪声免疫。论文实测该拉伸模的加热率低至每毫秒 0.024 个声子，在整个 104 µs 的门操作期间额外增加的热激发不到 0.01 个声子 [1]。',
    },
    {
      type: 'p',
      text:
        '门操作期间，两束频率对称偏离红、蓝边带 ±δ（本实验中 δ = 9.65 kHz）的双色激光同时照射两颗离子，产生一个依赖于双离子自旋态的光力，驱动它们在运动相空间里以周期 T = 2π/δ（约 104 µs）画出一个闭合圆环并精确回到原点 [1]。圆环围出的相空间几何面积直接转化为自旋相关的几何相位，将原本独立的 |00⟩ 态送进最大纠缠的贝尔态，而且在一阶近似下对离子的初始热运动不敏感。然而，这一切都建立在“圆环能精准闭合”的前提上：一旦激光相位在这 104 µs 内发生明显抖动，相空间轨迹就会错位而无法闭合，残留的自旋-运动耦合会直接拉低贝尔态保真度。',
    },
    {
      type: 'svg',
      name: 'ion-ms',
      title:
        'Mølmer–Sørensen 门：双色光驱动共享拉伸声子模，在相空间画出闭合圆环；相位噪声使轨迹无法闭环',
      caption:
        '把“动”变成“纠缠”。拖动失谐 δ 改变门时间，再拖动相位噪声，看相空间圆环怎样合不拢；闭环误差由示意轨迹实时计算，不是论文数据。论文实测门时间 104 µs，未修正的贝尔态保真度 92.35% ± 1.50%。据 Caron 等（2026）重绘。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'note',
      title: '拉姆齐、自旋回波与动力学解耦：实验物理的“噪声听诊器”',
      text:
        '**裸拉姆齐（Ramsey）相干时间**是把比特置于叠加态后静待演化再读出，对所有慢漂移与快抖动全盘敏感；**自旋回波（Spin Echo）**在等待正中插入一个翻转 π 脉冲，让前后两半程的缓慢恒定频偏相互抵消，用以检验消去慢漂移后相干时间能恢复多少；若再继续加密**动力学解耦（UDD）**脉冲仍无法延长相干时间，就意味着遇到了连回波也无法抑制的高频本征相位噪声。',
    },
    {
      type: 'stage',
      value: '芯片级',
      label: '光源上芯片',
      note: '稳频激光器从光学平台搬下来，变成 CMOS 兼容的芯片组件。',
    },
    {
      type: 'h2',
      number: '04',
      en: 'THREE CHIPS',
      id: 'chips',
      text: '从 60 µs 到 659 µs：三块芯片如何跑通量子逻辑门？',
    },
    {
      type: 'paper',
      title:
        'Trapped Ion Qubit Gates and Entanglement Driven by an Integrated Photonic Laser',
      authors:
        'Chris Caron, Zhenyu Wei, Andrei Isichenko, David Heim, Meiting Song, Nitesh Chauhan, Nick Montifiore, Kaikai Liu, Josiah Dill, Daniel J. Blumenthal, Robert J. Niffenegger',
      meta: 'arXiv:2609.07708 · 2026-10-05',
      href: 'https://arxiv.org/abs/2609.07708',
    },
    {
      type: 'p',
      text:
        '这项研究由美国东西海岸两个课题组联合完成：UCSB 的 Blumenthal 组基于超低损耗氮化硅平台研制了**片上布里渊激光器芯片**和**片上螺旋线圈谐振腔芯片**；UMass Amherst 的 Niffenegger 组——共同第一作者 Chris Caron 与魏振宇——负责设计、制备并封装**室温表面电极离子阱芯片**，并完成全套量子比特操控实验与数据分析 [1]。当前实验中的三块芯片仍然各自独立，通过光纤与自由空间互联，但三者共享同一套 CMOS 兼容的氮化硅工艺平台，为后续单片集成打下了接口基础 [1]。',
    },
    {
      type: 'p',
      text:
        '这套片上光源之所以能把线宽压进几百赫兹，靠的是两个关键的物理设计：**受激布里渊散射**与**米级螺旋参考腔**。',
    },
    {
      type: 'p',
      text:
        '首先是**受激布里渊散射（SBS）**。在氮化硅波导中，泵浦光子与介质内部 GHz 频率的声学声子发生耦合，激发出一束频率略微下移的斯托克斯激光。由于声子寿命决定了布里渊增益带宽极窄，这一声光非线性过程相当于一道天然的窄带高频滤波器，能把泵浦光原本携带的高频相位噪声过滤掉一大半，输出本征线宽极窄的 674 nm 红光 [1][4]。',
    },
    {
      type: 'p',
      text:
        '其次是把参考腔绕成几米长螺旋线圈背后的统计物理逻辑。芯片上为什么不直接用直径百微米的高 Q 微环？根源在于**热折射噪声（TRN）** [8]。桌面真空腔里光在真空中传播，不存在介质热涨落；而一旦进入固态芯片，有限模体积 V 内的局部温度涨落 ⟨ΔT²⟩ ∝ k_B T² / (C_V V) 无法回避，温度起伏带动材料折射率起伏，直接转化为谐振频率抖动。把波导做长并盘绕进芯片、用更大的有效模体积去平均热涨落，正是室温片上稳频腔压低热噪声地板的核心策略 [4][8]。',
    },
    {
      type: 'p',
      text:
        '有了这把芯片尺度的频率标尺，接下来就是用经典的 **Pound–Drever–Hall（PDH）**技术把激光钉上去：先给激光加上微弱的相位调制边带，当载波频率正好落在螺旋腔共振谷底时，反射回来的上下边带对称抵消、误差信号为零；一旦激光频率向左或向右漂出共振峰，反射相位就会打破对称并立刻产生带正负号的误差电压，反馈回路据此把激光频率死死拉回共振中心。经过 PDH 锁定后，独立光学频率鉴频器（OFD）测得这束片上激光的反向积分线宽已压至 **580 Hz** [1]。',
    },
    {
      type: 'figure',
      image: figure(
        'ion-paper-fig1',
        1120,
        581,
        [640, 960, 1120],
        '片上布里渊激光器、螺旋线圈谐振腔与表面电极离子阱的实物与链路图，以及相干时间从 60 微秒到 659 微秒的跨越',
        '论文原图：Caron、Wei 等（2026）Fig. 1。上方为片上布里渊激光器、螺旋线圈谐振腔与表面电极离子阱（上方可见两颗发光的 ⁸⁸Sr⁺ 离子）实物与链路；下方对比了前作（T₂* = 60 µs，仅做 SPAM）与本文（T₂* = 659 µs，实现 99.61% 单比特门与 92.35% 两比特纠缠）的跨越。',
        '原图：Caron, Wei et al., arXiv:2609.07708 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '然而激光线宽虽好，三块芯片刚连起来时，离子端测到的裸拉姆齐相干时间却只有 143 µs。从 143 µs 一路撬动到 659 µs，实验团队像排查精密电路故障一样，把链路上隐藏的几股技术噪声逐一按住 [1]。',
    },
    {
      type: 'p',
      text:
        '第一步是稳住输入偏振与传输光纤。进入线圈谐振腔的激光偏振一旦晃动，耦合进波导的光功率就会起伏，引发局部热漂并带偏共振频率；团队改用保偏（PM）光纤阵列对线圈进行封装，将偏振牢牢锁住。同时，针对激光器通往离子阱芯片的传输光纤会随环境微振动产生光程伸缩，系统叠加了主动光纤噪声抵消，实时压平路径引入的相位噪声。',
    },
    {
      type: 'p',
      text:
        '整套实验设计里最见功力的突破，则是**市电磁场软件前馈**与**贝叶斯自适应读出**的结合——它们联手把原子时钟校准周期压缩了整整 **30 倍** [1]。',
    },
    {
      type: 'p',
      text:
        '实验室里的 60 Hz 交流市电会在 6.34 G 的静磁场上叠加一个大约 1.24 ± 0.05 毫高斯的交变磁场，使锶离子的塞曼能级以 60 Hz 来回摆动。传统的应对方式是等待市电过零点再触发实验，虽然避开了磁场漂移，却强迫整个校准周期拖慢到 **16.9 ms**；而室温下的片上螺旋线圈本就在缓慢热漂，每 16.9 ms 才校一次频，激光频率早已甩在后面。为此，魏振宇等人同时运行两路软件时钟反馈环路，故意让采样脉冲错开半个市电周期做差分测量——这样正好消去激光自身的共模慢漂移，把纯正的 60 Hz 磁场波动剥离出来，再结合不同磁灵敏度跃迁（Δm = 0, 1, 2）的联合正弦拟合标定出精确幅值与相位，随后直接把实时频移补偿前馈写进声光调制器（AOM）的驱动频率里，彻底摆脱了等待市电触发的束缚 [1]。',
    },
    {
      type: 'p',
      text:
        '另一方面，要想把校准频率提上来，每次荧光读出耗费的时间也必须砍掉。传统固定阈值探测每次都要等待 1.44 ms 计数；他们改用**贝叶斯推断自适应读出**，每 20 µs 实时累计一次到达的光子数并更新亮态或暗态的后验概率，一旦置信度达标立即停止探测。这种时间分辨的探测方案不仅顺带揪出了测量途中亚稳态自发辐射回基态的“漏网”事件（论文在 2,017 次暗态测试中精准标记出 2 次自发衰变），还将亮态和暗态的平均探测时间分别缩至 **150 µs** 和 **255 µs**（提速 9.6 倍和 5.6 倍），同时保持了 **99.71% ± 0.08%** 的总体 SPAM 保真度。两项手段叠加，时钟校准周期从 16.9 ms 骤降至 **0.56 ms**，高频紧锁线圈热漂移 [1]。',
    },
    {
      type: 'figure',
      image: figure(
        'ion-paper-fig3',
        1120,
        281,
        [640, 960, 1120],
        '643 赫兹窄线宽离子光谱、裸拉姆齐与自旋回波相干衰减曲线、动力学解耦脉冲数扫描',
        '论文原图：Caron、Wei 等（2026）Fig. 3。a 为 643 ± 104 Hz 窄线宽离子光谱；b 为裸拉姆齐（Δm = 0 达 659 µs，|Δm| = 1 为 629 µs）与自旋回波（1750 µs）相干衰减实测曲线；c 为 UDD 动力学解耦脉冲数扫描，显示相干时间不再增长，锁定高频激光相位噪声瓶颈。',
        '原图：Caron, Wei et al., arXiv:2609.07708 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '四组噪声抑制配置依次叠加后（见 Fig. 2c），裸拉姆齐相干时间从 143 µs 跃升至 **659 ± 9 µs**，较此前 60 µs 的记录提升了十倍以上；利用 1.3 ms 长脉冲连续扫描数分钟得到的离子光谱线宽为 **643 ± 104 Hz**，已经非常接近 580 Hz 的激光本征极限 [1]。',
    },
    {
      type: 'p',
      text:
        '紧接着的三步对比测试，把残余退相干的物理来源拆解得一清二楚：首先比较磁灵敏度相差两倍以上的两条塞曼跃迁（Δm = 0 为 659 ± 9 µs，|Δm| = 1 为 629 ± 14 µs），两者相差无几，说明磁场噪声已不再是主要限制；随后在中间插入一个自旋回波 π 脉冲，相干时间延长到 **1.750 ± 0.033 ms**，表明裸拉姆齐衰减主要源自相邻次实验间残留的慢频率失谐；最后在回波中进一步叠加 2 至 5 个 UDD 动力学解耦脉冲，相干时间不再增长，从而锁定了最终天花板——连自旋回波也无法抵消的高频激光相位噪声 [1]。',
    },
    {
      type: 'p',
      text:
        '相干时间拉长十倍之后，这束片上激光终于具备了驱动单比特与两比特量子逻辑门的条件。',
    },
    {
      type: 'figure',
      image: figure(
        'ion-paper-fig5',
        1120,
        292,
        [640, 960, 1120],
        '两比特 Mølmer–Sørensen 门的布居演化与门后奇偶振荡实测结果，贝尔态保真度 92.35%',
        '论文原图：Caron、Wei 等（2026）Fig. 5。a 为两比特 Mølmer–Sørensen 门在 104 µs 处的布居演化实测曲线；b 为门后奇偶振荡实测结果，给出未做 SPAM 修正的贝尔态保真度 92.35% ± 1.50%。',
        '原图：Caron, Wei et al., arXiv:2609.07708 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '单比特门采用了标准且严苛的**随机基准测试（Randomized Benchmarking）**：随机抽取深度最高达 50 层的 Clifford 门序列，在每个深度重复测量 1,000 次，再通过拟合序列成功概率的指数衰减曲线 F(d) = α(1 - 2ε)^d + 0.5，将与 SPAM 无关的每个门平均错误率 ε 干净地剥离出来 [1]。实验测得每个 Clifford 门的平均保真度达到 **99.61% ± 0.03%**；更进一步分析拉比振荡衰减发现，当前限制单比特门精度的并非片上激光相干性，而是离子冷却后残留的微弱热激发（拉伸模平均声子数 n̄ = 0.04），证明该激光器的相干性对于单比特逻辑门已经足够充裕 [1]。',
    },
    {
      type: 'p',
      text:
        '两比特纠缠门则运行了 104 µs 的 Mølmer–Sørensen 门，在**未做任何 SPAM 修正**的情况下，测得两比特贝尔态保真度为 **92.35% ± 1.50%**。团队还连续演进了约六个 MS 门周期（持续 600 µs），依然保留了超过 75% 的状态对比度，拟合得到的指数相干衰减时间（1.69 ms，长扫描约 2.1 ms）与 1.750 ms 的自旋回波时间高度一致，印证了两比特门正受限于自旋回波也无法消除的激光快相位噪声。据此估算，只要将相干时间再提高五倍，贝尔态保真度便有望跨入 **99%** 门槛 [1]。',
    },
    {
      type: 'quote',
      label: '论文原句',
      original:
        'These results demonstrate, for the first time, that integrated visible-wavelength narrow-linewidth photonic lasers can meet the phase-noise requirements for coherent quantum logic with trapped ion optical qubits.',
      text:
        '这些结果第一次证明：集成可见光窄线宽光子激光器，可以满足离子阱光学量子比特相干量子逻辑的相位噪声要求。',
      cite: 'Caron, Wei et al., arXiv:2609.07708 (2026)',
    },
    {
      type: 'stage',
      value: '0',
      label: '单片集成',
      note: '激光器、调制器、波导与离子阱，最终长在同一块芯片上。',
    },
    {
      type: 'h2',
      number: '05',
      en: 'TOWARD MONOLITHIC',
      id: 'monolithic',
      text: '走向单片集成：从三块芯片到一块，还差什么？',
    },
    {
      type: 'p',
      text:
        '从“三块分立芯片”走向真正的单片集成离子阱处理器，接下来的工程路线非常清晰。',
    },
    {
      type: 'p',
      text:
        '第一条线是把两比特门保真度从 92.35% 推向 99% 以上 [1]。突破口依然在片上线圈谐振腔：只要继续压低可见光波段的氮化硅传输损耗、采用优化耦合设计把共振峰做得更尖锐、消光比做得更高，PDH 锁频就能更强力地压制高频激光相位噪声；同时引入低热光系数材料或片上双模式测温方案，能够大幅缓解线圈随温度慢漂带来的锁定负荷。',
    },
    {
      type: 'p',
      text:
        '第二条线则是把依然靠光纤连接的所有光学元件收拢到同一块衬底上。目前调控脉冲频率与相位的调制器尚未上片——传统高速电光材料薄膜铌酸锂（TFLN）与氮化硅、离子阱工艺的兼容难度较高，作者更看好与 CMOS 工艺匹配、已在可见光波段展现出极低残余幅度调制的锆钛酸铅（PZT）压电相位调制器。再配合半导体激光增益芯片的混合或异质集成，激光器、调制器、波导、光栅与离子阱最终将共处同一块芯片。这不仅能顺理成章省去如今为了抵抗光纤扰动而架设的主动光纤噪声抵消与保偏封装，还能在片上直接实现激光功率的分配与放大，在离子附近提供更高光强，把量子逻辑门的耗时压得更短，从而赶在退相干积累前并行完成多区门操作 [1]。',
    },
    {
      type: 'svg',
      name: 'ion-roadmap',
      title:
        '从三块芯片光纤相连，到混合集成加上调制器，再到单片集成：离子阱光学系统的三步路线',
      caption:
        '从现在“三块芯片、光纤相连”，到“混合集成、加上调制器”，再到“单片集成”。点选阶段查看每一代多出了什么、还缺什么；路线据 Caron 等（2026）整理，时间表为示意，不是论文承诺。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '92.35% 的两比特门距离容错量子计算还有一段距离，99.61% 的单比特门也并不去和微波路线的 1.5×10⁻⁷ 纪录正面硬碰 [3]。这项工作的真正分量，在于第一次证明了离子阱光学系统里最难小型化的窄线宽稳频光源，完全可以在 CMOS 兼容的氮化硅平台上做到芯片尺度并支撑起相干量子逻辑。',
    },
    {
      type: 'p',
      text:
        '把视野再放大一些，精密光学的芯片化也正在辐射整个原子与量子传感领域：2025 年，MIT 林肯实验室已经用片上螺旋腔激光器探测 ⁸⁸Sr⁺ 光钟，取得了 3.9×10⁻¹⁴/√τ 的短期稳定度；同年，UCSB 合作团队凭借精细设计的欧拉弯曲（有效弯曲半径仅 1 mm、波导间距压至 20 µm），在 21 mm × 21 mm 的芯片面积里盘出了 **17 米长**的氮化硅线圈谐振腔，实现 11.2 MHz 的自由光谱程和 **2.49 亿的本征品质因子**，一举把激光频率噪声压到热折射噪声极限 [8]。曾经非得锁在重型隔振桌上的精密激光器，正在加速演变为可流片、可集成的标准光子组件。',
    },
    {
      type: 'figure',
      image: figure(
        'ion-photo-17m-coil',
        584,
        697,
        [480, 584],
        '盘绕在 21 毫米见方芯片上的 17 米长氮化硅螺旋线圈谐振腔实物',
        '原图照片：Liu 等（2025）CLEO Fig. 1a。盘绕在 21 mm × 21 mm 芯片上的 17 米长氮化硅螺旋线圈谐振腔实物（标尺 1 cm），本征品质因子达到 2.49 亿。',
        '原图：Liu et al., CLEO 2025',
      ),
    },
    {
      type: 'h2',
      number: '06',
      en: 'SEE YOU THERE',
      id: 'outro',
      text: '12 月 19 日，奇妙夜现场见',
    },
    {
      type: 'p',
      text: '**2026 年 12 月 19 日（周六）**，第三届咯咯物理奇妙夜。',
    },
    {
      type: 'p',
      text:
        '魏振宇将带着这项工作来到现场，系统梳理这束 674 nm 芯片激光是如何一步步稳住相位、跨过 659 µs 门槛并驱动单比特门与两比特纠缠的，也会聊聊工程联调中最真实的困难与单片集成的下一步。',
    },
    {
      type: 'p',
      text:
        '如果你对离子阱、集成光子芯片，或是精密激光稳频背后的实验巧思感兴趣，欢迎带着问题来现场交流——比如两比特门冲向 99% 的核心工艺瓶颈在哪里，或是单片合体后片上热耗散该如何与真空中的离子共处。',
    },
    {
      type: 'p',
      text:
        '**活动时间 17:00–24:00，地点为致远学院 204 ClassIn 全球教室；完整议程以组委会后续通知为准。** 12 月 19 日，奇妙夜现场见。',
    },
    {
      type: 'speaker',
      name: '魏振宇',
      pinyin: 'Zhenyu Wei',
      affiliation: 'UMass Amherst 物理系 · 博士生',
      bio:
        'UMass Amherst Robert Niffenegger 课题组，研究离子阱与集成光子量子计算。本文共同第一作者（与 Chris Caron 并列），与合作者共同设计、制备并封装离子阱表面电极芯片，完成量子比特实验、数据分析与论文撰写。',
      tags: ['离子阱', '集成光子学', '光学量子比特', '量子门'],
      links: [
        {
          label: 'UMass 成员页',
          href: 'https://www.umass.edu/physics/about/directory/zhenyu-wei',
        },
        {
          label: '课题组主页',
          href: 'https://websites.umass.edu/rniffenegger/about/',
        },
      ],
    },
    {
      type: 'refs',
      title: '参考资料',
      note: '按正文首次出现顺序编号。',
      items: [
        {
          id: '1',
          text:
            'C. Caron, Z. Wei, A. Isichenko, ... D. J. Blumenthal, R. J. Niffenegger. Trapped Ion Qubit Gates and Entanglement Driven by an Integrated Photonic Laser. arXiv:2609.07708 (2026).',
        },
        {
          id: '2',
          text:
            'C. D. Bruzewicz, J. Chiaverini, R. McConnell, J. M. Sage. Trapped-ion quantum computing: Progress and challenges. Applied Physics Reviews 6, 021314 (2019).',
        },
        {
          id: '3',
          text:
            'M. C. Smith, et al. Single-Qubit Gates with Errors at the 10⁻⁷ Level. Physical Review Letters 134, 230601 (2025).',
        },
        {
          id: '4',
          text:
            'N. Chauhan, C. Caron, ... R. J. Niffenegger, D. J. Blumenthal. Chip scale coil stabilized Brillouin laser driving a room temperature trapped ion qubit. Nature Communications 17, 3982 (2026). DOI: 10.1038/s41467-026-69948-2.',
        },
        {
          id: '5',
          text:
            'K. K. Mehta, et al. Integrated optical addressing of an ion qubit. Nature Nanotechnology 11, 1066–1069 (2016).',
        },
        {
          id: '6',
          text:
            'R. J. Niffenegger, et al. Integrated multi-wavelength control of an ion qubit. Nature 586, 538–542 (2020).',
        },
        {
          id: '7',
          text:
            'K. K. Mehta, et al. Integrated optical multi-ion quantum logic. Nature 586, 533–537 (2020).',
        },
        {
          id: '8',
          text:
            'K. Liu, et al. Photonic integrated silicon nitride 17-meter-long 250-million-Q coil waveguide resonator. CLEO 2025, paper SS192_1.',
        },
      ],
    },
  ],
  tags: ['活动预热', '离子阱', '集成光子学', '量子计算', '第三届'],
}

export const picNews: NewsArticle = {
  slug: '2026-12-12-lithography-free-photonics',
  href: link('pages/news-2026-12-12.html'),
  kind: 'announcement',
  dateISO: '2026-12-12T10:00:00+08:00',
  dateLabel: '2026.12.12',
  dateDisplay: '2026 年 12 月 12 日',
  category: '活动预热',
  kicker: 'THIRD EDITION · RESEARCH NOTES N°05',
  title: '不用光刻机，用光“画”出光子芯片',
  titleLines: ['不用光刻机，', '用光“画”出光子芯片'],
  deck:
    '把光子芯片的微纳波导迷宫，变成投影仪打在平板上的一帧绿光。康奈尔大学赵奕祺与合作者在一块无光刻薄膜铌酸锂平板上实现原位逆向设计，单块芯片 1.5 秒切换六种光学功能。12 月 19 日奇妙夜，深度拆解这项工作。',
  byline: '致远物理咯咯',
  readTime: '约 19 分钟',
  hero: figure(
    'pic-hero',
    993,
    668,
    [640, 960, 993],
    '左侧是传统光刻逆向设计刻死的微纳结构，右侧是无光刻薄膜铌酸锂可编程平板，上方 DMD 投影绿光实时改写折射率',
    '左图是传统光刻逆向设计刻死的离散微纳结构，右图是无光刻二维可编程薄膜铌酸锂平板，上方投影绿光实时改写折射率分布。画面为示意，不是论文原图。',
    '插画：致远物理咯咯设计组',
    '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
  ),
  lead: [
    '在电子世界里，一块 FPGA 写几行代码就能反复改头换面；在集成光子学里，绝大多数芯片却还停留在“刻死”的时代。最近，赵奕祺与合作者在一块没有刻出任何波导结构的薄膜铌酸锂平板上，用投影仪的绿光直接“画”出了六种截然不同的光学器件。',
    '电子芯片早就有了 FPGA——现场可编程门阵列。同一颗硅芯片从晶圆厂下来之后，工程师不用重新流片，改一版配置就能把它变成通信基带、图像处理器，或是神经网络加速器。走进光子芯片的世界，画风却完全是另一回事。一颗芯片想要当波分复用器，就得在洁净室里按波分复用器的版图把硅或铌酸锂刻成固定形状；想要改做模式解复用器或者光学矩阵乘法器，哪怕材料还是同一种材料，也只能重头画版图、做电子束曝光、干法刻蚀、退火封装，从仿真到拿到可测器件动辄耗上几天甚至几周。光路一旦刻进晶体里，它的命运就定格了。',
    '如果光子芯片也能像画板一样擦了重写呢？',
    '2026 年 10 月，康奈尔大学应用与工程物理学院 Peter L. McMahon 课题组在 arXiv 发表了一项实验工作：*Lithography-free in situ photonic inverse design*，共同第一作者兼共同通讯作者是 2023 年本科毕业于上海交通大学、现于康奈尔大学攻读博士学位的**赵奕祺**（与 Martin M. Stein 并列第一）[1]。他们干脆不在芯片上刻任何固定波导，只做了一块约 1 厘米见方的平摊式多层薄膜铌酸锂平板，再把一台数字微镜投影仪架在芯片正上方。需要什么光学器件，就往平板表面投影一幅特定的绿光图案——芯片内部的折射率分布会随之改写；更重要的是，整个优化过程不再只是躲在计算机里盲算，而是让真实芯片亲自上场跑前向传播，在 **10 到 20 分钟**内直接于实验室桌面完成逆向设计，此后只要花 **1.5 秒**换一帧投影画面，同一块芯片就能在不同功能之间自由切换 [1]。',
    '**2026 年 12 月 19 日**，赵奕祺将带着这项工作来到第三届咯咯物理奇妙夜做现场分享。',
  ],
  keyFacts: [
    { label: '活动时间', value: '2026.12.19 17:00–24:00' },
    { label: '可编程像素', value: '约 10⁴ 个 · 9 µm 节距' },
    { label: '功能切换', value: '1.5 s / 帧' },
    { label: '同台演示', value: '6 类光学功能' },
  ],
  blocks: [
    {
      type: 'p',
      text:
        '在报告开始之前，我们把几个最核心的问题拆开讲透：过去十年的光子逆向设计为什么那么强，却又始终绕不开“刻死”与“仿真-现实鸿沟”两道墙？一块完全没有光刻结构的平板，怎么仅靠一束绿光就“拧动”内部折射率？把真实芯片直接塞进梯度下降循环里训练，到底是怎么跑通的？在同一块芯片上同时驯服空间模式、宽带平坦度与双波长分束，距离真正的通用“光 FPGA”还有多远？',
    },
    {
      type: 'stage',
      value: '旧范式',
      label: '先算后刻',
      note: '先在电脑里算几小时，再进超净间刻几天；一旦流片翻车，从头再来。',
    },
    {
      type: 'h2',
      number: '01',
      en: 'TWO WALLS',
      id: 'two-walls',
      text: '光子逆向设计的两道墙：刻死的结构，与逃不开的“仿真-现实鸿沟”',
    },
    {
      type: 'p',
      text:
        '要看清这项工作的突破口，先得理解传统光子器件的设计逻辑。',
    },
    {
      type: 'p',
      text:
        '过去几十年，集成光子芯片里的基本元件几乎全靠人工推导和几何直觉搭建：直波导负责传光，弯曲波导靠大半径减少弯曲损耗，马赫–曾德尔干涉仪（MZI）靠两条臂的相位差做开关，微环谐振腔靠圆周驻波挑出特定波长。这套积木体系清晰可靠，代价是体积偏大、功能受限，而且很多时候受制于人类经验的窄框框，未必能摸到电磁场在微纳尺度下的最优解。',
    },
    {
      type: 'p',
      text:
        '转折点出现在本世纪一零年代前后兴起的**光子逆向设计**。与其让设计师手画圆弧和 Y 形分叉，不如反过来写下目标：我只要左端口进来的 1310 nm 光从右上口出去，1550 nm 光从右下口出去，中间这片巴掌大的芯片区域究竟长成什么形状，全部交给计算机优化。2015 年，斯坦福大学 Piggott 等人用这套算法在仅 **2.8 µm × 2.8 µm** 的硅芯片面积里，“长”出了一块形状酷似抽象版画的紧凑型波分复用器，把传统需要几十上百微米的分波器件缩到几微米见方 [2]。到了 2018 年，Molesky 等人在 *Nature Photonics* 发表综述时，计算机“盲盒”里掏出来的像素迷宫、拓扑优化非直观几何体已经成为纳米光子学最活跃的工具箱之一 [3]。',
    },
    {
      type: 'note',
      title: '什么叫“逆向设计”？把光学设计倒过来做',
      text:
        '正向设计是“先猜结构，再算结果”：画好一个波导或微环，解一遍麦克斯韦方程组看光怎么走，不满意就手动改尺寸再算。逆向设计把顺序倒过来：先把输入光场和目标输出定义成一个损失函数，再利用电磁场互易性与**伴随法**，一次正演加一次伴随反演，就能算出设计区里成千上万个像素点该朝哪边改折射率——就像同时给整个空间做梯度下降，让计算机自己“雕”出人类画不出来的最优几何形状 [3]。',
    },
    {
      type: 'p',
      text:
        '听起来很美，但真正把逆向设计往大系统里推时，两道现实高墙很快横在了面前。',
    },
    {
      type: 'p',
      text:
        '第一道墙是**物理蚀刻的不可逆与慢迭代**。计算机算出一版绝妙的几何图案或许只需要几小时，可接下来必须转成掩模版图、上电子束光刻机、干法刻蚀，把硅或铌酸锂生生挖出坑槽。哪怕不计排队等待机时的损耗，单轮流片加表征往往也要几天甚至数周。而且器件一旦刻出来就成了既成事实：今天为了某两个波长刻的迷宫，明天换一个端口数或换一个任务就彻底报废，只能重走一遍光刻流片。',
    },
    {
      type: 'p',
      text:
        '第二道墙更隐蔽，却几乎是所有实验组都头疼的**仿真-现实鸿沟（simulation–reality gap）**。电脑里求解麦克斯韦方程组时，折射率是精确到小数点后几位的理想数字，侧壁是绝对垂直的直角，激光入射角度和芯片温度也恒定不变；然而真实晶圆的薄膜厚度会有纳米级起伏，刻蚀侧壁会倾角偏斜，边角会被圆滑，材料内部还可能藏着未知的应力双折射。对于传统手工大尺寸波导，这些几纳米的误差或许无关痛痒；可逆向设计恰恰最擅长利用高折射率对比度与亚波长干涉来压缩尺寸，结构越紧凑、功能越复杂，它对制造微瑕就越敏感，实测性能常常比仿真打上一个大折扣 [1][3]。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig1-workflow',
        1120,
        964,
        [640, 960, 1120],
        '传统光子逆向设计与原位逆向设计的流程对比：前者先仿真再反复刻蚀流片，后者用物理实测驱动训练并在数秒内切换图样',
        '论文原图（Zhao et al., 2026, Fig. 1）：传统光子逆向设计（a、c）先仿真再反复刻蚀流片，每一项功能对应一颗固定芯片；原位逆向设计（b、d、e）先做一块二维可编程平板，再用物理前向实测驱动训练，数分钟算完一轮设计，数秒切换投影图样即可复用。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '绕开“刻死”的传统路径，是**可编程光子电路** [4]。这类芯片在出厂时就排好了由几十上百个 MZI 干涉仪或微环组成的标准化网格，每个节点上装了热光移相器或电光调制器。用起来确实能重构，好比给光路搭了立交桥；可它也有自己的天花板：每个基本单元都要占相当大的片上面积，随着输入输出通道数增加，网格单元数呈平方级膨胀，插损、金属电极布线复杂度和热串扰很快就会吃掉大半预算 [4]。',
    },
    {
      type: 'p',
      text:
        '于是自然出现了一个更激进的想法：能不能干脆甩掉分立波导和离散干涉仪网格，直接拿一块连续的“光学画布”，让空间中成千上万个微小区域的折射率自由编程？',
    },
    {
      type: 'p',
      text:
        '早期尝试在激光直写或相变材料（PCM）上已经亮过相，例如通过光热脉冲改写硫系相变薄膜的晶态与非晶态来实现可重写波导。但相变材料擦写速度受限，反复擦写也有寿命门槛，很难塞进需要几百轮微调的梯度下降逆向设计循环里 [1]。想要真正把“自由形态画布”和“梯度优化逆向设计”嫁接在一起，需要一种能快速、平滑、重复上万次改写折射率而不损伤晶格的物理机制。',
    },
    {
      type: 'svg',
      name: 'pic-routes',
      title:
        '集成光子芯片三条技术路线对比：传统光刻逆向设计、MZI 干涉仪网格与二维可编程平板',
      caption:
        '同样要让光子芯片承担多种任务，物理载体决定了灵活度、规模与成本边界。点选三条路线对比各自的代价；切换到 MZI 网格时，拖动通道数看单元数怎样按平方膨胀。示意，致远物理咯咯整理。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'stage',
      value: '10⁴ 像素',
      label: '光控画布',
      note: '700 nm 铌酸锂薄膜 + 6 µm 富硅氮化硅光导层，投影绿光实时改写二维折射率。',
    },
    {
      type: 'h2',
      number: '02',
      en: 'A LIGHT-DRAWN CANVAS',
      id: 'canvas',
      text: '一块不刻波导的芯片：如何用投影仪的绿光“拧动”折射率？',
    },
    {
      type: 'p',
      text:
        '把这台光学画布摊在实验桌上，其实是一块结构相当克制的多层平板。它由下往上叠了五层核心材料：最底下是导电硅衬底，充当公共接地电极；上面是一层 **1 µm** 厚的二氧化硅下包层；中间夹着主角——**700 nm** 厚的 z 切**薄膜铌酸锂（TFLN）**波导芯层；再往上又是一层 **1 µm** 二氧化硅上包层；紧贴着上包层的，是一层 **6 µm** 厚的**富硅氮化硅（SRN）**光导层；最顶面镀了一层只有 **30 nm** 厚的透明氧化铟锡（ITO）电极 [1][5]。',
    },
    {
      type: 'p',
      text:
        '整个波导区域没有任何纳米级刻槽或通道波导，光在 700 nm 铌酸锂平板里只存在一个低损耗的横向磁（TM₀）平板模式，在垂直方向被上下包层牢牢关住，而在水平二维平面 x–z 内则像水面上的波纹一样自由传播与衍射 [1]。',
    },
    {
      type: 'p',
      text:
        '那么，没有刻出波导，光凭什么乖乖拐弯、汇合或分开？秘密全在**光导分压**与**泡克尔斯（Pockels）电光效应**的配合。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig5-device',
        1060,
        799,
        [640, 960, 1060],
        '芯片纵向堆叠截面、等效阻容分压电路模型与厘米尺旁的真实器件照片',
        '论文原图（Zhao et al., 2026, Fig. 5）：芯片纵向堆叠截面（a）、等效阻容分压电路模型（b），以及置于厘米尺旁的真实器件照片（c），表面橙色矩形区域即为 ITO 透明顶电极，可编程区域约 9 mm × 8 mm。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '铌酸锂是光子学里的老牌明星材料，它不仅透光窗口极宽、本征吸收损耗极低，更重要的是具备非常优异的线性电光效应——外加静电场越强，晶体折射率变化越显著 [5]。赵奕祺等人特意选用 **z 切**晶体，让光学模式的主电场和外加偏置电场同时沿着晶体的光轴方向（垂直芯片平面的 y 轴）对齐，以此精准激发铌酸锂里最强的一组电光系数 **r₃₃** [1]。',
    },
    {
      type: 'p',
      text:
        '如果直接给整块芯片加上电压，整片铌酸锂的折射率会齐刷刷一起上升，起不到塑形波前的作用。想要做到“哪里需要折射率高，哪里就局部变高”，团队在铌酸锂上方叠了一层富硅氮化硅（SRN）光导层，并在顶电极 ITO 和硅衬底之间接上一个 **600 V、4 Hz** 的交流电源 [1]。',
    },
    {
      type: 'p',
      text:
        '从电路角度看，整块器件在纵向上可以等效成光导层（电阻 R_pc 与电容 C_pc 并联）串联着波导电容 C_wg 的分压器 [1]。',
    },
    {
      type: 'p',
      text:
        '在没有光照的暗区，富硅氮化硅像一堵高电阻的墙，电阻 R_pc 很大，施加的 600 V 交流电压绝大部分都消耗在了厚达 6 µm 的光导层上，真正分到下方铌酸锂芯层里的电场十分微弱，折射率几乎保持原样。',
    },
    {
      type: 'p',
      text:
        '一旦数字微镜器件（DMD）把一束 525 nm 波长的绿光（峰值光强约 50 mW/cm²）投射到芯片某个像素上，光子能量被光导层吸收，激发出一批自由电子和空穴，使得局部电导率飙升、电阻 R_pc 骤降 [1]。原本扛在光导层上的电压瞬间“掉”了下去，大比例转移并集中跨在下方 700 nm 薄膜铌酸锂芯层两端。强电场顺着晶轴激发泡克尔斯效应，把这一小块区域的铌酸锂有效折射率硬生生抬高，最大可调幅度达到 **Δn = 1.7 × 10⁻³** [1]。',
    },
    {
      type: 'svg',
      name: 'pic-mechanism',
      title:
        '光导分压与泡克尔斯效应：DMD 绿光把局部光导层电阻拉低，让 600 V 偏压转移到下方薄膜铌酸锂芯层',
      caption:
        '一束绿光怎样“拧动”折射率。拖动绿光强度，看光导层电阻下降、电压从 SRN 转移到铌酸锂芯层，局部 Δn 随之抬升；分压关系为示意模型，Δn 上限取论文实测 1.7 × 10⁻³。据 Zhao et al.（2026, Appendix A）重绘。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '千分之几的折射率变化，听起来似乎不大，可它铺在 **9 mm × 8 mm** 的连续平板上——对于波长 1.55 µm 的通信光而言，将近一厘米的传播距离足足跨过数千个光波长。一束光沿着传播方向 z 走过这 9 毫米，即使每个微米只多攒下一丁点儿相位延迟，累积起来的波前扭转也足以把平行光束弯折成透镜、分束器，或者一套错综复杂的模式变换阵 [1]。',
    },
    {
      type: 'p',
      text:
        '这套薄膜铌酸锂加光导层的架构，脱胎于 McMahon 课题组稍早发表在 *Nature Physics* 的研究 [6]。不过在先前那项面向高速机器学习推理的工作里，课题组为了拉高数据吞吐率采用了更高的驱动频率，换来的代价是单次折射率调制幅度偏小；而这一次为了把标准光子逆向设计器件做实，赵奕祺等人专门重新权衡了交流频率与介电击穿边界，将偏压工作点压到 4 Hz、600 V，把有效折射率调幅推到了 **1.7 × 10⁻³**，在芯片表面划分出大约 **10⁴ 个有效可编程像素**（投影像素节距约 9 µm），每切换一次投影画面只需约 **1.5 秒**即可进入稳态 [1]。',
    },
    {
      type: 'p',
      text:
        '不用激光直写头、不用高真空电子束、不用化学显影液——投影仪的画面一变，芯片内部的光路就跟着重排一次。',
    },
    {
      type: 'stage',
      value: '10–20 分钟',
      label: '原位训练',
      note: '真实芯片跑前向，物理 + CNN 数字模型算梯度，把仿真与现实的落差现场抹平。',
    },
    {
      type: 'h2',
      number: '03',
      en: 'PHYSICS-AWARE TRAINING',
      id: 'pat',
      text: '怎么让芯片自己“学会”逆向设计？物理感知训练',
    },
    {
      type: 'p',
      text:
        '有了一块能随时用绿光重写折射率的芯片，是不是把计算机里算好的图案直接投上去就万事大吉了？',
    },
    {
      type: 'p',
      text:
        '实验团队很快发现，如果只靠纯仿真（in silico）算好图样再盲投到芯片上，结果照样会打折扣。原因和所有真实光学系统一样棘手：DMD 投影的绿光本身存在亮度不均与成像畸变；光导层内的电场向四周扩散，会让折射率边界天然带上一层高斯模糊；输入激光耦合进芯片端面时会有微小偏移；更麻烦的是，团队在芯片里还测到了一种来源尚未完全明晰的**静态背景折射率扰动 Δn_bg(x,z)**，它会悄悄扭曲穿过平板的波前，光靠对准参数或端面瑕疵根本解释不清 [1]。',
    },
    {
      type: 'p',
      text:
        '这就像蒙着眼睛调一台精密机床：图纸再完美，只要零件存在一点未知的弹性形变，盲打出来的成品照样会跑偏。',
    },
    {
      type: 'p',
      text:
        '破局的钥匙，是 McMahon 课题组此前在 *Nature* 提出并验证的**物理感知训练（Physics-Aware Training, PAT）** [7]。如果说传统逆向设计是“电脑算一百轮、现实刻一次”，物理感知训练则是把真实芯片直接拉进每一轮迭代的优化循环里。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig10-model',
        1040,
        476,
        [640, 960, 1040],
        '混合数据驱动数字模型：DMD 图像经物理参数与 CNN 校正，叠加静态背景扰动后输入二维光束传播法方程',
        '论文原图（Zhao et al., 2026, Fig. 10）：混合数据驱动数字模型架构。投影到 DMD 的数字图像 I(x,z) 经由物理参数与 CNN 卷积网络局部校正后，叠加实测拟合的静态背景扰动 Δn_bg(x,z)，共同输入二维光束传播法方程计算光场梯度。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '在每一轮优化迭代中，系统严格分成两步接力：前半程的**物理前向传播**完全在光学实验台上真刀真枪地跑。对于一个 N × N 通道的器件任务，先用空间光调制器（SLM）在输入端面把 1550 nm 激光塑形成第 i 个输入模态光场 E_in⁽ⁱ⁾(x)，顺次打入正在显示当前投影图案 I(x,z) 的铌酸锂芯片；另一端的红外相机直接拍下真实世界里芯片吐出来的输出光强分布 I_out⁽ⁱ⁾(x)。所有真实的材料色散、端面不平、光强不均、静态背景畸变，全都在这一束光穿过物理芯片的瞬间被如实结算，没有任何数学近似 [1]。',
    },
    {
      type: 'p',
      text:
        '后半程的**反向梯度更新**再交给计算机。因为真实物理芯片本身无法自动算出“我刚才哪个像素折射率改一点能让目标输出更准”，计算机里需要驻留一个**可微分的数字模型**。团队利用二维近轴光束传播法（BPM）建立起波动演化主干方程，又在前端接了一层卷积神经网络（CNN）去捕捉投影亮度不均与非局部场扩散，再把神秘的静态背景扰动 Δn_bg(x,z) 以及耦合偏移、波矢偏角当成可学习参数。实验前，他们先用 10,000 张随机低频投影图案配对每张 50 个随机输入光场，在设备上连续采集了 **500,000 组真实输入输出样本**（耗费约 **43 小时**），把这台数字模型训练到与真实芯片高度贴合 [1]。',
    },
    {
      type: 'note',
      title: '为什么“物理前向 + 数字反向”能容忍模型不完美？',
      text:
        '不妨把它想成练习射箭：蒙着眼睛靠风速公式在脑子里算一百次抛物线，真上场时只要弓弦稍微松了一点，箭照样脱靶。物理感知训练相当于“真射一箭看靶点，再用近似物理直觉微调瞄准镜”：哪怕数字模型估算的梯度方向有几度误差，只要真实靶点（物理前向测出的损失函数）没对齐，下一轮反馈就会强行把投影图案往真实最优解的方向拉 [1][7]。',
    },
    {
      type: 'p',
      text:
        '一旦这套前期耗时 43 小时的混合数字模型标定完成，它就能稳定管用**好几周**。之后每当要设计一个全新的光学功能，不再需要重新采集大规模数据集，也不用进超净间重走光刻流程——只需要把目标损失函数写好，让真实芯片和数字模型联手跑上 **100 轮左右迭代（约 10 到 20 分钟）**，投影画面就会收敛成一件功能完备的“无形器件” [1]。前期的表征和建库成本，就这样被摊薄到了无数个后续设计任务之上。',
    },
    {
      type: 'p',
      text:
        '为了定量验证“把真实芯片拉进循环”到底值不值，研究团队还专门做了一组对照实验：他们故意换上一个精度稍差一些的数字模型，分别用纯计算机离岸训练（in silico）和原位物理感知训练（in situ）去做同一个 4 × 4 空间置换任务，并在真实芯片上实测表现。结果非常直观：纯数字优化在第 13 轮左右就撞上模型与现实的错位墙，最差串扰停在 **−15 dB** 附近再也压不下去；而原位训练靠着实测误差把模型偏差现场兜住，一路将串扰压低到约 **−20 dB** [1]。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig15-insitu',
        1060,
        699,
        [640, 960, 1060],
        '精度稍差的数字模型下，原位物理感知训练与纯计算机离岸训练的实测收敛对比',
        '论文原图（Zhao et al., 2026, Fig. 15）：在精度略逊的数字模型下，原位物理感知训练（in situ，蓝线，最差串扰约 −20 dB）与纯计算机离岸训练（in silico，黄线，约 −15 dB）的实测收敛对比（a）及最佳传输矩阵（c、d）。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '不过，实验方案里也有一个坦诚的边界：目前输出端的红外相机只能记录光强分布 I_out(x)，无法直接读取光场的相位，因此在计算模式重叠与损失函数时，团队先做了输出端相位平坦的简化假设（直接取光强平方根作为振幅近似）；这也意味着文中报道的插入损耗其实是模式失配损耗的下界（论文同时估算了包含自由空间端面耦合、材料吸收与辐射在内的额外损耗约 5.3 dB，其中波导本征传输损耗约 1 dB/cm）[1]。作者明确指出，在硬件上引入离轴全息等相位成像技术与这套架构完全兼容，后续可进一步把相位也纳进实时优化里。',
    },
    {
      type: 'quote',
      label: '论文原句',
      original:
        'By incorporating real-time experimental measurements of the device into the optimization loop, in situ inverse design mitigates the simulation–reality gap and eliminates the need to fabricate a new physical device for every new function.',
      text:
        '通过在优化循环中引入器件的实时实验测量，原位逆向设计能够有效缓解仿真-现实鸿沟，并省去为每一项新功能重新制造一颗物理器件的开销。',
      cite: 'Zhao, Stein, McMahon et al., arXiv:2610.10404 (2026)',
    },
    {
      type: 'stage',
      value: '一芯多用',
      label: '空域与频域',
      note: '同一块未刻蚀平板，换张投影图就能变身路由器、模式解复用器、矩阵处理器与波分复用器。',
    },
    {
      type: 'h2',
      number: '04',
      en: 'SIX DEVICES IN ONE',
      id: 'six-devices',
      text: '同一块芯片上的六副面孔：从空间路由到波分解复用',
    },
    {
      type: 'paper',
      title: 'Lithography-free in situ photonic inverse design',
      authors:
        'Yiqi Zhao, Martin M. Stein, Fan O. Wu, Ryotatsu Yanagimoto, Benjamin A. Ash, Mandar M. Sohoni, Logan G. Wright, Tatsuhiro Onodera, Peter L. McMahon',
      meta: 'arXiv:2610.10404 · 2026-10-07',
      href: 'https://arxiv.org/abs/2610.10404',
    },
    {
      type: 'p',
      text:
        '真正检验一块“光画布”成色的，是它到底能扛起多少种传统光子器件的活。赵奕祺等人没有只挑一个玩具算例交差，而是把同一块薄膜铌酸锂平板接进实验光路，一口气训练并实测了**六大类典型光子功能**，横跨**单波长空间调控**、**全波段宽带均衡**与**双波长分束**三个维度 [1]。',
    },
    {
      type: 'p',
      text:
        '先看最经典的 **1550 nm 单波长**赛场。第一项任务是 **4 × 4 高斯光束空间置换**。四个独立通道从左端面射入平板，经由投影图案生成的连续折射率波纹引导，在右端面精准互换出口位置。以 4 × 4 置换为例，训练曲线在大约 **7 分钟**内便迅速收敛：第 0 轮时平板上还是一片均匀绿幕，出射光混作一团；第 9 轮时折射率纹理里已隐约长出交叉折射路径；到了第 29 轮，输出光强几乎与目标曲线严丝合缝。最终实测最差串扰低至 **−27 dB**（已达到同类电子束光刻硅基交叉波导的水平），估算模式失配插入损耗仅 **1.4 dB**（不含约 5.3 dB 的自由空间耦合与传输估算损耗）。更可贵的是稳定性——团队在两周时间里反复把同一张投影图案调回芯片复测，性能几乎没有漂移 [1]。',
    },
    {
      type: 'p',
      text:
        '第二项任务把难度拉高到了需要识别光场相位正负的 **4 × 4 厄米–高斯（Hermite–Gaussian）模式解复用**。基模 HG₀、一阶 HG₁、二阶 HG₂、三阶 HG₃ 全部叠在同一根轴线上射入芯片，平板必须靠内部非均匀折射率分布把不同阶数的空间模式拆开并导入四个彼此错开的高斯输出通道。实测最差串扰达到 **−13 dB**（估算模式失配损耗 2.2 dB）[1]。',
    },
    {
      type: 'p',
      text:
        '第三项任务把通道数翻倍，挑战 **8 × 8 空间高斯光束置换**。在仅仅 9 mm 长、有效折射率变化只有 0.0017 的有限画布里，8 束光互相穿插交换次序而不彼此串线，最终实测最差串扰仍稳稳守在 **−13 dB**（估算模式失配损耗 4 dB）[1]。',
    },
    {
      type: 'p',
      text:
        '第四项任务则走向了光子计算：**4 × 4 随机矩阵–矢量乘法**。由于多通道同时相干注入会产生复杂干涉，研究团队采用逐基矢依次入射的方式做非相干光强矩阵映射 I_out = |U|² I_in。他们一口气训练了 **10 组不同的随机目标矩阵**，实测传输矩阵元与目标值紧紧贴合在对角线附近 [1]。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig2-tasks',
        1140,
        1352,
        [640, 960, 1140],
        '1550 纳米单波长光路、7 分钟收敛过程，以及 4×4 空间置换、4×4 厄米–高斯解复用、8×8 空间置换与 10 组随机矩阵乘法的实测结果',
        '论文原图（Zhao et al., 2026, Fig. 2）：1550 nm 单波长光路（a）、7 分钟内第 0/9/29 轮收敛过程（b），以及同一块芯片先后加载的四套空间器件实测结果——4×4 空间置换（c，−27 dB）、4×4 厄米–高斯解复用（d，−13 dB）、8×8 空间置换（e，−13 dB）与 10 组随机 4×4 矩阵乘法（f）。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '如果说单波长下的自由变换已经足够像一台“空间路由器”，接下来频域里的两项展示，才真正显出二维自由形态编程的威力——因为光在芯片里怎么走，本来就随波长剧烈变化，要同时驯服多个波长，难上加难。',
    },
    {
      type: 'p',
      text:
        '一方面，团队挑战了**宽带波长无关器件**：把 1550 nm 固定激光换成 **1500 nm 到 1600 nm** 连续可调激光器，虽然数字模型依然只用 1550 nm 的数据训练（仅在算法里补上了铌酸锂材料色散与模场限制因子的解析修正），但在原位训练损失函数里同时把 1500 nm 和 1600 nm 两个极端波长的输出误差捆绑在一起优化。结果令人惊喜：无论是 4 × 4 矩阵乘法、4 × 4 空间置换、4 × 4 厄米–高斯解复用还是 8 × 8 空间置换，全部在 **1500–1600 nm 这整整 100 nm 的通信 C/L 波段**里跑出了平坦的透射谱线（受限于可调激光器自身范围只扫测了 100 nm，仿真显示其平坦工作带宽甚至有望延伸到 **800 nm** 量级）[1]。顺带一提，研究团队还发现，投影仪 9 µm 像素带来的平滑折射率轮廓，对降低器件波长敏感性反而是一份意外助攻。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig3c-broadband',
        1120,
        553,
        [640, 960, 1120],
        '可调宽带实验装置与 4×4 空间置换器件在 1500–1600 纳米扫描下的实测透射谱线',
        '论文原图（Zhao et al., 2026, Fig. 3a, c）：可调宽带实验装置（a）与 4×4 空间置换器件在 1500–1600 nm 连续扫描下的实测透射谱线（c），各输出端口在整段 100 nm 带宽内几乎保持平直。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '另一方面，他们干了一件截然相反的事：不再抹平波长差异，而是**刻意放大波长色散**，在同一块芯片上炼成一台 **1310 nm 与 1550 nm 双波长波分复用器** [1]。',
    },
    {
      type: 'p',
      text:
        '这可比宽带平坦难得多——9 µm 的投影像素过于平滑，很难靠刻画亚波长谐振微腔去强力分色，只能靠在 9 毫米长的光程里精细累积相速度色散与路径干涉。同时，1310 nm 光束在芯片里的折射率分布与 1550 nm 截然不同，先前只在 1550 nm 采集的通用随机数据集不再够用。团队想了个聪明的“以算养测”办法：先在计算机里针对双波长波分任务模拟生成 10,000 张专门的波分图样（并随机抽 5 张取平均翻倍至 20,000 张），再把这些有针对性的图样投到芯片上实测微调数字模型，最后用二向色镜把 1310 nm 和 1550 nm 两束激光合进同一个空间输入口，交替前向测量并联合梯度下降。最终，同一点射入的两束不同颜色红外光在芯片右侧成功分道扬镳，实测最差串扰达到 **−8.4 dB** [1]。',
    },
    {
      type: 'figure',
      image: figure(
        'pic-paper-fig4-wdm',
        1120,
        337,
        [640, 960, 1120],
        '双波长解复用实验光路与 1310/1550 纳米实测输出分布及传输矩阵',
        '论文原图（Zhao et al., 2026, Fig. 4）：双波长解复用实验光路（a，二向色镜将 1310 nm 与 1550 nm 激光合束后从同一输入口耦合进平板）与实测输出分布及传输矩阵（b，最大串扰 −8.4 dB）。',
        '原图：Zhao, Stein et al., arXiv:2610.10404 (2026)',
      ),
    },
    {
      type: 'p',
      text:
        '从 4 通道置换到 8 通道置换，从模式解复用、随机矩阵计算到 100 nm 宽带均衡与双波长分束——这六项平时需要分别画六张光刻版图、进六趟超净间的器件，全部在同一块没有刻蚀过一刀的铌酸锂平板上，通过切换 DMD 投影图片轮流上岗 [1]。',
    },
    {
      type: 'quote',
      label: '论文原句',
      original:
        'Since the device is reconfigured for each function after fabrication, the investment in device fabrication, characterization, and calibration can be amortized across the various photonic functions the device is ultimately used for.',
      text:
        '由于器件在制造完成后可以针对每一项功能重新配置，前期投入在器件加工、表征与标定上的成本，得以摊销到它最终承担的每一种光子功能上。',
      cite: 'Zhao, Stein, McMahon et al., arXiv:2610.10404 (2026)',
    },
    {
      type: 'stage',
      value: '128 × 128',
      label: '下一步',
      note: '把折射率调幅推高一个量级、把静态功耗压到微瓦，甚至走向“断电不丢”的铁电畴擦写。',
    },
    {
      type: 'h2',
      number: '05',
      en: 'TOWARD A LIGHT FPGA',
      id: 'fpga',
      text: '从实验室原型到通用“光 FPGA”：还有哪几关要闯？',
    },
    {
      type: 'p',
      text:
        '在文章末尾的讨论里，作者没有把这台实验室原型吹捧成立刻能装进机房的成熟产品，而是极其坦诚地列出了挡在实用化路上的**五道工程门槛**，并给出了各自对应的物理拆解 [1]。',
    },
    {
      type: 'p',
      text:
        '第一道门槛是**折射率可调幅度偏小**。当前原型只有 Δn ≈ 1.7 × 10⁻³，比起硅基光刻结构动辄 Δn ~ 2 的超高对比度低了三个量级，这直接限制了器件无法做得像 2.8 × 2.8 µm 那样极致袖珍，也限制了单芯片能容纳的端口规模。作者提出了三条增幅路径：提升富硅氮化硅光导层的亮暗电导开关比（有望把 Δn 推到 **10⁻²** 级）；改造成以光导材料直接兼任包层的三层直流结构；或把波导芯层换成电光系数更高的电光聚合物（仿真估算可达 **7 × 10⁻²**）。数值仿真显示，只要把 Δn 提到 10⁻²、把编程面积扩到 **5 cm × 5 cm**，同一套无光刻架构就已经足以跑通 **128 × 128** 规模的空间置换与模式解复用 [1]。',
    },
    {
      type: 'p',
      text:
        '第二道门槛是**空间像素分辨率与切换速度**。目前 9 µm 的像素颗粒和大约 1.5 秒的图案刷新时间，对于自适应校准、光神经网络权重载入或慢变光路由切换已经够用；若改进光导材料载流子寿命并引入准直流偏压方案，分辨率有望细化到 **1–3 µm**，切换时间可以推进到 **1 ms（千赫兹量级）**。至于数据中心内部亚微秒级的分组光交换（约 10 µs 级别），当前光导响应机制仍显吃力，必须寻找更快的替代光导材料 [1]。',
    },
    {
      type: 'p',
      text:
        '第三道门槛则是**静态维持功耗与奇特的“烧屏”残影**。现在只要想维持住一套投影光路，芯片上方就得持续开着约 **3 mW** 的绿光照明和约 **2 mW** 的交流电偏置；不仅如此，团队还在实验里抓到一个意想不到的现象：如果把某张非均匀图案连续加压投影长达 24 小时，哪怕关掉投影灯，残影在恢复偏压后依然会持续数小时——他们将其归因于光导层里的**持续光电导效应**（好在它是完全可逆的，只要在加压状态下改用均匀白/绿光照射 24 小时，就能像擦黑板一样彻底擦净，且另外换配方制备的样品并未出现该现象）[1]。为了从根子上免除“不照光就忘事”的静态能耗，作者把目光投向了**可编程铁电畴极化**：直接用光控电场反转薄膜铌酸锂内部的自发极化方向，让写进去的折射率图案变成**断电不丢（0 mW 维持光功率）**、却依然能重新擦写的非易失光路 [1]。',
    },
    {
      type: 'svg',
      name: 'pic-roadmap',
      title:
        '从当前实验原型到改进光导堆叠、再到直流/铁电非易失架构：可编程平板的关键指标演进',
      caption:
        '走向通用“光 FPGA”的指标跃迁。点选三个阶段对比折射率调幅、像素、切换速度、面积与功耗；后两栏是理论估算与 128 × 128 仿真预测，尚未在实验中流片实现。据 Zhao et al.（2026, Table I 与 Appendix E）整理。',
      credit: '图表：致远物理咯咯',
    },
    {
      type: 'p',
      text:
        '第四个颇具巧思的方向，是把“无光刻”和“有光刻”重新握手言和：不一定非要在完全空白的平板上从零画起，完全可以先用光刻机预先刻好几组宽谱布拉格光栅或粗分波通道作为“底稿”，再在上面镀一层光导层——用投影光编程去实时修剪制造误差（post-fabrication trimming），或者在同一块结构底座上叠加全新的微调功能 [1]。',
    },
    {
      type: 'p',
      text:
        '把视野放回整个 McMahon 课题组近年铺开的技术版图，一条更完整的主线已经浮出水面：2026 年 1 月，团队刚在 *Nature* 发表了可编程片上非线性光子学（赵奕祺亦位列作者）[8]，用同样“光导层 + 空间光投影”的思想，在氮化硅平板上任意改写二维电场诱导的 χ⁽²⁾ 二阶非线性光栅，让单块芯片实时定制准相位匹配与倍频光谱；而眼下这项原位逆向设计工作，则把这套自由形态编程能力推进到了线性光路的全套基础设施之中 [1]。当线性调控与非线性变换都能在同一类“光画布”上通过投影图案原位演化时，光子芯片或许真的能迎来属于自己的软件定义时代。',
    },
    {
      type: 'h2',
      number: '06',
      en: 'SEE YOU THERE',
      id: 'outro',
      text: '12 月 19 日，奇妙夜现场见',
    },
    {
      type: 'p',
      text: '**2026 年 12 月 19 日（周六）**，第三届咯咯物理奇妙夜。',
    },
    {
      type: 'p',
      text:
        '赵奕祺将带着这项工作来到现场，从一线研究者的视角，拆解这块只有一厘米见方的薄膜铌酸锂平板是怎样从层叠设计、50 万组数据摸底、物理感知训练一路走到六种功能同台演示的，也会坦率聊聊实验里踩过的坑——比如那个神秘的“静态背景折射率扰动”是怎么揪出来的，或是通往 128 × 128 规模和非易失铁电改写路上的真实难点。',
    },
    {
      type: 'p',
      text:
        '如果你对可编程光子芯片、物理计算、薄膜铌酸锂器件或是“不用光刻机也能做逆向设计”的脑洞感兴趣，欢迎带着问题来现场交流。',
    },
    {
      type: 'p',
      text:
        '**活动时间 17:00–24:00，地点为致远学院 204 ClassIn 全球教室；完整议程以组委会后续通知为准。** 12 月 19 日，奇妙夜现场见。',
    },
    {
      type: 'speaker',
      name: '赵奕祺',
      pinyin: 'Yiqi Zhao',
      affiliation: '康奈尔大学应用与工程物理学院（AEP）· 博士生',
      bio:
        '2023 年本科毕业于上海交通大学，现于康奈尔大学 Peter L. McMahon 课题组攻读博士学位，研究可编程光子芯片与物理计算。本文共同第一作者兼共同通讯作者（与 Martin M. Stein 并列第一），深度参与器件与实验设计、微纳制备、光学测试、数据分析与论文撰写。',
      tags: ['可编程光子学', '逆向设计', '薄膜铌酸锂', '物理感知训练'],
      links: [
        {
          label: 'McMahon 成员页',
          href: 'https://mcmahon.aep.cornell.edu/people.html',
        },
        {
          label: 'Google Scholar',
          href: 'https://scholar.google.com/citations?user=uTkjk5oAAAAJ',
        },
      ],
    },
    {
      type: 'refs',
      title: '参考资料',
      note: '按正文首次出现顺序编号。',
      items: [
        {
          id: '1',
          text:
            'Y. Zhao, M. M. Stein, F. O. Wu, R. Yanagimoto, B. A. Ash, M. M. Sohoni, L. G. Wright, T. Onodera, P. L. McMahon. Lithography-free in situ photonic inverse design. arXiv:2610.10404 (2026).',
        },
        {
          id: '2',
          text:
            'A. Y. Piggott, J. Lu, K. G. Lagoudakis, J. Petykiewicz, T. M. Babinec, J. Vučković. Inverse design and demonstration of a compact and broadband on-chip wavelength demultiplexer. Nature Photonics 9, 374–377 (2015).',
        },
        {
          id: '3',
          text:
            'S. Molesky, Z. Lin, A. Y. Piggott, W. Jin, J. Vučković, A. W. Rodriguez. Inverse design in nanophotonics. Nature Photonics 12, 659–670 (2018).',
        },
        {
          id: '4',
          text:
            'W. Bogaerts, D. Pérez, J. Capmany, D. A. B. Miller, J. Poon, D. Englund, F. Morichetti, A. Melloni. Programmable photonic circuits. Nature 586, 207–216 (2020).',
        },
        {
          id: '5',
          text:
            'D. Zhu, L. Shao, M. Yu, R. Cheng, B. Desiatov, C. J. Xin, Y. Hu, J. Holzgrafe, S. Ghosh, A. Shams-Ansari, E. Puma, N. Sinclair, C. Reimer, M. Zhang, M. Lončar. Integrated photonics on thin-film lithium niobate. Advances in Optics and Photonics 13, 242–352 (2021).',
        },
        {
          id: '6',
          text:
            'T. Onodera, M. M. Stein, B. A. Ash, M. M. Sohoni, M. Bosch, R. Yanagimoto, M. Jankowski, T. P. McKenna, T. Wang, G. Shvets, M. R. Shcherbakov, L. G. Wright, P. L. McMahon. Arbitrary control over multimode wave propagation for machine learning. Nature Physics 22, 164 (2026).',
        },
        {
          id: '7',
          text:
            'L. G. Wright, T. Onodera, M. M. Stein, T. Wang, D. T. Schachter, Z. Hu, P. L. McMahon. Deep physical neural networks trained with backpropagation. Nature 601, 549–555 (2022).',
        },
        {
          id: '8',
          text:
            'R. Yanagimoto, B. A. Ash, M. M. Sohoni, M. M. Stein, Y. Zhao, F. Presutti, M. Jankowski, L. G. Wright, T. Onodera, P. L. McMahon. Programmable on-chip nonlinear photonics. Nature 649, 330–337 (2026).',
        },
      ],
    },
  ],
  tags: ['活动预热', '光子芯片', '逆向设计', '薄膜铌酸锂', '第三届'],
}

export const newsArticles: NewsArticle[] = [
  picNews,
  ionNews,
  rgNews,
  lastDayNews,
  lastCallNews,
  aiNews,
  logoNews,
  registrationNews,
]

export const latestNews = newsArticles[0]

export const newsPage = {
  kicker: 'KEKE NEWS',
  word: 'NEWS',
  titleZh: '新闻与动态',
  intro:
    '记录第三届咯咯物理奇妙夜的筹备进展、公告与现场故事。所有正式通知以本栏目和公众号“致远物理咯咯”发布为准。',
  meta: ['第 03 届', '筹备日志', '上海交通大学'],
  upcoming: [
    {
      date: '12.17',
      title: '议程与讲者已公布',
      body: '八场报告的时间表与讲者名单已在议程页公布；线上腾讯会议 232-844-392（密码 123456）。',
    },
    {
      date: '会前',
      title: '参会提醒',
      body: '入校路线、签到方式、茶歇与现场注意事项。',
    },
    {
      date: '活动之后',
      title: '现场回顾',
      body: '第三届的报告摘要、现场照片与自由讨论摘录。',
    },
  ],
  contact: {
    title: '媒体与联络',
    body: '采访、转载或内容合作，请联系组委会。活动信息以官方渠道为准。',
    email: site.email,
  },
}
