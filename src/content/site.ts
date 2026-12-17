import { link } from '../lib/paths'

export type TopicKey =
  | 'quantum'
  | 'astro'
  | 'photonics'
  | 'condensed'
  | 'cross'
  | 'break'

export type SessionKind = 'talk' | 'opening' | 'break' | 'discussion'

export type Session = {
  id: string
  start: string
  end: string
  kind: SessionKind
  topic: TopicKey
  titleZh: string
  titleEn?: string
  speaker?: string
}

export type EditionId = '2027' | '2026' | '2024'

export type Edition = {
  id: EditionId
  label: string
  short: string
  status: 'upcoming' | 'past'
  dateISO: string
  dateLabel: string
  dateLong: string
  venue: string
  online: string
  intro: string
  stats: { talks: number; span: string; topics: string }
  highlights: string[]
  sessions: Session[]
}

export type SpeakerLink = { label: string; href: string }

/** 每位讲者一套独立的抽象构图，见 src/components/Portrait.tsx。 */
export type SpeakerVisualKey =
  | 'layered-stack'
  | 'quantum-mesh'
  | 'trapped-ion'
  | 'nested-die'
  | 'probe-contours'
  | 'spiral-galaxy'
  | 'prism-split'
  | 'vortex-flow'

export type Speaker = {
  name: string
  pinyin: string
  edition: EditionId
  topic: TopicKey
  visual: SpeakerVisualKey
  homepage?: string
  affiliation: string
  background: string
  links: SpeakerLink[]
}

export const topics: Record<
  TopicKey,
  { zh: string; en: string; color: string; symbol: string }
> = {
  quantum: {
    zh: '量子计算与模拟',
    en: 'Quantum',
    color: '#7CC4F0',
    symbol: 'circle',
  },
  astro: {
    zh: '天体物理',
    en: 'Astrophysics',
    color: '#F0CE7B',
    symbol: 'triangle',
  },
  photonics: {
    zh: '光子学',
    en: 'Photonics',
    color: '#EB6100',
    symbol: 'diamond',
  },
  condensed: {
    zh: '凝聚态与统计',
    en: 'Condensed matter',
    color: '#E7E4D2',
    symbol: 'square',
  },
  cross: {
    zh: '交叉与趣谈',
    en: 'Crossovers',
    color: '#9AA3C4',
    symbol: 'star',
  },
  break: {
    zh: '休息与讨论',
    en: 'Breaks',
    color: '#3A4470',
    symbol: 'line',
  },
}

export const topicOrder: TopicKey[] = [
  'quantum',
  'astro',
  'photonics',
  'condensed',
  'cross',
]

const CONTACT_EMAIL = 'phyconf@163.com'
const REPORT_SUBJECT = '报告申报 - 姓名'
const EVENT_START_ISO = '2026-12-19T17:00:00+08:00'
const EVENT_END_ISO = '2026-12-20T00:00:00+08:00'

export const site = {
  brand: 'KEKE',
  nameZh: '咯咯物理奇妙夜',
  nameEn: 'Keke Physics Night',
  year: 2027,
  editionNo: '03',
  editionZh: '第三届',
  dateISO: EVENT_START_ISO,
  dateEndISO: EVENT_END_ISO,
  dateLabel: '2026.12.19',
  dateLong: '2026 年 12 月 19 日（周六）17:00–24:00',
  timeLabel: '17:00–24:00',
  venue: '致远学院 204 ClassIn 全球教室',
  address: '上海交通大学闵行校区 · 东川路 800 号',
  online: '腾讯会议 232-844-392 · 密码 123456',
  email: CONTACT_EMAIL,
  registrationUrl: link('#attend'),
  registrationSubject: REPORT_SUBJECT,
  siteUrl: 'https://miaowuduck.github.io/keke-physics-conference/',
  copyright: '© 2019–2026 致远物理咯咯 · 上海交通大学物理学院致远学院',
  creditUrl: 'https://vibefather.ai/t/design-conference-website',
}

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

export const nav = [
  { label: '关于', href: link('#about') },
  { label: '本届', href: link('#this-year') },
  { label: '讲者', href: link('#speakers') },
  { label: '往届', href: link('#archive') },
  { label: '地点', href: link('#venue') },
  { label: '问答', href: link('#faq') },
  { label: '新闻', href: link('pages/news.html') },
  { label: '议程', href: link('pages/schedule.html') },
]

export const hero = {
  meta: [
    'N°03 — 第三届 · 物理 · 夜谈',
    '2026.12.19 17:00–24:00',
    '致远学院 204 ClassIn',
  ],
  kicker: 'THIRD EDITION · 2027',
  word: 'KEKE PHYSICS',
  titleZh: '咯咯物理奇妙夜',
  titleEn: 'Keke Physics Night 2027',
  intro:
    '第三届奇妙夜。一个晚上，把量子、天体、光子与凝聚态带到一起——专业，但不失风趣。',
  primary: { label: '欢迎直接 walk in', href: site.registrationUrl },
  secondary: { label: '查看三年议程', href: link('pages/schedule.html') },
  stats: [
    { value: '03', label: '第三届' },
    { value: '22', label: '往届报告' },
    { value: '02', label: '年回顾' },
    { value: '01', label: '夜' },
  ],
}

