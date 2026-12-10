import {
  useMemo,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { topics, type SpeakerVisualKey, type TopicKey } from '../content/site'

const BONE = '#E7E4D2'
const GOLD = '#F0CE7B'
const VOLT = '#7CC4F0'
const EMBER = '#EB6100'
const DEEP = '#212A54'

function hashName(value: string) {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function mulberry32(seed: number) {
  return function random() {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function starPath(cx: number, cy: number, radius: number) {
  const bend = radius * 0.36
  const tip = radius * 0.117
  return `M ${cx} ${cy - radius} C ${cx + tip} ${cy - bend}, ${cx + bend} ${
    cy - tip
  }, ${cx + radius} ${cy} C ${cx + bend} ${cy + tip}, ${cx + tip} ${
    cy + bend
  }, ${cx} ${cy + radius} C ${cx - tip} ${cy + bend}, ${cx - bend} ${
    cy + tip
  }, ${cx - radius} ${cy} C ${cx - bend} ${cy - tip}, ${cx - tip} ${
    cy - bend
  }, ${cx} ${cy - radius} Z`
}

type MotifProps = { random: () => number }

/* 1 · 周垚璋 — 层状材料：叠起来的二维平面 ---------------------------- */

function LayeredStack({ random }: MotifProps) {
  const tilt = -7 + random() * 14
  const count = 4 + Math.floor(random() * 2)
  const hot = Math.floor(random() * count)
  const pearls = Array.from({ length: 7 }, () => ({
    x: 48 + random() * 144,
    layer: Math.floor(random() * (count - 1)),
    r: 1.4 + random() * 1.8,
    gold: random() > 0.55,
  }))

  return (
    <g transform={`rotate(${tilt} 120 150)`}>
      {Array.from({ length: count }, (_, index) => {
        const y = 100 + index * 27
        const active = index === hot
        return (
          <g key={index}>
            <path
              d={`M 40 ${y + 20} L 200 ${y - 20} L 200 ${y - 8} L 40 ${y + 32} Z`}
              fill={active ? GOLD : BONE}
              opacity={active ? 0.82 : 0.1}
            />
            <path
              d={`M 40 ${y + 20} L 200 ${y - 20}`}
              fill="none"
              stroke={active ? GOLD : BONE}
              strokeOpacity={active ? 0.95 : 0.34}
              strokeWidth={active ? 2.4 : 1.3}
            />
          </g>
        )
      })}

      {pearls.map((pearl, index) => (
        <circle
          key={index}
          cx={pearl.x}
          cy={100 + pearl.layer * 27 + 13}
          r={pearl.r}
          fill={pearl.gold ? GOLD : BONE}
          opacity="0.85"
        />
      ))}

      <line x1="120" y1="66" x2="120" y2="238" stroke={VOLT} strokeOpacity="0.2" strokeDasharray="2 5" />
    </g>
  )
}

/* 2 · 王若丞 — 量子线路 / 神经网络的网状连接 -------------------------- */

function QuantumMesh({ random }: MotifProps) {
  const nodes = Array.from({ length: 9 }, (_, index) => {
    const angle = (index / 9) * Math.PI * 2 - Math.PI / 2 + (random() - 0.5) * 0.3
    const radius = 64 + (random() - 0.5) * 20
    return {
      x: 120 + Math.cos(angle) * radius,
      y: 150 + Math.sin(angle) * radius * 0.94,
      gold: random() > 0.58,
      size: 2.6 + random() * 2.2,
    }
  })

  return (
    <g>
      <ellipse cx="120" cy="150" rx="82" ry="58" fill="none" stroke={VOLT} strokeOpacity="0.16" />
      <ellipse
        cx="120"
        cy="150"
        rx="88"
        ry="40"
        fill="none"
        stroke={BONE}
        strokeOpacity="0.12"
        transform="rotate(-24 120 150)"
      />

      {nodes.map((node, index) => {
        const next = nodes[(index + 1) % nodes.length]
        const mx = (node.x + next.x) / 2 + (120 - (node.x + next.x) / 2) * 0.32
        const my = (node.y + next.y) / 2 + (150 - (node.y + next.y) / 2) * 0.32
        return (
          <path
            key={`edge-${index}`}
            d={`M ${node.x} ${node.y} Q ${mx} ${my} ${next.x} ${next.y}`}
            fill="none"
            stroke={BONE}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        )
      })}

      {nodes.map((node, index) => (
        <g key={`spoke-${index}`}>
          <line
            x1="120"
            y1="150"
            x2={node.x}
            y2={node.y}
            stroke={node.gold ? GOLD : VOLT}
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <circle cx={node.x} cy={node.y} r={node.size} fill={node.gold ? GOLD : BONE} />
          <circle
            cx={node.x}
            cy={node.y}
            r={node.size + 4}
            fill="none"
            stroke={node.gold ? GOLD : BONE}
            strokeOpacity="0.2"
          />
        </g>
      ))}

      <circle cx="120" cy="150" r="9" fill={GOLD} />
      <circle cx="120" cy="150" r="16" fill="none" stroke={GOLD} strokeOpacity="0.35" />
    </g>
  )
}

/* 3 · 魏振宇 — 离子阱：中心离子被电极托住，激光汇入 -------------------- */

function TrappedIon({ random }: MotifProps) {
  const ionX = 120 + (random() - 0.5) * 10
  const ionY = 146 + (random() - 0.5) * 8
  const rays = [
    { color: GOLD, from: [18, 236], dy: -6 },
    { color: VOLT, from: [18, 262], dy: 4 },
    { color: EMBER, from: [18, 210], dy: -14 },
  ]

  return (
    <g>
      <path
        d="M 62 92 Q 40 146 62 204"
        fill="none"
        stroke={BONE}
        strokeOpacity="0.6"
        strokeWidth="3"
      />
      <path
        d="M 178 92 Q 200 146 178 204"
        fill="none"
        stroke={BONE}
        strokeOpacity="0.6"
        strokeWidth="3"
      />

      {[30, 46, 62].map((radius) => (
        <circle
          key={radius}
          cx={ionX}
          cy={ionY}
          r={radius}
          fill="none"
          stroke={VOLT}
          strokeOpacity={0.28 - radius * 0.002}
          strokeDasharray={radius === 46 ? '3 4' : undefined}
        />
      ))}

      {rays.map((ray) => (
        <line
          key={ray.color}
          x1={ray.from[0]}
          y1={ray.from[1]}
          x2={ionX - 12}
          y2={ionY + ray.dy}
          stroke={ray.color}
          strokeOpacity="0.8"
          strokeWidth="1.6"
        />
      ))}

      <circle cx={ionX} cy={ionY} r="17" fill={GOLD} />
      <circle cx={ionX} cy={ionY} r="7" fill={DEEP} />
      <circle cx={ionX} cy={ionY} r="3" fill={BONE} />

      {Array.from({ length: 4 }, (_, index) => (
        <circle
          key={index}
          cx={64 + index * 42}
          cy="224"
          r="1.6"
          fill={BONE}
          opacity="0.4"
        />
      ))}
    </g>
  )
}

/* 4 · 刘子丰 — 手搓芯片：嵌套的芯片 die 与引脚 ------------------------ */

function NestedDie({ random }: MotifProps) {
  const base = random() * 18
  const sizes = [158, 126, 94, 62]
  const hotCell = Math.floor(random() * 9)

  return (
    <g>
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2
        return (
          <line
            key={index}
            x1={120 + Math.cos(angle) * 84}
            y1={150 + Math.sin(angle) * 84}
            x2={120 + Math.cos(angle) * 95}
            y2={150 + Math.sin(angle) * 95}
            stroke={BONE}
            strokeOpacity="0.45"
            strokeWidth="2"
          />
        )
      })}

      {sizes.map((size, index) => (
        <rect
          key={size}
          x={120 - size / 2}
          y={150 - size / 2}
          width={size}
          height={size}
          rx="4"
          fill="none"
          stroke={index === 0 ? BONE : VOLT}
          strokeOpacity={index === 0 ? 0.5 : 0.3}
          strokeWidth={index === 0 ? 1.8 : 1.1}
          transform={`rotate(${base + index * 8} 120 150)`}
        />
      ))}

      <g transform={`rotate(${base} 120 150)`} opacity="0.8">
        {Array.from({ length: 9 }, (_, index) => {
          const column = index % 3
          const row = Math.floor(index / 3)
          const active = index === hotCell
          return (
            <rect
              key={index}
              x={120 - 27 + column * 19}
              y={150 - 27 + row * 19}
              width="15"
              height="15"
              fill={active ? GOLD : BONE}
              opacity={active ? 0.95 : 0.14}
            />
          )
        })}
      </g>

      <rect
        x="72"
        y="102"
        width="96"
        height="96"
        fill="none"
        stroke={GOLD}
        strokeOpacity="0.25"
        strokeDasharray="3 4"
        transform={`rotate(${base + 16} 120 150)`}
      />
    </g>
  )
}

/* 5 · 缪婷文 — 低温探针：针尖与等高线地形 ---------------------------- */

function ProbeContours({ random }: MotifProps) {
  const peakX = 116 + (random() - 0.5) * 20
  const peakY = 196 + (random() - 0.5) * 10

  return (
    <g>
      <path d="M 120 44 L 104 88 L 136 88 Z" fill={BONE} opacity="0.85" />
      <line x1="120" y1="30" x2="120" y2="44" stroke={BONE} strokeOpacity="0.5" />
      <line
        x1="120"
        y1="88"
        x2="120"
        y2={peakY - 16}
        stroke={GOLD}
        strokeOpacity="0.7"
        strokeDasharray="2 4"
      />

      {Array.from({ length: 6 }, (_, index) => {
        const radius = 16 + index * 17
        return (
          <ellipse
            key={index}
            cx={peakX}
            cy={peakY}
            rx={radius}
            ry={radius * 0.52}
            fill="none"
            stroke={index === 2 ? GOLD : VOLT}
            strokeOpacity={index === 2 ? 0.7 : 0.32 - index * 0.03}
            strokeWidth={index === 2 ? 1.8 : 1.1}
            transform={`rotate(-16 ${peakX} ${peakY})`}
          />
        )
      })}

      <circle cx="120" cy={peakY} r="2.6" fill={GOLD} />

      {Array.from({ length: 5 }, (_, index) => (
        <rect
          key={index}
          x={40 + random() * 160}
          y={60 + random() * 190}
          width="2.2"
          height="2.2"
          fill={BONE}
          opacity="0.28"
        />
      ))}

      <path
        d="M 40 236 L 200 236"
        stroke={BONE}
        strokeOpacity="0.18"
        strokeDasharray="1 4"
      />
    </g>
  )
}

/* 6 · 李昕易 — 星系形成：旋臂与宇宙网 --------------------------------- */

function SpiralGalaxy({ random }: MotifProps) {
  const arms = 3
  const tilt = -0.35 + (random() - 0.5) * 0.2

  const spokes = Array.from({ length: 4 }, (_, index) => {
    const angle = (index / 4) * Math.PI * 2 + random() * 0.5
    const radius = 96 + random() * 14
    return {
      x: 120 + Math.cos(angle) * radius,
      y: 150 + Math.sin(angle) * radius * 0.78,
    }
  })

  return (
    <g transform={`rotate(${-8 + random() * 16} 120 150)`}>
      <g transform={`rotate(${tilt * 57.3} 120 150)`}>
        {Array.from({ length: arms }, (_, arm) => {
          const offset = (arm / arms) * Math.PI * 2
          return Array.from({ length: 22 }, (_, step) => {
            const t = step / 21
            const radius = 7 + 66 * t
            const angle = offset + t * 3.5
            const x = 120 + Math.cos(angle) * radius
            const y = 150 + Math.sin(angle) * radius * 0.9
            return (
              <circle
                key={`${arm}-${step}`}
                cx={x}
                cy={y}
                r={2.4 - t * 1.1}
                fill={step < 8 ? GOLD : BONE}
                opacity={0.75 - t * 0.35}
              />
            )
          })
        })}
      </g>

      <circle cx="120" cy="150" r="16" fill={GOLD} opacity="0.22" />
      <circle cx="120" cy="150" r="6" fill={BONE} />

      {spokes.map((spoke, index) => (
        <g key={index}>
          <line
            x1="120"
            y1="150"
            x2={spoke.x}
            y2={spoke.y}
            stroke={VOLT}
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <rect
            x={spoke.x - 2.4}
            y={spoke.y - 2.4}
            width="4.8"
            height="4.8"
            fill={VOLT}
            opacity="0.7"
          />
        </g>
      ))}
    </g>
  )
}

/* 7 · 赵奕祺 — 逆向设计：分光棱镜与干涉条纹 --------------------------- */

function PrismSplit({ random }: MotifProps) {
  const py = 168 + (random() - 0.5) * 8
  const beams = [
    { color: GOLD, to: [224, py - 52] },
    { color: VOLT, to: [224, py] },
    { color: EMBER, to: [224, py + 48] },
  ]

  return (
    <g>
      {Array.from({ length: 7 }, (_, index) => (
        <line
          key={index}
          x1={176 + index * 7}
          y1="54"
          x2={176 + index * 7}
          y2="246"
          stroke={BONE}
          strokeOpacity="0.08"
          strokeWidth={index % 2 === 0 ? 2.4 : 1}
        />
      ))}

      <line x1="18" y1={py + 46} x2="98" y2={py + 8} stroke={GOLD} strokeWidth="2.4" />
      <circle cx="98" cy={py + 8} r="2.6" fill={GOLD} />

      <polygon
        points={`98,${py + 24} 142,${py + 24} 120,${py - 28}`}
        fill="none"
        stroke={BONE}
        strokeWidth="2.2"
      />

      {beams.map((beam) => (
        <g key={beam.color}>
          <line
            x1="132"
            y1={py - 2}
            x2={beam.to[0]}
            y2={beam.to[1]}
            stroke={beam.color}
            strokeWidth="2"
          />
          <circle
            cx={132 + (beam.to[0] - 132) * 0.55}
            cy={py - 2 + (beam.to[1] - (py - 2)) * 0.55}
            r="2"
            fill={beam.color}
          />
        </g>
      ))}

      {Array.from({ length: 5 }, (_, index) => (
        <circle
          key={index}
          cx={30 + index * 14}
          cy={70 + index * 5}
          r="1.4"
          fill={BONE}
          opacity="0.35"
        />
      ))}
    </g>
  )
}

/* 8 · 陈致真 — 非平衡：被驱动的涡旋流场 ------------------------------- */

function VortexFlow({ random }: MotifProps) {
  const cx = 120
  const cy = 150
  const spin = random() > 0.5 ? 1 : -1

  return (
    <g>
      {Array.from({ length: 3 }, (_, arm) => {
        const offset = (arm / 3) * Math.PI * 2 + random() * 0.4
        const points: string[] = []
        for (let step = 0; step <= 28; step += 1) {
          const t = step / 28
          const radius = 14 + 72 * t
          const angle = offset + spin * t * 3.1
          const x = cx + Math.cos(angle) * radius
          const y = cy + Math.sin(angle) * radius * 0.9
          points.push(`${step === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
        }
        return (
          <path
            key={arm}
            d={points.join(' ')}
            fill="none"
            stroke={arm === 1 ? GOLD : BONE}
            strokeOpacity={arm === 1 ? 0.65 : 0.32}
            strokeWidth={arm === 1 ? 1.9 : 1.2}
          />
        )
      })}

      {Array.from({ length: 16 }, (_, index) => {
        const angle = random() * Math.PI * 2
        const radius = 16 + random() * 80
        return (
          <circle
            key={index}
            cx={cx + Math.cos(angle) * radius}
            cy={cy + Math.sin(angle) * radius * 0.9}
            r={1.2 + random() * 1.4}
            fill={index % 4 === 0 ? GOLD : BONE}
            opacity="0.6"
          />
        )
      })}

      <circle cx={cx} cy={cy} r="7" fill="none" stroke={VOLT} strokeOpacity="0.5" />
      <circle cx={cx} cy={cy} r="2" fill={BONE} opacity="0.7" />

      <path
        d="M 34 226 Q 120 210 206 226"
        fill="none"
        stroke={EMBER}
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
    </g>
  )
}

function renderVisual(visual: SpeakerVisualKey, random: () => number): ReactNode {
  switch (visual) {
    case 'layered-stack':
      return <LayeredStack random={random} />
    case 'quantum-mesh':
      return <QuantumMesh random={random} />
    case 'trapped-ion':
      return <TrappedIon random={random} />
    case 'nested-die':
      return <NestedDie random={random} />
    case 'probe-contours':
      return <ProbeContours random={random} />
    case 'spiral-galaxy':
      return <SpiralGalaxy random={random} />
    case 'prism-split':
      return <PrismSplit random={random} />
    case 'vortex-flow':
      return <VortexFlow random={random} />
  }
}

export function Portrait({
  name,
  topic,
  visual,
}: {
  name: string
  topic: TopicKey
  visual: SpeakerVisualKey
}) {
  const { motif, dust, sparks, tilt } = useMemo(() => {
    const random = mulberry32(hashName(`${name}:${visual}`))
    const motif = renderVisual(visual, random)
    const tilt = (random() - 0.5) * 5

    const dust = Array.from({ length: 12 }, () => ({
      x: 18 + random() * 204,
      y: 18 + random() * 264,
      size: 2 + random() * 4,
      gold: random() > 0.5,
      opacity: 0.1 + random() * 0.16,
    }))

    const sparks = Array.from({ length: 5 }, () => ({
      x: 26 + random() * 188,
      y: 26 + random() * 244,
      radius: 3 + random() * 4,
      gold: random() > 0.4,
    }))

    return { motif, dust, sparks, tilt }
  }, [name, visual])

  const [pos, setPos] = useState({ x: 0, y: 0 })

  // 只响应鼠标位置：三层视差随指针平移，离开后回到静止。
  const track = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    setPos({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  return (
    <svg
      viewBox="0 0 240 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="h-full w-full"
      onPointerMove={track}
      onPointerLeave={reset}
    >
      <rect width="240" height="300" fill={DEEP} />

      <g
        style={{
          transform: `translate(${-pos.x * 5}px, ${-pos.y * 5}px)`,
          transition: 'transform 140ms ease-out',
        }}
      >
        {dust.map((dot, index) => (
          <rect
            key={index}
            x={dot.x}
            y={dot.y}
            width={dot.size}
            height={dot.size}
            fill={dot.gold ? GOLD : BONE}
            opacity={dot.opacity}
          />
        ))}
      </g>

      <g
        style={{
          transform: `translate(${pos.x * 9}px, ${pos.y * 9}px) rotate(${tilt}deg)`,
          transformOrigin: '120px 150px',
          transition: 'transform 140ms ease-out',
        }}
      >
        {motif}
      </g>

      <g
        style={{
          transform: `translate(${pos.x * 16}px, ${pos.y * 16}px)`,
          transition: 'transform 140ms ease-out',
        }}
      >
        {sparks.map((spark, index) => (
          <path
            key={index}
            d={starPath(spark.x, spark.y, spark.radius)}
            fill={spark.gold ? GOLD : BONE}
            opacity="0.5"
          />
        ))}
      </g>

      <rect x="20" y="20" width="8" height="8" fill={topics[topic].color} />
      <rect
        x="12"
        y="12"
        width="216"
        height="276"
        fill="none"
        stroke={BONE}
        strokeOpacity="0.45"
        strokeWidth="2"
      />
    </svg>
  )
}
