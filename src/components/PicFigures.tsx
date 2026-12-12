import { useState } from 'react'
import { C, Readout, Slider, Svg, Toggle, Toolbar, font } from './figureKit'

const AX = { textAnchor: 'middle' as const }

/* ------------------------------------------------------------------ *
 * 01 · 三条技术路线
 * ------------------------------------------------------------------ */

const ROUTES = [
  {
    num: '01',
    title: '传统光刻逆向设计',
    short: '光刻',
    sub: '紧凑固定 · 难逃仿真鸿沟',
    color: C.red,
    facts: [
      '自由形态、高折射率对比度，器件可以做得极紧凑。',
      '流片即刻死，一颗芯片只能承担一种功能。',
      '每迭代一轮要数小时至数周，翻车只能重来。',
      '加工误差直接带来仿真-现实鸿沟。',
    ],
    metric: '一次流片：数天–数周',
  },
  {
    num: '02',
    title: 'MZI 干涉仪网格',
    short: 'MZI 网格',
    sub: '分立调谐 · 面积随规模膨胀',
    color: C.blue,
    facts: [
      '把人工单元排成离散网格，节点上装移相器。',
      '通过热光或电光移相器重构光路。',
      '规模扩大后，单元数按平方级增长。',
      '插损、布线复杂度与热串扰同步上升。',
    ],
    metric: '单元数 ∝ N²',
  },
  {
    num: '03',
    title: '二维可编程平板（本文）',
    short: '可编程平板',
    sub: '连续画布 · 原位训练一芯多用',
    color: C.gold,
    facts: [
      '整块平板无需光刻微纳结构。',
      '约 10⁴ 个像素连续改写折射率。',
      '真实芯片直接进训练环，现场消弭鸿沟。',
      '切功能只需换一帧投影图（1.5 秒）。',
    ],
    metric: '10⁴ 像素 · 1.5 s 切换',
  },
]

