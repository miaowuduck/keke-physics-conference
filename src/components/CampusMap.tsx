import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import {
  campusLabels,
  campusPaths,
  campusPin,
  campusRoundabout,
  campusScale,
  campusStreetLabels,
  campusViewBox,
} from '../content/campusMapData'
import { useReducedMotion } from '../lib/useReducedMotion'

/**
 * 校园示意地图。
 *
 * 版式取自 VibeFather Design Conference Website 原版地图：平涂街区、45° 排线、
 * 道路逐条绘制、金色定位针与脉冲环、指北针与比例尺。几何来自
 * data/guangbiao/ 下的上海交大校园地图数据，由 scripts/generate-campus-map.py
 * 投影、简化后生成 src/content/campusMapData.ts；非比例尺。
 */

const C = {
  land: '#1E264B',
  block: '#28325E',
  blockEdge: '#3A4470',
  sports: '#313D6B',
  sportsEdge: '#4A5680',
  road: '#E7E4D2',
  roadArea: '#252F5A',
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

  const fadeProps = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.6, delay },
        }

  const drawProps = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, amount: 0.3 },
          transition: {
            duration: 1.25,
            delay,
            ease: [0.2, 0.7, 0.2, 1] as const,
          },
        }

  const pinProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: -16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.45, delay: 1.45, ease: 'easeOut' as const },
      }

  return (
    <div
      ref={scrollRef}
      className="relative overflow-x-auto border-2 border-line bg-[#141A38]"
    >
      <svg
        viewBox={`0 0 ${campusViewBox.width} ${campusViewBox.height}`}
        className="block h-auto w-full min-w-[520px] sm:min-w-0"
        role="img"
        aria-labelledby="campus-map-title campus-map-desc"
      >
        <title id="campus-map-title">致远学院校园示意图</title>
        <desc id="campus-map-desc">
          依据上海交通大学校园地图数据绘制的东区示意图。致远学院位于光彪楼，东区大转盘西北侧；会场为 204
          ClassIn 全球教室。
        </desc>

        <defs>
          <pattern
            id="campus-hatch"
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
            id="campus-hatch-gold"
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
        </defs>

        <rect width={campusViewBox.width} height={campusViewBox.height} fill={C.land} />

        {/* 绿地与水面 */}
        <motion.path
          d={campusPaths.grass}
          fill={C.grass}
          fillOpacity="0.55"
          fillRule="evenodd"
          {...fadeProps(0.05)}
        />
        <motion.path
          d={campusPaths.water}
          fill={C.water}
          fillOpacity="0.42"
          stroke={C.waterEdge}
          strokeWidth="1.1"
          strokeOpacity="0.55"
          fillRule="evenodd"
          {...fadeProps(0.1)}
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
          {...fadeProps(0.2)}
        />

        {/* 运动场 */}
        <motion.g {...fadeProps(0.3)}>
          <path
            d={campusPaths.sports}
            fill={C.sports}
            stroke={C.sportsEdge}
            strokeWidth="0.7"
            fillRule="evenodd"
          />
          <path d={campusPaths.sports} fill="url(#campus-hatch)" fillRule="evenodd" />
        </motion.g>

        {/* 建筑 */}
        <motion.g {...fadeProps(0.4)}>
          <path
            d={campusPaths.buildings}
            fill={C.block}
            stroke={C.blockEdge}
            strokeWidth="0.8"
            fillRule="evenodd"
          />
          <path d={campusPaths.buildings} fill="url(#campus-hatch)" fillRule="evenodd" />
        </motion.g>

        {/* 光彪楼 / 致远学院 */}
        <motion.g {...fadeProps(0.65)}>
          <path
            d={campusPaths.highlight}
            fill={C.gold}
            fillOpacity="0.18"
            stroke={C.gold}
            strokeWidth="2"
            strokeLinejoin="round"
            fillRule="evenodd"
          />
          <path
            d={campusPaths.highlight}
            fill="url(#campus-hatch-gold)"
            fillRule="evenodd"
          />
          <line
            x1="315"
            y1="238"
            x2="325"
            y2="238"
            stroke={C.gold}
            strokeWidth="1.5"
            opacity="0.9"
          />
        </motion.g>

        {/* 道路中心线 */}
        <motion.path
          d={campusPaths.roads}
          fill="none"
          stroke={C.road}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.82"
          {...drawProps(0.8)}
        />

        {/* 东区大转盘 */}
        <motion.g {...fadeProps(0.95)}>
          <circle
            cx={campusRoundabout.x}
            cy={campusRoundabout.y}
            r={campusRoundabout.r}
            fill={C.land}
            stroke={C.road}
            strokeWidth="5"
            opacity="0.95"
          />
          <circle
            cx={campusRoundabout.x}
            cy={campusRoundabout.y}
            r={campusRoundabout.r - 12}
            fill={C.land}
            stroke={C.blockEdge}
            strokeWidth="1.6"
          />
        </motion.g>

        {/* 建筑与地点名 */}
        <motion.g {...fadeProps(1.05)} className="font-mono">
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
        <motion.g {...fadeProps(1.15)} className="font-mono">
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

        {/* 定位针 */}
        <motion.g {...pinProps}>
          <line
            x1={campusPin.x + 45}
            y1="93"
            x2={campusPin.x + 8}
            y2={campusPin.y - 8}
            stroke={C.gold}
            strokeWidth="2"
          />
          <g transform={`translate(${campusPin.x} ${campusPin.y})`}>
            {!reduced && (
              <circle r="10" fill="none" stroke={C.gold} strokeWidth="2">
                <animate
                  attributeName="r"
                  values="10;24"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.7;0"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <circle r="10" fill={C.gold} stroke={C.night} strokeWidth="3" />
            <circle r="3" fill={C.night} />
          </g>
          <g transform={`translate(${campusPin.x + 45} 80)`}>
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

        {/* 指北针与比例尺 */}
        <motion.g
          {...fadeProps(1.3)}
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
      </svg>
    </div>
  )
}
