import { useEffect, useMemo, useState } from 'react'
import { RG_BLOCK_SPIN } from '../content/rgBlockspinData'
import {
  C,
  compact,
  font,
  Readout,
  Slider,
  Svg,
  Toggle,
  Toolbar,
  useInView,
} from './figureKit'

/* ------------------------------------------------------------------ *
 * 01 · 14 篇文献全景图（HTML 卡片，可点击）
 * ------------------------------------------------------------------ */

type Paper = {
  code: string
  name: string
  venue: string
  result: string
  detail: string
}

const ROUTES: {
  key: string
  num: string
  title: string
  count: string
  sub: string
  color: string
  papers: Paper[]
}[] = [
  {
    key: 'forward',
    num: '01',
    title: '正向重整化',
    count: '4 篇',
    sub: '微观点阵 → 有效理论',
    color: C.gold,
    papers: [
      {
        code: '01',
        name: 'Holland 等',
        venue: 'PRL 2026',
        result: '4D SU(3) 经典完美不动点作用量',
        detail:
          '用规范等变卷积网络参数化 RG 改进的 FP 作用量；格距放粗到 a = 0.14 fm，梯度流观测量误差仍低于 1%。',
      },
      {
        code: '02',
        name: 'Cellini 等',
        venue: 'arXiv 2026 · 预印本',
        result: '随机流 + Jarzynski 等式重构有效作用量',
        detail:
          '随机分块 + 条件归一化流 + Jarzynski 等式，用一个 3×3 局域模板无偏估计粗粒化后的有效作用量。',
      },
      {
        code: '03',
        name: 'Vahedi 等',
        venue: 'MLST 2026',
        result: 'GNN 学无序自旋链的强无序 RG',
        detail:
          '让图神经网络直接学 SDRG 每一步该消去哪根耦合键，配对准确率约 0.94，并免重训推广到有限温度。',
      },
      {
        code: '04',
        name: 'Alvez 等',
        venue: 'arXiv 2026 · 预印本',
        result: '尺度共享网络外推 L = 1024 渗流',
        detail:
          '同一套局部权重在每层尺度复用，只在小格点训练却可递归外推到 L = 1024，拟合出 p_c = 0.59295 ± 0.00023。',
      },
    ],
  },
  {
    key: 'inverse',
    num: '02',
    title: '逆向重整化',
    count: '6 篇',
    sub: '粗尺度 → 造梦补短程',
    color: C.blue,
    papers: [
      {
        code: '05',
        name: 'Rançon 等',
        venue: 'PRE 2026',
        result: '3 参数梦出 2D Ising 临界态',
        detail:
          '从单个宏观自旋出发，3 个可训练参数的极简网络递归倍增 7 次，直接生成 128×128 的临界构型。',
      },
      {
        code: '06',
        name: 'Bauer 等',
        venue: 'SciPost 2025',
        result: '4×4 超分辨至 128×128 φ⁴',
        detail:
          'IR/UV-Matching 超分辨率归一化流：只在 4×4 粗格跑 MCMC，参数约为整卷流的五分之一。',
      },
      {
        code: '07',
        name: 'Hasenfratz 等 · a',
        venue: 'arXiv 2026 · 预印本',
        result: '完美分块级联直达 L = 2048',
        detail:
          '把分块拆成可逆平滑 + 抽点，优化完美分块条件；只在 L ≤ 32 训练一次条件流，随后递归级联放大。',
      },
      {
        code: '08',
        name: 'Hasenfratz 等 · b',
        venue: 'arXiv 2026 · 预印本',
        result: '级联的构造与验证',
        detail:
          '姊妹篇给出验证：Binder 累积量、ξ/L 与双 Z₂ 对称破缺扇区全部对齐精确基准，并标出相关热方向的慢弛豫。',
      },
      {
        code: '09',
        name: 'Singha 等',
        venue: 'ICLR 2025',
        result: 'RiGCS 借尺度不变性提速',
        detail:
          '多层级蒙特卡洛 + 序贯迁移初始化，补上有限尺寸破坏的尺度不变性；128² 伊辛的 ESS 抬升数个数量级。',
      },
      {
        code: '10',
        name: 'Bandini 等',
        venue: 'arXiv 2026 · 预印本',
        result: 'WCRG 阻挫采样 O(log L)',
        detail:
          '小波条件重整化群在受挫 BNNNI 模型上从数据里学多尺度涨落，把总采样复杂度压到 O(log₂ L)。',
      },
    ],
  },
  {
    key: 'ai',
    num: '03',
    title: 'RG 改造 AI',
    count: '4 篇',
    sub: '物理原理 → 新生成 / 标度律',
    color: C.green,
    papers: [
      {
        code: '11',
        name: 'Masuki 等',
        venue: 'Newton 2026',
        result: 'Polchinski RG 加速扩散模型',
        detail:
          '用 Polchinski RG 方程取代各向同性白噪声，正向按波数截断擦除细节；采样速度最高加快一个数量级。',
      },
      {
        code: '12',
        name: 'Masuki 等',
        venue: 'arXiv 2026 · 预印本',
        result: 'RGFM 以 O(ln L) 局部补丁保长程关联',
        detail:
          '利用准局域性与尺度分离，证明每步只需 O(Λ⁻¹[ln L + ln(1/ε)]) 的局部补丁即可追踪全局概率流。',
      },
      {
        code: '13',
        name: 'Hao 等',
        venue: 'arXiv 2026 · 预印本',
        result: 'RINO 喷注跨能标无标签蒸馏',
        detail:
          '用 k_T 层级聚类构造物理对齐的师生多尺度视图，在纯 QCD 背景喷注上做 DINO 式自蒸馏。',
      },
      {
        code: '14',
        name: 'Howard 等',
        venue: 'MLST 2025',
        result: 'NNGP 动量壳推导标度律',
        detail:
          '在神经网络高斯过程里按 Wilson 方式积掉不可学的紫外壳，直接把大模型的神经标度律推出来。',
      },
    ],
  },
]

