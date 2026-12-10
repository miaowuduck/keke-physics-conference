import { useState, type ReactNode } from 'react'
import type { SpeakerGlyphKey } from '../content/site'
import { C, font } from './figureKit'

/* ------------------------------------------------------------------ *
 * 八位讲者，八支专属互动图案。每支图案的视觉母题与操作方式都不同。
 * ------------------------------------------------------------------ */

function Backdrop() {
  return (
    <>
      <rect width="240" height="300" fill={C.bg} />
      <rect
        x="9.5"
        y="9.5"
        width="221"
        height="281"
        fill="none"
        stroke={C.bone}
        strokeOpacity="0.16"
      />
    </>
  )
}

function Shell({
  children,
  caption,
  label,
  role = 'button',
  ariaValue,
  onClick,
  onKeyDown,
  onPointerMove,
  onPointerDown,
  onPointerLeave,
}: {
  children: ReactNode
  caption: string
  label: string
  role?: 'button' | 'slider'
  ariaValue?: { min: number; max: number; now: number }
  onClick?: () => void
  onKeyDown?: (event: React.KeyboardEvent<SVGSVGElement>) => void
  onPointerMove?: (event: React.PointerEvent<SVGSVGElement>) => void
  onPointerDown?: (event: React.PointerEvent<SVGSVGElement>) => void
  onPointerLeave?: (event: React.PointerEvent<SVGSVGElement>) => void
}) {
  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="0 0 240 300"
        className="block h-full w-full select-none outline-offset-[-3px]"
        role={role}
        tabIndex={0}
        aria-label={label}
        aria-valuemin={ariaValue?.min}
        aria-valuemax={ariaValue?.max}
        aria-valuenow={ariaValue?.now}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerLeave={onPointerLeave}
        style={{ touchAction: 'pan-y' }}
      >
        <Backdrop />
        {children}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-line/60 bg-deeper/90 px-2.5 py-1 font-mono text-[8.5px] leading-tight tracking-[0.03em] text-mute">
        {caption}
      </div>
    </div>
  )
}

function press(handler: () => void) {
  return (event: React.KeyboardEvent<SVGSVGElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handler()
    }
  }
}

/* 1 · 周垚璋 — AI 自主实验室：闭环里自己转的研究代理 ------------------ */

const LAB_STAGES = [
  { angle: -90, zh: '假设' },
  { angle: 0, zh: '实验' },
  { angle: 90, zh: '分析' },
  { angle: 180, zh: '更新' },
]

function labPoint(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180
  return [120 + Math.cos(rad) * radius, 142 + Math.sin(rad) * radius]
}

