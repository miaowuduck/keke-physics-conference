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

const articleImage = (
  name: string,
  width: number,
  height: number,
  sizes = '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 900px',
) => ({
  src: newsImage(`${name}.jpg`),
  avifSrcSet: `${newsImage(`${name}-640.avif`)} 640w, ${newsImage(`${name}-960.avif`)} 960w, ${newsImage(`${name}-${width}.avif`)} ${width}w`,
  webpSrcSet: `${newsImage(`${name}-640.webp`)} 640w, ${newsImage(`${name}-960.webp`)} 960w, ${newsImage(`${name}-${width}.webp`)} ${width}w`,
  sizes,
  width,
  height,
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

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; number: string; text: string; id: string; en?: string }
  | { type: 'list'; items: { title?: string; text: string }[] }
  | { type: 'flow'; items: string[]; note?: string }
  | {
      type: 'svg'
      name: AiFigureName | RgFigureName
      title: string
      caption: string
      credit?: string
    }
  | {
      type: 'refs'
      title: string
      note?: string
      items: { id: string; text: string }[]
    }
  | { type: 'quote'; text: string; cite?: string }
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
  kicker: 'THIRD EDITION · 报名启动',
  title: '咯咯物理奇妙夜报名启动预热',
  titleLines: ['咯咯物理奇妙夜', '报名启动预热'],
  deck:
    '第三届的具体时间与地点待定。一个夜晚，把量子、天体、光子与凝聚态带到一起——参会报名与报告申报同步开放。',
  byline: '致远物理咯咯 编辑部',
  readTime: '约 6 分钟',
  hero: {
    ...wideImage(
      'hero',
      '(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1360px',
    ),
    alt: '夜晚的阶梯教室里，屏幕亮着金色徽记，台下坐满学生',
    caption:
      '夜幕下的报告厅被改造成“物理之夜”。第三届计划继续采用线下与线上同步的方式，具体会场与线上方式待定。',
    credit: '插画：致远物理咯咯',
  },
  lead: [
    '11 月 25 日，第三届咯咯物理奇妙夜（Keke Physics Night 2027）组委会宣布，参会报名与报告申报通道即日起开放。报名请发送邮件至 phyconf@163.com，主题注明“报名 - 姓名”；报告申报请在邮件中附上题目与摘要。本届活动的具体时间、地点与线上参会方式待定，确定后将在网站与公众号公布。',
    '这是致远物理咯咯主办的年度学术夜谈第三次举办。活动免费，主要面向物理方向学生与青年研究者，也欢迎其他方向感兴趣的听众；议题覆盖量子计算与模拟、天体物理、光子学、凝聚态与统计，以及交叉与趣谈。',
  ],
  keyFacts: [
    { label: '活动时间', value: '待定' },
    { label: '线下地点', value: '地点待定' },
    { label: '线上参会', value: '待定 · 会前公布' },
    { label: '报名方式', value: '邮件 · phyconf@163.com' },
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
        '“报告不需要‘成果’。”组委会在报名说明中写道，哪怕只有 10 分钟，聊聊最近在做什么、卡在哪里、被什么问题吸引，都欢迎。这一表述延续了前两届的基调：奇妙夜更看重问题本身，而不是完成度。',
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
      text: '报名与议程安排',
    },
    {
      type: 'p',
      text:
        '本届活动免费，但需提前登记，以便统计人数与准备茶歇。参会者请发送邮件至 phyconf@163.com，主题注明“报名 - 姓名”，并在正文说明参会方式（线下或线上）。希望作报告的同学，请在邮件中附上题目、摘要和个人简介，主题注明“报告申报 - 姓名”。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('registration'),
        alt: '签到桌前，小鸡递出一张金色边框的报名卡',
        caption:
          '报名与报告申报均通过邮件受理，发送至 phyconf@163.com，我们会回复确认。',
        credit: '插画：致远物理咯咯',
      },
    },
    {
      type: 'timeline',
      title: '从现在到第三届',
      items: [
        {
          date: '11.25',
          title: '报名启动',
          body: '参会意向与报告申报同步开放。',
          done: true,
        },
        {
          date: '持续受理',
          title: '邮件报名',
          body: '发送邮件登记参会与报告意向，我们会回复确认。',
        },
        {
          date: '待定',
          title: '议程公布',
          body: '确认报告顺序、时长与线上会议号。',
        },
        {
          date: '待定',
          title: '第三届奇妙夜',
          body: '具体时间与开场安排以组委会后续通知为准。',
        },
      ],
    },
    {
      type: 'p',
      text:
        '具体时间与地点确定后，组委会将通过会议官网与公众号公布报告顺序、线上会议号及参会提醒。最终时间、地点与议程以官方发布为准。',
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
        '咯咯物理奇妙夜由上海交通大学物理学院、致远学院与致远物理咯咯共同主办，是面向物理方向学生与青年研究者的年度学术交流活动。活动以中文为主，报告题目保留中英文对照，免费参会；线下座位与线上会议均需提前登记。',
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
        '第三届的筹备工作已经启动。组委会表示，后续将陆续公布议程、讲者与线上参会方式，所有信息以会议官网和公众号“致远物理咯咯”发布为准。',
    },
    {
      type: 'figure',
      image: {
        ...wideImage('venue-night'),
        alt: '夜晚的教学楼，窗内透出暖光',
        caption:
          '本届具体会场与线上参会方式待定，确定后将在官网与公众号公布。',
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
        '报名仍在进行，请发送邮件至 phyconf@163.com。三轨环宇，破壳星芒。',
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
  kicker: 'THIRD EDITION · 最后召集',
  title: '最后召集：报名 12 月 4 日 20:00 截止',
  titleLines: ['最后召集', '报名 12 月 4 日 20:00 截止'],
  deck:
    '第三届咯咯物理奇妙夜，2026 年 12 月见。问卷只剩最后 3 天，2 分钟填完，别把名字留到明年。',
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
      '沙漏已经翻过来了。报名问卷开放至 12 月 4 日（周五）20:00。',
    credit: '插画：致远物理咯咯设计组',
  },
  lead: [
    '12 月 4 日（周五）20:00，第三届咯咯物理奇妙夜的报名问卷关闭。这是本届筹备中目前唯一确定的截止时间：之后再提交的问卷，将不再计入人数统计。',
    '活动时间与地点仍在确认，确定后会第一时间在官网和公众号“致远物理咯咯”公布。但人数需要提前统计——会场、当晚的安排与报告顺序，都要按这张表来定。',
    '参会与报告申报使用同一份问卷，免费，填写大约需要 2 分钟。只来听，勾选参会意向即可；想讲 10 分钟，或者带一张海报来聊，就在表里补上题目和摘要。',
  ],
  keyFacts: [
    { label: '报名截止', value: '2026.12.04 周五 20:00' },
    { label: '剩余时间', value: '3 天' },
    { label: '活动时间', value: '2026 年 12 月 · 待定' },
    { label: '报名费用', value: '免费 · 需提前登记' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      id: 'why-now',
      text: '为什么现在就得填',
    },
    {
      type: 'p',
      text: '三件很实际的事。',
    },
    {
      type: 'list',
      items: [
        {
          title: '人数要提前统计。',
          text: '时间、地点和当晚的安排，都要按问卷人数来定。拖到最后一天，统计就会变成猜。',
        },
        {
          title: '报告申报也在同一张表。',
          text: '想讲 10 分钟，或者带一张海报来聊，都在表里勾一下。题目和摘要可以之后再补。',
        },
        {
          title: '填完才算登记。',
          text: '活动免费，但需要提前登记。问卷收集的是参会与报告意向，最终参会确认以组委会后续通知为准。',
        },
      ],
    },
    {
      type: 'quote',
      text: '别把名字留到明年。',
      cite: '致远物理咯咯',
    },
    {
      type: 'figure',
      image: {
        ...articleImage('lastcall-dash', 1240, 827),
        alt: '破壳小鸡抱着星星信封，沿着金色轨道奔跑，身后是巨大的时钟与漂浮的沙漏',
        caption:
          '问卷开放至 12 月 4 日 20:00。参会与报告申报使用同一份表，两分钟可以填完。',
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
          date: '待定',
          title: '第三届 · 等你',
          body: '时间地点待定，议程还在排。你填的意向，会决定那晚聊什么。',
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
      text: '怎么报名：三步',
    },
    {
      type: 'flow',
      items: ['写一封报名邮件', '注明参会或报告意向', '发送至 phyconf@163.com'],
      note: '邮件主题注明“报名 - 姓名”；报告申报请附题目与摘要，主题注明“报告申报 - 姓名”。',
    },
    {
      type: 'p',
      text:
        '只参会的话，在邮件里说明参会意向即可；想讲两句，再补题目和摘要。报名邮件不要求提交完整报告，也不承诺报名成功——它先帮我们把人数和议题摸清楚。',
    },
    {
      type: 'h2',
      number: '04',
      id: 'last-three-days',
      text: '最后 3 天',
    },
    {
      type: 'p',
      text:
        '报名现已改为邮件受理，请发送至 phyconf@163.com。时间地点定了，会在官网与公众号“致远物理咯咯”说。具体时间地点以公众号通知为准。',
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
  tags: ['公告', '最后召集', '报名', '第三届'],
}

export const lastDayNews: NewsArticle = {
  slug: '2026-12-04-last-day',
  href: link('pages/news-2026-12-04.html'),
  kind: 'announcement',
  dateISO: '2026-12-04T09:00:00+08:00',
  dateLabel: '2026.12.04',
  dateDisplay: '2026 年 12 月 4 日',
  category: '公告',
  kicker: 'THIRD EDITION · 最后一天',
  title: '最后一天：今晚 20:00，奇妙夜报名问卷关闭',
  titleLines: ['最后一天', '今晚 20:00，奇妙夜报名问卷关闭'],
  deck:
    '今天 20:00 截止。第三届咯咯物理奇妙夜 2026 年 12 月见，只差你的名字，2 分钟填完。',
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
    caption: '今晚八点，星门准时合上。报名问卷开放至 12 月 4 日（今天）20:00。',
    credit: '插画：致远物理咯咯设计组',
  },
  lead: [
    '12 月 4 日（今天）20:00，第三届咯咯物理奇妙夜的报名问卷准时关闭。',
    '活动时间与地点仍在最后确认，确定后会第一时间在官网和公众号“致远物理咯咯”公布。但今晚收齐的人数，将直接决定场地大小与当晚的报告安排。',
    '参会与报告申报使用同一份问卷，免费，填写大约需要 2 分钟。只来听一晚，欢迎；想带着问题或半成品想法来聊，也欢迎。',
  ],
  keyFacts: [
    { label: '报名截止', value: '2026.12.04 今天 20:00' },
    { label: '剩余时间', value: '最后一天' },
    { label: '活动时间', value: '2026 年 12 月 · 待定' },
    { label: '报名费用', value: '免费 · 需提前登记' },
  ],
  blocks: [
    {
      type: 'h2',
      number: '01',
      id: 'why-today',
      text: '为什么今天一定要填',
    },
    {
      type: 'p',
      text: '截止后，我们就要开始排日程了。三件很实际的事：',
    },
    {
      type: 'list',
      items: [
        {
          title: '按人数定场地与安排。',
          text: '时间、地点和当晚流程，都要根据今晚收齐的人数来敲定。',
        },
        {
          title: '报告席位同步收口。',
          text: '10 到 30 分钟的正式报告，或者简短的想法分享，都在同一张表里登记。',
        },
        {
          title: '免费，但凭登记入场。',
          text: '不收费，但需要提前登记，方便我们把席位和物料留好。',
        },
      ],
    },
    {
      type: 'figure',
      wide: true,
      image: {
        ...articleImage('lastday-door', 1240, 827),
        alt: '小鸡站在即将合上的金色星光大门前，挥手招呼大家进门',
        caption: '今晚 20:00 之后，报名问卷将正式关闭。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'h2',
      number: '02',
      id: 'your-seat',
      text: '两分钟，留住你的席位',
    },
    {
      type: 'p',
      text: '过去两届，我们在冬天聊过量子计算、射电星系、集成光子、强关联模型，也聊过 AI 与物理的交叉。今年是第三个夜晚，议程还在等你的那一票。',
    },
    {
      type: 'figure',
      wide: true,
      image: {
        ...articleImage('lastday-table', 1240, 827),
        alt: '小鸡坐在夜空长桌旁，在名单卷轴上做记号，旁边留着一个空位',
        caption: '长桌上的空位，只差你的名字。',
        credit: '插画：致远物理咯咯设计组',
      },
    },
    {
      type: 'h2',
      number: '03',
      id: 'how-to-join',
      text: '怎么报名，三步',
    },
    {
      type: 'flow',
      items: ['写一封报名邮件', '注明参会或报告意向', '发送至 phyconf@163.com'],
      note: '邮件主题注明“报名 - 姓名”；报告申报请附题目与摘要，主题注明“报告申报 - 姓名”。',
    },
  ],
  tags: ['公告', '最后一天', '报名', '第三届'],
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
    { label: '活动定档', value: '2026.12.19 周六' },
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
        '第三届咯咯物理奇妙夜现已正式定档 2026 年 12 月 19 日（周六），具体时段与场地安排以组委会后续通知为准。这一次，我们特意把“机器学习可以用来做重整化吗？”设为重点探讨议题，请来了既有扎实物理学本科功底、又在人工智能与科学计算顶会深耕前沿的王若丞同学，带领大家一起把这 14 篇论文拆开揉碎、当面过招。',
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
        '活动免费，但需提前登记。请发送邮件至 phyconf@163.com，主题注明“报名 - 姓名”；希望作报告的同学，请在邮件中附上题目与摘要，主题注明“报告申报 - 姓名”。具体时间、地点与议程以官网和公众号“致远物理咯咯”后续通知为准。',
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

export const newsArticles: NewsArticle[] = [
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
      date: '待定',
      title: '议程与讲者公布',
      body: '报告顺序、时长、线上会议号，以及本届讲者名单。',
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