export const marquee = [
  '2026.12.19 17:00–24:00',
  '致远学院 204 ClassIn 全球教室',
  '第三届',
  '量子计算',
  '天体物理',
  '光子学',
  '凝聚态',
  '线上腾讯会议 232-844-392',
  '无需报名 · 直接 walk in',
  '专业而不失风趣',
]

export const about = {
  eyebrow: 'ABOUT THE NIGHT',
  statement:
    '“咯咯物理奇妙夜”是致远物理咯咯主办的年度学术盛会。2024 年，我们点亮第一次；2025 年，第二次共振；第三届定档 2026 年 12 月 19 日（周六）17:00–24:00，在致远学院 204 ClassIn 全球教室第三次相聚。',
  statement2:
    '我们彼此以“咯咯”相称——这既是身份的标记，也是对学术初心的温柔致敬：在好奇心的引力场里，持续探索、持续发声。',
  label: 'WHY COME',
  columns: [
    {
      title: '三年传统',
      body: '从 2024 年的第一次点亮，到 2025 年的第二次共振，再到今年的第三次相聚。三届、二十二场报告，主题从量子计算一路铺到天体与光子。',
    },
    {
      title: '一个夜晚',
      body: '线下会场已在致远学院 204 ClassIn 全球教室，17:00 入场、24:00 结束；线上同步通过腾讯会议 232-844-392（密码 123456）进行。活动免费，无需报名，欢迎直接 walk in。报告之间有中场休息，也有足够长的自由讨论——问题不必等到散场。',
    },
    {
      title: '专业而风趣',
      body: '有人带来前沿结果，有人分享灵光一现，也有人只想把最近的惶惑与热爱坦诚摆到光下。严谨推演，也允许玩笑。',
    },
  ],
}

export const thisYear = {
  eyebrow: 'THE 2027 NIGHT',
  title: '第三届，第三次共振。',
  intro:
    '活动定于 12 月 19 日（周六）17:00–24:00，在致远学院 204 ClassIn 全球教室举行；线上同步通过腾讯会议 232-844-392（密码 123456）进行。活动免费，无需报名，欢迎直接 walk in。',
  facts: [
    { icon: 'calendar', label: '时间', value: '2026.12.19 17:00–24:00' },
    {
      icon: 'map',
      label: '线下',
      value: '致远学院 204 ClassIn 全球教室',
    },
    { icon: 'online', label: '线上', value: '腾讯会议 232-844-392 · 密码 123456' },
    { icon: 'ticket', label: '参会', value: '免费 · 无需报名 · 直接 walk in' },
  ],
  timeline: [
    {
      date: '11 月',
      title: '报告申报',
      body: '开放报告申报；参会无需报名，欢迎直接 walk in。',
    },
    {
      date: '12.17',
      title: '议程公布',
      body: '八场报告、中场休息与自由讨论的时间表已在议程页公布。',
    },
    {
      date: '12.19',
      title: '第三届奇妙夜',
      body: '17:00 入场，24:00 结束；报告安排以组委会后续通知为准。',
    },
  ],
  cta: { label: '欢迎直接 walk in', href: site.registrationUrl },
  calendarLabel: '添加到日历',
}

