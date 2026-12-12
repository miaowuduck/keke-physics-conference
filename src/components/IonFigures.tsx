import { useEffect, useState } from 'react'
import {
  C,
  Readout,
  Slider,
  Svg,
  Toggle,
  Toolbar,
  font,
  useInView,
} from './figureKit'
import { useReducedMotion } from '../lib/useReducedMotion'

const AX = { textAnchor: 'middle' as const }

/* ------------------------------------------------------------------ *
 * 01 · 光离离子有多远：五级尺度
 * ------------------------------------------------------------------ */

const SCALE_STOPS = [
  {
    value: '米级',
    label: '桌面光学',
    note: '激光器、透镜、一米长的参考腔，光要先走过一整个房间。',
  },
  {
    value: '8.5 mm',
    label: '片上波导',
    note: '光被刻进氮化硅波导，在芯片内部走完最后几毫米。',
  },
  {
    value: '50 µm',
    label: '最后一段',
    note: '门对激光相位的要求比读出苛刻得多，光源的最后一关就卡在这里。',
  },
  {
    value: '芯片级',
    label: '光源上芯片',
    note: '稳频激光器从光学平台搬下来，变成 CMOS 兼容的芯片组件。',
  },
  {
    value: '0',
    label: '单片集成',
    note: '激光器、调制器、波导与离子阱，最终长在同一块芯片上。',
  },
]

const SCALE_X = [120, 300, 480, 660, 820]

function ScaleScene({ index }: { index: number }) {
  if (index === 0) {
    return (
      <g>
        <line x1="80" y1="262" x2="820" y2="262" stroke={C.gold} strokeWidth="3" />
        <line x1="120" y1="262" x2="120" y2="308" stroke={C.line} strokeWidth="3" />
        <line x1="780" y1="262" x2="780" y2="308" stroke={C.line} strokeWidth="3" />
        {[
          { x: 110, y: 202, w: 130, h: 56, label: 'LASER' },
          { x: 280, y: 210, w: 90, h: 48, label: 'AOM' },
          { x: 410, y: 190, w: 210, h: 68, label: 'ULE CAVITY' },
        ].map((box) => (
          <g key={box.label}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              fill="#1B2349"
              stroke={C.line}
              strokeWidth="1.4"
            />
            <text
              x={box.x + box.w / 2}
              y={box.y + box.h / 2 + 4}
              fill={C.bone}
              fontSize="12"
              fontFamily={font}
              {...AX}
            >
              {box.label}
            </text>
          </g>
        ))}
        <polyline
          points="240,230 280,230 280,224 410,224"
          fill="none"
          stroke={C.gold}
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        <polyline
          points="620,224 700,224 700,160 748,160"
          fill="none"
          stroke={C.gold}
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        <rect x="730" y="132" width="78" height="58" fill="#1B2349" stroke={C.blue} strokeWidth="1.4" />
        <text x="769" y="156" fill={C.mute} fontSize="9.5" fontFamily={font} {...AX}>
          真空腔
        </text>
        <circle cx="769" cy="172" r="5" fill={C.blue} />
        <text x="500" y="112" fill={C.gold} fontSize="14" fontFamily={font} {...AX}>
          1 m 级自由空间光路
        </text>
        <line x1="80" y1="286" x2="820" y2="286" stroke={C.mute} strokeWidth="0.8" opacity="0.5" />
        <text x="450" y="306" fill={C.mute} fontSize="12" fontFamily={font} {...AX}>
          激光器、声光调制器、一米长的超低膨胀参考腔，全部摊在一张光学平台上
        </text>
      </g>
    )
  }

  if (index === 1) {
    return (
      <g>
        <rect x="180" y="128" width="540" height="150" fill="#141B3C" stroke={C.line} strokeWidth="1.6" />
        <text x="450" y="152" fill={C.bone} fontSize="13" fontFamily={font} {...AX}>
          Si₃N₄ 光子芯片
        </text>
        <path
          d="M210 220 H330 Q360 220 360 190 Q360 165 400 165 H540 Q575 165 575 195 H660"
          fill="none"
          stroke={C.gold}
          strokeWidth="2.4"
        />
        <rect x="655" y="186" width="18" height="16" fill={C.gold} opacity="0.6" />
        <circle cx="668" cy="180" r="5" fill={C.blue} />
        <line x1="210" y1="292" x2="673" y2="292" stroke={C.mute} strokeWidth="1" />
        <line x1="210" y1="286" x2="210" y2="298" stroke={C.mute} strokeWidth="1" />
        <line x1="673" y1="286" x2="673" y2="298" stroke={C.mute} strokeWidth="1" />
        <text x="441" y="314" fill={C.gold} fontSize="13" fontFamily={font} {...AX}>
          光在片上行进 8.5 mm
        </text>
        <text x="668" y="166" fill={C.blue} fontSize="12" fontFamily={font} {...AX}>
          离子
        </text>
      </g>
    )
  }

  if (index === 2) {
    return (
      <g>
        <rect x="190" y="258" width="520" height="34" fill="#0A1024" stroke={C.line} />
        <rect x="190" y="224" width="520" height="34" fill="#1A2246" stroke={C.line} />
        {[
          [190, 150],
          [370, 70],
          [540, 80],
        ].map(([x, w], k) => (
          <rect
            key={k}
            x={x}
            y="208"
            width={w}
            height="16"
            fill={C.gold}
            opacity="0.75"
          />
        ))}
        <path d="M438 330 L330 248" stroke={C.line} strokeWidth="2" opacity="0.7" />
        <path d="M462 330 L570 248" stroke={C.line} strokeWidth="2" opacity="0.7" />
        <polygon points="358,208 372,208 365,196" fill={C.gold} opacity="0.8" />
        <polygon points="528,208 542,208 535,196" fill={C.gold} opacity="0.8" />
        <line x1="365" y1="200" x2="450" y2="142" stroke={C.gold} strokeWidth="1.8" />
        <line x1="535" y1="200" x2="450" y2="142" stroke={C.gold} strokeWidth="1.8" />
        <circle cx="450" cy="136" r="16" fill="none" stroke={C.blue} opacity="0.2" />
        <circle cx="450" cy="136" r="10" fill="none" stroke={C.blue} opacity="0.45" />
        <circle cx="450" cy="136" r="5" fill={C.blue} />
        <text x="450" y="110" fill={C.blue} fontSize="14" fontFamily={font} {...AX}>
          ⁸⁸Sr⁺ |0⟩ / |1⟩
        </text>
        <line x1="700" y1="208" x2="700" y2="136" stroke={C.mute} strokeWidth="1.2" />
        <line x1="694" y1="208" x2="706" y2="208" stroke={C.mute} strokeWidth="1.2" />
        <line x1="694" y1="136" x2="706" y2="136" stroke={C.mute} strokeWidth="1.2" />
        <text x="716" y="176" fill={C.mute} fontSize="13" fontFamily={font}>
          50 µm
        </text>
        <text x="450" y="322" fill={C.mute} fontSize="13" fontFamily={font} {...AX}>
          光栅耦合器把光向上送出，穿过电极开口
        </text>
      </g>
    )
  }

  if (index === 3) {
    return (
      <g>
        <rect x="210" y="126" width="480" height="168" fill="#141B3C" stroke={C.line} strokeWidth="1.6" />
        <text x="450" y="150" fill={C.bone} fontSize="13" fontFamily={font} {...AX}>
          芯片级光源组件
        </text>
        {[
          { x: 250, label: '激光器', color: C.gold },
          { x: 400, label: '线圈腔', color: C.blue },
          { x: 550, label: '离子阱', color: C.green },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y="172" width="100" height="86" fill="#1B2349" stroke={box.color} strokeWidth="1.4" />
            <text x={box.x + 50} y="220" fill={box.color} fontSize="13" fontFamily={font} {...AX}>
              {box.label}
            </text>
          </g>
        ))}
        <line x1="350" y1="215" x2="400" y2="215" stroke={C.gold} strokeWidth="2" />
        <line x1="500" y1="215" x2="550" y2="215" stroke={C.gold} strokeWidth="2" />
        <text x="450" y="276" fill={C.mute} fontSize="12" fontFamily={font} {...AX}>
          光源不再依赖桌面光学平台
        </text>
      </g>
    )
  }

  return (
    <g>
      <rect x="210" y="120" width="480" height="180" fill="#141B3C" stroke={C.gold} strokeWidth="2" />
      <text x="450" y="146" fill={C.gold} fontSize="13" fontFamily={font} {...AX}>
        单片集成离子阱处理器
      </text>
      {[
        { x: 235, label: '激光' },
        { x: 350, label: '调制器' },
        { x: 465, label: '波导 · 光栅' },
        { x: 590, label: '离子阱' },
      ].map((box) => (
        <g key={box.label}>
          <rect x={box.x} y="168" width="95" height="76" fill="#1B2349" stroke={C.line} />
          <text x={box.x + 47.5} y="209" fill={C.bone} fontSize="11.5" fontFamily={font} {...AX}>
            {box.label}
          </text>
        </g>
      ))}
      <line x1="330" y1="206" x2="350" y2="206" stroke={C.gold} strokeWidth="2" />
      <line x1="445" y1="206" x2="465" y2="206" stroke={C.gold} strokeWidth="2" />
      <line x1="560" y1="206" x2="590" y2="206" stroke={C.gold} strokeWidth="2" />
      <circle cx="637" cy="182" r="4" fill={C.blue} />
      <text x="450" y="278" fill={C.mute} fontSize="12" fontFamily={font} {...AX}>
        所有元件共享同一套 CMOS 兼容工艺
      </text>
    </g>
  )
}

