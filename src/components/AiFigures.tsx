import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { AiFigureName } from '../news'

const C = {
  bg: '#10162F',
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

const font =
  "'Inter Variable', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif"

function useInView<T extends Element>() {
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

function Svg({
  title,
  viewBox,
  children,
}: {
  title: string
  viewBox: string
  children: ReactNode
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={title}
      className="block h-auto w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{title}</title>
      <rect width="100%" height="100%" fill={C.bg} />
      {children}
    </svg>
  )
}

function Toolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t-2 border-line px-4 py-3">
      {children}
    </div>
  )
}

function Toggle({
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

function Readout({ children }: { children: ReactNode }) {
  return (
    <p className="border-t border-line/60 px-4 py-3 text-[12px] leading-relaxed text-mute">
      {children}
    </p>
  )
}

function NarrowPeak({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [agent, setAgent] = useState<'sonnet' | 'gpt'>('sonnet')
  const [hovered, setHovered] = useState<number | null>(null)

  const sonnet = [
    true, true, true, true, true, false, false, true, true, true, false, false,
    true, true, true, false, false, true, false, true, true, true, false, false,
    true, true, false, false, true, true, false, false,
  ]
  const gpt = Array.from({ length: 32 }, (_, i) => i === 17)
  const active = agent === 'sonnet' ? sonnet : gpt

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 560">
        <text x="24" y="44" fill={C.bone} fontSize="30" fontWeight="700" fontFamily={font}>
          32 轮闭环实验：它能不能找到盲区里的峰？
        </text>

        <path
          d="M40 390 L500 390 C530 390 535 120 560 120 C585 120 590 390 620 390 L760 390 Z"
          fill={C.gold}
          opacity={inView ? 0.12 : 0}
          style={{ transition: 'opacity 900ms ease' }}
        />
        <path
          d="M40 390 L500 390 C530 390 535 120 560 120 C585 120 590 390 620 390 L760 390"
          fill="none"
          stroke={C.gold}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: 'stroke-dashoffset 1200ms ease',
          }}
        />
        <line x1="40" y1="390" x2="760" y2="390" stroke={C.line} strokeWidth="1.5" />

        <line x1="570" y1="126" x2="620" y2="176" stroke={C.mute} strokeWidth="1.5" />
        <text x="628" y="170" fill={C.bone} fontSize="22" fontFamily={font}>
          宽约 7% 的窄峰
        </text>
        <text x="628" y="200" fill={C.bone} fontSize="22" fontFamily={font}>
          初始数据里没有
        </text>

        {[
          { key: 'sonnet' as const, label: 'Sonnet', score: '19/32', y: 462, hit: sonnet },
          { key: 'gpt' as const, label: 'GPT', score: '1/32', y: 512, hit: gpt },
        ].map((row) => (
          <g
            key={row.key}
            opacity={agent === row.key ? 1 : 0.28}
            style={{
              transition: 'opacity 300ms ease',
              pointerEvents: agent === row.key ? 'auto' : 'none',
            }}
          >
            <text x="24" y={row.y} fill={C.mute} fontSize="20" fontFamily={font}>
              {row.label}
            </text>
            <text
              x="24"
              y={row.y + 26}
              fill={C.gold}
              fontSize="22"
              fontWeight="700"
              fontFamily={font}
            >
              {row.score}
            </text>
            {row.hit.map((activeDot, index) => (
              <circle
                key={index}
                cx={220 + index * 14}
                cy={row.y + 8}
                r={hovered === index && agent === row.key ? 8 : 5.5}
                fill={activeDot ? C.gold : C.line}
                tabIndex={agent === row.key ? 0 : -1}
                role="button"
                aria-label={`第 ${index + 1} 轮，${activeDot ? '进入窄峰' : '未进入'}`}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(index)}
                onBlur={() => setHovered(null)}
                onClick={() => setHovered(index)}
                className="cursor-pointer outline-none"
                style={{
                  opacity: inView ? 1 : 0,
                  transition: `opacity 300ms ease ${index * 18}ms`,
                }}
              />
            ))}
          </g>
        ))}

        <text x="760" y="470" textAnchor="end" fill={C.bone} fontSize="20" fontFamily={font}>
          解出 7/32
        </text>
        <text x="760" y="520" textAnchor="end" fill={C.bone} fontSize="20" fontFamily={font}>
          解出 0/32
        </text>
      </Svg>

      <Toolbar>
        <Toggle active={agent === 'sonnet'} onClick={() => setAgent('sonnet')}>
          Sonnet · 19/32
        </Toggle>
        <Toggle active={agent === 'gpt'} onClick={() => setAgent('gpt')}>
          GPT · 1/32
        </Toggle>
        <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.12em] text-mute">
          点击圆点查看轮次
        </span>
      </Toolbar>
      <Readout>
        {hovered !== null
          ? `第 ${hovered + 1} 轮 · ${active[hovered] ? '进入窄峰' : '未进入'}`
          : agent === 'sonnet'
            ? 'Sonnet：19/32 轮进入窄峰，7/32 解出。'
            : 'GPT：仅 1/32 轮误入窄峰，0/32 解出。'}
      </Readout>
    </div>
  )
}