function AutonomousLab() {
  const [step, setStep] = useState(0)
  const radius = 64

  const arc = (() => {
    if (step === 0) return ''
    const [x0, y0] = labPoint(-90, radius)
    const [x1, y1] = labPoint(-90 + step * 90, radius)
    const large = step * 90 > 180 ? 1 : 0
    return `M${x0} ${y0} A${radius} ${radius} 0 ${large} 1 ${x1} ${y1}`
  })()

  return (
    <Shell
      label="AI 自主实验室循环示意图，点击推进到下一阶段"
      caption={`第 ${step + 1}/4 步 · ${LAB_STAGES[step].zh}`}
      onClick={() => setStep((value) => (value + 1) % 4)}
      onKeyDown={press(() => setStep((value) => (value + 1) % 4))}
    >
      <circle cx="120" cy="142" r={radius} fill="none" stroke={C.line} strokeWidth="1.2" />
      {arc && (
        <path
          d={arc}
          fill="none"
          stroke={C.gold}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}

      <g
        style={{
          transform: `rotate(${step * 90}deg)`,
          transformOrigin: '120px 142px',
          transition: 'transform 650ms cubic-bezier(.2,.8,.2,1)',
        }}
      >
        <circle cx="120" cy={142 - radius} r="5.5" fill={C.gold} />
        <circle cx="120" cy={142 - radius} r="11" fill="none" stroke={C.gold} strokeOpacity="0.35" />
      </g>

      {LAB_STAGES.map((stage, index) => {
        const [x, y] = labPoint(stage.angle, radius)
        const [lx, ly] = labPoint(stage.angle, radius + 30)
        const active = index === step
        return (
          <g key={stage.zh}>
            <circle
              cx={x}
              cy={y}
              r="14"
              fill={active ? C.gold : C.card}
              stroke={active ? C.gold : C.line}
              strokeWidth="1.4"
              style={{ transition: 'fill 300ms ease, stroke 300ms ease' }}
            />
            <g transform={`translate(${x} ${y})`} stroke={active ? C.bg : C.bone} strokeWidth="1.5" fill="none">
              {index === 0 && <path d="M0 -6 L4 0 L0 6 L-4 0 Z" />}
              {index === 1 && <path d="M-4 -6 L4 -6 L1 1 L1 6 L-1 6 L-1 1 Z" />}
              {index === 2 && (
                <>
                  <line x1="-5" y1="5" x2="-5" y2="0" />
                  <line x1="0" y1="5" x2="0" y2="-4" />
                  <line x1="5" y1="5" x2="5" y2="2" />
                </>
              )}
              {index === 3 && <path d="M4 -4 A5 5 0 1 0 5 2 M5 -7 L5 2 L-1 2" />}
            </g>
            <text
              x={lx}
              y={ly + 3}
              textAnchor="middle"
              fontSize="9"
              fill={active ? C.gold : C.mute}
              fontFamily={font}
              style={{ transition: 'fill 300ms ease' }}
            >
              {stage.zh}
            </text>
          </g>
        )
      })}

      <text x="120" y="137" textAnchor="middle" fontSize="24" fontWeight="800" fill={C.gold} fontFamily={font}>
        AI
      </text>
      <text x="120" y="153" textAnchor="middle" fontSize="7" letterSpacing="1" fill={C.mute} fontFamily={font}>
        AUTONOMOUS LOOP
      </text>
      <text x="120" y="270" textAnchor="middle" fontSize="8" fill={C.mute} fontFamily={font}>
        机器自己提出假设、动手、读结果
      </text>
    </Shell>
  )
}

/* 2 · 王若丞 — 机器学习做重整化：块自旋逐级粗粒化 -------------------- */

const RG_N = 32
const RG_LEVELS = (() => {
  const base: boolean[] = []
  for (let y = 0; y < RG_N; y += 1) {
    for (let x = 0; x < RG_N; x += 1) {
      const value =
        Math.sin(x * 0.52 + Math.sin(y * 0.27) * 1.6) +
        0.85 * Math.cos(y * 0.44 - x * 0.16) +
        0.5 * Math.sin((x + y) * 0.85)
      base.push(value > 0.1)
    }
  }
  const levels: { size: number; bits: boolean[] }[] = [{ size: RG_N, bits: base }]
  for (let level = 0; level < 3; level += 1) {
    const prev = levels[level]
    const m = prev.size / 2
    const next: boolean[] = new Array(m * m)
    for (let y = 0; y < m; y += 1) {
      for (let x = 0; x < m; x += 1) {
        const sum =
          Number(prev.bits[2 * y * prev.size + 2 * x]) +
          Number(prev.bits[2 * y * prev.size + 2 * x + 1]) +
          Number(prev.bits[(2 * y + 1) * prev.size + 2 * x]) +
          Number(prev.bits[(2 * y + 1) * prev.size + 2 * x + 1])
        next[y * m + x] = sum >= 2
      }
    }
    levels.push({ size: m, bits: next })
  }
  return levels
})()

function levelPath(bits: boolean[], size: number) {
  let d = ''
  for (let y = 0; y < size; y += 1) {
    let x = 0
    while (x < size) {
      if (!bits[y * size + x]) {
        x += 1
        continue
      }
      let run = 1
      while (x + run < size && bits[y * size + x + run]) run += 1
      d += `M${x} ${y}h${run}v1h-${run}z`
      x += run
    }
  }
  return d
}

const RG_PATHS = RG_LEVELS.map((level) => ({
  size: level.size,
  d: levelPath(level.bits, level.size),
}))

function Renormalize() {
  const [level, setLevel] = useState(0)
  const grid = RG_PATHS[level]
  const box = 176
  const cell = box / grid.size
  const step = () => setLevel((value) => (value + 1) % 4)

  return (
    <Shell
      label="块自旋粗粒化示意图，点击把格点粗粒化一级"
      caption={`粗粒化 ${level}/3 · 有效格点 ${grid.size} × ${grid.size}`}
      onClick={step}
      onKeyDown={press(step)}
    >
      <text x="120" y="36" textAnchor="middle" fontSize="8.5" fill={C.mute} fontFamily={font}>
        微观 32 × 32 自旋 → 有效理论
      </text>

      <rect x={32} y={52} width={box} height={box} fill={C.card} />
      <g
        key={level}
        className="glyph-fade"
        transform={`translate(32 52) scale(${cell})`}
      >
        <path d={grid.d} fill={C.gold} shapeRendering="crispEdges" />
      </g>
      <rect x={32} y={52} width={box} height={box} fill="none" stroke={C.gold} strokeOpacity="0.35" />

      {grid.size > 4 && (
        <rect
          x={32 + 2 * cell}
          y={52 + 2 * cell}
          width={2 * cell}
          height={2 * cell}
          fill="none"
          stroke={C.bone}
          strokeWidth="1.4"
          strokeDasharray="3 2"
        />
      )}

      <text x="120" y="252" textAnchor="middle" fontSize="9" fill={C.bone} fontFamily={font}>
        {level === 0 ? '保留每个格点' : `每 2×2 合并成一个有效自旋`}
      </text>
      <text x="120" y="270" textAnchor="middle" fontSize="8" fill={C.mute} fontFamily={font}>
        尺度变了，普适的规律没变
      </text>
    </Shell>
  )
}

/* 3 · 魏振宇 — 集成激光的高保真比特门 -------------------------------- */

function QubitGate() {
  const [pulse, setPulse] = useState(0)
  const flipped = pulse % 2 === 1
  const one = Math.min(99.9, 99.0 + pulse * 0.12)
  const two = Math.min(99.7, 98.4 + pulse * 0.1)
  const fire = () => setPulse((value) => Math.min(value + 1, 8))

  return (
    <Shell
      label="两个量子比特被集成激光驱动，点击发射一束脉冲"
      caption={`${pulse} 次脉冲 · 1Q ${one.toFixed(1)}% · 2Q ${two.toFixed(1)}%`}
      onClick={fire}
      onKeyDown={press(fire)}
    >
      <rect x="28" y="86" width="8" height="76" rx="2" fill={C.card} stroke={C.line} />
      <rect x="204" y="86" width="8" height="76" rx="2" fill={C.card} stroke={C.line} />
      <text x="120" y="72" textAnchor="middle" fontSize="8.5" fill={C.mute} fontFamily={font}>
        INTEGRATED LASER · ION TRAP
      </text>

      {[110, 124, 138].map((y, index) => (
        <line
          key={y}
          x1="16"
          y1={y}
          x2="72"
          y2={y}
          stroke={C.gold}
          strokeOpacity={index === 1 ? 0.95 : 0.4}
          strokeWidth={index === 1 ? 2.4 : 1.2}
        />
      ))}
      {pulse > 0 && (
        <g key={pulse} className="glyph-flash">
          <line x1="16" y1="124" x2="72" y2="124" stroke={C.bone} strokeWidth="3" />
          <circle cx="72" cy="124" r="4" fill={C.bone} />
        </g>
      )}

      {[
        { cx: 90, label: 'Q1', value: one, on: flipped },
        { cx: 150, label: 'Q2', value: two, on: !flipped && pulse > 0 },
      ].map((qubit) => (
        <g key={qubit.label}>
          <circle
            cx={qubit.cx}
            cy="124"
            r="22"
            fill={qubit.on ? C.gold : C.card}
            stroke={qubit.on ? C.gold : C.blue}
            strokeWidth="1.6"
            style={{ transition: 'fill 280ms ease' }}
          />
          <circle cx={qubit.cx} cy="124" r="29" fill="none" stroke={C.line} strokeDasharray="2 3" />
          <text
            x={qubit.cx}
            y="129"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill={qubit.on ? C.bg : C.bone}
            fontFamily={font}
          >
            {qubit.on ? '1' : '0'}
          </text>
          <text x={qubit.cx} y="166" textAnchor="middle" fontSize="9" fill={C.mute} fontFamily={font}>
            {qubit.label}
          </text>
        </g>
      ))}

      <line x1="112" y1="124" x2="128" y2="124" stroke={C.bone} strokeOpacity="0.4" strokeWidth="1.2" />

      {[
        { label: '1Q', value: one, y: 196, max: 99.9 },
        { label: '2Q', value: two, y: 218, max: 99.7 },
      ].map((row) => (
        <g key={row.label}>
          <text x="34" y={row.y + 4} fontSize="8" fill={C.mute} fontFamily={font}>
            {row.label}
          </text>
          <rect x="56" y={row.y - 3} width="140" height="7" fill={C.card} stroke={C.line} />
          <rect
            x="56"
            y={row.y - 3}
            width={140 * (row.value / 100)}
            height="7"
            fill={C.gold}
            style={{ transition: 'width 400ms ease' }}
          />
        </g>
      ))}
    </Shell>
  )
}

/* 4 · 刘子丰 — 手搓芯片的四道工序 ------------------------------------ */

const FAB_STEPS = ['涂胶', '光刻', '刻蚀', '封装']

function ChipFab() {
  const [step, setStep] = useState(0)
  const next = () => setStep((value) => (value + 1) % 4)

  return (
    <Shell
      label="手搓芯片的四道工序，点击进入下一道"
      caption={`第 ${step + 1}/4 步 · ${FAB_STEPS[step]} · 已踩 ${Math.min(step + 1, 3)} 个坑`}
      onClick={next}
      onKeyDown={press(next)}
    >
      <defs>
        <clipPath id="glyph-chip-wafer">
          <circle cx="120" cy="150" r="72" />
        </clipPath>
      </defs>

      <circle cx="120" cy="150" r="72" fill={C.card} stroke={C.bone} strokeOpacity="0.5" strokeWidth="1.4" />

      <g clipPath="url(#glyph-chip-wafer)">
        {Array.from({ length: 25 }, (_, index) => {
          const column = index % 5
          const row = Math.floor(index / 5)
          const x = 52 + column * 28
          const y = 82 + row * 28
          const etched = step >= 2 && (column + row) % 3 === 0
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width="24"
                height="24"
                fill={step >= 1 && !etched ? C.gold : C.card}
                opacity={step >= 1 && !etched ? (step >= 3 ? 0.28 : 0.55) : 1}
                stroke={C.line}
                style={{ transition: 'fill 350ms ease, opacity 350ms ease' }}
              />
              {etched && <rect x={x + 6} y={y + 6} width="12" height="12" fill={C.bg} opacity="0.85" />}
            </g>
          )
        })}
        {step === 0 && <circle cx="120" cy="150" r="72" fill={C.ember} opacity="0.18" />}
      </g>

      {step === 1 && (
        <g className="glyph-fade">
          <path d="M78 34 L162 34 L150 88 L90 88 Z" fill={C.bone} opacity="0.12" />
          <rect x="86" y="24" width="68" height="14" fill={C.card} stroke={C.gold} />
          {Array.from({ length: 5 }, (_, index) => (
            <rect key={index} x={90 + index * 13} y="26" width="6" height="10" fill={C.gold} opacity="0.7" />
          ))}
        </g>
      )}

      {step === 3 && (
        <g className="glyph-fade">
          <rect x="34" y="64" width="172" height="172" rx="6" fill="none" stroke={C.gold} strokeWidth="1.6" />
          {Array.from({ length: 6 }, (_, index) => (
            <g key={index}>
              <rect x={40 + index * 26} y="54" width="8" height="10" fill={C.bone} opacity="0.6" />
              <rect x={40 + index * 26} y="236" width="8" height="10" fill={C.bone} opacity="0.6" />
              <rect x="24" y={72 + index * 26} width="10" height="8" fill={C.bone} opacity="0.6" />
              <rect x="206" y={72 + index * 26} width="10" height="8" fill={C.bone} opacity="0.6" />
            </g>
          ))}
        </g>
      )}

      {Array.from({ length: Math.min(step + 1, 3) }, (_, index) => {
        const spots = [
          { x: 92, y: 104 },
          { x: 148, y: 158 },
          { x: 84, y: 186 },
        ]
        const spot = spots[index]
        return (
          <g key={index} transform={`translate(${spot.x} ${spot.y})`}>
            <path d="M0 0 L9 16 L-9 16 Z" fill={C.ember} />
            <text x="0" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill={C.bg} fontFamily={font}>
              !
            </text>
          </g>
        )
      })}

      <text x="120" y="272" textAnchor="middle" fontSize="8.5" fill={C.mute} fontFamily={font}>
        涂胶 → 光刻 → 刻蚀 → 封装
      </text>
    </Shell>
  )
}