function IonScale({ title }: { title: string }) {
  const [index, setIndex] = useState(0)
  const stop = SCALE_STOPS[index]

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 470">
        <text x="40" y="44" fill={C.bone} fontSize="23" fontWeight="700" fontFamily={font}>
          光离离子有多远？
        </text>
        <text x="40" y="70" fill={C.mute} fontSize="14" fontFamily={font}>
          同一件事，换一个尺度看，就是离子阱量子计算十年的缩放史。
        </text>

        <rect x="40" y="88" width="820" height="230" fill="#0C1226" stroke={C.line} strokeWidth="1.2" />
        <ScaleScene index={index} />

        <line x1="80" y1="370" x2="840" y2="370" stroke={C.line} strokeWidth="2" />
        <line x1="80" y1="370" x2={SCALE_X[index]} y2="370" stroke={C.gold} strokeWidth="2" />
        {SCALE_X.map((x, i) => (
          <g
            key={i}
            onClick={() => setIndex(i)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') setIndex(i)
            }}
          >
            <circle cx={x} cy="370" r="14" fill="transparent" />
            <circle
              cx={x}
              cy="370"
              r="5"
              fill={i === index ? C.bg : i < index ? C.golddeep : C.card}
              stroke={i <= index ? C.gold : C.line}
              strokeWidth="1.5"
            />
            <text
              x={x}
              y="350"
              fill={i === index ? C.gold : C.bone}
              fontSize="15"
              fontWeight={i === index ? 700 : 400}
              fontFamily={font}
              {...AX}
            >
              {SCALE_STOPS[i].value}
            </text>
            <text x={x} y="402" fill={C.mute} fontSize="12" fontFamily={font} {...AX}>
              {SCALE_STOPS[i].label}
            </text>
          </g>
        ))}
        <g
          style={{
            transform: `translateX(${SCALE_X[index]}px)`,
            transition: 'transform 420ms cubic-bezier(.2,.8,.2,1)',
          }}
        >
          <circle cx="0" cy="370" r="9" fill="none" stroke={C.gold} strokeWidth="2" />
        </g>
        <text x="40" y="446" fill={C.gold} fontSize="13" fontFamily={font}>
          {stop.value} · {stop.label}
        </text>
      </Svg>

      <Toolbar>
        {SCALE_STOPS.map((item, i) => (
          <Toggle key={item.value} active={i === index} onClick={() => setIndex(i)}>
            <span className="normal-case">{item.value}</span>
          </Toggle>
        ))}
      </Toolbar>
      <Readout>{stop.note}</Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 02 · 表面电极阱截面：拖动离子高度
 * ------------------------------------------------------------------ */