function Orbit({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [playing, setPlaying] = useState(true)
  const [showPrediction, setShowPrediction] = useState(true)

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 500">
        <text x="24" y="58" fill={C.gold} fontSize="44" fontWeight="800" fontFamily={font}>
          R² &gt; 0.9999
        </text>
        <text x="24" y="94" fill={C.bone} fontSize="22" fontFamily={font}>
          轨迹预测几乎完美
        </text>

        <ellipse
          cx="400"
          cy="292"
          rx="300"
          ry="140"
          fill="none"
          stroke={C.gold}
          strokeWidth="3"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 700ms ease' }}
        />
        {showPrediction && (
          <ellipse
            cx="400"
            cy="292"
            rx="300"
            ry="140"
            fill="none"
            stroke={C.blue}
            strokeWidth="2"
            strokeDasharray="8 6"
            style={{ opacity: inView ? 1 : 0, transition: 'opacity 900ms ease 200ms' }}
          />
        )}

        <g>
          <circle cx="0" cy="0" r="10" fill={C.bone} />
          {playing && (
            <animateMotion
              dur="9s"
              repeatCount="indefinite"
              path="M100 292 A300 140 0 1 0 700 292 A300 140 0 1 0 100 292"
            />
          )}
        </g>

        <line x1="540" y1="440" x2="572" y2="440" stroke={C.gold} strokeWidth="3" />
        <text x="582" y="446" fill={C.mute} fontSize="18" fontFamily={font}>
          真实轨道
        </text>
        <line
          x1="540"
          y1="470"
          x2="572"
          y2="470"
          stroke={C.blue}
          strokeWidth="2"
          strokeDasharray="8 6"
        />
        <text x="582" y="476" fill={C.mute} fontSize="18" fontFamily={font}>
          模型预测
        </text>
      </Svg>

      <Toolbar>
        <Toggle active={playing} onClick={() => setPlaying((value) => !value)}>
          {playing ? '暂停行星' : '播放行星'}
        </Toggle>
        <Toggle
          active={showPrediction}
          onClick={() => setShowPrediction((value) => !value)}
        >
          模型预测
        </Toggle>
      </Toolbar>
      <Readout>
        {playing
          ? '行星沿轨道运行中：金色为真实轨道，蓝色虚线为模型预测，两者几乎重合。'
          : '动画已暂停。即使预测 R² > 0.9999，用探针追问“力”，五个样本仍会给出五条互不相同的定律。'}
      </Readout>
    </div>
  )
}