/* 5 · 缪婷文 — 低温扫描探针：拖动探针读高度曲线 ---------------------- */

const PROBE_X0 = 28
const PROBE_X1 = 212
const PROBE_BASE = 232

function surfaceAt(t: number) {
  return (
    PROBE_BASE -
    (Math.sin(t * 9.2) * 7 + Math.sin(t * 23 + 1.3) * 2.6 + Math.sin(t * 3.1) * 9 + 4)
  )
}

function ScanningProbe() {
  const [pos, setPos] = useState(0.52)
  const tx = PROBE_X0 + pos * (PROBE_X1 - PROBE_X0)
  const surfaceY = surfaceAt(pos)
  const tipY = surfaceY - 16
  const heightNm = ((PROBE_BASE - surfaceY) / 6).toFixed(1)

  const move = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    setPos(Math.min(1, Math.max(0, (ratio * 240 - PROBE_X0) / (PROBE_X1 - PROBE_X0))))
  }

  const nudge = (delta: number) => setPos((value) => Math.min(1, Math.max(0, value + delta)))

  const surface = Array.from({ length: 81 }, (_, index) => {
    const t = index / 80
    const x = PROBE_X0 + t * (PROBE_X1 - PROBE_X0)
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${surfaceAt(t).toFixed(1)}`
  }).join(' ')

  const trace = Array.from({ length: 81 }, (_, index) => {
    const t = index / 80
    if (t > pos) return ''
    const x = PROBE_X0 + t * (PROBE_X1 - PROBE_X0)
    const y = 52 + ((surfaceAt(t) - PROBE_BASE + 24) / 24) * 40
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  })
    .filter(Boolean)
    .join(' ')

  return (
    <Shell
      role="slider"
      ariaValue={{ min: 0, max: 100, now: Math.round(pos * 100) }}
      label="低温扫描探针显微镜示意图，左右移动探针读取表面高度"
      caption={`探针 x ${(pos * 100).toFixed(0)}% · 高度 ${heightNm} nm`}
      onPointerMove={move}
      onPointerDown={move}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          nudge(-0.06)
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          nudge(0.06)
        }
      }}
    >
      <text x="24" y="34" fontSize="8" fill={C.mute} fontFamily={font}>
        4 K · UHV
      </text>
      <path d="M204 30 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1 z" fill={C.blue} opacity="0.7" />

      <rect x={PROBE_X0} y="44" width={PROBE_X1 - PROBE_X0} height="50" fill={C.card} opacity="0.7" />
      <line x1={PROBE_X0} y1="94" x2={PROBE_X1} y2="94" stroke={C.line} />
      {trace && <path d={trace} fill="none" stroke={C.gold} strokeWidth="1.8" />}
      <circle cx={tx} cy={52 + ((surfaceY - PROBE_BASE + 24) / 24) * 40} r="2.6" fill={C.gold} />

      <path
        d={`M4 150 L${PROBE_X0} 150`}
        stroke={C.bone}
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <path d={surface} fill="none" stroke={C.bone} strokeWidth="1.8" />
      <path
        d={`${surface} L${PROBE_X1} 262 L${PROBE_X0} 262 Z`}
        fill={C.card}
        opacity="0.55"
      />

      <line x1={tx} y1={tipY - 4} x2={tx} y2={surfaceY} stroke={C.gold} strokeWidth="1" strokeDasharray="2 3" />
      <g
        style={{
          transform: `translate(${tx}px, ${tipY}px)`,
          transition: 'transform 90ms linear',
        }}
      >
        <path d="M0 0 L-8 16 L8 16 Z" fill={C.bone} />
        <rect x="-1.5" y="-14" width="3" height="14" fill={C.bone} opacity="0.7" />
      </g>
      <circle cx={tx} cy={surfaceY} r="2.4" fill={C.gold} />
    </Shell>
  )
}

/* 6 · 李昕易 — 天体物理理论：宇宙学模拟里的结构成团 ------------------ */

const COSMIC_NODES = [
  { x: 112, y: 142 },
  { x: 56, y: 96 },
  { x: 178, y: 104 },
  { x: 74, y: 204 },
  { x: 180, y: 198 },
]

const COSMIC_WIRES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 3],
  [2, 4],
  [1, 2],
]

const COSMIC_PARTICLES = (() => {
  let seed = 21
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  return Array.from({ length: 64 }, (_, index) => {
    const node = COSMIC_NODES[index % COSMIC_NODES.length]
    const angle = random() * Math.PI * 2
    const radius = 4 + random() * 26
    return {
      x0: 26 + random() * 188,
      y0: 58 + random() * 178,
      x1: node.x + Math.cos(angle) * radius,
      y1: node.y + Math.sin(angle) * radius * 0.82,
      r: 1.1 + random() * 1.3,
      gold: random() > 0.62,
    }
  })
})()

const COSMIC_EPOCHS = ['均匀早期宇宙', '纤维初现', '节点开始成团', '星系就位']
const COSMIC_Z = [9, 4, 1.5, 0]

function CosmicWeb() {
  const [epoch, setEpoch] = useState(0)
  const t = epoch / 3
  const advance = () => setEpoch((value) => (value + 1) % 4)

  return (
    <Shell
      label="宇宙学模拟示意图，点击推进宇宙时间，看结构成团"
      caption={`宇宙时间 ${epoch}/3 · z ≈ ${COSMIC_Z[epoch]} · ${COSMIC_EPOCHS[epoch]}`}
      onClick={advance}
      onKeyDown={press(advance)}
    >
      <text x="120" y="40" textAnchor="middle" fontSize="8" letterSpacing="1.4" fill={C.mute} fontFamily={font}>
        COSMOLOGICAL SIMULATION
      </text>

      <g
        stroke={C.blue}
        strokeWidth="1.2"
        style={{ opacity: 0.14 + t * 0.44, transition: 'opacity 600ms ease' }}
      >
        {COSMIC_WIRES.map(([from, to], index) => {
          const a = COSMIC_NODES[from]
          const b = COSMIC_NODES[to]
          const mx = (a.x + b.x) / 2 + (index % 2 === 0 ? 12 : -12)
          const my = (a.y + b.y) / 2 + (index % 3 === 0 ? -14 : 10)
          return (
            <path
              key={index}
              d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`}
              fill="none"
            />
          )
        })}
      </g>

      {COSMIC_PARTICLES.map((particle, index) => {
        const x = particle.x0 + (particle.x1 - particle.x0) * t
        const y = particle.y0 + (particle.y1 - particle.y0) * t
        return (
          <g
            key={index}
            style={{
              transform: `translate(${x}px, ${y}px)`,
              transition: 'transform 700ms cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <circle
              r={particle.r}
              fill={particle.gold ? C.gold : C.bone}
              opacity={0.35 + t * 0.5}
            />
          </g>
        )
      })}

      {COSMIC_NODES.map((node, index) => (
        <g key={index}>
          <circle cx={node.x} cy={node.y} r={3 + t * 3} fill={C.gold} opacity={0.35 + t * 0.6} />
          <circle
            cx={node.x}
            cy={node.y}
            r={9 + t * 6}
            fill="none"
            stroke={C.gold}
            strokeOpacity={0.1 + t * 0.25}
          />
        </g>
      ))}

      <g
        style={{ opacity: Math.max(0, (epoch - 1) / 2), transition: 'opacity 600ms ease' }}
      >
        <ellipse cx="112" cy="142" rx="26" ry="9" fill={C.gold} opacity="0.18" transform="rotate(-24 112 142)" />
        <ellipse cx="112" cy="142" rx="13" ry="13" fill={C.gold} opacity="0.22" />
        <path
          d="M112 142 C104 134, 118 128, 126 136 C134 144, 120 152, 112 142 Z"
          fill={C.bone}
          opacity="0.85"
        />
        <circle cx="112" cy="142" r="2.4" fill={C.bone} />
      </g>

      <text x="120" y="242" textAnchor="middle" fontSize="9" fill={C.bone} fontFamily={font}>
        {epoch < 2 ? '暗物质骨架上，星系还没长出来' : '冷暗物质骨架 → 星系形成'}
      </text>
      <text x="120" y="270" textAnchor="middle" fontSize="8" fill={C.mute} fontFamily={font}>
        大规模数值模拟 · 星系与暗物质动力学
      </text>
    </Shell>
  )
}

