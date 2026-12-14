import { useEffect, useId, useRef, useState } from 'react'
import { RotateCcw, Route } from 'lucide-react'
import { motion } from 'motion/react'
import {
  campusLabels,
  campusPaths,
  campusPin,
  campusRoundabout,
  campusRouteStart,
  campusScale,
  campusStreetLabels,
  campusViewBox,
} from '../content/campusMapData'
import { useReducedMotion } from '../lib/useReducedMotion'

/**
 * 校园示意地图。
 *
 * 依据上海交通大学校园地图官方矢量数据（data/guangbiao/）等比投影绘制：
 * 平涂街区、45° 排线、分级路网测绘入场、东川路入校流光导引、
 * 金色定位针与双层脉冲环、指北针与 100 m 比例尺。
 * 由 scripts/generate-campus-map.py 投影、裁剪并简化后生成 src/content/campusMapData.ts。
 */

const C = {
  land: '#1E264B',
  block: '#28325E',
  blockEdge: '#3A4470',
  sports: '#313D6B',
  sportsEdge: '#4A5680',
  road: '#E7E4D2',
  water: '#2B82B5',
  waterEdge: '#7CC4F0',
  grass: '#2C4658',
  label: '#9AA3C4',
  gold: '#F0CE7B',
  night: '#10162F',
}