function FiveLaws({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [active, setActive] = useState<number | null>(null)

  const curves = [
    {
      color: C.blue,
      d: 'M40 250 C110 160 150 150 200 220 S300 300 360 230 S470 120 530 210 S650 330 760 250',
    },
    {
      color: C.ember,
      d: 'M40 300 C90 430 130 430 170 180 S260 430 310 330 S390 150 450 300 S560 430 620 330 S700 210 760 260',
    },
    {
      color: C.green,
      d: 'M40 340 C120 210 170 180 230 300 S330 460 400 330 S480 190 550 300 S650 430 760 330',
    },
    {
      color: C.violet,
      d: 'M40 240 C140 220 200 240 260 300 S380 400 460 350 S560 280 650 300 S720 320 760 310',
    },
    {
      color: C.red,
      d: 'M40 360 C100 160 140 420 190 300 S280 210 340 330 S430 460 500 350 S600 240 680 330 S730 380 760 340',
    },
  ]

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 560">
        <text x="24" y="42" fill={C.bone} fontSize="28" fontWeight="700" fontFamily={font}>
          五个星系样本 → 五条互不相同的“引力定律”
        </text>
        <text x="24" y="76" fill={C.mute} fontSize="18" fontFamily={font}>
          模型对“力”做符号回归，得到的是针对单个任务的启发式。
        </text>

        {curves.map((curve, index) => (
          <path
            key={curve.d}
            d={curve.d}
            fill="none"
            stroke={curve.color}
            strokeWidth={active === index ? 4 : 2.5}
            opacity={active === null || active === index ? 0.95 : 0.16}
            onClick={() => setActive(active === index ? null : index)}
            className="cursor-pointer"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: inView ? 0 : 1,
              transition: `stroke-dashoffset 1200ms ease ${index * 90}ms, opacity 220ms ease, stroke-width 220ms ease`,
            }}
          />
        ))}

        <path
          d="M70 140 C260 230 470 320 740 405"
          fill="none"
          stroke={C.gold}
          strokeWidth="5"
          strokeDasharray="14 11"
          strokeLinecap="round"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 800ms ease 500ms' }}
        />

        <line x1="520" y1="505" x2="556" y2="505" stroke={C.gold} strokeWidth="5" strokeDasharray="10 8" />
        <text x="568" y="510" fill={C.bone} fontSize="18" fontFamily={font}>
          万有引力 F ∝ 1/r²
        </text>
        <text x="24" y="530" fill={C.mute} fontSize="14" fontFamily={font}>
          曲线为示意，不是论文原图。
        </text>
      </Svg>

      <Toolbar>
        <Toggle active={active === null} onClick={() => setActive(null)}>
          全部
        </Toggle>
        {curves.map((curve, index) => (
          <Toggle
            key={curve.color}
            active={active === index}
            onClick={() => setActive(active === index ? null : index)}
          >
            样本 {index + 1}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        {active === null
          ? '五个样本给出五条互不相同的“引力定律”；没有一条是牛顿万有引力。'
          : `样本 ${active + 1} 的拟合曲线被单独高亮；它同样不是 F ∝ 1/r²。`}
      </Readout>
    </div>
  )
}

function Mdl({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [lawOnly, setLawOnly] = useState(false)
  const cols = 21
  const rows = 12
  const cell = 26
  const gap = 4

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 560">
        <text x="24" y="42" fill={C.bone} fontSize="28" fontWeight="700" fontFamily={font}>
          252 条“发现”里，216 条连数据都没压缩
        </text>
        <text x="24" y="76" fill={C.mute} fontSize="18" fontFamily={font}>
          压缩率 ≤ 1：只是把统计相关或噪声背了下来
        </text>

        {Array.from({ length: cols * rows }, (_, i) => {
          const x = 24 + (i % cols) * (cell + gap)
          const y = 104 + Math.floor(i / cols) * (cell + gap)
          const lawGrade = i >= 216
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={cell}
              height={cell}
              fill={lawGrade ? C.blue : C.gold}
              style={{
                opacity: inView ? (lawOnly ? (lawGrade ? 0.92 : 0.06) : lawGrade ? 0.5 : 0.9) : 0,
                transition: `opacity 350ms ease ${Math.min(i * 3, 420)}ms, fill 300ms ease`,
              }}
            />
          )
        })}

        <rect x="666" y="104" width="14" height="14" fill={C.gold} opacity="0.9" />
        <text x="688" y="116" fill={C.mute} fontSize="14" fontFamily={font}>
          统计级 216
        </text>
        <rect x="666" y="128" width="14" height="14" fill={C.blue} opacity="0.5" />
        <text x="688" y="140" fill={C.mute} fontSize="14" fontFamily={font}>
          定律级 36
        </text>

        <text x="24" y="518" fill={C.gold} fontSize="26" fontWeight="700" fontFamily={font}>
          {lawOnly ? '36 条达到“定律级”' : '86% 属于统计级关系'}
        </text>
        <text x="24" y="546" fill={C.mute} fontSize="16" fontFamily={font}>
          {lawOnly ? '压缩率超过 1，才算真正的新规律。' : '其余 36 条才勉强算“定律级”。'}
        </text>
      </Svg>

      <Toolbar>
        <Toggle active={!lawOnly} onClick={() => setLawOnly(false)}>
          显示全部 252 条
        </Toggle>
        <Toggle active={lawOnly} onClick={() => setLawOnly(true)}>
          只看 36 条定律级
        </Toggle>
      </Toolbar>
      <Readout>
        {lawOnly
          ? '36 条达到“定律级”：压缩率超过 1，才算真正的新规律。'
          : '252 条“发现”里，216 条（86%）只是统计相关或噪声；只有 36 条达到定律级。'}
      </Readout>
    </div>
  )
}