function RouteMini({ index, n }: { index: number; n: number }) {
  if (index === 0) {
    const cells = [
      [18, 18], [44, 18], [96, 18], [148, 18], [174, 18],
      [18, 44], [70, 44], [122, 44], [174, 44],
      [44, 70], [96, 70], [148, 70],
      [18, 96], [70, 96], [122, 96], [174, 96],
    ]
    return (
      <g>
        {cells.map(([x, y], k) => (
          <rect key={k} x={x} y={y} width="18" height="18" fill={k % 3 === 0 ? C.gold : C.blue} opacity="0.55" />
        ))}
        <line x1="0" y1="34" x2="18" y2="34" stroke={C.red} strokeWidth="2" />
        <line x1="0" y1="88" x2="18" y2="88" stroke={C.red} strokeWidth="2" />
        <line x1="192" y1="52" x2="210" y2="52" stroke={C.red} strokeWidth="2" />
        <line x1="192" y1="106" x2="210" y2="106" stroke={C.red} strokeWidth="2" />
        <text x="105" y="70" fill={C.red} fontSize="13" fontWeight="800" fontFamily={font} {...AX}>
          FIXED
        </text>
      </g>
    )
  }

  if (index === 1) {
    const rows = Math.min(9, n)
    const cols = Math.min(8, Math.max(3, Math.round(n / 2)))
    const lines = Array.from({ length: rows }, (_, i) => 18 + (i * 96) / Math.max(1, rows - 1))
    const xs = Array.from({ length: cols }, (_, i) => 16 + (i * 178) / Math.max(1, cols - 1))
    return (
      <g>
        {lines.map((y, i) => (
          <line key={i} x1="12" y1={y} x2="198" y2={y} stroke={C.line} strokeWidth="1" />
        ))}
        {xs.map((x, i) =>
          lines.slice(0, -1).map((y, k) =>
            (k + i) % 2 === 0 ? (
              <g key={`${i}-${k}`}>
                <line x1={x - 7} y1={y} x2={x + 7} y2={lines[k + 1]} stroke={C.blue} strokeWidth="0.9" opacity="0.7" />
                <line x1={x - 7} y1={lines[k + 1]} x2={x + 7} y2={y} stroke={C.gold} strokeWidth="0.9" opacity="0.55" />
                <circle cx={x} cy={(y + lines[k + 1]) / 2} r="1.8" fill={C.bone} opacity="0.8" />
              </g>
            ) : null,
          ),
        )}
        <text x="105" y="122" fill={C.blue} fontSize="10" fontFamily={font} {...AX}>
          N = {n} · 单元 ∝ N²
        </text>
      </g>
    )
  }

  return (
    <g>
      <rect x="6" y="8" width="198" height="104" fill="#0E1730" stroke={C.line} />
      <rect x="42" y="18" width="126" height="84" fill={C.green} opacity="0.14" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M8 ${34 + i * 22} C 60 ${34 + i * 22}, 70 ${70 - i * 10}, 100 ${64} S 150 ${36 + i * 18}, 202 ${36 + i * 18}`}
          fill="none"
          stroke={[C.gold, C.blue, C.green, C.red][i]}
          strokeWidth="2"
          opacity="0.9"
        />
      ))}
      <text x="105" y="122" fill={C.gold} fontSize="10" fontFamily={font} {...AX}>
        连续折射率画布
      </text>
    </g>
  )
}

function PicRoutes({ title }: { title: string }) {
  const [route, setRoute] = useState(2)
  const [n, setN] = useState(8)
  const active = ROUTES[route]

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 620">
        <text x="40" y="42" fill={C.bone} fontSize="22" fontWeight="700" fontFamily={font}>
          片上光学器件的三条路线
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13.5" fontFamily={font}>
          同样要让光子芯片承担多任务，物理载体决定了灵活度、规模与成本边界。
        </text>

        {ROUTES.map((item, i) => {
          const x = 50 + i * 270
          const selected = i === route
          return (
            <g
              key={item.num}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onClick={() => setRoute(i)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') setRoute(i)
              }}
            >
              <rect
                x={x}
                y="92"
                width="260"
                height="246"
                fill={selected ? '#1B2349' : '#121936'}
                stroke={selected ? item.color : C.line}
                strokeWidth={selected ? 2.2 : 1.2}
              />
              <text x={x + 16} y="118" fill={item.color} fontSize="11" fontFamily={font} letterSpacing="1.4">
                {item.num}
              </text>
              <text x={x + 16} y="140" fill={selected ? C.bone : C.mute} fontSize="14" fontWeight="700" fontFamily={font}>
                {item.title}
              </text>
              <text x={x + 16} y="160" fill={item.color} fontSize="10.5" fontFamily={font} opacity="0.85">
                {item.sub}
              </text>
              <g transform={`translate(${x + 25} 174)`}>
                <RouteMini index={i} n={n} />
              </g>
            </g>
          )
        })}

        <line x1="50" y1="360" x2="850" y2="360" stroke={C.line} strokeWidth="1" opacity="0.6" />

        <text x="50" y="392" fill={active.color} fontSize="11" fontFamily={font} letterSpacing="1.4">
          {active.num} · {active.title}
        </text>
        {active.facts.map((fact, i) => (
          <g key={fact}>
            <circle cx="56" cy={415 + i * 26} r="2.6" fill={active.color} />
            <text x="68" y={419 + i * 26} fill={C.bone} fontSize="12.5" fontFamily={font}>
              {fact}
            </text>
          </g>
        ))}

        <rect x="620" y="384" width="230" height="150" fill="#141B3C" stroke={active.color} strokeWidth="1.2" />
        <text x="636" y="408" fill={C.mute} fontSize="10" fontFamily={font} letterSpacing="1.2">
          关键代价
        </text>
        <text x="636" y="438" fill={active.color} fontSize="17" fontWeight="800" fontFamily={font}>
          {route === 1 ? `${(n * (n - 1)) / 2} 个 MZI` : active.metric}
        </text>
        <text x="636" y="464" fill={C.mute} fontSize="11" fontFamily={font}>
          {route === 0
            ? '结构一旦刻下就无法改写'
            : route === 1
              ? `N = ${n} 时，节点数 ≈ N(N−1)/2`
              : '换一帧投影图就换一种功能'}
        </text>
        <text x="636" y="500" fill={C.mute} fontSize="10.5" fontFamily={font}>
          灵活性、规模与成本不可兼得，
        </text>
        <text x="636" y="518" fill={C.mute} fontSize="10.5" fontFamily={font}>
          本文选择连续画布 + 原位训练。
        </text>
      </Svg>

      <Toolbar>
        {ROUTES.map((item, i) => (
          <Toggle key={item.num} active={i === route} onClick={() => setRoute(i)}>
            {item.num} {item.short}
          </Toggle>
        ))}
        {route === 1 && (
          <Slider
            label="通道数 N"
            min={4}
            max={16}
            value={n}
            display={`N = ${n}`}
            onChange={setN}
          />
        )}
      </Toolbar>
      <Readout>
        点选三条路线对比代价。MZI 网格的单元数随通道数按平方增长；二维可编程平板用连续折射率画布绕开了离散网格。示意，致远物理咯咯整理。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 02 · 光导分压 + 泡克尔斯效应
 * ------------------------------------------------------------------ */

function PicMechanism({ title }: { title: string }) {
  const [illum, setIllum] = useState(0.65)

  const rpc = 1 / (1 + 39 * illum)
  const vwg = 600 * (0.02 / (rpc + 0.02))
  const dn = 1.7e-3 * (vwg / 267)
  const dnLabel =
    dn >= 1e-3
      ? `${(dn * 1e3).toFixed(2)} × 10⁻³`
      : `${(dn * 1e5).toFixed(1)} × 10⁻⁵`
  const bright = illum > 0.12

  const layers = [
    { y: 156, h: 16, fill: C.gold, label: '30 nm ITO 透明顶电极', dark: true },
    { y: 172, h: 80, fill: '#7A5A33', label: '6 µm 富硅氮化硅光导层（SRN）' },
    { y: 252, h: 26, fill: '#2C3766', label: '1 µm SiO₂ 上包层' },
    { y: 278, h: 32, fill: '#B9543F', label: '700 nm z 切薄膜铌酸锂（TFLN）' },
    { y: 310, h: 26, fill: '#2C3766', label: '1 µm SiO₂ 下包层' },
    { y: 336, h: 74, fill: '#0A1024', label: '导电硅衬底（接地参考）' },
  ]

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 620">
        <text x="40" y="42" fill={C.bone} fontSize="21" fontWeight="700" fontFamily={font}>
          用一束绿光“拧动”折射率
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13" fontFamily={font}>
          整块芯片施加 600 V / 4 Hz 交流偏压；绿光把局部光导层电阻拉低，把电压推给下方铌酸锂。
        </text>

        <g opacity={0.35 + illum * 0.65}>
          <rect x="130" y="86" width="180" height="44" fill="#1B2349" stroke={C.green} strokeWidth="1.4" />
          <text x="220" y="113" fill={C.green} fontSize="12" fontFamily={font} {...AX}>
            DMD 525 nm 绿光
          </text>
          <polygon
            points="150,130 290,130 340,172 100,172"
            fill={C.green}
            opacity={0.08 + illum * 0.18}
          />
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={160 + i * 40}
              y1="132"
              x2={120 + i * 56}
              y2="170"
              stroke={C.green}
              strokeWidth="1.2"
              opacity={0.4 + illum * 0.5}
            />
          ))}
        </g>

        {layers.map((layer) => (
          <g key={layer.label}>
            <rect
              x="70"
              y={layer.y}
              width="290"
              height={layer.h}
              fill={layer.fill}
              opacity={layer.dark ? 1 : 0.9}
            />
            <text
              x="80"
              y={layer.y + layer.h / 2 + 4}
              fill={layer.dark ? C.bg : C.bone}
              fontSize="10"
              fontFamily={font}
            >
              {layer.label}
            </text>
          </g>
        ))}

        <rect
          x="70"
          y={bright ? 278 : 172}
          width="290"
          height={bright ? 32 : 80}
          fill="none"
          stroke={C.gold}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <text x="380" y="205" fill={bright ? C.mute : C.gold} fontSize="10.5" fontFamily={font}>
          高压降
        </text>
        <text x="380" y="296" fill={bright ? C.gold : C.mute} fontSize="10.5" fontFamily={font}>
          {bright ? '强电场' : '弱场'}
        </text>

        <g transform="translate(500 150)">
          <text x="0" y="0" fill={C.mute} fontSize="10.5" fontFamily={font} letterSpacing="1.2">
            等效分压
          </text>
          <rect x="0" y="14" width="150" height="96" fill="#1B2349" stroke={bright ? C.gold : C.line} strokeWidth="1.3" />
          <text x="75" y="52" fill={C.bone} fontSize="11" fontFamily={font} {...AX}>
            R_pc ∥ C_pc
          </text>
          <text x="75" y="72" fill={C.mute} fontSize="9.5" fontFamily={font} {...AX}>
            6 µm 光导层
          </text>
          <text x="75" y="94" fill={bright ? C.gold : C.mute} fontSize="10" fontFamily={font} {...AX}>
            {bright ? 'R_pc 骤降' : 'R_pc 很高'}
          </text>
          <rect x="200" y="14" width="120" height="96" fill="#1B2349" stroke={C.line} strokeWidth="1.3" />
          <text x="260" y="52" fill={C.bone} fontSize="11" fontFamily={font} {...AX}>
            C_wg
          </text>
          <text x="260" y="74" fill={C.mute} fontSize="9.5" fontFamily={font} {...AX}>
            700 nm TFLN
          </text>
          <line x1="150" y1="30" x2="200" y2="30" stroke={C.gold} strokeWidth="1.6" />
          <line x1="150" y1="94" x2="200" y2="94" stroke={C.gold} strokeWidth="1.6" />
          <line x1="20" y1="110" x2="20" y2="126" stroke={C.line} strokeWidth="1.2" />
          <line x1="300" y1="110" x2="300" y2="126" stroke={C.line} strokeWidth="1.2" />
          <line x1="20" y1="126" x2="300" y2="126" stroke={C.line} strokeWidth="1.2" />
          <text x="160" y="142" fill={C.mute} fontSize="10" fontFamily={font} {...AX}>
            600 V · 4 Hz
          </text>
        </g>

        <text x="500" y="330" fill={C.mute} fontSize="10" fontFamily={font} letterSpacing="1.2">
          电压分配（示意）
        </text>
        {[
          { label: 'SRN', value: 600 - vwg, color: '#7A5A33' },
          { label: 'TFLN', value: vwg, color: C.gold },
        ].map((bar, i) => (
          <g key={bar.label}>
            <text x="500" y={356 + i * 34} fill={C.mute} fontSize="10.5" fontFamily={font}>
              {bar.label}
            </text>
            <rect x="548" y={346 + i * 34} width="260" height="12" fill={C.card} />
            <rect x="548" y={346 + i * 34} width={(bar.value / 600) * 260} height="12" fill={bar.color} />
            <text x="816" y={356 + i * 34} fill={C.bone} fontSize="10.5" fontFamily={font} textAnchor="end">
              {bar.value.toFixed(0)} V
            </text>
          </g>
        ))}

        <rect x="500" y="426" width="340" height="126" fill="#141B3C" stroke={C.line} />
        <text x="516" y="450" fill={C.mute} fontSize="10" fontFamily={font} letterSpacing="1.2">
          局部折射率变化
        </text>
        <text x="516" y="486" fill={C.gold} fontSize="27" fontWeight="800" fontFamily={font}>
          Δn = {dnLabel}
        </text>
        <text x="516" y="508" fill={C.mute} fontSize="10.5" fontFamily={font}>
          上限 1.7 × 10⁻³，由 r₃₃ 电光效应给出
        </text>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M516 ${528 + i * 6} q 18 ${-8 - illum * 10}, 36 0 t 36 0 t 36 0 t 36 0 t 36 0 t 36 0`}
            fill="none"
            stroke={C.gold}
            strokeWidth="1"
            opacity={0.25 + illum * 0.6}
          />
        ))}
      </Svg>

      <Toolbar>
        <Toggle active={illum === 0} onClick={() => setIllum(0)}>
          暗区
        </Toggle>
        <Toggle active={illum === 1} onClick={() => setIllum(1)}>
          亮区
        </Toggle>
        <Slider
          label="绿光强度"
          min={0}
          max={1}
          step={0.01}
          value={illum}
          display={`${Math.round(illum * 100)}%`}
          onChange={setIllum}
        />
      </Toolbar>
      <Readout>
        暗区：R_pc 很大，600 V 几乎全落在 6 µm 光导层，铌酸锂里电场很弱。亮区：光子激发出载流子，R_pc 骤降，电压转向 700 nm 铌酸锂，r₃₃ 把局部 Δn 抬到 1.7 × 10⁻³。分压为示意模型，非论文实测。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 03 · 指标演进
 * ------------------------------------------------------------------ */