function IonTrap({ title }: { title: string }) {
  const [height, setHeight] = useState(50)
  const [laser, setLaser] = useState(true)
  const ionY = 320 - height * 2.6
  const spot = 4 + Math.abs(height - 50) * 0.22

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 480">
        <text x="40" y="42" fill={C.bone} fontSize="22" fontWeight="700" fontFamily={font}>
          表面电极阱：离子悬在芯片上方
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13.5" fontFamily={font}>
          VACUUM · 光从下方波导出发，经光栅耦合器穿过电极开口
        </text>

        <rect x="150" y="406" width="600" height="44" fill="#0A1024" stroke={C.line} />
        <text x="170" y="433" fill={C.mute} fontSize="12" fontFamily={font}>
          Si substrate
        </text>
        <rect x="150" y="342" width="600" height="64" fill="#1A2246" stroke={C.line} />
        <text x="170" y="378" fill={C.mute} fontSize="12" fontFamily={font}>
          SiO₂ cladding
        </text>

        {[
          [150, 190],
          [380, 140],
          [560, 190],
        ].map(([x, w], k) => (
          <rect key={k} x={x} y="320" width={w} height="22" fill={C.gold} opacity="0.8" />
        ))}
        <text x="150" y="312" fill={C.gold} fontSize="12" fontFamily={font}>
          Au electrodes
        </text>

        <line x1="180" y1="386" x2="342" y2="386" stroke={C.gold} strokeWidth="3" opacity="0.7" />
        <line x1="560" y1="386" x2="722" y2="386" stroke={C.gold} strokeWidth="3" opacity="0.7" />
        <polygon points="334,338 350,338 342,320" fill={C.gold} opacity={laser ? 0.95 : 0.25} />
        <polygon points="552,338 568,338 560,320" fill={C.gold} opacity={laser ? 0.95 : 0.25} />
        <text x="342" y="404" fill={C.mute} fontSize="10.5" fontFamily={font} {...AX}>
          SiN waveguide
        </text>
        <text x="560" y="404" fill={C.mute} fontSize="10.5" fontFamily={font} {...AX}>
          SiN waveguide
        </text>

        <line x1="342" y1="322" x2="450" y2={ionY + 8} stroke={C.gold} strokeWidth={laser ? 2 : 1} opacity={laser ? 0.9 : 0.18} />
        <line x1="560" y1="322" x2="450" y2={ionY + 8} stroke={C.gold} strokeWidth={laser ? 2 : 1} opacity={laser ? 0.9 : 0.18} />
        <polygon
          points={`342,322 560,322 450,${ionY + 8}`}
          fill={C.gold}
          opacity={laser ? 0.08 : 0}
        />

        <circle cx="450" cy={ionY} r="19" fill="none" stroke={C.blue} opacity="0.18" />
        <circle cx="450" cy={ionY} r="12" fill="none" stroke={C.blue} opacity="0.4" />
        <circle cx="450" cy={ionY} r="5.5" fill={C.blue} />
        <circle
          cx="450"
          cy={ionY}
          r={spot}
          fill="none"
          stroke={C.gold}
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity={laser ? 0.7 : 0}
        />
        <text x="450" y={ionY - 30} fill={C.blue} fontSize="13" fontWeight="700" fontFamily={font} {...AX}>
          ⁸⁸Sr⁺ |0⟩ / |1⟩
        </text>

        <line x1="700" y1="320" x2="700" y2={ionY} stroke={C.mute} strokeWidth="1.2" />
        <line x1="694" y1="320" x2="706" y2="320" stroke={C.mute} strokeWidth="1.2" />
        <line x1="694" y1={ionY} x2="706" y2={ionY} stroke={C.mute} strokeWidth="1.2" />
        <text x="716" y={(320 + ionY) / 2} fill={C.gold} fontSize="13" fontFamily={font}>
          {height} µm
        </text>

        {height !== 50 && (
          <text x="716" y={(320 + ionY) / 2 + 20} fill={C.mute} fontSize="10.5" fontFamily={font}>
            实验固定约 50 µm
          </text>
        )}
      </Svg>

      <Toolbar>
        <Toggle active={laser} onClick={() => setLaser((value) => !value)}>
          {laser ? '激光开' : '激光关'}
        </Toggle>
        <Slider
          label="离子高度"
          min={30}
          max={70}
          value={height}
          display={`${height} µm`}
          onChange={setHeight}
        />
      </Toolbar>
      <Readout>
        离子悬在电极上方 {height} µm。拖动高度看光束怎样穿过电极开口：越偏离 50 µm，到达离子平面的光斑越散。示意，实验工作点约 50 µm。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 03 · 能级与读出
 * ------------------------------------------------------------------ */

const LEVEL_INFO = {
  '422': {
    title: '422 nm：冷却与读出',
    lines: [
      '蓝紫光先把室温离子多普勒冷却，',
      '再用分辨边带冷却压到运动基态。',
      '读出时，|0⟩ 被反复激发并散射荧光；',
      '|1⟩ 被“搁置”在亚稳态，保持漆黑。',
    ],
  },
  '674': {
    title: '674 nm：钟跃迁',
    lines: [
      '|0⟩ ↔ |1⟩ 的光学电四极跃迁，',
      '自然线宽只有 0.4 Hz（约 445 THz）。',
      '极窄线宽让它既能当光钟基准，',
      '也能当非常干净的光学量子比特。',
    ],
  },
  repump: {
    title: '1033 / 1092 nm：回泵',
    lines: [
      '电子偶尔会漏进旁路能级。',
      '两束红外回泵光把它踢回主循环，',
      '保证冷却、门操作与读出能持续进行。',
      '图中为简化示意，未画出全部能级。',
    ],
  },
} as const

type LevelKey = keyof typeof LEVEL_INFO

function IonLevels({ title }: { title: string }) {
  const [selected, setSelected] = useState<LevelKey>('674')
  const [bit, setBit] = useState<0 | 1>(0)
  const [reading, setReading] = useState(true)
  const reduced = useReducedMotion()
  const info = LEVEL_INFO[selected]

  const highlight = (key: LevelKey) =>
    selected === key ? 1 : 0.28

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 500">
        <text x="40" y="42" fill={C.bone} fontSize="22" fontWeight="700" fontFamily={font}>
          ⁸⁸Sr⁺：一个比特，两束光
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13.5" fontFamily={font}>
          |0⟩ 与 |1⟩ 之间是 674 nm 窄线宽钟跃迁；422 nm 负责冷却与荧光读出。
        </text>

        {[
          { y: 100, label: '5P₁/₂' },
          { y: 250, label: '4D₅/₂  |1⟩' },
          { y: 400, label: '5S₁/₂  |0⟩' },
        ].map((level) => (
          <g key={level.label}>
            <line x1="80" y1={level.y} x2="470" y2={level.y} stroke={C.bone} strokeWidth="2" />
            <text x="472" y={level.y + 5} fill={C.bone} fontSize="14" fontFamily={font}>
              {level.label}
            </text>
          </g>
        ))}

        <g opacity={highlight('422')}>
          <line x1="170" y1="400" x2="170" y2="100" stroke={C.green} strokeWidth="2.4" />
          <polygon points="164,116 176,116 170,102" fill={C.green} />
          <text x="158" y="268" fill={C.green} fontSize="12" fontFamily={font} textAnchor="end">
            422 nm
          </text>
          <text x="158" y="286" fill={C.green} fontSize="11" fontFamily={font} textAnchor="end">
            冷却 / 读出
          </text>
        </g>
        <g opacity={highlight('674')}>
          <line x1="300" y1="400" x2="300" y2="250" stroke={C.gold} strokeWidth="3" />
          <polygon points="293,266 307,266 300,250" fill={C.gold} />
          <polygon points="293,384 307,384 300,400" fill={C.gold} />
          <text x="316" y="320" fill={C.gold} fontSize="14" fontWeight="700" fontFamily={font}>
            674 nm
          </text>
          <text x="316" y="338" fill={C.mute} fontSize="10.5" fontFamily={font}>
            钟跃迁 · 线宽 0.4 Hz
          </text>
        </g>
        <g opacity={highlight('repump')}>
          <line x1="410" y1="250" x2="410" y2="100" stroke={C.blue} strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="404,116 416,116 410,100" fill={C.blue} />
          <text x="424" y="190" fill={C.blue} fontSize="11" fontFamily={font}>
            1033 / 1092 nm
          </text>
        </g>

        {[
          { key: '422' as LevelKey, x: 170, y1: 100, y2: 400 },
          { key: '674' as LevelKey, x: 300, y1: 250, y2: 400 },
          { key: 'repump' as LevelKey, x: 410, y1: 100, y2: 250 },
        ].map((arrow) => (
          <line
            key={arrow.key}
            x1={arrow.x}
            y1={arrow.y1}
            x2={arrow.x}
            y2={arrow.y2}
            stroke="transparent"
            strokeWidth="34"
            className="cursor-pointer"
            onClick={() => setSelected(arrow.key)}
          />
        ))}

        <rect x="560" y="92" width="310" height="188" fill="#141B3C" stroke={C.line} />
        <text x="578" y="120" fill={C.gold} fontSize="11" fontFamily={font} letterSpacing="1.4">
          能级小注
        </text>
        <text x="578" y="146" fill={C.bone} fontSize="16" fontWeight="700" fontFamily={font}>
          {info.title}
        </text>
        {info.lines.map((line, index) => (
          <text key={line} x="578" y={176 + index * 22} fill={C.mute} fontSize="12.5" fontFamily={font}>
            {line}
          </text>
        ))}

        <text x="560" y="316" fill={C.gold} fontSize="11" fontFamily={font} letterSpacing="1.4">
          电子搁置读出
        </text>
        <rect x="560" y="328" width="310" height="128" fill="#141B3C" stroke={C.line} />
        <circle cx="600" cy="392" r="18" fill="none" stroke={C.blue} opacity="0.25" />
        <circle cx="600" cy="392" r="9" fill={bit === 0 ? C.blue : '#2A3258'} stroke={C.blue} strokeWidth="1" />
        <text x="600" y="434" fill={C.mute} fontSize="11" fontFamily={font} {...AX}>
          {bit === 0 ? '|0⟩' : '|1⟩'}
        </text>

        {reading && bit === 0 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (Math.PI * 2 * i) / 6 + 0.3
            const dx = Math.cos(angle) * 34
            const dy = Math.sin(angle) * 34
            return (
              <circle
                key={i}
                cx="600"
                cy="392"
                r="2.6"
                fill={C.gold}
                opacity={reduced ? 0.85 : 0}
              >
                {!reduced && (
                  <>
                    <animate
                      attributeName="opacity"
                      values="0;1;0"
                      dur="1.4s"
                      begin={`${i * 0.18}s`}
                      repeatCount="indefinite"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values={`0 0; ${dx} ${dy}`}
                      dur="1.4s"
                      begin={`${i * 0.18}s`}
                      repeatCount="indefinite"
                    />
                  </>
                )}
              </circle>
            )
          })}

        <text x="642" y="360" fill={bit === 0 ? C.gold : C.mute} fontSize="14" fontWeight="700" fontFamily={font}>
          {bit === 0 ? '亮 · 判为 |0⟩' : '暗 · 判为 |1⟩'}
        </text>
        <text x="642" y="382" fill={C.mute} fontSize="11" fontFamily={font}>
          {reading ? '422 nm 激光持续照射' : '读出激光关闭'}
        </text>
        <text x="642" y="402" fill={C.mute} fontSize="11" fontFamily={font}>
          |1⟩ 对 422 nm 视而不见
        </text>
      </Svg>

      <Toolbar>
        <Toggle active={selected === '422'} onClick={() => setSelected('422')}>
          422 冷却 / 读出
        </Toggle>
        <Toggle active={selected === '674'} onClick={() => setSelected('674')}>
          674 钟跃迁
        </Toggle>
        <Toggle active={selected === 'repump'} onClick={() => setSelected('repump')}>
          红外回泵
        </Toggle>
        <span className="mx-1 h-5 w-px bg-line" />
        <Toggle active={bit === 0} onClick={() => setBit(0)}>
          比特 |0⟩
        </Toggle>
        <Toggle active={bit === 1} onClick={() => setBit(1)}>
          比特 |1⟩
        </Toggle>
        <Toggle active={reading} onClick={() => setReading((value) => !value)}>
          读出激光
        </Toggle>
      </Toolbar>
      <Readout>
        点选能级之间的箭头查看每一束光的作用；切换比特状态与读出激光，看荧光怎样把 |0⟩ 和 |1⟩ 变成亮与暗。示意，据 Bruzewicz 等（2019）与 Caron 等（2026）重绘。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 04 · 四次搬家：2016 → 2026
 * ------------------------------------------------------------------ */