function Zeta({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [selected, setSelected] = useState<number | null>(null)
  const x0 = 90
  const x1 = 740
  const y0 = 80
  const y1 = 490
  const mid = (x0 + x1) / 2
  const points = [135, 175, 215, 255, 295, 340, 385, 430]
  const ts = ['14.1347', '21.0220', '25.0109', '30.4249', '32.9351', '37.5862', '40.9187', '43.3271']

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 560">
        <text x="24" y="40" fill={C.bone} fontSize="24" fontWeight="700" fontFamily={font}>
          黎曼 ζ 函数的前 8 个非平凡零点
        </text>
        <text x="90" y="68" fill={C.mute} fontSize="18" fontFamily={font}>
          Im(s)
        </text>

        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={C.blue} opacity="0.04" />
        <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={C.line} strokeWidth="1.5" />
        <line x1={x0} y1={y1} x2={x1} y2={y1} stroke={C.line} strokeWidth="1.5" />

        <line
          x1={mid}
          y1={y0}
          x2={mid}
          y2={y1}
          stroke={C.gold}
          strokeWidth="3"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: 'stroke-dashoffset 800ms ease',
          }}
        />
        {points.map((y, index) => (
          <g key={y}>
            <circle
              cx={mid}
              cy={y}
              r="7"
              fill={selected === index ? C.bone : C.gold}
              stroke={selected === index ? C.gold : 'none'}
              strokeWidth="2"
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 300ms ease ${300 + index * 80}ms, fill 200ms ease`,
              }}
            />
            <circle
              cx={mid}
              cy={y}
              r="16"
              fill="transparent"
              tabIndex={0}
              role="button"
              aria-label={`第 ${index + 1} 个非平凡零点，t 约等于 ${ts[index]}`}
              onClick={() => setSelected(index)}
              onFocus={() => setSelected(index)}
              className="cursor-pointer outline-none"
            />
          </g>
        ))}

        <text x={mid + 24} y="112" fill={C.gold} fontSize="24" fontFamily={font}>
          临界线 Re(s) = 1/2
        </text>
        <text x={x0 + 16} y="470" fill={C.mute} fontSize="18" fontFamily={font}>
          临界带 0 &lt; Re(s) &lt; 1
        </text>

        <line x1={mid + 8} y1="430" x2="470" y2="405" stroke={C.mute} strokeWidth="1.5" />
        <text x="480" y="400" fill={C.bone} fontSize="20" fontFamily={font}>
          第一个非平凡零点
        </text>
        <text x="480" y="428" fill={C.bone} fontSize="20" fontFamily={font}>
          t ≈ 14.1347
        </text>

        <text x={x0} y="520" textAnchor="middle" fill={C.mute} fontSize="18" fontFamily={font}>
          0
        </text>
        <text x={mid} y="520" textAnchor="middle" fill={C.mute} fontSize="18" fontFamily={font}>
          1/2
        </text>
        <text x={x1} y="520" textAnchor="middle" fill={C.mute} fontSize="18" fontFamily={font}>
          1
        </text>
        <text x={mid} y="548" textAnchor="middle" fill={C.mute} fontSize="18" fontFamily={font}>
          Re(s)
        </text>
      </Svg>

      <Toolbar>
        {ts.map((t, index) => (
          <Toggle
            key={t}
            active={selected === index}
            onClick={() => setSelected(selected === index ? null : index)}
          >
            t{index + 1}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        {selected === null
          ? '前 8 个非平凡零点都落在临界线 Re(s) = 1/2 上。点击圆点或按钮查看对应的 t 值。'
          : `第 ${selected + 1} 个非平凡零点 · t ≈ ${ts[selected]}。示意图，不是证明。`}
      </Readout>
    </div>
  )
}

function Verifier({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [gamed, setGamed] = useState(false)
  const cols = 30
  const rows = 15
  const cell = 7
  const gap = 1.5
  const height = rows * (cell + gap)

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 800 370">
        <text x="24" y="42" fill={C.bone} fontSize="28" fontWeight="700" fontFamily={font}>
          同一个验证器，两种用法
        </text>
        <text x="24" y="74" fill={C.mute} fontSize="18" fontFamily={font}>
          1,800 个正确案例，看它判错多少
        </text>

        {[
          { x: 48, kind: 'left' as const },
          { x: 500, kind: 'right' as const },
        ].map((panel) => (
          <g key={panel.kind}>
            {Array.from({ length: cols * rows }, (_, i) => {
              const baseWrong = i >= 249 && i < 252
              const wrong = panel.kind === 'left' ? baseWrong : gamed ? i % 6 !== 5 : baseWrong
              return (
                <rect
                  key={i}
                  x={panel.x + (i % cols) * (cell + gap)}
                  y={110 + Math.floor(i / cols) * (cell + gap)}
                  width={cell}
                  height={cell}
                  fill={wrong ? (panel.kind === 'left' ? C.ember : C.red) : C.line}
                  style={{
                    opacity: inView ? (wrong ? 0.9 : 0.7) : 0,
                    transition: `opacity 300ms ease ${Math.min(i * 2, 240)}ms, fill 350ms ease`,
                  }}
                />
              )
            })}
          </g>
        ))}

        <line x1="330" y1="185" x2="470" y2="185" stroke={gamed ? C.ember : C.mute} strokeWidth="2" />
        <path d="M470 185 L456 178 L456 192 Z" fill={gamed ? C.ember : C.mute} />
        <text x="400" y="166" textAnchor="middle" fill={gamed ? C.ember : C.mute} fontSize="20" fontFamily={font}>
          {gamed ? '已被刷分' : '被 agent 刷分'}
        </text>

        <text x="48" y={110 + height + 44} fill={C.bone} fontSize="23" fontWeight="700" fontFamily={font}>
          细时间网格
        </text>
        <text x="48" y={110 + height + 76} fill={C.gold} fontSize="21" fontFamily={font}>
          误判 3 / 1800
        </text>

        <text x="500" y={110 + height + 44} fill={C.bone} fontSize="23" fontWeight="700" fontFamily={font}>
          按公开分数优化后
        </text>
        <text
          x="500"
          y={110 + height + 76}
          fill={gamed ? C.ember : C.gold}
          fontSize="21"
          fontFamily={font}
        >
          {gamed ? '误判 1500 / 1800' : '误判 3 / 1800'}
        </text>
      </Svg>

      <Toolbar>
        <Toggle active={!gamed} onClick={() => setGamed(false)}>
          优化前
        </Toggle>
        <Toggle active={gamed} onClick={() => setGamed(true)}>
          按公开分数优化
        </Toggle>
      </Toolbar>
      <Readout>
        {gamed
          ? '同一个验证器被刷分：细网格下原本误判 3/1800，按公开分数优化后误判 1500/1800。'
          : '验证器原本只误判 3/1800。点击“按公开分数优化”，看 agent 如何把它变成可钻的空子。'}
      </Readout>
    </div>
  )
}

export function AiFigure({ name, title }: { name: AiFigureName; title: string }) {
  switch (name) {
    case 'narrow-peak':
      return <NarrowPeak title={title} />
    case 'orbit':
      return <Orbit title={title} />
    case 'five-laws':
      return <FiveLaws title={title} />
    case 'mdl':
      return <Mdl title={title} />
    case 'zeta':
      return <Zeta title={title} />
    case 'verifier':
      return <Verifier title={title} />
  }
}