export const speakers: Speaker[] = [
  {
    name: '周垚璋',
    pinyin: 'Yaozhang Zhou',
    edition: '2027',
    topic: 'condensed',
    visual: 'layered-stack',
    homepage: 'https://www.weizmann.ac.il/physics/yaozhang-zhou',
    affiliation: '魏茨曼科学研究所 · 物理系博士生',
    background: 'Eli Zeldov 课题组，凝聚态物理。',
    links: [
      { label: '魏茨曼个人页', href: 'https://www.weizmann.ac.il/physics/yaozhang-zhou' },
      { label: 'Pure 档案', href: 'https://weizmann.elsevierpure.com/en/persons/yaozhang-zhou/' },
    ],
  },
  {
    name: '王若丞',
    pinyin: 'Ruocheng Wang',
    edition: '2027',
    topic: 'quantum',
    visual: 'quantum-mesh',
    homepage: 'https://wang-ruocheng.github.io/',
    affiliation: '上海交大人工智能学院 / 上海创智学院 · 博士生',
    background: '严骏驰课题组，量子算法与机器学习。',
    links: [
      { label: '个人主页', href: 'https://wang-ruocheng.github.io/' },
      { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=iLk8MskAAAAJ' },
    ],
  },
  {
    name: '魏振宇',
    pinyin: 'Zhenyu Wei',
    edition: '2027',
    topic: 'quantum',
    visual: 'trapped-ion',
    homepage: 'https://www.umass.edu/physics/about/directory/zhenyu-wei',
    affiliation: 'UMass Amherst 物理系 · 博士生',
    background: 'Robert Niffenegger 课题组，离子阱与集成光子量子计算。',
    links: [
      { label: 'UMass 成员页', href: 'https://www.umass.edu/physics/about/directory/zhenyu-wei' },
      { label: '课题组主页', href: 'https://websites.umass.edu/rniffenegger/about/' },
    ],
  },
  {
    name: '刘子丰',
    pinyin: 'Zifeng Liu',
    edition: '2027',
    topic: 'condensed',
    visual: 'nested-die',
    homepage: 'https://www.researchgate.net/profile/Liu-Zifeng-2',
    affiliation: '香港大学电子工程系 · 博士生',
    background: '汪涵课题组，二维半导体器件（MoS₂ / CIPS）与微纳加工。',
    links: [
      {
        label: 'ResearchGate',
        href: 'https://www.researchgate.net/profile/Liu-Zifeng-2',
      },
    ],
  },
  {
    name: '李昕易',
    pinyin: 'Xinyi Li',
    edition: '2027',
    topic: 'astro',
    visual: 'spiral-galaxy',
    homepage: 'https://physics.ucdavis.edu/people/graduate-students',
    affiliation: '加州大学戴维斯分校 · 物理与天文学系博士生',
    background:
      'Andrew Wetzel 课题组，天体物理理论（宇宙学模拟）；本科在顾威组研究非常规超导与多体局化。',
    links: [
      { label: 'UC Davis 系名录', href: 'https://physics.ucdavis.edu/people/graduate-students' },
      { label: '论文 arXiv:2408.03939', href: 'https://arxiv.org/abs/2408.03939' },
    ],
  },
  {
    name: '赵奕祺',
    pinyin: 'Yiqi Zhao',
    edition: '2027',
    topic: 'photonics',
    visual: 'prism-split',
    homepage: 'https://mcmahon.aep.cornell.edu/people.html',
    affiliation: '康奈尔大学应用与工程物理系 · 博士生',
    background: 'Peter L. McMahon 课题组，可编程光子芯片与原位光子逆向设计。',
    links: [
      { label: 'McMahon 成员页', href: 'https://mcmahon.aep.cornell.edu/people.html' },
      { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=uTkjk5oAAAAJ' },
    ],
  },
  {
    name: '陈致真',
    pinyin: 'Zhizhen Chen',
    edition: '2027',
    topic: 'condensed',
    visual: 'vortex-flow',
    homepage: 'https://orcid.org/0009-0001-9084-6346',
    affiliation: '上海交大李政道研究所 · 物理与天文学院博士生',
    background: '蔡子课题组，非平衡态统计物理与周期驱动多体系统。',
    links: [
      { label: 'ORCID', href: 'https://orcid.org/0009-0001-9084-6346' },
      { label: 'ResearchGate', href: 'https://www.researchgate.net/scientific-contributions/Zhizhen-Chen-2307552845' },
    ],
  },
  {
    name: '缪婷文',
    pinyin: 'Tingwen Miao',
    edition: '2027',
    topic: 'condensed',
    visual: 'probe-contours',
    affiliation: '上海交大李政道研究所 / 物理与天文学院 · 2023 级本科直博生',
    background:
      '郑浩课题组，凝聚态物理。十八个月从零搭建极低温强磁场 AFM/STM 联用系统，主导国产首台套落地，专利在审。',
    links: [],
  },
]

const sessions2027: Session[] = [
  {
    id: '2027-01',
    start: '19:00',
    end: '19:40',
    kind: 'talk',
    topic: 'condensed',
    titleZh: 'AI autonomous lab',
    titleEn: 'AI Autonomous Lab',
    speaker: '周垚璋',
  },
  {
    id: '2027-02',
    start: '19:40',
    end: '19:55',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '机器学习可以用来做重整化吗？',
    titleEn: 'Can Machine Learning Do Renormalization?',
    speaker: '王若丞',
  },
  {
    id: '2027-03',
    start: '19:55',
    end: '20:15',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '非平衡态统计物理与周期驱动系统',
    titleEn: 'Nonequilibrium Statistical Physics and Periodically Driven Systems',
    speaker: '陈致真',
  },
  {
    id: '2027-04',
    start: '20:15',
    end: '20:25',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '我这半年横跳去手搓芯片的踩坑实录',
    titleEn: 'Half a Year of Hand-Fabricating Chips: Field Notes on Pitfalls',
    speaker: '刘子丰',
  },
  {
    id: '2027-05',
    start: '20:25',
    end: '20:50',
    kind: 'break',
    topic: 'break',
    titleZh: '中场休息',
    titleEn: 'Intermission',
  },
  {
    id: '2027-06',
    start: '20:50',
    end: '21:05',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '集成激光实现高保真单比特与两比特门',
    titleEn: 'High fidelity single- and two-qubit gates using integrated laser',
    speaker: '魏振宇',
  },
  {
    id: '2027-07',
    start: '21:05',
    end: '21:20',
    kind: 'talk',
    topic: 'astro',
    titleZh: '理论凝聚态物理学',
    titleEn: 'Theoretical Condensed Matter Physics',
    speaker: '李昕易',
  },
  {
    id: '2027-08',
    start: '21:20',
    end: '21:30',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '低温扫描探针显微镜的搭建',
    titleEn: 'Building a Low-Temperature Scanning Probe Microscope',
    speaker: '缪婷文',
  },
  {
    id: '2027-09',
    start: '21:30',
    end: '21:55',
    kind: 'talk',
    topic: 'photonics',
    titleZh: '免光刻的原位光子学逆向设计',
    titleEn: 'Lithography-free in situ photonic inverse design',
    speaker: '赵奕祺',
  },
  {
    id: '2027-10',
    start: '21:55',
    end: '',
    kind: 'discussion',
    topic: 'break',
    titleZh: '自由讨论',
    titleEn: 'Open discussion',
  },
]

const sessions2026: Session[] = [
  {
    id: '2026-01',
    start: '19:00',
    end: '19:30',
    kind: 'talk',
    topic: 'quantum',
    titleZh: 'QuanONet：用于微分方程求解的量子神经算子',
    titleEn:
      'QuanONet: Quantum Neural Operator with Application to Differential Equation',
    speaker: '王若丞',
  },
  {
    id: '2026-02',
    start: '19:30',
    end: '20:10',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '量子计算如何赋能拼车服务',
    titleEn: 'How Quantum Computing Empowers Ridesharing Services',
    speaker: '刘子丰',
  },
  {
    id: '2026-03',
    start: '20:10',
    end: '20:40',
    kind: 'talk',
    topic: 'astro',
    titleZh: '射电星系偏振与法拉第效应',
    titleEn: 'Radio Galaxy Polarization and the Faraday Effect',
    speaker: '龚亦飞',
  },
  {
    id: '2026-04',
    start: '20:40',
    end: '21:10',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '周期性驱动系统的相变与激发',
    titleEn:
      'Phase Transitions and Excitations in Periodically Driven Systems',
    speaker: '陈致真',
  },
  {
    id: '2026-05',
    start: '21:10',
    end: '21:30',
    kind: 'break',
    topic: 'break',
    titleZh: '中场休息',
    titleEn: 'Intermission',
  },
  {
    id: '2026-06',
    start: '21:30',
    end: '22:00',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '集成光子离子阱处理器上的拉曼量子比特操作',
    titleEn:
      'Raman Qubit Operation on an Integrated Photonic Ion Trap Processor',
    speaker: '魏振宇',
  },
  {
    id: '2026-07',
    start: '22:00',
    end: '22:40',
    kind: 'talk',
    topic: 'photonics',
    titleZh: '可编程线性与非线性光子学',
    titleEn: 'Programmable Linear and Nonlinear Photonics',
    speaker: '赵奕祺',
  },
  {
    id: '2026-08',
    start: '22:40',
    end: '23:10',
    kind: 'talk',
    topic: 'quantum',
    titleZh: 'SU(N) 费米-哈伯德模型的量子蒙特卡洛模拟',
    titleEn: 'Quantum Monte Carlo Simulations of SU(N) Fermi-Hubbard Model',
    speaker: '李昕易',
  },
]

const sessions2024: Session[] = [
  {
    id: '2024-01',
    start: '19:00',
    end: '19:10',
    kind: 'opening',
    topic: 'break',
    titleZh: '开场介绍',
    titleEn: 'Opening remarks',
  },
  {
    id: '2024-02',
    start: '19:10',
    end: '19:20',
    kind: 'talk',
    topic: 'astro',
    titleZh: '模拟银河系恒星形成过程',
    titleEn: 'Modeling the star formation process of galaxies',
    speaker: '陈致博',
  },
  {
    id: '2024-03',
    start: '19:20',
    end: '19:25',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '随便聊点 AFM 和 STM',
    titleEn: 'A casual chat about AFM and STM',
    speaker: '缪婷文',
  },
  {
    id: '2024-04',
    start: '19:25',
    end: '19:40',
    kind: 'talk',
    topic: 'astro',
    titleZh: '千特斯拉超强磁场产生与实验室天体物理',
    titleEn: 'Generating kilotesla magnetic fields and laboratory astrophysics',
    speaker: '石秉占',
  },
  {
    id: '2024-05',
    start: '19:40',
    end: '19:45',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '对称变分量子电路设计',
    titleEn: 'Symmetric variational quantum circuit design',
    speaker: '王若丞',
  },
  {
    id: '2024-06',
    start: '19:45',
    end: '19:50',
    kind: 'talk',
    topic: 'cross',
    titleZh: '吉战士与科研怪的决斗日常（第一话）',
    titleEn: 'Battle of Ji-warrior and research freaks (Episode 1)',
    speaker: '刘见喆',
  },
  {
    id: '2024-07',
    start: '19:50',
    end: '20:05',
    kind: 'talk',
    topic: 'condensed',
    titleZh: 'Floquet 调制下的双磁子',
    titleEn: 'Floquet modulating two-magnon',
    speaker: '郭禹恒',
  },
  {
    id: '2024-08',
    start: '20:05',
    end: '20:25',
    kind: 'talk',
    topic: 'cross',
    titleZh: '关于科研的人工智能',
    titleEn: 'Something about AI for Science',
    speaker: '吴尔杰',
  },
  {
    id: '2024-09',
    start: '20:25',
    end: '20:40',
    kind: 'talk',
    topic: 'astro',
    titleZh: '射电干涉',
    titleEn: 'Radio interferometry',
    speaker: '龚亦飞',
  },
  {
    id: '2024-10',
    start: '20:40',
    end: '21:00',
    kind: 'break',
    topic: 'break',
    titleZh: '中场休息',
    titleEn: 'Intermission',
  },
  {
    id: '2024-11',
    start: '21:00',
    end: '21:10',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '相变与分形',
    titleEn: 'Phase transition and fractal',
    speaker: '陈致真',
  },
  {
    id: '2024-12',
    start: '21:10',
    end: '21:25',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '用于 88Sr+ 囚禁离子量子计算机的激光系统设计',
    titleEn:
      'Laser System Design for 88Sr+ Trapped-ion Quantum Computer',
    speaker: '魏振宇',
  },
  {
    id: '2024-13',
    start: '21:25',
    end: '21:40',
    kind: 'talk',
    topic: 'photonics',
    titleZh: '用于经典与量子信息处理的二维可编程光子芯片',
    titleEn:
      'A two-dimensional programmable photonic chip for classical and quantum information processing',
    speaker: '赵奕祺',
  },
  {
    id: '2024-14',
    start: '21:40',
    end: '21:55',
    kind: 'talk',
    topic: 'condensed',
    titleZh: '在菱形四层石墨烯中可视化等自旋磁性结构',
    titleEn:
      'Visualizing isospin magnetic texture in rhombohedral tetralayer graphene',
    speaker: '周垚璋',
  },
  {
    id: '2024-15',
    start: '21:55',
    end: '22:05',
    kind: 'talk',
    topic: 'quantum',
    titleZh: '量子组合优化前沿问题',
    titleEn: 'Frontiers in quantum combinatorial optimization',
    speaker: '刘子丰',
  },
  {
    id: '2024-16',
    start: '22:05',
    end: '22:20',
    kind: 'talk',
    topic: 'cross',
    titleZh: '2022 年诺贝尔经济学奖解读',
    titleEn: 'Interpreting the 2022 Nobel Prize in Economic Sciences',
    speaker: '李润邦',
  },
  {
    id: '2024-17',
    start: '22:20',
    end: '22:25',
    kind: 'talk',
    topic: 'cross',
    titleZh: '灵巧手相关，随便聊聊',
    titleEn: 'A short chat about dexterous hands',
    speaker: '曾锐',
  },
  {
    id: '2024-18',
    start: '22:25',
    end: '',
    kind: 'discussion',
    topic: 'break',
    titleZh: '自由讨论',
    titleEn: 'Open discussion',
  },
]

export const editions: Edition[] = [
  {
    id: '2027',
    label: '第三届 · 2027',
    short: '第三届',
    status: 'upcoming',
    dateISO: EVENT_START_ISO,
    dateLabel: '2026.12.19',
    dateLong: '2026 年 12 月 19 日（周六）17:00–24:00',
    venue: '致远学院 204 ClassIn 全球教室',
    online: '腾讯会议 232-844-392 · 密码 123456',
    intro:
      '议程已公布：八场报告、中场休息与自由讨论。线下场次定于 12 月 19 日 17:00–24:00，在致远学院 204 ClassIn 全球教室举行；线上同步通过腾讯会议 232-844-392（密码 123456）进行。',
    stats: { talks: 8, span: '19:00–21:55', topics: '4 类' },
    highlights: [
      '8 场报告 + 中场休息 + 自由讨论',
      '第三届，2026 年 12 月 19 日（周六）17:00–24:00',
      '线下：致远学院 204 ClassIn 全球教室',
      '线上：腾讯会议 232-844-392（密码 123456）',
    ],
    sessions: sessions2027,
  },
  {
    id: '2026',
    label: '第二届 · 2026',
    short: '第二届',
    status: 'past',
    dateISO: '2025-12-06T19:00:00+08:00',
    dateLabel: '2025.12.06',
    dateLong: '2025 年 12 月 6 日（周六）19:00',
    venue: '致远学院 204-ClassIn 全球教室',
    online: '腾讯会议 542-374-878',
    intro:
      '7 场报告 + 20 分钟中场，从 19:00 一直聊到 23:10。量子计算与模拟是当晚的主线。',
    stats: { talks: 7, span: '19:00–23:10', topics: '4 类' },
    highlights: [
      '7 场报告 + 20 分钟中场',
      '量子计算/模拟 4 场',
      '首次使用 204-ClassIn 全球教室',
      '线上腾讯会议 542-374-878',
    ],
    sessions: sessions2026,
  },
  {
    id: '2024',
    label: '第一届 · 2024',
    short: '第一届',
    status: 'past',
    dateISO: '2024-12-07T19:00:00+08:00',
    dateLabel: '2024.12.07',
    dateLong: '2024 年 12 月 7 日（周六）19:00',
    venue: '致远学院 204 室',
    online: '腾讯会议 718-688-912',
    intro:
      '15 场报告 + 中场 + 长时间自由讨论。单场 5–20 分钟，主题横跨天体、凝聚态、量子、光子与 AI。',
    stats: { talks: 15, span: '19:00–22:25+', topics: '5 类' },
    highlights: [
      '15 场报告 + 自由讨论',
      '单场 5–20 分钟，节奏轻快',
      '主题横跨天体、凝聚态、量子、光子与 AI',
      '第一届，2019 级致远物理方向',
    ],
    sessions: sessions2024,
  },
]

export const schedulePage = {
  meta: ['咯咯物理奇妙夜', '2026.12.19 17:00–24:00'],
  kicker: 'THREE YEARS',
  word: 'AGENDA',
  titleZh: '议程',
  intro:
    '2027 议程已公布：八场报告，19:00 开始；线下场次 12 月 19 日 17:00–24:00 在致远学院 204 ClassIn 全球教室举行。可切换 2027 / 2026 / 2024 并按议题筛选。',
  emptyTitle: '2027 议程正在征集中',
  emptyBody:
    '报告申报与议程编排同步进行。欢迎把题目和摘要发到 phyconf@163.com，主题注明“报告申报 - 姓名”。',
  emptyCta: '邮件申报报告',
  allTopics: '全部议题',
  shown: (n: number, total: number) => `显示 ${n} / ${total} 场报告`,
  breakLabel: '休息与讨论',
}

export const venue = {
  tbd: false,
  eyebrow: 'VENUE & ONLINE',
  name: '致远学院 204 ClassIn 全球教室',
  room: '204',
  roomLabel: 'ClassIn 全球教室 · 致远学院',
  address:
    '上海交通大学闵行校区 致远学院（光彪楼）204 室 · 东川路 800 号',
  intro:
    '本届线下会场在致远学院（老校园地图中的光彪楼）204 ClassIn 全球教室。从东川路 800 号门入校，沿思源南路步行至东区大转盘，光彪楼就在转盘西北侧；进楼后按现场指引前往 204。第一次来也没关系，我们会提供入校与签到指引。',
  rows: [
    {
      icon: 'map',
      text: '东川路 800 号门 → 思源南路 → 东区大转盘 → 光彪楼（致远学院）204',
    },
    {
      icon: 'train',
      text: '地铁 5 号线东川路站下车，步行或骑行入校；建议预留 20–30 分钟',
    },
    {
      icon: 'accessibility',
      text: '如需无障碍、特殊饮食或其他支持，请提前邮件联系',
    },
  ],
  onlineLabel: '线上参会',
  onlineValue: '腾讯会议 232-844-392（限 50 人） · 密码 123456',
  mapLinks: [
    {
      label: '高德地图',
      href: 'https://uri.amap.com/search?keyword=上海交通大学致远学院&city=310000',
    },
    {
      label: '百度地图',
      href: 'https://map.baidu.com/search/上海交通大学致远学院',
    },
    {
      label: '交大校园地图',
      href: 'https://map.sjtu.edu.cn/',
    },
  ] as { label: string; href: string }[],
}

export const tiers: {
  id: string
  name: string
  price: string
  priceNote?: string
  tag: string
  tone: 'gold' | 'volt' | 'ember'
  desc: string
  detail: string
  cta: string
  featured?: boolean
  subject?: string
}[] = [
  {
    id: 'offline',
    name: '线下参会',
    price: 'FREE',
    tag: '推荐',
    tone: 'gold',
    desc: '现场座位 · 中场茶歇 · 自由讨论',
    detail:
      '12 月 19 日 17:00–24:00，致远学院 204 ClassIn 全球教室。无需报名，欢迎直接 walk in。',
    cta: '邮件咨询',
    featured: true,
    subject: '参会咨询 - 2027 咯咯物理奇妙夜',
  },
  {
    id: 'online',
    name: '线上参会',
    price: 'FREE',
    tag: '已公布',
    tone: 'volt',
    desc: '线上同步 · 腾讯会议 232-844-392 · 限 50 人',
    detail: '腾讯会议 232-844-392，密码 123456（限 50 人）；12 月 19 日 17:00–24:00 线上同步。无需报名，直接入会即可。',
    cta: '邮件咨询',
    subject: '线上参会咨询 - 2027 咯咯物理奇妙夜',
  },
  {
    id: 'talk',
    name: '申报报告',
    price: '15–30',
    priceNote: '分钟',
    tag: '征集中',
    tone: 'gold',
    desc: '中英文题目 + 摘要 · 量子 / 天体 / 光子 / 凝聚态 / 交叉',
    detail: '建议 15–30 分钟；也欢迎 5 分钟闪电报告。',
    cta: '邮件申报',
    subject: '报告申报 - 姓名',
  },
]

export const attend = {
  eyebrow: 'ATTEND',
  title: '免费，无需报名，直接来就好。',
  note: '无需报名，欢迎直接 walk in；想作报告的同学请发送邮件至 phyconf@163.com 申报。',
}

export const questions = [
  'AI黑箱预测与“物理直觉”的边界',
  'AI能否独立“发现”全新物理定律？',
  '大科学装置 vs. 桌面级精密测量：谁将主导下一代突破？',
  '诺奖“破圈”背景下，当代物理学的学科边界在哪里？',
  '自动化实验室兴起，实验物理博士的技能树如何重塑？',
  '大型对撞机未见新粒子，高能物理该如何寻找新范式？',
  '量子计算从纠错迈向实用化，还有哪些底层物理障碍？',
  '“室温超导”等争议后，物理界如何重建实验复现机制？',
  '算力霸权时代，大规模数值模拟正在取代解析推导吗？',
  '拓扑与莫尔超晶格之后，凝聚态物理的下一个爆发点在哪？',
  '非平衡统计与活性物质，能否从底层解释生命涌现？',
  '“时空源于量子纠缠”：是深刻洞见还是数学类比？',
  '物理第一性原理建模，能为“世界模型”与具身智能带来什么？',
  '核聚变商业化热潮下，哪些基础物理难题被低估了？',
  '缺乏直接实验验证时，前沿理论物理的评价标准是什么？',
  '海量预印本与AI写作冲击下，物理学同行评审该如何演进？',
  '物理博士跨界生物、AI或金融，最不可替代的优势是什么？',
  '物理研究实现“数据代码全开源、一键复现”的现实阻碍',
  '大合作组时代，青年物理学者如何建立独立的学术辨识度？',
  '从追求对称简洁到拥抱复杂无序，物理学的“审美”变了吗？',
  '统计物理方法能否真正揭开大语言模型“涌现”的黑箱？',
  '物理信息神经网络（PINN）能否取代传统偏微分方程数值求解？',
  '量子机器学习：是真正的算力革命还是过度炒作的泡沫？',
  '符号回归与AI自动推导，会如何改变理论物理的日常工作流？',
  '面对AI算力能耗危机，物理计算与类脑芯片能提供哪些破局思路？',
  '科学基础模型（Foundation Models）会统一材料与分子模拟吗？',
  '当AI能读完所有文献并提出假设，物理博士的核心价值在哪？',
  '暗物质直接探测屡屡扑空，我们是否找错了方向？',
  '哈勃张力（Hubble Tension）是否预示着标准宇宙学模型的重构？',
  '韦伯望远镜（JWST）的早期星系观测，对现有物理理论冲击有多大？',
  '桌面级量子实验能否在实验室里真正检验量子引力？',
  '引力波天文学进入常态化观测，下一个颠覆性发现会是什么？',
  '黑洞信息悖论的最新进展，距离终极解答还有多远？',
  '中微子物理与精确测量，能否成为超越标准模型的突破口？',
  '二维材料与范德华异质结：从实验室新奇物态到器件应用有多远？',
  '交错磁体（Altermagnetism）等新磁相，会重塑自旋电子学吗？',
  '时间晶体与非平衡物态，究竟是理论玩具还是具有应用潜力？',
  '拓扑量子计算（如马约拉纳费米子）的实验验证为何如此艰难？',
  '冷原子量子模拟：它能解决传统凝聚态物理算不出的强关联难题吗？',
  '阿秒激光与超快光学，如何改写我们对电子动力学瞬态过程的认知？',
  '非厄米物理与宇称-时间（PT）对称性，带来了哪些颠覆性器件思路？',
  '玻璃态转变与无序系统：为何仍是凝聚态物理最顽固的未解之谜？',
  '高压物理探索超导的极限，与常压实用化之间存在不可逾越的鸿沟吗？',
  '平带物理与强关联效应，能否成为设计高温超导体的通用路线图？',
  '量子精密测量突破标准量子极限，哪些领域会最先迎来质变？',
  '突破摩尔定律的物理极限，下一代低功耗逻辑器件押注哪条路线？',
  '物理法则能否从底层解释大脑意识与神经系统的信息处理？',
  '蛋白质结构预测之后，生物物理如何攻克动态构象与细胞级模拟？',
  '复杂气候系统的临界点预测，非平衡物理能贡献多大力量？',
  '湍流问题在AI与超算时代，有望迎来实质性理论突破吗？',
  '软物质与活性物质研究，如何启发新一代自主微纳机器人？',
  '能源存储与下一代电池的瓶颈，本质上是材料问题还是物理问题？',
  '光伏与能量转换效率逼近理论极限，新物理机制还有多少挖掘空间？',
  '经济物理与社会物理：用物理模型预测人类社会靠谱吗？',
  '量子力学测量问题与多世界诠释：在当代实验面前还有讨论必要吗？',
  '还原论 vs. 层展论（Emergence）：当代物理学更倾向哪一边？',
  '数据驱动的科研范式，正在削弱“假设驱动”的传统物理方法吗？',
  '物理实验中的“负结果”为何难以发表？这造成了多大的学术浪费？',
  '开源硬件与低成本模块化仪器，能打破高端物理实验的经费壁垒吗？',
  '云实验室与远程实验普及，会改变物理实验的协作与共享模式吗？',
  '液氦短缺与极端低温成本飙升，对低温物理研究冲击有多大？',
  '物理实验仪器的“黑盒化”：商业设备普及是否削弱了学生的动手能力？',
  '海量天文与对撞机数据的处理瓶颈，物理学家需要变成数据工程师吗？',
  '物理博士培养：应该追求“宽口径通才”还是“极窄领域专才”？',
  '学术界“非升即走”与高内卷下，需要十年磨一剑的基础物理何去何从？',
  '科研经费向热门应用倾斜，冷门纯基础物理该如何生存？',
  '物理博士进入工业界研发（R&D），最大的水土不服是什么？',
  '“顶刊导向”的评价体系，是否在催生大量精致但无趣的灌水研究？',
  '跨学科合作中，物理学家与其他学科最大的沟通壁垒是什么？',
  '国际地缘政治变化，对大型国际物理合作装置有何深远影响？',
  'AI时代，大学物理与研究生核心课程体系应该如何彻底重构？',
  '应用物理研究中，学术开源发表与商业专利保护如何平衡？',
  '物理研究中的“军民两用”与伦理边界，青年学者该如何面对？',
  '为什么近年来物理学很少再出现爱因斯坦、费曼式的“全能大师”？',
  '物理学术会议的未来：线上交流便捷，线下研讨会不可替代的价值在哪？',
  '预印本（arXiv）时代，传统物理学术期刊还有存在的必要吗？',
  '科研工具的AI化，会不会导致物理博士基础数理推导能力的退化？',
  '当理论预测与实验测量出现微小偏差，如何判断是新物理还是系统误差？',
  '物理科普的“娱乐化”与“玄学化”，科研人员该如何有效纠偏？',
  '实验室里的“玄学”与不可复现技巧：隐性知识该如何科学化传承？',
  '强激光与等离子体物理，能否让“桌面级粒子加速器”成为现实？',
  '超材料与声子晶体，如何实现对光、声、热流的极端调控？',
  '量子热力学：在微观纳米尺度下，热力学定律需要如何重新改写？',
  '拓扑光子学与集成光芯片，会成为后摩尔时代算力的新基石吗？',
  '极端条件（超强磁场、超高压、极低温）下的物态探索还有多少惊喜？',
  '物理定律本身会随宇宙演化而改变吗？如何设计精密实验去检验？',
  '宇宙早期暴胀理论：是唯一合理选项，还是存在更具说服力的替代方案？',
  '量子纠缠在宏观看得见的尺度上，究竟能维持到什么边界？',
  '多信使天文学时代，粒子物理与天体物理的融合将催生哪些新方向？',
  '空间探测与微重力环境，能为哪些地面受限的基础物理实验打开新窗？',
  '物理学家跨界做AI理论，最大的思维盲区是什么？',
  '面对科研中的高频试错与长期无产出，物理博士如何应对心理耗竭？',
  '导师课题组的“大而全”与“小而美”，哪种模式更利于培养顶尖物理学者？',
  '物理实验数据的“过度美化”与选择性呈现，行业内的灰线在哪里？',
  '开源大模型辅助写代码和论文，物理界的学术诚信红线该如何划定？',
  '工业界（如科技巨头）主导前沿物理研究（如量子计算），对高校是机遇还是威胁？',
  '物理学的下一个“黄金时代”已经结束，还是正在以我们未察觉的方式开启？',
  '如果从零开始设计一个面向2035年的物理实验室，最核心的配置是什么？',
  '面对高度细分化的物理二级学科，不同方向之间还有共同语言吗？',
  '抛开经费与发表压力，你心目中当下最值得赌上职业生涯的物理问题是什么？',
]

export const faq = [
  {
    q: '需要报名吗？',
    a: '不需要。活动免费，无需提前报名，线下直接到场（walk in）即可；线上直接加入腾讯会议 232-844-392（密码 123456）即可。',
  },
  {
    q: '线上怎么参加？',
    a: '线上通过腾讯会议进行：会议号 232-844-392，密码 123456（限 50 人），12 月 19 日 17:00–24:00 同步。无需报名，直接入会即可。',
  },
  {
    q: '报告多长？',
    a: '往届单场从 5 分钟到 40 分钟不等。2027 建议 15–30 分钟，也欢迎 5 分钟闪电报告；最终时长以议程为准。',
  },
  {
    q: '使用什么语言？',
    a: '中文为主，报告题目保留中英对照；幻灯片可以使用中文或英文。',
  },
  {
    q: '会有录像或照片直播吗？',
    a: '视讲者授权而定。2026 年海报提供了照片直播入口，2027 年的直播与回放安排将在会前公布。',
  },
  {
    q: '地点和无障碍支持？',
    a: '线下会场为致远学院 204 ClassIn 全球教室（上海交通大学闵行校区，老校园地图中的光彪楼）。从东川路 800 号门入校，沿思源南路步行至东区大转盘即可看到光彪楼。如需无障碍、特殊饮食或其他支持，请提前邮件联系，我们会尽量安排。',
  },
]

export const cta = {
  line: '同一个夜晚，第三届。',
  sub: '把问题带到光下。',
  primary: { label: '欢迎直接 walk in', href: site.registrationUrl },
  secondary: { label: '查看三年议程', href: link('pages/schedule.html') },
}

export const footer = {
  tagline:
    '2026.12.19 17:00–24:00 · 致远学院 204 ClassIn 全球教室 · 免费参会',
  organizer: '主办：上海交通大学物理学院 / 致远学院 · 致远物理咯咯',
  columns: [
    {
      title: '活动',
      links: [
        { label: '关于', href: link('#about') },
        { label: '本届', href: link('#this-year') },
        { label: '讲者', href: link('#speakers') },
        { label: '往届', href: link('#archive') },
        { label: '新闻', href: link('pages/news.html') },
        { label: '议程', href: link('pages/schedule.html') },
      ],
    },
    {
      title: '联系',
      links: [
        { label: 'phyconf@163.com', href: `mailto:${site.email}` },
        { label: '上海交通大学', href: 'https://www.sjtu.edu.cn' },
        { label: '致远学院', href: 'https://zhiyuan.sjtu.edu.cn/' },
      ],
    },
  ],
  credit: {
    label: 'Template by VibeFather',
    href: 'https://vibefather.ai/t/design-conference-website',
  },
}