const TIMELINE_STOPS = [
  {
    year: '2016',
    title: '光上芯片',
    metrics: ['波导 + 光栅', '99% π 脉冲'],
    note: 'Mehta 等把 674 nm 激光送进片上氮化硅波导，行进 8.5 mm 后经聚焦光栅照亮单颗 ⁸⁸Sr⁺。',
  },
  {
    year: '2020',
    title: '全波长 + 门',
    metrics: ['全部必需波长', '两离子 >99.3%'],
    note: '光纤阵列把从紫光到红外的全部波长耦合上片；同年两比特纠缠保真度推过 99.3%。',
  },
  {
    year: '2023–25',
    title: '调制器 + 多区',
    metrics: ['调制器 99.7%', '三站点 · 两区域'],
    note: '压电光机械调制器上片；多模干涉分束器独立寻址三颗离子；相干搬运跨越 375 µm。',
  },
  {
    year: '2026',
    title: '芯片激光器做门',
    metrics: ['单比特 99.61%', '贝尔态 92.35%'],
    note: '片上布里渊激光器加线圈腔把相干时间推到 659 µs，第一次用芯片激光器驱动单比特门与两比特纠缠。',
  },
]

const TL_X = [150, 350, 550, 750]

function TimelineScene({ index }: { index: number }) {
  const captions = [
    'Si₃N₄ 表面电极芯片',
    'Si₃N₄ 表面电极芯片 · 全波长',
    '集成光子 QCCD 芯片（示意）',
    '三块芯片 · 同一套氮化硅工艺',
  ]

  return (
    <g>
      <rect x="210" y="196" width="480" height="150" fill="#141B3C" stroke={C.line} strokeWidth="1.4" />
      <text x="450" y="220" fill={C.mute} fontSize="10.5" fontFamily={font} {...AX}>
        {captions[index]}
      </text>

      {index === 0 && (
        <g>
          <rect x="84" y="234" width="86" height="54" fill="#1B2349" stroke={C.line} />
          <text x="127" y="265" fill={C.bone} fontSize="11" fontFamily={font} {...AX}>
            674 nm 激光
          </text>
          <line x1="170" y1="261" x2="330" y2="261" stroke={C.gold} strokeWidth="2" />
          <path d="M330 261 H430 Q460 261 460 236 H560" fill="none" stroke={C.gold} strokeWidth="2" />
          <rect x="556" y="228" width="16" height="14" fill={C.gold} opacity="0.7" />
          <circle cx="564" cy="220" r="4" fill={C.blue} />
          <text x="564" y="208" fill={C.blue} fontSize="10" fontFamily={font} {...AX}>
            1 颗离子
          </text>
        </g>
      )}

      {index === 1 && (
        <g>
          <rect x="84" y="220" width="60" height="82" fill="#1B2349" stroke={C.line} />
          <text x="114" y="265" fill={C.bone} fontSize="10" fontFamily={font} {...AX}>
            光纤阵列
          </text>
          {[0, 1, 2, 3].map((k) => (
            <path
              key={k}
              d={`M144 ${238 + k * 16} C 200 ${238 + k * 16}, 240 ${300 + k * 6}, 300 ${300 + k * 6} H 620`}
              fill="none"
              stroke={[C.gold, C.blue, C.green, C.red][k]}
              strokeWidth="1.4"
              opacity="0.8"
            />
          ))}
          <circle cx="590" cy="254" r="4" fill={C.blue} />
          <circle cx="610" cy="254" r="4" fill={C.blue} />
          <text x="600" y="238" fill={C.blue} fontSize="10" fontFamily={font} {...AX}>
            两离子
          </text>
        </g>
      )}

      {index === 2 && (
        <g>
          <rect x="250" y="240" width="84" height="52" fill="#1B2349" stroke={C.gold} />
          <text x="292" y="270" fill={C.gold} fontSize="10" fontFamily={font} {...AX}>
            调制器
          </text>
          {[340, 450, 560].map((x) => (
            <g key={x}>
              <rect x={x} y="240" width="76" height="52" fill="#1B2349" stroke={C.line} />
              <text x={x + 38} y="270" fill={C.mute} fontSize="9.5" fontFamily={font} {...AX}>
                分区
              </text>
            </g>
          ))}
          <line x1="334" y1="266" x2="340" y2="266" stroke={C.gold} strokeWidth="2" />
          <line x1="416" y1="266" x2="450" y2="266" stroke={C.gold} strokeWidth="2" />
          <line x1="526" y1="266" x2="560" y2="266" stroke={C.gold} strokeWidth="2" />
          <circle cx="620" cy="266" r="5" fill={C.blue} />
          <path d="M510 318 q40 -18 80 0" fill="none" stroke={C.green} strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="550" y="330" fill={C.green} fontSize="9.5" fontFamily={font} {...AX}>
            相干搬运 375 µm
          </text>
        </g>
      )}

      {index === 3 && (
        <g>
          {[
            { x: 230, label: '激光器', color: C.gold },
            { x: 355, label: '线圈腔', color: C.blue },
            { x: 510, label: '离子阱', color: C.green },
          ].map((chip) => (
            <g key={chip.label}>
              <rect x={chip.x} y="236" width="100" height="64" fill="#1B2349" stroke={chip.color} strokeWidth="1.4" />
              <text x={chip.x + 50} y="272" fill={chip.color} fontSize="10.5" fontFamily={font} {...AX}>
                {chip.label}
              </text>
            </g>
          ))}
          <path d="M330 268 C 338 240, 346 300, 355 268" fill="none" stroke={C.mute} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M455 268 C 470 240, 492 300, 510 268" fill="none" stroke={C.mute} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="545" cy="254" r="4" fill={C.blue} />
          <text x="450" y="330" fill={C.mute} fontSize="10" fontFamily={font} {...AX}>
            三块芯片，仍靠光纤与自由空间互联
          </text>
        </g>
      )}
    </g>
  )
}