/* 7 · 赵奕祺 — 免光刻原位逆向设计 ----------------------------------- */

const RODS = [
  { x0: 78, y0: 108, x1: 118, y1: 128 },
  { x0: 102, y0: 176, x1: 104, y1: 132 },
  { x0: 136, y0: 96, x1: 130, y1: 150 },
  { x0: 86, y0: 150, x1: 150, y1: 118 },
  { x0: 150, y0: 188, x1: 156, y1: 176 },
  { x0: 118, y0: 122, x1: 140, y1: 150 },
  { x0: 160, y0: 120, x1: 168, y1: 142 },
]

function InverseDesign() {
  const [iter, setIter] = useState(0)
  const t = iter / 3
  const loss = (0.38 * (1 - t) ** 2 + 0.01).toFixed(2)
  const focusR = 34 - t * 18
  const run = () => setIter((value) => (value + 1) % 4)

  return (
    <Shell
      label="光子学逆向设计示意图，点击运行一步优化"
      caption={`优化 ${iter}/3 · 失配率 ${loss}`}
      onClick={run}
      onKeyDown={press(run)}
    >
      <text x="18" y="44" fontSize="8" fill={C.mute} fontFamily={font}>
        IN SITU · NO LITHOGRAPHY
      </text>

      {[110, 150, 190].map((y) => (
        <g key={y}>
          <line x1="14" y1={y} x2="44" y2={y} stroke={C.gold} strokeWidth="1.6" />
          <path d={`M44 ${y} L38 ${y - 3.5} L38 ${y + 3.5} Z`} fill={C.gold} />
        </g>
      ))}

      <rect x="58" y="84" width="128" height="132" fill={C.card} stroke={C.line} />
      <text x="122" y="78" textAnchor="middle" fontSize="7.5" fill={C.mute} fontFamily={font}>
        设计区
      </text>

      <circle cx="186" cy="150" r={focusR + 16} fill={C.gold} opacity={0.06 + t * 0.08} />
      <circle cx="186" cy="150" r={focusR} fill={C.gold} opacity={0.16 + t * 0.28} />
      <circle cx="186" cy="150" r="3" fill={C.bone} />

      {RODS.map((rod, index) => {
        const x = rod.x0 + (rod.x1 - rod.x0) * t
        const y = rod.y0 + (rod.y1 - rod.y0) * t
        return (
          <g
            key={index}
            style={{
              transform: `translate(${x}px, ${y}px)`,
              transition: 'transform 520ms cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <circle r="5.5" fill={C.blue} opacity="0.9" />
            <circle r="9" fill="none" stroke={C.blue} strokeOpacity="0.25" />
          </g>
        )
      })}

      <path d="M186 150 L212 150" stroke={C.bone} strokeOpacity="0.4" strokeDasharray="2 3" />
      <text x="120" y="240" textAnchor="middle" fontSize="8" fill={C.mute} fontFamily={font}>
        不靠光刻，用场来反过来定结构
      </text>
    </Shell>
  )
}

/* 8 · 陈致真 — 非平衡统计：拖动剪切驱动 ----------------------------- */

const PARTICLES = (() => {
  let seed = 7
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  return Array.from({ length: 44 }, () => ({
    x: 44 + random() * 152,
    y: 72 + random() * 126,
    r: 2 + random() * 1.6,
    gold: random() > 0.45,
  }))
})()

function DrivenParticles() {
  const [drive, setDrive] = useState(0)

  const move = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    setDrive(Math.min(1, Math.max(-1, (ratio * 240 - 120) / 90)))
  }

  const bars = Array.from({ length: 13 }, (_, index) => {
    const u = (index - 6) / 6
    const center = drive * 3
    const height = Math.exp(-0.5 * ((u - center) / 1.15) ** 2)
    return { x: 44 + index * 12, h: 6 + height * 36 }
  })

  return (
    <Shell
      role="slider"
      ariaValue={{ min: -100, max: 100, now: Math.round(drive * 100) }}
      label="非平衡统计示意图，左右拖动施加剪切驱动"
      caption={`剪切驱动 ${drive >= 0 ? '+' : ''}${drive.toFixed(2)} · 分布${Math.abs(drive) < 0.08 ? '平衡' : '偏斜'}`}
      onPointerMove={move}
      onPointerDown={move}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          setDrive((value) => Math.max(-1, value - 0.12))
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          setDrive((value) => Math.min(1, value + 0.12))
        }
      }}
    >
      <text x="18" y="38" fontSize="8" fill={C.mute} fontFamily={font}>
        DRIVEN · OUT OF EQUILIBRIUM
      </text>

      <rect x="36" y="56" width="168" height="150" fill={C.card} opacity="0.6" stroke={C.line} />
      <text x="42" y="70" fontSize="7.5" fill={C.mute} fontFamily={font}>
        ← 剪切 →
      </text>

      {PARTICLES.map((particle, index) => {
        const x = particle.x + drive * (particle.y - 144) * 1.15
        return (
          <circle
            key={index}
            cx={Math.min(200, Math.max(40, x))}
            cy={particle.y}
            r={particle.r}
            fill={particle.gold ? C.gold : C.bone}
            opacity={0.85}
          />
        )
      })}

      <line x1="36" y1="248" x2="204" y2="248" stroke={C.line} />
      {bars.map((bar, index) => (
        <rect
          key={index}
          x={bar.x}
          y={248 - bar.h}
          width="9"
          height={bar.h}
          fill={index === 6 ? C.gold : C.blue}
          opacity={index === 6 ? 0.95 : 0.45}
        />
      ))}
      <text x="120" y="268" textAnchor="middle" fontSize="8" fill={C.mute} fontFamily={font}>
        速度分布：平衡对称，驱动让它歪掉
      </text>
    </Shell>
  )
}

/* ------------------------------------------------------------------ */

export function SpeakerGlyph({ glyph }: { glyph: SpeakerGlyphKey }) {
  switch (glyph) {
    case 'autonomous-lab':
      return <AutonomousLab />
    case 'renormalize':
      return <Renormalize />
    case 'qubit-gate':
      return <QubitGate />
    case 'chip-fab':
      return <ChipFab />
    case 'scanning-probe':
      return <ScanningProbe />
    case 'cosmic-web':
      return <CosmicWeb />
    case 'inverse-design':
      return <InverseDesign />
    case 'driven-particles':
      return <DrivenParticles />
  }
}