const ROADMAP = [
  {
    tag: '当前实验原型',
    status: '已验证实测',
    color: C.gold,
    values: ['1.7 × 10⁻³', '9 µm', '1.5 s', '9 × 8 mm', '3 mW / 2 mW', '4×4 · 8×8'],
  },
  {
    tag: '改进光导堆叠',
    status: '预测 · 准直流',
    color: C.blue,
    values: ['1.5 × 10⁻²', '3 µm', '1 ms', '5 × 5 cm', '1 µW / 1 µW', '128 × 128（仿真）'],
  },
  {
    tag: '直流 / 铁电非易失',
    status: '远期 · 断电保持 · 混合集成',
    color: C.green,
    values: ['10⁻² – 7 × 10⁻²', '1 µm', '非易失', '—', '0 mW', '—'],
  },
]

const ROW_LABELS = [
  '折射率调幅 Δn',
  '像素分辨率',
  '切换响应',
  '可编程面积',
  '维持光 / 电功耗',
  '展示端口规模',
]

function PicRoadmap({ title }: { title: string }) {
  const [stage, setStage] = useState(0)
  const active = ROADMAP[stage]
  const columns = [180, 450, 720]

  return (
    <div className="bg-[#10162F]">
      <Svg title={title} viewBox="0 0 900 600">
        <text x="40" y="42" fill={C.bone} fontSize="21" fontWeight="700" fontFamily={font}>
          走向通用“光 FPGA”
        </text>
        <text x="40" y="68" fill={C.mute} fontSize="13" fontFamily={font}>
          从实验原型到 128 × 128 芯片的指标演进。后两栏是工程改进与仿真预测，不是当前实测。
        </text>

        {ROADMAP.map((item, i) => {
          const x = 50 + i * 270
          const selected = i === stage
          return (
            <g
              key={item.tag}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onClick={() => setStage(i)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') setStage(i)
              }}
            >
              <rect
                x={x}
                y="90"
                width="260"
                height="64"
                fill={selected ? '#1B2349' : '#121936'}
                stroke={selected ? item.color : C.line}
                strokeWidth={selected ? 2.2 : 1.2}
              />
              <text x={x + 16} y="116" fill={selected ? item.color : C.mute} fontSize="13" fontWeight="700" fontFamily={font}>
                {item.tag}
              </text>
              <text x={x + 16} y="138" fill={selected ? C.bone : C.mute} fontSize="10.5" fontFamily={font}>
                {item.status}
              </text>
            </g>
          )
        })}

        <rect
          x={columns[stage] - 125}
          y="168"
          width="250"
          height="366"
          fill={active.color}
          opacity="0.06"
          stroke={active.color}
          strokeWidth="1.2"
        />

        {ROW_LABELS.map((label, row) => {
          const y = 196 + row * 52
          return (
            <g key={label}>
              <text x="50" y={y - 14} fill={C.mute} fontSize="10" fontFamily={font} letterSpacing="1">
                {label}
              </text>
              {ROADMAP.map((item, col) => (
                <text
                  key={item.tag}
                  x={columns[col]}
                  y={y + 8}
                  fill={col === stage ? C.bone : C.mute}
                  fontSize={col === stage ? 15 : 13}
                  fontWeight={col === stage ? 700 : 400}
                  fontFamily={font}
                  {...AX}
                >
                  {item.values[row]}
                </text>
              ))}
              <line x1="50" y1={y + 28} x2="850" y2={y + 28} stroke={C.line} strokeWidth="1" opacity="0.35" />
            </g>
          )
        })}

        {[
          { value: 1.7e-3, x: columns[0] },
          { value: 1.5e-2, x: columns[1] },
          { value: 7e-2, x: columns[2] },
        ].map((bar) => {
          const ratio = Math.min(1, Math.max(0.04, (Math.log10(bar.value) + 3) / 1.9))
          return (
            <rect
              key={bar.x}
              x={bar.x - 88}
              y="206"
              width={176 * ratio}
              height="4"
              fill={bar.x === columns[stage] ? active.color : C.line}
              opacity={bar.x === columns[stage] ? 0.9 : 0.7}
            />
          )
        })}

        <g transform="translate(50 500)">
          <rect x="0" y="0" width="800" height="44" fill="#141B3C" stroke={C.line} />
          <circle cx="18" cy="22" r="4" fill={active.color} />
          <text x="32" y="26" fill={C.bone} fontSize="11.5" fontFamily={font}>
            当前选中：{active.tag} · {active.status}
          </text>
          <text x="782" y="26" fill={C.mute} fontSize="10" fontFamily={font} textAnchor="end">
            点选上方阶段切换
          </text>
        </g>
        <text x="50" y="576" fill={C.mute} fontSize="10.5" fontFamily={font}>
          Δn 与像素为论文 Table I / Appendix E 数值；128 × 128 为仿真预测，铁电方案尚未流片。
        </text>
      </Svg>

      <Toolbar>
        {ROADMAP.map((item, i) => (
          <Toggle key={item.tag} active={i === stage} onClick={() => setStage(i)}>
            {item.tag}
          </Toggle>
        ))}
      </Toolbar>
      <Readout>
        点选三个阶段对比 Δn、像素、切换速度、面积与功耗。第二栏是工程改进的预测值，第三栏是铁电非易失方案的远期目标，均非当前实测。据 Zhao et al.（2026, Table I 与 Appendix E）整理。
      </Readout>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export function PicFigure({
  name,
  title,
}: {
  name: 'pic-routes' | 'pic-mechanism' | 'pic-roadmap'
  title: string
}) {
  switch (name) {
    case 'pic-routes':
      return <PicRoutes title={title} />
    case 'pic-mechanism':
      return <PicMechanism title={title} />
    case 'pic-roadmap':
      return <PicRoadmap title={title} />
  }
}