function IonTimeline({ title }: { title: string }) {
  const [index, setIndex] = useState(3)
  const stop = TIMELINE_STOPS[index]

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 470">
        <text x="40" y="42" fill={C.bone} fontSize="22" fontWeight="700" fontFamily={font}>
          四次搬家：光 → 波长 → 门 → 光源
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13.5" fontFamily={font}>
          每一步都把“光源”往芯片里推近一点。
        </text>

        <line x1="100" y1="118" x2="800" y2="118" stroke={C.line} strokeWidth="2" />
        <line x1="100" y1="118" x2={TL_X[index]} y2="118" stroke={C.gold} strokeWidth="2" />
        {TL_X.map((x, i) => (
          <g
            key={i}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onClick={() => setIndex(i)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') setIndex(i)
            }}
          >
            <circle cx={x} cy="118" r="16" fill="transparent" />
            <circle
              cx={x}
              cy="118"
              r="6"
              fill={i === index ? C.bg : i < index ? C.golddeep : C.card}
              stroke={i <= index ? C.gold : C.line}
              strokeWidth="1.6"
            />
            <text
              x={x}
              y="100"
              fill={i === index ? C.gold : C.bone}
              fontSize="17"
              fontWeight={i === index ? 700 : 400}
              fontFamily={font}
              {...AX}
            >
              {TIMELINE_STOPS[i].year}
            </text>
            <text x={x} y="146" fill={i === index ? C.bone : C.mute} fontSize="12" fontFamily={font} {...AX}>
              {TIMELINE_STOPS[i].title}
            </text>
          </g>
        ))}

        <TimelineScene index={index} />

        <text x="60" y="388" fill={C.gold} fontSize="11" fontFamily={font} letterSpacing="1.4">
          {stop.year} · {stop.title}
        </text>
        <text x="60" y="414" fill={C.mute} fontSize="12.5" fontFamily={font}>
          {stop.note}
        </text>
        <line x1="60" y1="432" x2="840" y2="432" stroke={C.line} strokeWidth="1" opacity="0.5" />
        {stop.metrics.map((metric, i) => (
          <text key={metric} x={60 + i * 300} y="456" fill={C.bone} fontSize="14" fontWeight="600" fontFamily={font}>
            {metric}
          </text>
        ))}
      </Svg>

      <Toolbar>
        {TIMELINE_STOPS.map((item, i) => (
          <Toggle key={item.year} active={i === index} onClick={() => setIndex(i)}>
            {item.year}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        点选年份切换阶段。四个节点分别解决“光进芯片”“全波长进芯片”“片上调制与多区操控”“光源本身进芯片”。据文献 [1]、[4]–[7] 整理。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 05 · Mølmer–Sørensen 相空间圆环
 * ------------------------------------------------------------------ */

const MS_CX = 280
const MS_CY = 268
const MS_R = 128

function msPath(progress: number, noise: number) {
  const steps = 150
  const points: { x: number; y: number }[] = []
  const total = Math.max(2, Math.round(steps * progress))
  for (let i = 0; i <= total; i += 1) {
    const u = Math.min(1, i / steps)
    const drift =
      noise * (0.9 * u + 0.26 * Math.sin(u * 8.2 + 0.7) + 0.12 * Math.sin(u * 17 + 2.1))
    const radius = MS_R * (1 + noise * 0.08 * Math.sin(u * 11 + 0.4))
    const angle = Math.PI * 2 * u + drift
    points.push({
      x: MS_CX + radius * Math.cos(angle),
      y: MS_CY + radius * Math.sin(angle),
    })
  }
  return points
}

function IonMs({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const reduced = useReducedMotion()
  const [delta, setDelta] = useState(9.65)
  const [noise, setNoise] = useState(0.28)
  const [t, setT] = useState(1)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!inView || reduced || !playing) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 2600)
      setT(p)
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setPlaying(false)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, playing])

  const points = msPath(t, noise)
  const full = msPath(1, noise)
  const path = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  const startPoint = full[0]
  const endPoint = points[points.length - 1]
  const closure = Math.hypot(endPoint.x - startPoint.x, endPoint.y - startPoint.y) / MS_R
  const gateTime = 1000 / delta

  const replay = () => {
    setT(0)
    setPlaying(true)
  }
  const settle = (fn: () => void) => {
    fn()
    setPlaying(false)
    setT(1)
  }

  return (
    <div ref={ref} className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 540">
        <text x="40" y="42" fill={C.bone} fontSize="22" fontWeight="700" fontFamily={font}>
          Mølmer–Sørensen 门：让“动”变成“纠缠”
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13.5" fontFamily={font}>
          双色光对称失谐 ±9.65 kHz，驱动共享拉伸模；相空间圆环闭合，几何面积变成纠缠相位。
        </text>

        <rect x="60" y="92" width="440" height="360" fill="#0C1226" stroke={C.line} />
        <line x1="60" y1={MS_CY} x2="500" y2={MS_CY} stroke={C.line} strokeWidth="1" opacity="0.6" />
        <line x1={MS_CX} y1="92" x2={MS_CX} y2="452" stroke={C.line} strokeWidth="1" opacity="0.6" />
        <text x="492" y={MS_CY - 8} fill={C.mute} fontSize="12" fontFamily={font} textAnchor="end">
          x
        </text>
        <text x={MS_CX + 8} y="104" fill={C.mute} fontSize="12" fontFamily={font}>
          p
        </text>

        <circle cx={MS_CX} cy={MS_CY} r={MS_R} fill="none" stroke={C.mute} strokeWidth="1" strokeDasharray="5 6" opacity="0.55" />
        <text x={MS_CX} y={MS_CY - MS_R - 10} fill={C.mute} fontSize="11" fontFamily={font} {...AX}>
          理想闭合圆环
        </text>

        {t > 0.02 && (
          <polyline
            points={path}
            fill="none"
            stroke={C.gold}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        <circle cx={startPoint.x} cy={startPoint.y} r="6" fill={C.green} stroke={C.bg} strokeWidth="2" />
        <text x={startPoint.x + 11} y={startPoint.y + 18} fill={C.green} fontSize="11" fontFamily={font}>
          起点
        </text>

        {t > 0.02 && (
          <>
            <circle cx={endPoint.x} cy={endPoint.y} r="6" fill={C.blue} stroke={C.bg} strokeWidth="2" />
            <text x={endPoint.x + 11} y={endPoint.y - 14} fill={C.blue} fontSize="11" fontFamily={font}>
              终点
            </text>
            {t > 0.97 && closure > 0.06 && (
              <line
                x1={startPoint.x}
                y1={startPoint.y}
                x2={endPoint.x}
                y2={endPoint.y}
                stroke={C.red}
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
            )}
          </>
        )}

        <text x="72" y="118" fill={C.gold} fontSize="12" fontFamily={font}>
          δ = {delta.toFixed(2)} kHz
        </text>
        <text x="72" y="138" fill={C.bone} fontSize="12" fontFamily={font}>
          T ≈ {gateTime.toFixed(0)} µs
        </text>
        {t > 0.97 && (
          <text x="72" y="158" fill={closure > 0.06 ? C.red : C.green} fontSize="12" fontFamily={font}>
            闭环误差 {closure.toFixed(2)} R
          </text>
        )}

        <g transform="translate(540 96)">
          <rect x="0" y="0" width="320" height="150" fill="#141B3C" stroke={C.line} />
          <text x="16" y="24" fill={C.gold} fontSize="10.5" fontFamily={font} letterSpacing="1.2">
            两个离子 · 共享拉伸模
          </text>
          <line x1="16" y1="116" x2="304" y2="116" stroke={C.line} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <line key={k} x1={26 + k * 46} y1="116" x2={26 + k * 46} y2="122" stroke={C.line} />
          ))}
          {(() => {
            const swing = Math.sin(t * Math.PI * 4) * 12
            return (
              <>
                <circle cx={112 + swing} cy="88" r="13" fill="none" stroke={C.blue} opacity="0.3" />
                <circle cx={112 + swing} cy="88" r="6" fill={C.blue} />
                <circle cx={208 - swing} cy="88" r="13" fill="none" stroke={C.blue} opacity="0.3" />
                <circle cx={208 - swing} cy="88" r="6" fill={C.blue} />
                <line
                  x1={112 + swing}
                  y1="108"
                  x2={208 - swing}
                  y2="108"
                  stroke={C.gold}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <text x="160" y="136" fill={C.gold} fontSize="10" fontFamily={font} {...AX}>
                  拉伸模（总线）
                </text>
              </>
            )
          })()}
          <line x1="42" y1="30" x2="96" y2="76" stroke={C.red} strokeWidth="2" />
          <polygon points="90,68 100,80 88,82" fill={C.red} />
          <text x="36" y="44" fill={C.red} fontSize="10.5" fontFamily={font}>
            红边带
          </text>
          <line x1="278" y1="30" x2="224" y2="76" stroke={C.blue} strokeWidth="2" />
          <polygon points="230,68 220,80 232,82" fill={C.blue} />
          <text x="246" y="44" fill={C.blue} fontSize="10.5" fontFamily={font}>
            蓝边带
          </text>
        </g>

        <g transform="translate(540 268)">
          <rect x="0" y="0" width="320" height="184" fill="#141B3C" stroke={C.line} />
          <text x="16" y="24" fill={C.mute} fontSize="10.5" fontFamily={font} letterSpacing="1.2">
            实验读数（论文）
          </text>
          <text x="16" y="62" fill={C.gold} fontSize="34" fontWeight="800" fontFamily={font}>
            92.35%
          </text>
          <text x="16" y="82" fill={C.bone} fontSize="11.5" fontFamily={font}>
            未修正贝尔态保真度 · 误差 ± 1.50%
          </text>
          <line x1="16" y1="98" x2="304" y2="98" stroke={C.line} />
          {[
            ['门时间', '104 µs'],
            ['拉伸模加热率', '0.024 声子 / ms'],
            ['自旋回波 T₂', '1.750 ms'],
          ].map(([label, value], i) => (
            <g key={label}>
              <text x="16" y={122 + i * 20} fill={C.mute} fontSize="10.5" fontFamily={font}>
                {label}
              </text>
              <text x="304" y={122 + i * 20} fill={C.bone} fontSize="10.5" fontFamily={font} textAnchor="end">
                {value}
              </text>
            </g>
          ))}
          <text x="16" y="176" fill={C.mute} fontSize="9.5" fontFamily={font}>
            闭环误差为左侧示意轨迹的几何量，不是论文拟合。
          </text>
        </g>
      </Svg>

      <Toolbar>
        <Toggle active={playing} onClick={() => (t >= 1 ? replay() : setPlaying((value) => !value))}>
          {playing ? '暂停' : t >= 1 ? '重播' : '播放'}
        </Toggle>
        <Slider
          label="失谐 δ"
          min={6}
          max={14}
          step={0.05}
          value={delta}
          display={`${delta.toFixed(2)} kHz`}
          onChange={(value) => settle(() => setDelta(value))}
        />
        <Slider
          label="相位噪声"
          min={0}
          max={1}
          step={0.02}
          value={noise}
          display={noise === 0 ? '0' : noise.toFixed(2)}
          onChange={(value) => settle(() => setNoise(value))}
        />
      </Toolbar>
      <Readout>
        失谐 δ 决定门时间 T ≈ 1/δ；相位噪声让轨迹回不到起点，圆环合不拢。闭环误差只是示意轨迹的几何量，不是保真度拟合。论文实测门时间 104 µs、贝尔态保真度 92.35% ± 1.50%。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 06 · 三块芯片 → 单片集成
 * ------------------------------------------------------------------ */

const ROADMAP_STAGES = [
  {
    tag: '现在',
    title: '三块芯片，光纤相连',
    note: '激光器、线圈腔、离子阱各自独立，靠光纤与自由空间对准。',
    added: ['片上布里渊激光器（UCSB）', '3 米螺旋线圈腔（UCSB）', '表面电极离子阱（UMass）'],
    missing: '仍需光纤与自由空间对准',
  },
  {
    tag: '下一步',
    title: '混合集成，加上调制器',
    note: '把激光增益、PZT 调制器、波导与陷阱共封装，减少自由空间环节。',
    added: ['PZT 压电相位调制器上片', '半导体增益芯片混合集成', '波导与离子阱共封装'],
    missing: '调制器与异质集成仍是工程难点',
  },
  {
    tag: '目标',
    title: '单片集成',
    note: '激光器、调制器、波导、光栅与离子阱长在同一块衬底上。',
    added: ['全部光学元件同一衬底', '片上功率分配与放大', '更短门时间 · 多区并行'],
    missing: '片上热耗散要与真空离子共处',
  },
]

function RoadmapScene({ index }: { index: number }) {
  if (index === 0) {
    return (
      <g>
        {[
          { x: 120, label: '激光器', color: C.gold },
          { x: 370, label: '线圈腔', color: C.blue },
          { x: 620, label: '离子阱', color: C.green },
        ].map((chip) => (
          <g key={chip.label}>
            <rect x={chip.x} y="196" width="130" height="96" fill="#1B2349" stroke={chip.color} strokeWidth="1.6" />
            <text x={chip.x + 65} y="250" fill={chip.color} fontSize="14" fontFamily={font} {...AX}>
              {chip.label}
            </text>
          </g>
        ))}
        <path d="M250 232 C 300 190, 320 300, 370 232" fill="none" stroke={C.mute} strokeWidth="1.4" strokeDasharray="4 4" />
        <path d="M500 232 C 550 190, 570 300, 620 232" fill="none" stroke={C.mute} strokeWidth="1.4" strokeDasharray="4 4" />
        <text x="310" y="330" fill={C.mute} fontSize="11" fontFamily={font} {...AX}>
          光纤
        </text>
        <text x="560" y="330" fill={C.mute} fontSize="11" fontFamily={font} {...AX}>
          自由空间
        </text>
      </g>
    )
  }

  if (index === 1) {
    return (
      <g>
        <rect x="140" y="170" width="620" height="150" fill="#141B3C" stroke={C.line} strokeWidth="1.6" strokeDasharray="6 5" />
        <text x="450" y="194" fill={C.mute} fontSize="10.5" fontFamily={font} {...AX}>
          混合集成封装
        </text>
        {[
          { x: 180, label: '增益芯片', color: C.gold },
          { x: 340, label: 'PZT 调制器', color: C.blue },
          { x: 520, label: '波导 + 光栅', color: C.green },
          { x: 680, label: '离子阱', color: C.green },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y="222" width={box.x === 680 ? 60 : 130} height="72" fill="#1B2349" stroke={box.color} strokeWidth="1.3" />
            <text x={box.x + (box.x === 680 ? 30 : 65)} y="262" fill={box.color} fontSize="10.5" fontFamily={font} {...AX}>
              {box.label}
            </text>
          </g>
        ))}
        <line x1="310" y1="258" x2="340" y2="258" stroke={C.gold} strokeWidth="2" />
        <line x1="470" y1="258" x2="520" y2="258" stroke={C.gold} strokeWidth="2" />
        <line x1="650" y1="258" x2="680" y2="258" stroke={C.gold} strokeWidth="2" />
        <circle cx="710" cy="240" r="4" fill={C.blue} />
        <path d="M120 258 H180" stroke={C.gold} strokeWidth="2" strokeDasharray="5 4" />
        <text x="100" y="246" fill={C.mute} fontSize="10" fontFamily={font} textAnchor="end">
          外部激光
        </text>
      </g>
    )
  }

  return (
    <g>
      <rect x="140" y="160" width="620" height="172" fill="#141B3C" stroke={C.gold} strokeWidth="2.2" />
      <text x="450" y="186" fill={C.gold} fontSize="11" fontFamily={font} {...AX}>
        单片集成衬底
      </text>
      {[
        { x: 170, label: '激光', color: C.gold },
        { x: 320, label: '调制器', color: C.blue },
        { x: 470, label: '波导 · 光栅', color: C.green },
        { x: 650, label: '离子阱', color: C.green },
      ].map((box) => (
        <g key={box.label}>
          <rect x={box.x} y="210" width={box.x === 650 ? 80 : 120} height="86" fill="#1B2349" stroke={box.color} strokeWidth="1.3" />
          <text x={box.x + (box.x === 650 ? 40 : 60)} y="258" fill={box.color} fontSize="10.5" fontFamily={font} {...AX}>
            {box.label}
          </text>
        </g>
      ))}
      <line x1="290" y1="252" x2="320" y2="252" stroke={C.gold} strokeWidth="2" />
      <line x1="440" y1="252" x2="470" y2="252" stroke={C.gold} strokeWidth="2" />
      <line x1="590" y1="252" x2="650" y2="252" stroke={C.gold} strokeWidth="2" />
      <circle cx="690" cy="230" r="4" fill={C.blue} />
      <text x="450" y="322" fill={C.mute} fontSize="10.5" fontFamily={font} {...AX}>
        不再需要外部光纤与自由空间对准
      </text>
    </g>
  )
}