function PaperLandscape({ title }: { title: string }) {
  const [selected, setSelected] = useState<string | null>(null)
  const picked = ROUTES.flatMap((route) => route.papers).find(
    (paper) => paper.code === selected,
  )

  return (
    <div className="bg-[#10162F]" aria-label={title}>
      <div className="px-4 pt-5 sm:px-5">
        <p className="display text-[19px] font-extrabold leading-snug sm:text-[21px]">
          14 篇文献，三条路线
        </p>
        <p className="mt-1 text-[12px] leading-relaxed text-mute">
          2025–2026 年机器学习 × 重整化群的前沿全景。点击任意条目，看这一篇解决了哪一块。
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {ROUTES.map((route) => (
            <div
              key={route.key}
              className="border border-line/60 bg-night/50"
              style={{ borderLeft: `3px solid ${route.color}` }}
            >
              <div className="border-b border-line/50 px-3 py-2">
                <p
                  className="font-mono text-[9px] uppercase tracking-[0.14em]"
                  style={{ color: route.color }}
                >
                  {route.num} · {route.count}
                </p>
                <p className="display mt-0.5 text-[13.5px] font-extrabold leading-tight">
                  {route.title}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-mute">{route.sub}</p>
              </div>
              <ul className="space-y-1 p-1.5">
                {route.papers.map((paper) => {
                  const active = selected === paper.code
                  return (
                    <li key={paper.code}>
                      <button
                        type="button"
                        onClick={() => setSelected(active ? null : paper.code)}
                        aria-pressed={active}
                        className={[
                          'w-full border px-2 py-1.5 text-left transition-colors',
                          active
                            ? 'border-gold/70 bg-gold/10'
                            : 'border-transparent hover:border-line/70 hover:bg-deep/40',
                        ].join(' ')}
                      >
                        <span className="flex flex-wrap items-baseline gap-x-1.5">
                          <span className="font-mono text-[8.5px] text-gold">
                            [{paper.code}]
                          </span>
                          <span className="text-[11.5px] font-semibold leading-tight text-bone">
                            {paper.name}
                          </span>
                          <span className="ml-auto font-mono text-[8px] tracking-[0.02em] text-mute/75">
                            {paper.venue}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-[10.5px] leading-snug text-mute">
                          {paper.result}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Readout>
        {picked ? (
          <>
            <span className="font-mono text-[10px] text-gold">[{picked.code}]</span>{' '}
            <span className="font-semibold text-bone">
              {picked.name} · {picked.venue}
            </span>
            —— {picked.detail}
          </>
        ) : (
          '三条路线协同推进：正向学粗粒化、逆向破临界慢化、重整化反哺 AI 理论与架构。'
        )}
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 02 · 格距误差曲线（SVG + 滑块）
 * ------------------------------------------------------------------ */

const G_X0 = 78
const G_X1 = 762
const G_Y0 = 86
const G_Y1 = 392
const G_AMIN = 0.03
const G_AMAX = 0.15
const G_ERRMAX = 14.2

const gaugeX = (a: number) =>
  G_X0 + ((a - G_AMIN) / (G_AMAX - G_AMIN)) * (G_X1 - G_X0)
const gaugeY = (err: number) => G_Y1 - (err / G_ERRMAX) * (G_Y1 - G_Y0)

const errWilson = (a: number) => 12.5 * (a / 0.14) ** 2 + 0.3
const errSymanzik = (a: number) => 3.8 * (a / 0.14) ** 2 + 0.12
const errFP = (a: number) => 0.58 * (a / 0.14) ** 2 + 0.08

function curvePath(fn: (a: number) => number) {
  let d = ''
  for (let i = 0; i <= 60; i += 1) {
    const a = G_AMIN + ((G_AMAX - G_AMIN) * i) / 60
    d += `${i === 0 ? 'M' : 'L'}${gaugeX(a).toFixed(1)} ${gaugeY(fn(a)).toFixed(1)}`
  }
  return d
}

const CURVE_WILSON = curvePath(errWilson)
const CURVE_SYMANZIK = curvePath(errSymanzik)
const CURVE_FP = curvePath(errFP)

function GaugeError({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [a, setA] = useState(0.14)

  const wilson = errWilson(a)
  const symanzik = errSymanzik(a)
  const fp = errFP(a)

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 470">
        <text x="24" y="38" fill={C.bone} fontSize="24" fontWeight="700" fontFamily={font}>
          4D SU(3) 规范场：粗格子上也能算连续极限？
        </text>
        <text x="24" y="66" fill={C.mute} fontSize="16" fontFamily={font}>
          梯度流观测量相对离散化误差，越低越好
        </text>

        {[0, 2, 4, 6, 8, 10, 12, 14].map((value) => (
          <g key={value}>
            <line
              x1={G_X0}
              y1={gaugeY(value)}
              x2={G_X1}
              y2={gaugeY(value)}
              stroke={C.line}
              strokeWidth="1"
              opacity="0.45"
            />
            <text
              x={G_X0 - 10}
              y={gaugeY(value) + 5}
              textAnchor="end"
              fill={C.mute}
              fontSize="13"
              fontFamily={font}
            >
              {value}
            </text>
          </g>
        ))}

        <rect
          x={G_X0}
          y={gaugeY(1)}
          width={G_X1 - G_X0}
          height={G_Y1 - gaugeY(1)}
          fill={C.gold}
          opacity="0.08"
        />
        <line
          x1={G_X0}
          y1={gaugeY(1)}
          x2={G_X1}
          y2={gaugeY(1)}
          stroke={C.gold}
          strokeWidth="1.2"
          strokeDasharray="6 5"
        />
        <text x={G_X0 + 8} y={gaugeY(1) - 8} fill={C.gold} fontSize="14" fontFamily={font}>
          1% 离散化误差阈值
        </text>

        {[
          { d: CURVE_WILSON, color: C.red, delay: 0 },
          { d: CURVE_SYMANZIK, color: C.blue, delay: 120 },
          { d: CURVE_FP, color: C.gold, delay: 240 },
        ].map((curve) => (
          <path
            key={curve.color}
            d={curve.d}
            fill="none"
            stroke={curve.color}
            strokeWidth={curve.color === C.gold ? 3 : 2.2}
            strokeLinecap="round"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: inView ? 0 : 1,
              transition: `stroke-dashoffset 1100ms ease ${curve.delay}ms`,
            }}
          />
        ))}

        <line
          x1={gaugeX(a)}
          y1={G_Y0}
          x2={gaugeX(a)}
          y2={G_Y1}
          stroke={C.bone}
          strokeWidth="1.2"
          opacity="0.55"
          strokeDasharray="3 4"
        />
        {[
          { value: wilson, color: C.red },
          { value: symanzik, color: C.blue },
          { value: fp, color: C.gold },
        ].map((point) => (
          <circle
            key={point.color}
            cx={gaugeX(a)}
            cy={gaugeY(point.value)}
            r="6"
            fill={point.color}
            stroke={C.bg}
            strokeWidth="2"
          />
        ))}

        <g transform="translate(104 118)">
          {[
            { color: C.gold, label: 'ML 经典完美不动点作用量', y: 0 },
            { color: C.blue, label: '常规 Symanzik 改进（示意）', y: 26 },
            { color: C.red, label: '标准 Wilson 作用量（示意）', y: 52 },
          ].map((item) => (
            <g key={item.label} transform={`translate(0 ${item.y})`}>
              <line x1="0" y1="0" x2="26" y2="0" stroke={item.color} strokeWidth="3" />
              <text x="36" y="5" fill={C.bone} fontSize="14" fontFamily={font}>
                {item.label}
              </text>
            </g>
          ))}
        </g>

        <text
          x={(G_X0 + G_X1) / 2}
          y={G_Y1 + 44}
          textAnchor="middle"
          fill={C.mute}
          fontSize="14"
          fontFamily={font}
        >
          晶格间距 a (fm)　→　越往右，格点越粗、算力越省
        </text>
      </Svg>

      <Toolbar>
        <Slider
          label="格距 a"
          value={a}
          min={0.04}
          max={0.15}
          step={0.005}
          display={`${a.toFixed(3)} fm`}
          onChange={setA}
        />
        {[0.05, 0.1, 0.14].map((preset) => (
          <Toggle key={preset} active={Math.abs(a - preset) < 1e-6} onClick={() => setA(preset)}>
            a = {preset.toFixed(2)}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        在 a = {a.toFixed(3)} fm：标准 Wilson {wilson.toFixed(1)}% · Symanzik{' '}
        {symanzik.toFixed(1)}% · ML 完美不动点 <span className="text-gold">{fp.toFixed(2)}%</span>
        {fp < 1 ? '，仍在 1% 阈值以内。' : '，已越过 1% 阈值。'}
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 03 · 块自旋粗粒化演示（SVG，真实数值位图）
 * ------------------------------------------------------------------ */

function decodeLevel(level: { size: number; bits: string }) {
  const binary = atob(level.bits)
  const L = level.size
  const bits: boolean[] = []
  for (let i = 0; i < L * L; i += 1) {
    bits.push(((binary.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1) === 1)
  }
  return bits
}

function buildGridPath(bits: boolean[], L: number) {
  let d = ''
  for (let y = 0; y < L; y += 1) {
    let x = 0
    while (x < L) {
      if (!bits[y * L + x]) {
        x += 1
        continue
      }
      let run = 1
      while (x + run < L && bits[y * L + x + run]) run += 1
      d += `M${x} ${y}h${run}v1h-${run}z`
      x += run
    }
  }
  return d
}

const GRID_PATHS = {
  critical: RG_BLOCK_SPIN.critical.map((level) => ({
    L: level.size,
    d: buildGridPath(decodeLevel(level), level.size),
  })),
  off: RG_BLOCK_SPIN.off.map((level) => ({
    L: level.size,
    d: buildGridPath(decodeLevel(level), level.size),
  })),
}

const BS_LEFT = 52
const BS_RIGHT = 448
const BS_TOP = 108
const BS_SIZE = 296

function BlockSpin({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [showBlocks, setShowBlocks] = useState(true)

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setStep((current) => {
        if (current >= 3) {
          setPlaying(false)
          return 3
        }
        return current + 1
      })
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [playing, step])

  const togglePlay = () => {
    if (step >= 3) setStep(0)
    setPlaying((value) => !value)
  }

  const left = GRID_PATHS.critical[step]
  const right = GRID_PATHS.off[step]
  const cell = BS_SIZE / left.L

  const blockLines = useMemo(() => {
    if (!showBlocks || left.L > 32) return []
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = []
    for (let k = 1; k < left.L / 2; k += 1) {
      const offset = k * 2 * cell
      lines.push({
        x1: BS_LEFT + offset,
        y1: BS_TOP,
        x2: BS_LEFT + offset,
        y2: BS_TOP + BS_SIZE,
      })
      lines.push({
        x1: BS_LEFT,
        y1: BS_TOP + offset,
        x2: BS_LEFT + BS_SIZE,
        y2: BS_TOP + offset,
      })
    }
    return lines
  }, [showBlocks, left.L, cell])

  const notes = [
    '64×64：临界态是一大片跨尺度连贯的畴，畴壁轮廓不规则；偏离临界则接近随机噪声。',
    '32×32：临界态的畴壁仍保有分形轮廓；随机噪声经一次多数投票开始结成团块。',
    '16×16：临界态依然有清晰的跨尺度结构；噪声团块继续变粗。',
    '8×8：临界态保留大尺度畴与边界；偏离临界已被平均成接近单一相。',
  ]

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 440">
        <text x="24" y="36" fill={C.bone} fontSize="24" fontWeight="700" fontFamily={font}>
          实空间块自旋：临界态自相似，非临界态坍缩
        </text>
        <text x="24" y="64" fill={C.mute} fontSize="16" fontFamily={font}>
          每次把 2×2 格点按多数投票合并成一个粗格点
        </text>

        <text x={BS_LEFT} y="94" fill={C.gold} fontSize="16" fontWeight="700" fontFamily={font}>
          临界态 · {left.L}×{left.L}
        </text>
        <text x={BS_RIGHT} y="94" fill={C.mute} fontSize="16" fontFamily={font}>
          偏离临界 · {right.L}×{right.L}
        </text>

        <rect x={BS_LEFT} y={BS_TOP} width={BS_SIZE} height={BS_SIZE} fill={C.card} />
        <rect x={BS_RIGHT} y={BS_TOP} width={BS_SIZE} height={BS_SIZE} fill={C.card} />

        <g
          transform={`translate(${BS_LEFT} ${BS_TOP}) scale(${cell})`}
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 500ms ease' }}
        >
          <path d={left.d} fill={C.gold} shapeRendering="crispEdges" />
        </g>
        <g
          transform={`translate(${BS_RIGHT} ${BS_TOP}) scale(${cell})`}
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 500ms ease' }}
        >
          <path d={right.d} fill={C.gold} shapeRendering="crispEdges" />
        </g>

        {blockLines.map((line, index) => (
          <line
            key={index}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={C.bg}
            strokeWidth="1"
            opacity="0.5"
          />
        ))}

        <rect
          x={BS_LEFT}
          y={BS_TOP}
          width={BS_SIZE}
          height={BS_SIZE}
          fill="none"
          stroke={C.gold}
          strokeWidth="1.5"
          opacity="0.5"
        />
        <rect
          x={BS_RIGHT}
          y={BS_TOP}
          width={BS_SIZE}
          height={BS_SIZE}
          fill="none"
          stroke={C.line}
          strokeWidth="1.5"
        />

        <text x={BS_LEFT} y={BS_TOP + BS_SIZE + 24} fill={C.mute} fontSize="13" fontFamily={font}>
          金色 = 自旋向上
        </text>
        <text
          x={BS_RIGHT + BS_SIZE}
          y={BS_TOP + BS_SIZE + 24}
          textAnchor="end"
          fill={C.mute}
          fontSize="13"
          fontFamily={font}
        >
          64² 起始场 · 3 次多数投票
        </text>
      </Svg>

      <Toolbar>
        {[0, 1, 2, 3].map((index) => (
          <Toggle key={index} active={step === index} onClick={() => setStep(index)}>
            {[64, 32, 16, 8][index]}×{[64, 32, 16, 8][index]}
          </Toggle>
        ))}
        <Toggle active={playing} onClick={togglePlay}>
          {playing ? '暂停' : '自动粗粒化'}
        </Toggle>
        <Toggle active={showBlocks} onClick={() => setShowBlocks((value) => !value)}>
          2×2 分块
        </Toggle>
      </Toolbar>
      <Readout>{notes[step]}</Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 04 · 渗流潜空间流 + 有限尺寸标度（SVG + 滑块）
 * ------------------------------------------------------------------ */

const P_CX = 214
const P_CY = 286
const P_SPAN_X = 150
const P_SPAN_Y = 118

const PERC_TRAJECTORIES = [-0.65, -0.25, 0.25, 0.65].flatMap((y0) =>
  [-1, 1].map((sign) => {
    let d = ''
    for (let i = 0; i <= 24; i += 1) {
      const t = 0.05 + ((1 - 0.05) * i) / 24
      const x = sign * (0.12 + 0.88 * t ** 1.35) * P_SPAN_X
      const y = y0 * (1 - 0.9 * t) * P_SPAN_Y
      d += `${i === 0 ? 'M' : 'L'}${(P_CX + x).toFixed(1)} ${(P_CY + y).toFixed(1)}`
    }
    return { d, sign, y0 }
  }),
)

const COLLAPSE_X0 = 462
const COLLAPSE_X1 = 764
const COLLAPSE_Y0 = 206
const COLLAPSE_Y1 = 396

const collapseMapX = (x: number) =>
  COLLAPSE_X0 + ((x + 4) / 8) * (COLLAPSE_X1 - COLLAPSE_X0)
const collapseMapY = (y: number) =>
  COLLAPSE_Y1 - (y / 1.08) * (COLLAPSE_Y1 - COLLAPSE_Y0)

function lcg(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

const COLLAPSE_POINTS = [
  { L: 64, color: C.blue, shape: 'circle' as const },
  { L: 256, color: C.green, shape: 'triangle' as const },
  { L: 1024, color: C.bone, shape: 'square' as const },
].map((series) => {
  const random = lcg(series.L)
  return {
    ...series,
    points: Array.from({ length: 11 }, (_, index) => {
      const x = -3.4 + (6.8 * index) / 10 + (random() - 0.5) * 0.16
      const y = Math.exp(-0.5 * (x / 1.15) ** 2) + (random() - 0.5) * 0.03
      return { x, y: Math.max(0, Math.min(1.05, y)) }
    }),
  }
})

function PercolationFlow({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [p, setP] = useState(0.63)
  const [series, setSeries] = useState<'all' | 64 | 256 | 1024>('all')

  const pc = 0.59295
  const direction = p < pc - 1e-6 ? -1 : p > pc + 1e-6 ? 1 : 0

  let curve = ''
  for (let i = 0; i <= 40; i += 1) {
    const x = -3.9 + (7.8 * i) / 40
    curve += `${i === 0 ? 'M' : 'L'}${collapseMapX(x).toFixed(1)} ${collapseMapY(
      Math.exp(-0.5 * (x / 1.15) ** 2),
    ).toFixed(1)}`
  }

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 486">
        <defs>
          <marker
            id="rg-perc-gold"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10z" fill={C.gold} />
          </marker>
          <marker
            id="rg-perc-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10z" fill={C.blue} />
          </marker>
          <marker
            id="rg-perc-green"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10z" fill={C.green} />
          </marker>
        </defs>

        <text x="24" y="36" fill={C.bone} fontSize="23" fontWeight="700" fontFamily={font}>
          渗流：潜空间里的 RG 流与有限尺寸标度
        </text>
        <text x="24" y="64" fill={C.mute} fontSize="15.5" fontFamily={font}>
          左：潜空间场 Φ 的主成分投影（概念示意）；右：不同 L 的标度坍缩
        </text>

        <text x={P_CX - 150} y="104" textAnchor="middle" fill={C.blue} fontSize="14" fontFamily={font}>
          Φ_L · 非渗流相
        </text>
        <text x={P_CX + 150} y="104" textAnchor="middle" fill={C.green} fontSize="14" fontFamily={font}>
          Φ_R · 渗流相
        </text>

        {PERC_TRAJECTORIES.map((trajectory, index) => (
          <path
            key={index}
            d={trajectory.d}
            fill="none"
            stroke={trajectory.sign < 0 ? C.blue : C.green}
            strokeWidth="1.6"
            markerEnd={
              trajectory.sign < 0 ? 'url(#rg-perc-blue)' : 'url(#rg-perc-green)'
            }
            opacity={
              inView ? (direction === 0 || direction === trajectory.sign ? 0.75 : 0.16) : 0
            }
            style={{ transition: 'opacity 350ms ease' }}
          />
        ))}

        <line
          x1={P_CX - 16}
          y1={P_CY - 140}
          x2={P_CX + 16}
          y2={P_CY + 140}
          stroke={C.gold}
          strokeWidth="1.6"
          strokeDasharray="6 5"
          opacity="0.9"
        />
        <text x={P_CX + 24} y={P_CY - 116} fill={C.gold} fontSize="13" fontFamily={font}>
          p = p_c 分界线
        </text>

        <rect
          x={P_CX - 150 - 6}
          y={P_CY - 6}
          width="12"
          height="12"
          fill={C.blue}
          stroke={C.bg}
          strokeWidth="2"
        />
        <rect
          x={P_CX + 150 - 6}
          y={P_CY - 6}
          width="12"
          height="12"
          fill={C.green}
          stroke={C.bg}
          strokeWidth="2"
        />
        <circle cx={P_CX} cy={P_CY} r="6.5" fill={C.gold} stroke={C.bg} strokeWidth="2" />
        <text
          x={P_CX}
          y={P_CY + 154}
          textAnchor="middle"
          fill={C.gold}
          fontSize="13.5"
          fontWeight="700"
          fontFamily={font}
        >
          Φ* 不稳定临界不动点
        </text>

        {direction !== 0 && (
          <g
            style={{
              transform: `translate(${direction * 122}px, 0px)`,
              transition: 'transform 550ms cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <line
              x1={P_CX + direction * 4}
              y1={P_CY}
              x2={P_CX + direction * 24}
              y2={P_CY}
              stroke={C.gold}
              strokeWidth="2.5"
              markerEnd="url(#rg-perc-gold)"
            />
            <circle cx={P_CX} cy={P_CY} r="6.5" fill={C.gold} stroke={C.bg} strokeWidth="2" />
          </g>
        )}

        <text
          x={COLLAPSE_X0}
          y="104"
          fill={C.bone}
          fontSize="15"
          fontWeight="700"
          fontFamily={font}
        >
          有限尺寸标度坍缩
        </text>
        <text x={COLLAPSE_X0} y="122" fill={C.mute} fontSize="12" fontFamily={font}>
          不同 L 的数据落到同一条主曲线上
        </text>

        <line
          x1={COLLAPSE_X0}
          y1={COLLAPSE_Y1}
          x2={COLLAPSE_X1}
          y2={COLLAPSE_Y1}
          stroke={C.line}
          strokeWidth="1.2"
        />
        <line
          x1={COLLAPSE_X0}
          y1={COLLAPSE_Y0}
          x2={COLLAPSE_X0}
          y2={COLLAPSE_Y1}
          stroke={C.line}
          strokeWidth="1.2"
        />

        <path
          d={curve}
          fill="none"
          stroke={C.gold}
          strokeWidth="2.4"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: 'stroke-dashoffset 1200ms ease',
          }}
        />

        {COLLAPSE_POINTS.map((one) => (
          <g
            key={one.L}
            style={{
              opacity: series === 'all' || series === one.L ? 1 : 0.15,
              transition: 'opacity 300ms ease',
            }}
          >
            {one.points.map((point, index) => {
              const cx = collapseMapX(point.x)
              const cy = collapseMapY(point.y)
              if (one.shape === 'circle') {
                return (
                  <circle key={index} cx={cx} cy={cy} r="3.4" fill={one.color} opacity="0.9" />
                )
              }
              if (one.shape === 'triangle') {
                return (
                  <path
                    key={index}
                    d={`M${cx} ${cy - 4} L${cx + 3.6} ${cy + 3} L${cx - 3.6} ${cy + 3}z`}
                    fill={one.color}
                    opacity="0.9"
                  />
                )
              }
              return (
                <rect
                  key={index}
                  x={cx - 3}
                  y={cy - 3}
                  width="6"
                  height="6"
                  fill={one.color}
                  opacity="0.9"
                />
              )
            })}
          </g>
        ))}

        <rect
          x={COLLAPSE_X0 + 6}
          y={COLLAPSE_Y0 - 74}
          width="216"
          height="54"
          fill={C.card}
          stroke={C.line}
        />
        <text
          x={COLLAPSE_X0 + 18}
          y={COLLAPSE_Y0 - 52}
          fill={C.bone}
          fontSize="12.5"
          fontFamily={font}
        >
          p_c = 0.59295 ± 0.00023
        </text>
        <text
          x={COLLAPSE_X0 + 18}
          y={COLLAPSE_Y0 - 32}
          fill={C.bone}
          fontSize="12.5"
          fontFamily={font}
        >
          ν = 1.4158 ± 0.0225
        </text>

        <text
          x={(COLLAPSE_X0 + COLLAPSE_X1) / 2}
          y={COLLAPSE_Y1 + 26}
          textAnchor="middle"
          fill={C.mute}
          fontSize="12.5"
          fontFamily={font}
        >
          x = (p − p_c) L^(1/ν)
        </text>
      </Svg>

      <Toolbar>
        <Slider
          label="渗流概率 p"
          value={p}
          min={0.52}
          max={0.67}
          step={0.001}
          display={p.toFixed(3)}
          onChange={setP}
        />
        <Toggle active={series === 'all'} onClick={() => setSeries('all')}>
          全部 L
        </Toggle>
        {[64, 256, 1024].map((L) => (
          <Toggle key={L} active={series === L} onClick={() => setSeries(L as 64 | 256 | 1024)}>
            L={L}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        {direction < 0
          ? 'p < p_c：没有贯穿全场的无限团簇，RG 流把构型推向非渗流不动点 Φ_L。'
          : direction > 0
            ? 'p > p_c：无限团簇出现，RG 流把构型推向渗流不动点 Φ_R。'
            : 'p = p_c：分布骑在不稳定不动点 Φ* 的分水岭上，恰好停住不动。'}
        {series !== 'all' && ` 右侧只显示 L = ${series} 的标度点。`}
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 05 · 逆 RG 级联放大能力阶梯（HTML，对数刻度）
 * ------------------------------------------------------------------ */

const CASCADE = [
  {
    key: 'rancon',
    name: 'Rançon 等',
    venue: 'PRE 2026',
    l0: 1,
    l1: 128,
    color: C.gold,
    note: '从单个宏观自旋（L₀ = 1）出发，仅 3 个可训练参数递归倍增 7 次，直接“梦”出 128×128 的临界构型。',
  },
  {
    key: 'singha',
    name: 'Singha 等',
    venue: 'ICLR 2025',
    l0: 2,
    l1: 128,
    color: C.green,
    note: 'RiGCS 用序贯迁移初始化补上有限尺寸破坏的尺度不变性，128² 伊辛的 ESS 比常规生成基线抬高数个数量级。',
  },
  {
    key: 'bauer',
    name: 'Bauer 等',
    venue: 'SciPost 2025',
    l0: 4,
    l1: 128,
    color: C.blue,
    note: '只在 4×4 粗格子上跑 MCMC，再用超分辨率流逐级放大到 128×128，参数量约为整卷流的五分之一。',
  },
  {
    key: 'hasenfratz',
    name: 'Hasenfratz 等',
    venue: 'arXiv 2026 · 预印本',
    l0: 32,
    l1: 2048,
    color: C.gold,
    note: '完美分块 + 条件流级联，单靠本地算力稳健放大到 2048²；Binder 累积量与 ξ/L 严格对齐精确基准。',
  },
]

const cascadePos = (L: number) => (Math.log2(L) / 11) * 100

function CascadeScale({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [reveal, setReveal] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (inView) setReveal(true)
  }, [inView])

  useEffect(() => {
    if (tick === 0) return
    setReveal(false)
    const timer = window.setTimeout(() => setReveal(true), 60)
    return () => window.clearTimeout(timer)
  }, [tick])

  const picked = CASCADE.find((item) => item.key === selected)

  return (
    <div ref={ref} className="bg-[#10162F]" aria-label={title}>
      <div className="px-4 pt-5 sm:px-5">
        <p className="display text-[19px] font-extrabold leading-snug sm:text-[21px]">
          逆向重整化：从小种子一路级联放大
        </p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12px] leading-relaxed text-mute">
            横轴为格点线性尺寸 L（对数刻度）。点一行看它怎么放大。
          </p>
          <button
            type="button"
            onClick={() => setTick((value) => value + 1)}
            className="border border-line px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-mute transition-colors hover:border-gold hover:text-gold"
          >
            重播
          </button>
        </div>

        <div className="relative mt-4 space-y-2">
          {CASCADE.map((item) => {
            const active = selected === item.key
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelected(active ? null : item.key)}
                aria-pressed={active}
                className={[
                  'relative block w-full border px-3 py-2.5 text-left transition-colors',
                  active
                    ? 'border-gold/70 bg-gold/[0.07]'
                    : 'border-line/60 bg-night/40 hover:border-gold/40',
                ].join(' ')}
              >
                <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-[12.5px] font-semibold text-bone">{item.name}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-mute">
                    {item.venue}
                  </span>
                  <span className="ml-auto font-mono text-[10.5px] tabular-nums text-gold">
                    L: {item.l0} → {item.l1}
                  </span>
                </span>
                <span className="relative mt-2 block h-2.5 border border-line/50 bg-deeper">
                  <span
                    className="absolute inset-y-0"
                    style={{
                      left: `${cascadePos(item.l0)}%`,
                      width: reveal ? `${cascadePos(item.l1) - cascadePos(item.l0)}%` : 0,
                      background: item.color,
                      transition: 'width 900ms cubic-bezier(.2,.8,.2,1)',
                    }}
                  />
                  <span
                    className="absolute -top-[3px] -bottom-[3px] w-px"
                    style={{ left: `${cascadePos(32)}%`, background: 'rgba(228,91,91,.6)' }}
                  />
                </span>
              </button>
            )
          })}

          <div className="relative mt-1 h-4">
            {[1, 4, 32, 128, 512, 2048].map((L) => (
              <span
                key={L}
                className="absolute top-0 font-mono text-[9px] text-mute"
                style={{
                  left: `${cascadePos(L)}%`,
                  transform: L === 1 ? 'none' : 'translateX(-50%)',
                }}
              >
                {L}
              </span>
            ))}
          </div>

          <p className="pt-1 font-mono text-[9px] leading-relaxed text-mute/80">
            红色虚线 ≈ L = 32：整卷归一化流通常在此附近撞上接收率随体积指数下跌的墙。
          </p>
        </div>
      </div>

      <Readout>
        {picked
          ? `${picked.name}（${picked.venue}）：${picked.note}`
          : '四类方案都从很小的种子或训练集出发，靠多尺度条件化把短程细节逐级补回去，绕开整卷流的指数体积墙。'}
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 06 · 临界慢化复杂度（SVG 双对数 + 滑块）
 * ------------------------------------------------------------------ */

const CSD_X0 = 78
const CSD_X1 = 760
const CSD_Y0 = 104
const CSD_Y1 = 402
const CSD_LADDER = [8, 16, 32, 64, 128, 256, 512]

const csdX = (L: number) => CSD_X0 + ((Math.log2(L) - 3) / 6) * (CSD_X1 - CSD_X0)
const csdY = (tau: number) => CSD_Y1 - ((Math.log10(tau) + 1) / 11) * (CSD_Y1 - CSD_Y0)

const tauLocal = (L: number) => 0.4 * L ** 2
const tauDisorder = (L: number) => 0.015 * L ** 4.2
const tauWcrg = (L: number) => 2 * Math.log2(L)

function logCurve(fn: (L: number) => number) {
  let d = ''
  for (let i = 0; i <= 48; i += 1) {
    const L = 8 * (512 / 8) ** (i / 48)
    d += `${i === 0 ? 'M' : 'L'}${csdX(L).toFixed(1)} ${csdY(fn(L)).toFixed(1)}`
  }
  return d
}

function CsdScaling({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [index, setIndex] = useState(3)
  const L = CSD_LADDER[index]

  const local = tauLocal(L)
  const disorder = tauDisorder(L)
  const wcrg = tauWcrg(L)

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 470">
        <text x="24" y="36" fill={C.bone} fontSize="23" fontWeight="700" fontFamily={font}>
          临界慢化：手写团簇失效后，复杂度还能压到对数级
        </text>
        <text x="24" y="64" fill={C.mute} fontSize="15.5" fontFamily={font}>
          退关联所需扫描次数随系统尺寸 L 的变化（示意对数标度）
        </text>

        {[-1, 1, 3, 5, 7, 9].map((exponent) => (
          <g key={exponent}>
            <line
              x1={CSD_X0}
              y1={csdY(10 ** exponent)}
              x2={CSD_X1}
              y2={csdY(10 ** exponent)}
              stroke={C.line}
              strokeWidth="1"
              opacity="0.4"
            />
            <text
              x={CSD_X0 - 10}
              y={csdY(10 ** exponent) + 5}
              textAnchor="end"
              fill={C.mute}
              fontSize="12.5"
              fontFamily={font}
            >
              {exponent === -1 ? '0.1' : `10^${exponent}`}
            </text>
          </g>
        ))}

        {CSD_LADDER.map((value) => (
          <text
            key={value}
            x={csdX(value)}
            y={CSD_Y1 + 24}
            textAnchor="middle"
            fill={value === L ? C.gold : C.mute}
            fontSize="13"
            fontFamily={font}
          >
            {value}
          </text>
        ))}

        {[
          { fn: tauDisorder, color: C.red, dash: '7 5', width: 2 },
          { fn: tauLocal, color: C.blue, dash: '6 6', width: 2 },
          { fn: tauWcrg, color: C.gold, dash: undefined, width: 3 },
        ].map((curve) => (
          <path
            key={curve.color}
            d={logCurve(curve.fn)}
            fill="none"
            stroke={curve.color}
            strokeWidth={curve.width}
            strokeDasharray={curve.dash}
            style={{
              opacity: inView ? 1 : 0,
              transition: 'opacity 900ms ease',
            }}
          />
        ))}

        <line
          x1={csdX(L)}
          y1={CSD_Y0}
          x2={csdX(L)}
          y2={CSD_Y1}
          stroke={C.bone}
          strokeWidth="1.2"
          strokeDasharray="3 4"
          opacity="0.5"
        />
        {[
          { value: disorder, color: C.red },
          { value: local, color: C.blue },
          { value: wcrg, color: C.gold },
        ].map((point) => (
          <circle
            key={point.color}
            cx={csdX(L)}
            cy={csdY(point.value)}
            r="6"
            fill={point.color}
            stroke={C.bg}
            strokeWidth="2"
          />
        ))}

        <g transform="translate(102 150)">
          {[
            { color: C.red, label: '无序 / 强阻挫局域更新（τ ~ L^z，z 可达 6）', y: 0, dash: '7 5' },
            { color: C.blue, label: '常规 2D 局域 MCMC（τ ~ L²）', y: 26, dash: '6 6' },
            { color: C.gold, label: '小波条件重整化群 WCRG（O(log₂ L)）', y: 52, dash: '' },
          ].map((item) => (
            <g key={item.label} transform={`translate(0 ${item.y})`}>
              <line
                x1="0"
                y1="0"
                x2="26"
                y2="0"
                stroke={item.color}
                strokeWidth="2.5"
                strokeDasharray={item.dash}
              />
              <text x="36" y="5" fill={C.bone} fontSize="13.5" fontFamily={font}>
                {item.label}
              </text>
            </g>
          ))}
        </g>

        <text
          x={(CSD_X0 + CSD_X1) / 2}
          y={CSD_Y1 + 50}
          textAnchor="middle"
          fill={C.mute}
          fontSize="13.5"
          fontFamily={font}
        >
          系统线性尺寸 L（对数坐标）
        </text>
      </Svg>

      <Toolbar>
        <Slider
          label="系统尺寸 L"
          value={index}
          min={0}
          max={6}
          step={1}
          display={`${L}`}
          onChange={setIndex}
        />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-mute">
          WCRG 比常规 MCMC 快约 {compact(local / wcrg)} 倍
        </span>
      </Toolbar>
      <Readout>
        L = {L}：常规局域 MCMC 约需 <span className="text-voltlight">{compact(local)}</span>次扫描，
        无序/强阻挫体系约 <span className="text-[#E45B5B]">{compact(disorder)}</span>次，
        WCRG 只有 <span className="text-gold">{compact(wcrg)}</span>次。复杂度标度据 Bandini 等（2026）[10]。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 07 · RINO：1% 标注与跨能标收益（HTML）
 * ------------------------------------------------------------------ */

const RINO_BARS = [
  {
    key: 'top',
    label: '顶夸克喷注 OOD 准确率',
    hint: 'vs 最强自监督基线',
    value: 5.9,
    color: C.blue,
  },
  {
    key: 'higgs',
    label: '未见衰变道 H→4q 的 AUC',
    hint: '完全不重训',
    value: 4.1,
    color: C.green,
  },
  {
    key: 'scale',
    label: '保留跨能标结构的收益',
    hint: 'DINO 自蒸馏 vs SimCLR',
    value: 8.6,
    color: C.gold,
  },
]

function RinoBars({ title }: { title: string }) {
  const [mode, setMode] = useState<'full' | 'one'>('one')
  const [active, setActive] = useState<string | null>(null)

  const shown = mode === 'full' ? 100 : 1
  const activeBar = RINO_BARS.find((bar) => bar.key === active)

  return (
    <div className="bg-[#10162F]" aria-label={title}>
      <div className="px-4 pt-5 sm:px-5">
        <p className="display text-[19px] font-extrabold leading-snug sm:text-[21px]">
          RINO：把喷注的多尺度 RG 层级做成无标签自蒸馏
        </p>
        <p className="mt-1 text-[12px] leading-relaxed text-mute">
          在 JetNet 上，RINO 只用 1% 的标注数据微调，就追平了 100% 全监督模型。
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-[minmax(0,190px)_1fr] sm:items-start">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gold">
              JetNet · 标注用量
            </p>
            <div className="mt-2 grid max-w-[250px] grid-cols-10 gap-[3px] sm:max-w-none">
              {Array.from({ length: 100 }, (_, index) => (
                <span
                  key={index}
                  className="aspect-square"
                  style={{
                    background: index < shown ? C.gold : C.line,
                    opacity: index < shown ? 1 : 0.4,
                    transition: `background 300ms ease ${index * 2}ms, opacity 300ms ease`,
                  }}
                />
              ))}
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-mute">
              <span className="font-mono text-[13px] font-bold text-bone">{shown}%</span>
              {' · '}
              {mode === 'full' ? '全监督训练' : '只需 1 / 100 的标注'}
            </p>
          </div>

          <div className="space-y-3">
            {RINO_BARS.map((bar) => (
              <button
                key={bar.key}
                type="button"
                onClick={() => setActive(active === bar.key ? null : bar.key)}
                aria-pressed={active === bar.key}
                className={[
                  'block w-full border px-3 py-2 text-left transition-colors',
                  active === bar.key
                    ? 'border-gold/70 bg-gold/[0.06]'
                    : 'border-line/60 bg-night/40 hover:border-gold/40',
                ].join(' ')}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[11.5px] font-medium leading-snug text-bone">
                    {bar.label}
                  </span>
                  <span
                    className="shrink-0 font-mono text-[13px] font-bold tabular-nums"
                    style={{ color: bar.color }}
                  >
                    +{bar.value.toFixed(1)}%
                  </span>
                </span>
                <span className="relative mt-1.5 block h-2 border border-line/50 bg-deeper">
                  <span
                    className="absolute inset-y-0 left-0"
                    style={{ width: `${(bar.value / 9) * 100}%`, background: bar.color }}
                  />
                </span>
                <span className="mt-1 block text-[10px] text-mute">{bar.hint}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Toolbar>
        <Toggle active={mode === 'full'} onClick={() => setMode('full')}>
          100% 标注
        </Toggle>
        <Toggle active={mode === 'one'} onClick={() => setMode('one')}>
          1% 标注微调
        </Toggle>
      </Toolbar>
      <Readout>
        {activeBar
          ? `${activeBar.label}：${activeBar.hint}，提升 +${activeBar.value.toFixed(1)} 个百分点。数据据 Hao 等（2026）[13]。`
          : mode === 'full'
            ? '100% 标注的全监督基线。把标注砍到 1% 后，RINO 依然追平这条线。'
            : '保留尺度依赖结构的 DINO 式自蒸馏，比把不同尺度压成同一表示的 SimCLR 高出 8.6 个百分点的 OOD 精度。'}
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 08 · NNGP 动量壳重整化（SVG + 数据量滑块）
 * ------------------------------------------------------------------ */

const NG_X0 = 78
const NG_X1 = 752
const NG_Y0 = 104
const NG_Y1 = 392
const NG_KMIN = 1
const NG_KMAX = 45
const NG_LMIN = 0.015
const NG_LMAX = 22

const ngX = (k: number) =>
  NG_X0 +
  ((Math.log10(k) - Math.log10(NG_KMIN)) /
    (Math.log10(NG_KMAX) - Math.log10(NG_KMIN))) *
    (NG_X1 - NG_X0)
const ngY = (lam: number) =>
  NG_Y1 -
  ((Math.log10(lam) - Math.log10(NG_LMIN)) /
    (Math.log10(NG_LMAX) - Math.log10(NG_LMIN))) *
    (NG_Y1 - NG_Y0)

const ngLambda = (k: number) => 14 * k ** -1.45

function NngpRg({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [data, setData] = useState(55)
  const kCut = 5 + (31 * data) / 100

  const curve = useMemo(() => {
    let d = ''
    for (let i = 0; i <= 60; i += 1) {
      const k = NG_KMIN * (NG_KMAX / NG_KMIN) ** (i / 60)
      d += `${i === 0 ? 'M' : 'L'}${ngX(k).toFixed(1)} ${ngY(ngLambda(k)).toFixed(1)}`
    }
    return d
  }, [])

  const area = (from: number, to: number) => {
    let d = `M${ngX(from).toFixed(1)} ${NG_Y1}`
    for (let i = 0; i <= 40; i += 1) {
      const k = from * (to / from) ** (i / 40)
      d += `L${ngX(k).toFixed(1)} ${ngY(ngLambda(k)).toFixed(1)}`
    }
    d += `L${ngX(to).toFixed(1)} ${NG_Y1}Z`
    return d
  }

  const learnable = Math.max(1, Math.round(kCut))

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 486">
        <text x="24" y="36" fill={C.bone} fontSize="23" fontWeight="700" fontFamily={font}>
          NNGP 的 Wilson 动量壳重整化
        </text>
        <text x="24" y="64" fill={C.mute} fontSize="15.5" fontFamily={font}>
          数据量决定红外截断：能被学动的模式留下来，学不动的被逐壳积分掉
        </text>

        <path d={area(NG_KMIN, kCut)} fill={C.blue} opacity="0.12" />
        <path d={area(kCut, NG_KMAX)} fill={C.gold} opacity="0.14" />

        <line
          x1={kCut > 1.02 ? ngX(kCut) : ngX(1.02)}
          y1={NG_Y0}
          x2={kCut > 1.02 ? ngX(kCut) : ngX(1.02)}
          y2={NG_Y1}
          stroke={C.gold}
          strokeWidth="1.6"
          strokeDasharray="6 5"
        />

        <path
          d={curve}
          fill="none"
          stroke={C.bone}
          strokeWidth="2.4"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: 'stroke-dashoffset 1100ms ease',
          }}
        />

        <text x={NG_X0 + 8} y={NG_Y1 - 8} fill={C.bone} fontSize="14" fontWeight="700" fontFamily={font}>
          可学模式（IR）
        </text>
        <text x={NG_X0 + 8} y={NG_Y1 - 24} fill={C.bone} fontSize="11.5" opacity="0.7" fontFamily={font}>
          被网络拟合
        </text>

        <text
          x={ngX(kCut) + 10}
          y={NG_Y0 + 18}
          fill={C.gold}
          fontSize="13.5"
          fontWeight="700"
          fontFamily={font}
          style={{ transition: 'x 300ms ease' }}
        >
          红外截断 k_T
        </text>

        <rect
          x="500"
          y="150"
          width="246"
          height="112"
          fill={C.card}
          stroke={C.line}
        />
        <text x="512" y="173" fill={C.gold} fontSize="12.5" fontWeight="700" fontFamily={font}>
          不可学模式（UV 高频壳）
        </text>
        <text x="512" y="194" fill={C.bone} fontSize="12" fontFamily={font}>
          被 Wilson 逐壳积分掉
        </text>
        <text x="512" y="216" fill={C.bone} fontSize="12" fontFamily={font}>
          重整化进有效岭参数
        </text>
        <text x="512" y="242" fill={C.gold} fontSize="15" fontFamily={font}>
          σ_c² = σ² + c
        </text>

        <text x={NG_X0 - 10} y={NG_Y0 - 10} textAnchor="end" fill={C.mute} fontSize="12" fontFamily={font}>
          λ_k
        </text>
        <text
          x={(NG_X0 + NG_X1) / 2}
          y={NG_Y1 + 40}
          textAnchor="middle"
          fill={C.mute}
          fontSize="13"
          fontFamily={font}
        >
          特征模式编号 k（越往右越高频、越难学）
        </text>
        <text
          x={NG_X0}
          y={NG_Y1 + 70}
          fill={C.mute}
          fontSize="12.5"
          fontFamily={font}
        >
          幂律谱 λ_k ∝ k^−(1+α) 直接给出 α_D = α / (1+α) ≈ 0.31（示意）
        </text>
      </Svg>

      <Toolbar>
        <Slider
          label="数据量"
          value={data}
          min={0}
          max={100}
          step={1}
          display={`${data}%`}
          onChange={setData}
        />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-mute">
          k_T ≈ {kCut.toFixed(1)}
        </span>
      </Toolbar>
      <Readout>
        数据量 {data}% 时，红外截断落在 k_T ≈ {kCut.toFixed(1)}：约 <span className="text-gold">{learnable}</span>{' '}
        个模式可学，其余 {Math.max(0, 45 - learnable)} 个高频模式被积分进有效岭参数。数据越多，可学模式越多。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 分发
 * ------------------------------------------------------------------ */

export function RgFigure({
  name,
  title,
}: {
  name:
    | 'rg-landscape'
    | 'rg-gauge'
    | 'rg-blockspin'
    | 'rg-percolation'
    | 'rg-cascade'
    | 'rg-csd'
    | 'rg-rino'
    | 'rg-nngp'
  title: string
}) {
  switch (name) {
    case 'rg-landscape':
      return <PaperLandscape title={title} />
    case 'rg-gauge':
      return <GaugeError title={title} />
    case 'rg-blockspin':
      return <BlockSpin title={title} />
    case 'rg-percolation':
      return <PercolationFlow title={title} />
    case 'rg-cascade':
      return <CascadeScale title={title} />
    case 'rg-csd':
      return <CsdScaling title={title} />
    case 'rg-rino':
      return <RinoBars title={title} />
    case 'rg-nngp':
      return <NngpRg title={title} />
  }
}