export function CampusMap() {
  const reduced = useReducedMotion()
  const scrollRef = useRef<HTMLDivElement>(null)
  const uid = useId().replace(/:/g, '')
  const [showRoute, setShowRoute] = useState(true)
  const [replayKey, setReplayKey] = useState(0)

  useEffect(() => {
    const element = scrollRef.current
    if (!element) return

    const center = () => {
      if (element.scrollWidth > element.clientWidth + 8) {
        element.scrollLeft = Math.max(
          0,
          (element.scrollWidth - element.clientWidth) / 2 - 16,
        )
      }
    }

    center()
    window.addEventListener('resize', center)
    return () => window.removeEventListener('resize', center)
  }, [])

  const inViewProps = (
    initial: Record<string, number>,
    animate: Record<string, number>,
    transition: Record<string, unknown>,
  ) => {
    if (reduced) return {}
    if (replayKey > 0) {
      return { initial, animate, transition }
    }
    return {
      initial,
      whileInView: animate,
      viewport: { once: true, amount: 0.25 },
      transition,
    }
  }

  const fadeProps = (delay: number, duration = 0.5) =>
    inViewProps(
      { opacity: 0 },
      { opacity: 1 },
      { duration, delay, ease: 'easeOut' as const },
    )

  const drawProps = (
    delay: number,
    duration = 0.65,
    ease: readonly [number, number, number, number] = [0.2, 0.7, 0.2, 1],
  ) =>
    inViewProps(
      { pathLength: 0 },
      { pathLength: 1 },
      { duration, delay, ease },
    )

  const popProps = (delay: number, duration = 0.36) =>
    inViewProps(
      { opacity: 0, scale: 0.72 },
      { opacity: 1, scale: 1 },
      { duration, delay, ease: [0.22, 1, 0.36, 1] as const },
    )

  const riseProps = (delay: number, duration = 0.34) =>
    inViewProps(
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0 },
      { duration, delay, ease: 'easeOut' as const },
    )

  return (
    <div className="relative border-2 border-line bg-[#141A38]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 bg-[#10162F]/90 px-3.5 py-2 font-mono text-[10.5px] text-mute">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
          <span>东川路 800 号门 → 思源南路 → 东区大转盘 → 光彪楼</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={showRoute}
            onClick={() => setShowRoute((prev) => !prev)}
            className={[
              'inline-flex h-7 items-center gap-1.5 border px-2 text-[10px] tracking-[0.06em] transition-colors',
              showRoute
                ? 'border-gold/70 bg-gold/10 text-gold'
                : 'border-line text-mute hover:border-gold/50 hover:text-bone',
            ].join(' ')}
          >
            <Route className="h-3.5 w-3.5" strokeWidth={1.75} />
            {showRoute ? '隐藏动线' : '显示动线'}
          </button>
          {!reduced && (
            <button
              type="button"
              onClick={() => setReplayKey((key) => key + 1)}
              className="inline-flex h-7 items-center gap-1.5 border border-line px-2 text-[10px] tracking-[0.06em] text-mute transition-colors hover:border-gold/60 hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              重播
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="relative overflow-x-auto">
        <svg
          viewBox={`0 0 ${campusViewBox.width} ${campusViewBox.height}`}
          className="block h-auto w-full min-w-[520px] sm:min-w-0"
          role="img"
          aria-labelledby="campus-map-title campus-map-desc"
        >
          <title id="campus-map-title">致远学院校园示意图</title>
          <desc id="campus-map-desc">
            依据上海交通大学校园地图数据绘制的东区示意图。从东川路 800 号门入校沿思源南路行至东区大转盘，致远学院位于转盘西北侧光彪楼；会场为
            204 ClassIn 全球教室。
          </desc>

          <defs>
            <pattern
              id={`${uid}-hatch`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="7"
                stroke={C.road}
                strokeWidth="1"
                opacity="0.07"
              />
            </pattern>
            <pattern
              id={`${uid}-hatch-gold`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke={C.gold}
                strokeWidth="1"
                opacity="0.42"
              />
            </pattern>
            <filter
              id={`${uid}-gold-glow`}
              x="-25%"
              y="-25%"
              width="150%"
              height="150%"
            >
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <path id={`${uid}-arrival-route`} d={campusPaths.arrivalRoute} />
          </defs>

          <rect
            width={campusViewBox.width}
            height={campusViewBox.height}
            fill={C.land}
          />

          <g key={replayKey}>
            {/* 绿地与水面 */}
            <motion.path
              d={campusPaths.grass}
              fill={C.grass}
              fillOpacity="0.55"
              {...fadeProps(0.05, 0.45)}
            />
            <motion.path
              d={campusPaths.water}
              fill={C.water}
              fillOpacity="0.42"
              stroke={C.waterEdge}
              strokeWidth="1.1"
              strokeOpacity="0.55"
              {...fadeProps(0.1, 0.45)}
            />

            {/* 道路面 */}
            <motion.path
              d={campusPaths.roadAreas}
              fill={C.road}
              fillOpacity="0.1"
              stroke={C.road}
              strokeOpacity="0.06"
              strokeWidth="0.8"
              fillRule="evenodd"
              {...fadeProps(0.16, 0.45)}
            />

            {/* 运动场 */}
            <motion.g {...fadeProps(0.22, 0.45)}>
              <path
                d={campusPaths.sports}
                fill={C.sports}
                stroke={C.sportsEdge}
                strokeWidth="0.7"
              />
              <path d={campusPaths.sports} fill={`url(#${uid}-hatch)`} />
            </motion.g>

            {/* 建筑 */}
            <motion.g {...fadeProps(0.28, 0.48)}>
              <path
                d={campusPaths.buildings}
                fill={C.block}
                stroke={C.blockEdge}
                strokeWidth="0.8"
              />
              <path d={campusPaths.buildings} fill={`url(#${uid}-hatch)`} />
            </motion.g>

            {/* 分级路网：主干道优先向外测绘，支路次之 */}
            <g fill="none" stroke={C.road} strokeLinecap="round" strokeLinejoin="round">
              {campusPaths.primaryRoads.map((d, index) => (
                <motion.path
                  key={`primary-${index}`}
                  d={d}
                  strokeWidth="3.4"
                  opacity="0.88"
                  {...drawProps(0.38 + index * 0.05, 0.65)}
                />
              ))}
              {campusPaths.secondaryRoads.map((d, index) => (
                <motion.path
                  key={`secondary-${index}`}
                  d={d}
                  strokeWidth="2.5"
                  opacity="0.72"
                  {...drawProps(0.56 + index * 0.03, 0.55)}
                />
              ))}
            </g>

            {/* 东区大转盘 */}
            <g>
              <motion.circle
                cx={campusRoundabout.x}
                cy={campusRoundabout.y}
                r={campusRoundabout.r}
                fill={C.land}
                stroke={C.road}
                strokeWidth="3.6"
                opacity="0.92"
                transform={`rotate(-90 ${campusRoundabout.x} ${campusRoundabout.y})`}
                {...drawProps(0.7, 0.45)}
              />
              <motion.circle
                cx={campusRoundabout.x}
                cy={campusRoundabout.y}
                r={Math.max(4, campusRoundabout.r - 4.5)}
                fill={C.grass}
                fillOpacity="0.65"
                stroke={C.blockEdge}
                strokeWidth="1.2"
                {...fadeProps(0.88, 0.35)}
              />
            </g>

            {/* 光彪楼 / 致远学院：先描边再填充排线 */}
            <g>
              <motion.path
                d={campusPaths.highlight}
                fill="none"
                stroke={C.gold}
                strokeWidth="2.1"
                strokeLinejoin="round"
                filter={reduced ? undefined : `url(#${uid}-gold-glow)`}
                {...drawProps(0.82, 0.55)}
              />
              <motion.g {...fadeProps(1.12, 0.38)}>
                <path
                  d={campusPaths.highlight}
                  fill={C.gold}
                  fillOpacity="0.18"
                />
                <path
                  d={campusPaths.highlight}
                  fill={`url(#${uid}-hatch-gold)`}
                />
                <line
                  x1={campusPin.x - 37}
                  y1={campusPin.y}
                  x2={campusPin.x - 19}
                  y2={campusPin.y}
                  stroke={C.gold}
                  strokeWidth="1.5"
                  opacity="0.9"
                />
              </motion.g>
            </g>

            {/* 东川路入校动线：底光导引 + 流动虚线 + 脉冲光点 */}
            {showRoute && (
              <g>
                <motion.path
                  d={campusPaths.arrivalRoute}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth="6.5"
                  strokeOpacity="0.16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  {...drawProps(1.0, 0.95, [0.22, 0.78, 0.2, 1])}
                />
                <motion.path
                  d={campusPaths.arrivalRoute}
                  fill="none"
                  stroke={C.gold}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="6 6"
                  strokeOpacity="0.9"
                  className={reduced ? undefined : 'campus-route-dash'}
                  {...fadeProps(1.05, 0.75)}
                />
                {!reduced && (
                  <motion.g {...fadeProps(1.75, 0.35)}>
                    <g filter={`url(#${uid}-gold-glow)`}>
                      <circle r="5.5" fill={C.gold} opacity="0.38" />
                      <circle
                        r="2.3"
                        fill="#FFFDF2"
                        stroke={C.gold}
                        strokeWidth="1"
                      />
                      <animateMotion
                        dur="4.2s"
                        repeatCount="indefinite"
                        keyPoints="0;1"
                        keyTimes="0;1"
                        calcMode="spline"
                        keySplines="0.35 0 0.25 1"
                      >
                        <mpath href={`#${uid}-arrival-route`} />
                      </animateMotion>
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0"
                        keyTimes="0;0.08;0.88;1"
                        dur="4.2s"
                        repeatCount="indefinite"
                      />
                    </g>
                  </motion.g>
                )}
                <motion.g {...fadeProps(1.15, 0.4)} className="font-mono">
                  <circle
                    cx={campusRouteStart.x + 19}
                    cy={campusRouteStart.y - 8.5}
                    r="3.2"
                    fill={C.night}
                    stroke={C.gold}
                    strokeWidth="1.6"
                  />
                  <text
                    x={campusRouteStart.labelX}
                    y={campusRouteStart.labelY}
                    textAnchor="middle"
                    fill={C.gold}
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                    paintOrder="stroke"
                    stroke={C.land}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  >
                    东川路 800 号门方向 →
                  </text>
                </motion.g>
              </g>
            )}

            {/* 建筑与地点名 */}
            <motion.g {...fadeProps(1.0, 0.45)} className="font-mono">
              {campusLabels.map((label) => (
                <g key={`${label.text}-${label.x}-${label.y}`}>
                  <text
                    x={label.x}
                    y={label.y}
                    textAnchor={label.anchor ?? 'middle'}
                    fill={label.gold ? C.gold : C.label}
                    fontSize={label.size ?? 9}
                    fontWeight={label.gold ? 700 : 400}
                    letterSpacing="0.08em"
                    paintOrder="stroke"
                    stroke={C.land}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  >
                    {label.text}
                  </text>
                  {label.sub && (
                    <text
                      x={label.x}
                      y={label.y + 14}
                      textAnchor="middle"
                      fill={C.gold}
                      fontSize="8.5"
                      letterSpacing="0.14em"
                      opacity="0.85"
                      paintOrder="stroke"
                      stroke={C.land}
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    >
                      {label.sub}
                    </text>
                  )}
                </g>
              ))}
            </motion.g>

            {/* 街道名 */}
            <motion.g {...fadeProps(1.08, 0.45)} className="font-mono">
              {campusStreetLabels.map((street) => (
                <text
                  key={street.text}
                  x={street.x}
                  y={street.y}
                  transform={`rotate(${street.rotate} ${street.x} ${street.y})`}
                  textAnchor="middle"
                  fill={C.label}
                  fontSize="9.5"
                  letterSpacing="0.2em"
                  opacity="0.8"
                  paintOrder="stroke"
                  stroke={C.land}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                >
                  {street.text}
                </text>
              ))}
            </motion.g>

            {/* 定位针与双层波纹脉冲 */}
            <g>
              <motion.line
                x1={campusPin.x + 6}
                y1={campusPin.y - 9}
                x2={campusPin.x + 42}
                y2="93"
                stroke={C.gold}
                strokeWidth="2"
                {...drawProps(1.24, 0.34)}
              />
              <motion.g
                style={{
                  transformOrigin: `${campusPin.x}px ${campusPin.y}px`,
                }}
                {...popProps(1.18, 0.36)}
              >
                <g transform={`translate(${campusPin.x} ${campusPin.y})`}>
                  {!reduced && (
                    <>
                      <circle r="10" fill="none" stroke={C.gold} strokeWidth="2">
                        <animate
                          attributeName="r"
                          values="10;26"
                          dur="2.4s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.65;0"
                          dur="2.4s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        r="10"
                        fill="none"
                        stroke={C.gold}
                        strokeWidth="1.5"
                        opacity="0"
                      >
                        <animate
                          attributeName="r"
                          values="10;26"
                          dur="2.4s"
                          begin="1.2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.5;0"
                          dur="2.4s"
                          begin="1.2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </>
                  )}
                  <circle
                    r="10"
                    fill={C.gold}
                    stroke={C.night}
                    strokeWidth="3"
                  />
                  <circle r="3" fill={C.night} />
                </g>
              </motion.g>
              <motion.g {...riseProps(1.4, 0.34)}>
                <g transform={`translate(${campusPin.x + 42} 80)`}>
                  <rect x="-54" y="-13" width="108" height="26" fill={C.gold} />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill={C.night}
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.08em"
                    className="font-mono"
                  >
                    致远学院 · 204
                  </text>
                </g>
              </motion.g>
            </g>

            {/* 指北针与比例尺 */}
            <motion.g
              {...fadeProps(1.32, 0.45)}
              className="hidden font-mono sm:inline"
            >
              <g transform="translate(662 464)">
                <path
                  d="M 0 16 L 0 -6 M 0 -6 L -5 2 M 0 -6 L 5 2"
                  fill="none"
                  stroke={C.road}
                  strokeWidth="1.8"
                  opacity="0.65"
                />
                <text
                  x="0"
                  y="-12"
                  textAnchor="middle"
                  fill={C.label}
                  fontSize="9"
                  letterSpacing="0.12em"
                >
                  N
                </text>
              </g>
              <g transform="translate(28 484)">
                <path
                  d={`M 0 0 H ${campusScale.units}`}
                  stroke={C.road}
                  strokeWidth="2"
                  opacity="0.6"
                />
                <path
                  d={`M 0 -4 V 4 M ${campusScale.units / 2} -3 V 3 M ${campusScale.units} -4 V 4`}
                  stroke={C.road}
                  strokeWidth="1.6"
                  opacity="0.6"
                />
                <text
                  x="0"
                  y="16"
                  fill={C.label}
                  fontSize="9"
                  letterSpacing="0.08em"
                  paintOrder="stroke"
                  stroke={C.land}
                  strokeWidth="2.2"
                >
                  0
                </text>
                <text
                  x={campusScale.units}
                  y="16"
                  textAnchor="end"
                  fill={C.label}
                  fontSize="9"
                  letterSpacing="0.08em"
                  paintOrder="stroke"
                  stroke={C.land}
                  strokeWidth="2.2"
                >
                  {campusScale.label}
                </text>
              </g>
            </motion.g>
          </g>
        </svg>
      </div>
    </div>
  )
}