function IonRoadmap({ title }: { title: string }) {
  const [index, setIndex] = useState(0)
  const stage = ROADMAP_STAGES[index]

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 500">
        <text x="40" y="42" fill={C.bone} fontSize="22" fontWeight="700" fontFamily={font}>
          从“桌上设备”到“芯片组件”
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13.5" fontFamily={font}>
          论文 Discussion 给出的路线，不是明天就能完成，但方向已经很清楚。
        </text>

        {ROADMAP_STAGES.map((item, i) => {
          const x = 60 + i * 270
          const active = i === index
          return (
            <g
              key={item.tag}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onClick={() => setIndex(i)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') setIndex(i)
              }}
            >
              <rect
                x={x}
                y="88"
                width="250"
                height="52"
                fill={active ? '#222B55' : '#141B3C'}
                stroke={active ? C.gold : C.line}
                strokeWidth={active ? 2 : 1.2}
              />
              <text x={x + 16} y="110" fill={active ? C.gold : C.mute} fontSize="10.5" fontFamily={font} letterSpacing="1.2">
                {item.tag}
              </text>
              <text x={x + 16} y="130" fill={active ? C.bone : C.mute} fontSize="13" fontWeight={active ? 700 : 400} fontFamily={font}>
                {item.title}
              </text>
              {i < 2 && (
                <text x={x + 258} y="118" fill={C.gold} fontSize="18" fontFamily={font}>
                  →
                </text>
              )}
            </g>
          )
        })}

        <rect x="40" y="156" width="820" height="196" fill="#0C1226" stroke={C.line} />
        <RoadmapScene index={index} />

        <text x="60" y="386" fill={C.gold} fontSize="11" fontFamily={font} letterSpacing="1.4">
          这一阶段多出了什么
        </text>
        {stage.added.map((item, i) => (
          <g key={item}>
            <circle cx="66" cy={410 + i * 24} r="2.6" fill={C.gold} />
            <text x="78" y={414 + i * 24} fill={C.bone} fontSize="12.5" fontFamily={font}>
              {item}
            </text>
          </g>
        ))}
        <text x="480" y="386" fill={C.mute} fontSize="10.5" fontFamily={font} letterSpacing="1.2">
          仍然缺什么
        </text>
        <text x="480" y="414" fill={C.red} fontSize="12.5" fontFamily={font}>
          {stage.missing}
        </text>
        <text x="480" y="442" fill={C.mute} fontSize="11.5" fontFamily={font}>
          {stage.note}
        </text>
      </Svg>

      <Toolbar>
        {ROADMAP_STAGES.map((item, i) => (
          <Toggle key={item.tag} active={i === index} onClick={() => setIndex(i)}>
            {item.tag}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        点选阶段查看每一代多出了什么、还缺什么。路线据 Caron 等（2026）整理；时间表为示意，不是论文承诺。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export function IonFigure({
  name,
  title,
}: {
  name:
    | 'ion-scale'
    | 'ion-trap'
    | 'ion-levels'
    | 'ion-timeline'
    | 'ion-ms'
    | 'ion-roadmap'
  title: string
}) {
  switch (name) {
    case 'ion-scale':
      return <IonScale title={title} />
    case 'ion-trap':
      return <IonTrap title={title} />
    case 'ion-levels':
      return <IonLevels title={title} />
    case 'ion-timeline':
      return <IonTimeline title={title} />
    case 'ion-ms':
      return <IonMs title={title} />
    case 'ion-roadmap':
      return <IonRoadmap title={title} />
  }
}
