import React from "react";
import {
  Q_ACCENT,
  Q_ACCENT_FILL,
  Q_AXIS,
  Q_FILL,
  Q_FILL_ALT,
  Q_INK,
  Q_MUTED,
  QArrow,
  QAxes,
  QHatchWall,
  QSpring,
} from "./shared";

function Sub({ c }: { c: string }) {
  return (
    <tspan baselineShift="sub" fontSize="70%">
      {c}
    </tspan>
  );
}

function DimH({
  x1,
  x2,
  y,
  label,
  labelDy = 10,
}: {
  x1: number;
  x2: number;
  y: number;
  label: React.ReactNode;
  labelDy?: number;
}) {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <line x1={x1} y1={y - 3} x2={x1} y2={y + 3} stroke={Q_MUTED} strokeWidth={0.9} />
      <line x1={x2} y1={y - 3} x2={x2} y2={y + 3} stroke={Q_MUTED} strokeWidth={0.9} />
      <QArrow x1={mid} y1={y} x2={x1} y2={y} color={Q_MUTED} width={0.9} head={3.8} />
      <QArrow x1={mid} y1={y} x2={x2} y2={y} color={Q_MUTED} width={0.9} head={3.8} />
      <text x={mid} y={y + labelDy} fontSize={8.5} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function DimV({
  x,
  y1,
  y2,
  label,
  side = "right",
}: {
  x: number;
  y1: number;
  y2: number;
  label: React.ReactNode;
  side?: "left" | "right";
}) {
  const mid = (y1 + y2) / 2;
  const tx = side === "right" ? x + 6 : x - 6;
  const anchor = side === "right" ? "start" : "end";
  return (
    <g>
      <line x1={x - 3} y1={y1} x2={x + 3} y2={y1} stroke={Q_MUTED} strokeWidth={0.9} />
      <line x1={x - 3} y1={y2} x2={x + 3} y2={y2} stroke={Q_MUTED} strokeWidth={0.9} />
      <QArrow x1={x} y1={mid} x2={x} y2={y1} color={Q_MUTED} width={0.9} head={3.8} />
      <QArrow x1={x} y1={mid} x2={x} y2={y2} color={Q_MUTED} width={0.9} head={3.8} />
      <text x={tx} y={mid + 3} fontSize={8.5} fill={Q_INK} textAnchor={anchor}>
        {label}
      </text>
    </g>
  );
}

export function MechThermoQDiagrams({ variant }: { variant: string }) {
  switch (variant) {
    // -----------------------------------------------------------------------
    // 力学：運動とエネルギー (mb-*)
    // -----------------------------------------------------------------------
    case "vt-trapezoid":
      return (
        <g>
          <QAxes ox={46} oy={110} xEnd={228} yEnd={18} xLabel="t" yLabel="v" />
          <line x1={46} y1={80} x2={192} y2={34} stroke={Q_INK} strokeWidth={1.7} />
          <line x1={46} y1={34} x2={192} y2={34} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <line x1={192} y1={34} x2={192} y2={110} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <circle cx={46} cy={80} r={2.3} fill={Q_ACCENT} />
          <circle cx={192} cy={34} r={2.3} fill={Q_ACCENT} />
          <text x={40} y={83} fontSize={8.5} fill={Q_INK} textAnchor="end">
            v<Sub c="0" />
          </text>
          <text x={40} y={37} fontSize={8.5} fill={Q_INK} textAnchor="end">
            v
          </text>
          <text x={42} y={122} fontSize={8} fill={Q_MUTED} textAnchor="end">
            0
          </text>
          <text x={192} y={122} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            t
          </text>
        </g>
      );

    case "kinematics-1d":
      return (
        <g>
          <QArrow x1={26} y1={96} x2={236} y2={96} color={Q_AXIS} width={1.2} head={4.8} />
          <text x={236} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            x
          </text>
          <rect x={44} y={70} width={28} height={26} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <rect
            x={172}
            y={70}
            width={28}
            height={26}
            rx={2}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.1}
            strokeDasharray="3,2.5"
          />
          <QArrow x1={72} y1={83} x2={106} y2={83} color={Q_ACCENT} width={1.4} />
          <text x={92} y={77} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="0" />
          </text>
          <QArrow x1={200} y1={83} x2={234} y2={83} color={Q_ACCENT} width={1.4} />
          <text x={218} y={77} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <QArrow x1={104} y1={44} x2={148} y2={44} color={Q_INK} width={1.2} />
          <text x={126} y={37} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            a (一定)
          </text>
          <DimH x1={58} x2={186} y={114} label="x" labelDy={11} />
        </g>
      );

    case "vt-slope-q":
      return (
        <g>
          <QAxes ox={46} oy={112} xEnd={228} yEnd={18} xLabel="t" yLabel="v" />
          <path d="M 46 100 C 80 56, 136 36, 212 30" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <line x1={67} y1={69.5} x2={175} y2={25.5} stroke={Q_ACCENT} strokeWidth={1.3} strokeDasharray="4,2.5" />
          <line x1={113} y1={51} x2={113} y2={112} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2.5" />
          <circle cx={113} cy={51} r={2.8} fill={Q_ACCENT} />
          <text x={113} y={124} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            t
          </text>
          <text x={177} y={24} fontSize={8} fill={Q_ACCENT} textAnchor="start">
            接線
          </text>
          <text x={42} y={124} fontSize={8} fill={Q_MUTED} textAnchor="end">
            0
          </text>
        </g>
      );

    case "vt-area-q":
      return (
        <g>
          <QAxes ox={42} oy={74} xEnd={228} yEnd={16} xLabel="t" yLabel="v" />
          <polygon points="76,74 76,40.5 133.4,74" fill={Q_ACCENT_FILL} />
          <polygon points="133.4,74 186,104.7 186,74" fill={Q_ACCENT_FILL} />
          <line x1={58} y1={30} x2={202} y2={114} stroke={Q_INK} strokeWidth={1.6} />
          <line x1={76} y1={40.5} x2={76} y2={74} stroke={Q_MUTED} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <line x1={186} y1={74} x2={186} y2={104.7} stroke={Q_MUTED} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <text x={76} y={86} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            t<Sub c="1" />
          </text>
          <text x={186} y={67} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            t<Sub c="2" />
          </text>
          <text x={37} y={77} fontSize={8} fill={Q_MUTED} textAnchor="end">
            0
          </text>
        </g>
      );

    case "relative-vel":
      return (
        <g>
          <line x1={22} y1={104} x2={238} y2={104} stroke={Q_AXIS} strokeWidth={1} />
          <circle cx={68} cy={80} r={10} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={68} y={83} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <text x={68} y={118} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            観測者
          </text>
          <QArrow x1={78} y1={80} x2={118} y2={80} color={Q_ACCENT} width={1.4} />
          <text x={98} y={72} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="A" />
          </text>

          <circle cx={158} cy={52} r={10} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={158} y={55} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            B
          </text>
          <text x={158} y={35} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            物体
          </text>
          <QArrow x1={168} y1={52} x2={220} y2={52} color={Q_INK} width={1.4} />
          <text x={196} y={44} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub c="B" />
          </text>
        </g>
      );

    case "free-fall":
      return (
        <g>
          <QHatchWall x1={82} y1={24} x2={132} y2={24} count={6} dx={3} dy={-4} />
          <circle cx={107} cy={31} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={74} y={34} fontSize={8.5} fill={Q_INK} textAnchor="end">
            v<Sub c="0" />=0
          </text>
          <line x1={107} y1={37} x2={107} y2={98} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3,2.5" />
          <circle
            cx={107}
            cy={104}
            r={6}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.2}
            strokeDasharray="2.5,2"
          />
          <text x={122} y={107} fontSize={8} fill={Q_MUTED} textAnchor="start">
            時刻 t
          </text>
          <DimV x={158} y1={31} y2={104} label="y" side="right" />
          <QArrow x1={202} y1={44} x2={202} y2={82} color={Q_ACCENT} width={1.3} />
          <text x={210} y={66} fontSize={9} fill={Q_ACCENT} textAnchor="start">
            g
          </text>
        </g>
      );

    case "vertical-throw":
      return (
        <g>
          <QHatchWall x1={48} y1={116} x2={198} y2={116} count={13} dx={-4} dy={5} />
          <circle cx={106} cy={109} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={106} y1={103} x2={106} y2={72} color={Q_ACCENT} width={1.5} />
          <text x={97} y={89} fontSize={8.5} fill={Q_ACCENT} textAnchor="end">
            v<Sub c="0" />
          </text>
          <line x1={106} y1={70} x2={106} y2={36} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3,2.5" />
          <circle cx={106} cy={30} r={5.5} fill="none" stroke={Q_INK} strokeWidth={1.1} strokeDasharray="2.5,2" />
          <line x1={82} y1={30} x2={148} y2={30} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <text x={76} y={33} fontSize={8} fill={Q_INK} textAnchor="end">
            最高点
          </text>
          <DimV x={150} y1={30} y2={109} label="h" side="right" />
          <line x1={112} y1={109} x2={153} y2={109} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QArrow x1={202} y1={42} x2={202} y2={80} color={Q_INK} width={1.2} />
          <text x={210} y={64} fontSize={9} fill={Q_INK} textAnchor="start">
            g
          </text>
        </g>
      );

    case "proj-horizontal":
      return (
        <g>
          <polygon points="24,40 76,40 76,116 24,116" fill={Q_FILL_ALT} stroke="none" />
          <line x1={24} y1={40} x2={76} y2={40} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={76} y1={40} x2={76} y2={116} stroke={Q_INK} strokeWidth={1.4} />
          <QHatchWall x1={76} y1={116} x2={236} y2={116} count={13} dx={-4} dy={5} />
          <path d="M 76 34 Q 134 34 192 110" fill="none" stroke={Q_MUTED} strokeWidth={1.2} strokeDasharray="3.5,2.5" />
          <circle cx={76} cy={34} r={5.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={82} y1={34} x2={122} y2={34} color={Q_ACCENT} width={1.5} />
          <text x={106} y={27} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="0" />
          </text>
          <circle cx={192} cy={110} r={4.5} fill="none" stroke={Q_MUTED} strokeWidth={1.1} strokeDasharray="2.2,2" />
          <DimV x={54} y1={40} y2={116} label="h" side="left" />
          <QArrow x1={216} y1={42} x2={216} y2={78} color={Q_INK} width={1.2} />
          <text x={224} y={63} fontSize={9} fill={Q_INK} textAnchor="start">
            g
          </text>
        </g>
      );

    case "proj-oblique":
      return (
        <g>
          <QHatchWall x1={24} y1={112} x2={236} y2={112} count={17} dx={-4} dy={5} />
          <path d="M 42 112 Q 126 12 210 112" fill="none" stroke={Q_MUTED} strokeWidth={1.2} strokeDasharray="3.5,2.5" />
          <line x1={126} y1={62} x2={126} y2={112} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2.5" />
          <QArrow x1={42} y1={112} x2={72} y2={75} color={Q_ACCENT} width={1.5} />
          <path d="M 62 112 A 20 20 0 0 0 54.6 96.4" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={66} y={104} fontSize={8.5} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <text x={50} y={76} fontSize={8.5} fill={Q_ACCENT} textAnchor="end">
            v<Sub c="0" />
          </text>
          <circle cx={42} cy={112} r={4} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={126} cy={62} r={3} fill="none" stroke={Q_INK} strokeWidth={1} strokeDasharray="2,1.5" />
          <text x={132} y={88} fontSize={8.5} fill={Q_INK} textAnchor="start">
            H
          </text>
          <DimH x1={42} x2={210} y={122} label="R" labelDy={10} />
          <QArrow x1={222} y1={34} x2={222} y2={68} color={Q_INK} width={1.2} />
          <text x={230} y={54} fontSize={9} fill={Q_INK} textAnchor="start">
            g
          </text>
        </g>
      );

    case "hooke-spring":
      return (
        <g>
          <QHatchWall x1={32} y1={38} x2={32} y2={98} count={8} dx={-5} dy={4} />
          <line x1={32} y1={98} x2={232} y2={98} stroke={Q_AXIS} strokeWidth={1} />
          <QSpring x1={32} y1={82} x2={162} y2={82} coils={7} amp={6} />
          <rect x={162} y={66} width={30} height={32} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={177} y={85} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <text x={96} y={64} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            k
          </text>
          <line x1={122} y1={36} x2={122} y2={98} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3,2.5" />
          <text x={122} y={30} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            自然長
          </text>
          <line x1={122} y1={98} x2={122} y2={114} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={162} y1={98} x2={162} y2={114} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <DimH x1={122} x2={162} y={114} label="x" labelDy={11} />
        </g>
      );

    case "friction-static":
      return (
        <g>
          <QHatchWall x1={32} y1={98} x2={228} y2={98} count={17} dx={-4} dy={5} />
          <rect x={84} y={62} width={44} height={36} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={106} y={83} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <text x={106} y={52} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            静止
          </text>
          <QArrow x1={128} y1={80} x2={182} y2={80} color={Q_ACCENT} width={1.6} />
          <text x={156} y={72} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            F
          </text>
          <text x={198} y={118} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            あらい面 (μ)
          </text>
        </g>
      );

    case "friction-pull":
      return (
        <g>
          <QHatchWall x1={32} y1={98} x2={228} y2={98} count={17} dx={-4} dy={5} />
          <rect x={92} y={64} width={44} height={34} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={103} y={84} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={114} y1={98} x2={114} y2={26} color={Q_INK} width={1.3} />
          <text x={122} y={36} fontSize={9} fill={Q_INK} textAnchor="start">
            N
          </text>
          <QArrow x1={136} y1={81} x2={186} y2={81} color={Q_ACCENT} width={1.5} />
          <text x={162} y={73} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            F
          </text>
          <text x={194} y={118} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            静止摩擦係数 μ
          </text>
        </g>
      );

    case "friction-kinetic":
      return (
        <g>
          <QHatchWall x1={32} y1={98} x2={228} y2={98} count={17} dx={-4} dy={5} />
          <rect x={96} y={64} width={44} height={34} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={107} y={84} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={118} y1={98} x2={118} y2={28} color={Q_INK} width={1.3} />
          <text x={126} y={36} fontSize={9} fill={Q_INK} textAnchor="start">
            N
          </text>
          <QArrow x1={142} y1={52} x2={182} y2={52} color={Q_ACCENT} width={1.3} />
          <text x={162} y={45} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <QArrow x1={96} y1={96} x2={52} y2={96} color={Q_INK} width={1.5} />
          <text x={72} y={89} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            f&apos;
          </text>
          <text x={192} y={118} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            動摩擦係数 μ&apos;
          </text>
        </g>
      );

    case "incline-basic":
      return (
        <g>
          <polygon points="44,114 214,114 214,28" fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <path d="M 78 114 A 34 34 0 0 0 74.2 98.7" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={84} y={108} fontSize={9} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <g transform="translate(132,69.5) rotate(-26.8)">
            <rect x={-16} y={-22} width={32} height={22} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
            <text x={9} y={-8} fontSize={9} fill={Q_INK} textAnchor="middle">
              m
            </text>
          </g>
          {/* Straight-down gravity only — zero decomposition spoilers */}
          <circle cx={127} cy={60} r={2.2} fill={Q_ACCENT} />
          <QArrow x1={127} y1={60} x2={127} y2={106} color={Q_ACCENT} width={1.6} />
          <text x={134} y={102} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            mg
          </text>
        </g>
      );

    case "water-pressure":
      return (
        <g>
          <rect x={64} y={38} width={122} height={82} fill={Q_ACCENT_FILL} />
          <line x1={64} y1={38} x2={186} y2={38} stroke={Q_ACCENT} strokeWidth={1.2} />
          <polyline
            points="64,22 64,120 186,120 186,22"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.5}
          />
          <QArrow x1={96} y1={14} x2={96} y2={36} color={Q_MUTED} width={1.2} />
          <QArrow x1={125} y1={14} x2={125} y2={36} color={Q_MUTED} width={1.2} />
          <QArrow x1={154} y1={14} x2={154} y2={36} color={Q_MUTED} width={1.2} />
          <text x={196} y={28} fontSize={8.5} fill={Q_INK} textAnchor="start">
            大気圧 p<Sub c="0" />
          </text>
          <rect x={100} y={88} width={50} height={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <text x={125} y={108} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            密度 ρ
          </text>
          <DimV x={166} y1={38} y2={88} label="h" side="right" />
        </g>
      );

    case "buoyancy":
      return (
        <g>
          <rect x={64} y={46} width={122} height={74} fill={Q_ACCENT_FILL} />
          <line x1={64} y1={46} x2={186} y2={46} stroke={Q_ACCENT} strokeWidth={1.2} />
          <polyline
            points="64,22 64,120 186,120 186,22"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.5}
          />
          <rect x={102} y={32} width={46} height={52} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <rect x={102} y={46} width={46} height={38} fill="rgba(30,58,95,0.2)" />
          <text x={113} y={69} fontSize={9} fill={Q_INK} textAnchor="middle">
            V
          </text>
          <circle cx={125} cy={65} r={2} fill={Q_ACCENT} />
          <QArrow x1={125} y1={65} x2={125} y2={22} color={Q_ACCENT} width={1.5} />
          <text x={133} y={27} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            F
          </text>
          <text x={196} y={70} fontSize={8.5} fill={Q_MUTED} textAnchor="start">
            液体
          </text>
          <text x={196} y={82} fontSize={8.5} fill={Q_MUTED} textAnchor="start">
            密度 ρ
          </text>
        </g>
      );

    case "newton-2nd":
      return (
        <g>
          <line x1={28} y1={102} x2={232} y2={102} stroke={Q_INK} strokeWidth={1.4} />
          <text x={188} y={118} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            なめらかな水平面
          </text>
          <rect x={82} y={66} width={42} height={36} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={103} y={87} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={124} y1={84} x2={182} y2={84} color={Q_ACCENT} width={1.6} />
          <text x={156} y={76} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            F
          </text>
          <QArrow x1={82} y1={44} x2={132} y2={44} color={Q_INK} width={1.3} />
          <text x={107} y={37} fontSize={9} fill={Q_INK} textAnchor="middle">
            a
          </text>
        </g>
      );

    case "work-angle":
      return (
        <g>
          <line x1={26} y1={100} x2={234} y2={100} stroke={Q_INK} strokeWidth={1.3} />
          <rect x={46} y={72} width={34} height={28} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <rect
            x={172}
            y={72}
            width={34}
            height={28}
            rx={2}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.1}
            strokeDasharray="3,2.5"
          />
          <line x1={80} y1={80} x2={134} y2={80} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2" />
          <QArrow x1={80} y1={80} x2={122} y2={42} color={Q_ACCENT} width={1.6} />
          <path d="M 106 80 A 26 26 0 0 0 99.3 62.6" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={111} y={73} fontSize={8.5} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <text x={100} y={47} fontSize={9} fill={Q_ACCENT} textAnchor="end">
            F
          </text>
          <DimH x1={63} x2={189} y={114} label="x" labelDy={11} />
        </g>
      );

    case "work-negative":
      return (
        <g>
          <QHatchWall x1={26} y1={98} x2={234} y2={98} count={18} dx={-4} dy={5} />
          <rect x={68} y={66} width={36} height={32} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <rect
            x={172}
            y={66}
            width={36}
            height={32}
            rx={2}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.1}
            strokeDasharray="3,2.5"
          />
          <QArrow x1={68} y1={84} x2={28} y2={84} color={Q_INK} width={1.5} />
          <text x={46} y={77} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            f&apos;
          </text>
          <QArrow x1={86} y1={46} x2={190} y2={46} color={Q_ACCENT} width={1.3} />
          <text x={138} y={39} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            移動 x
          </text>
        </g>
      );

    case "kinetic-energy":
      return (
        <g>
          <line x1={32} y1={96} x2={228} y2={96} stroke={Q_AXIS} strokeWidth={1} />
          <line x1={52} y1={66} x2={82} y2={66} stroke={Q_AXIS} strokeWidth={1} />
          <line x1={60} y1={74} x2={82} y2={74} stroke={Q_AXIS} strokeWidth={1} />
          <line x1={48} y1={82} x2={82} y2={82} stroke={Q_AXIS} strokeWidth={1} />
          <circle cx={108} cy={74} r={22} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={108} y={77} fontSize={10} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={132} y1={74} x2={196} y2={74} color={Q_ACCENT} width={1.6} />
          <text x={166} y={66} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
        </g>
      );

    case "potential-grav":
      return (
        <g>
          <QHatchWall x1={36} y1={112} x2={224} y2={112} count={16} dx={-4} dy={5} />
          <text x={66} y={106} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            基準面
          </text>
          <circle cx={126} cy={38} r={11} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={126} y={41} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <line x1={137} y1={38} x2={166} y2={38} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2.5,2" />
          <DimV x={162} y1={38} y2={112} label="h" side="right" />
          <QArrow x1={206} y1={46} x2={206} y2={84} color={Q_INK} width={1.2} />
          <text x={214} y={68} fontSize={9} fill={Q_INK} textAnchor="start">
            g
          </text>
        </g>
      );

    case "power-fv":
      return (
        <g>
          <line x1={28} y1={102} x2={232} y2={102} stroke={Q_INK} strokeWidth={1.3} />
          <rect x={80} y={68} width={44} height={34} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={102} y={88} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={124} y1={85} x2={186} y2={85} color={Q_ACCENT} width={1.6} />
          <text x={156} y={78} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            F
          </text>
          <QArrow x1={80} y1={48} x2={136} y2={48} color={Q_INK} width={1.3} />
          <text x={108} y={41} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v (一定)
          </text>
        </g>
      );

    case "work-ke":
      return (
        <g>
          <line x1={26} y1={98} x2={234} y2={98} stroke={Q_INK} strokeWidth={1.2} />
          <rect x={44} y={68} width={30} height={30} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={59} y={86} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={44} y1={52} x2={78} y2={52} color={Q_ACCENT} width={1.3} />
          <text x={61} y={45} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="0" />
          </text>
          <rect
            x={168}
            y={68}
            width={30}
            height={30}
            rx={2}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.1}
            strokeDasharray="3,2.5"
          />
          <text x={183} y={86} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            m
          </text>
          <QArrow x1={168} y1={52} x2={218} y2={52} color={Q_ACCENT} width={1.5} />
          <text x={194} y={45} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <polyline points="82,78 82,83 160,83 160,78" fill="none" stroke={Q_INK} strokeWidth={1.1} />
          <text x={121} y={76} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            仕事 W
          </text>
        </g>
      );

    case "energy-track":
      return (
        <g>
          <path
            d="M 28 36 C 68 36, 74 108, 120 108 C 158 108, 174 58, 228 58"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.8}
          />
          <line x1={28} y1={108} x2={228} y2={108} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <circle cx={47} cy={35} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={47} y={24} fontSize={8} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <circle
            cx={197.5}
            cy={57.5}
            r={6}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.2}
            strokeDasharray="2.5,2"
          />
          <text x={197.5} y={46.5} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            B
          </text>
          <text x={120} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            なめらかな軌道 (空気抵抗なし)
          </text>
        </g>
      );

    case "friction-incline-loss":
      return (
        <g>
          <path d="M 30 34 Q 68 102 108 102 L 154 102" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <line x1={154} y1={102} x2={232} y2={102} stroke={Q_INK} strokeWidth={1.8} />
          <rect x={154} y={102} width={78} height={8} fill={Q_ACCENT_FILL} />
          <QHatchWall x1={154} y1={102} x2={232} y2={102} count={9} dx={-3} dy={5} />
          <circle cx={42.7} cy={44.6} r={5.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={116} y1={90} x2={146} y2={90} color={Q_ACCENT} width={1.3} />
          <text x={131} y={84} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <text x={193} y={123} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            あらい面 (W<Sub c="非" />)
          </text>
        </g>
      );

    // -----------------------------------------------------------------------
    // 力学：剛体・運動量・円運動・単振動・万有引力 (ma-*)
    // -----------------------------------------------------------------------
    case "torque-lever":
      return (
        <g>
          {/* Rod from O to P — no perpendicular lever arm spoiler */}
          <line x1={52} y1={86} x2={174} y2={86} stroke={Q_INK} strokeWidth={3.2} strokeLinecap="round" />
          <line x1={174} y1={86} x2={216} y2={86} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <circle cx={52} cy={86} r={5.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.4} />
          <circle cx={52} cy={86} r={1.8} fill={Q_INK} />
          <text x={52} y={74} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            O
          </text>
          <DimH x1={52} x2={174} y={102} label="l" labelDy={11} />
          <QArrow x1={174} y1={86} x2={212} y2={38} color={Q_ACCENT} width={1.6} />
          <path d="M 200 86 A 26 26 0 0 0 190.2 65.7" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={205} y={76} fontSize={8.5} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <text x={196} y={42} fontSize={9} fill={Q_ACCENT} textAnchor="end">
            F
          </text>
          <circle cx={174} cy={86} r={2.3} fill={Q_ACCENT} />
        </g>
      );

    case "rigid-beam":
      return (
        <g>
          <rect x={44} y={66} width={172} height={10} rx={1.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={68} y1={43} x2={68} y2={65} color={Q_ACCENT} width={1.4} />
          <text x={68} y={37} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            F<Sub c="1" />
          </text>
          <QArrow x1={126} y1={119} x2={126} y2={77} color={Q_INK} width={1.4} />
          <text x={126} y={130} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            F<Sub c="2" />
          </text>
          <QArrow x1={190} y1={45} x2={190} y2={65} color={Q_ACCENT} width={1.4} />
          <text x={190} y={39} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            F<Sub c="3" />
          </text>
          <text x={158} y={58} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            剛体
          </text>
        </g>
      );

    case "com-v1":
      return (
        <g>
          <QArrow x1={28} y1={84} x2={236} y2={84} color={Q_AXIS} width={1.2} head={4.8} />
          <text x={236} y={96} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            x [m]
          </text>
          <line x1={56} y1={80} x2={56} y2={88} stroke={Q_INK} strokeWidth={1.1} />
          <line x1={196} y1={80} x2={196} y2={88} stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={56} cy={84} r={7.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={196} cy={84} r={12.5} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <text x={56} y={62} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            1.0 kg
          </text>
          <text x={196} y={58} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            3.0 kg
          </text>
          <text x={56} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            0
          </text>
          <text x={196} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            4.0
          </text>
        </g>
      );

    case "com-v2":
      return (
        <g>
          <QArrow x1={28} y1={84} x2={236} y2={84} color={Q_AXIS} width={1.2} head={4.8} />
          <text x={236} y={96} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            x [m]
          </text>
          <line x1={56} y1={80} x2={56} y2={88} stroke={Q_INK} strokeWidth={1.1} />
          <line x1={196} y1={80} x2={196} y2={88} stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={56} cy={84} r={12.5} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <circle cx={196} cy={84} r={7.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={56} y={58} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            3.0 kg
          </text>
          <text x={196} y={62} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            1.0 kg
          </text>
          <text x={56} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            0
          </text>
          <text x={196} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            6.0
          </text>
        </g>
      );

    case "com-v3":
      return (
        <g>
          <QArrow x1={28} y1={84} x2={236} y2={84} color={Q_AXIS} width={1.2} head={4.8} />
          <text x={236} y={96} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            x [m]
          </text>
          <line x1={56} y1={80} x2={56} y2={88} stroke={Q_INK} strokeWidth={1.1} />
          <line x1={196} y1={80} x2={196} y2={88} stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={56} cy={84} r={10.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={196} cy={84} r={12.5} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <text x={56} y={60} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            2.0 kg
          </text>
          <text x={196} y={58} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            3.0 kg
          </text>
          <text x={56} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            0
          </text>
          <text x={196} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            10
          </text>
        </g>
      );

    case "impulse-block":
      return (
        <g>
          <line x1={28} y1={98} x2={232} y2={98} stroke={Q_AXIS} strokeWidth={1} />
          <circle cx={106} cy={82} r={16} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={106} y={85} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={122} y1={82} x2={188} y2={82} color={Q_ACCENT} width={1.7} />
          <text x={156} y={74} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            F
          </text>
          <text x={156} y={93} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            時間 Δt の間
          </text>
        </g>
      );

    case "momentum-impulse":
      return (
        <g>
          <line x1={24} y1={96} x2={236} y2={96} stroke={Q_AXIS} strokeWidth={1} />
          <circle cx={50} cy={83} r={13} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={50} y={86} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={38} y1={52} x2={72} y2={52} color={Q_ACCENT} width={1.3} />
          <text x={55} y={45} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="0" />
          </text>

          <QArrow x1={96} y1={83} x2={152} y2={83} color={Q_INK} width={1.5} />
          <text x={124} y={75} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            F (Δt)
          </text>

          <circle cx={192} cy={83} r={13} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={192} y={86} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={180} y1={52} x2={228} y2={52} color={Q_ACCENT} width={1.5} />
          <text x={204} y={45} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
        </g>
      );

    case "ft-triangle":
      return (
        <g>
          <QAxes ox={46} oy={112} xEnd={228} yEnd={18} xLabel="t" yLabel="F" />
          <polygon points="46,112 110,34 174,112" fill="none" stroke={Q_INK} strokeWidth={1.5} />
          <line x1={46} y1={34} x2={110} y2={34} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <line x1={110} y1={34} x2={110} y2={112} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <text x={40} y={37} fontSize={8.5} fill={Q_INK} textAnchor="end">
            F<Sub c="0" />
          </text>
          <text x={42} y={124} fontSize={8} fill={Q_MUTED} textAnchor="end">
            0
          </text>
          <text x={174} y={124} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            Δt
          </text>
        </g>
      );

    case "collision-1d":
      return (
        <g>
          <text x={22} y={45} fontSize={8} fill={Q_MUTED} textAnchor="start">
            衝突前
          </text>
          <line x1={58} y1={54} x2={232} y2={54} stroke={Q_AXIS} strokeWidth={0.9} />
          <circle cx={88} cy={41} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={88} y={44} fontSize={8} fill={Q_INK} textAnchor="middle">
            m<Sub c="1" />
          </text>
          <QArrow x1={100} y1={41} x2={132} y2={41} color={Q_ACCENT} width={1.4} />
          <text x={116} y={34} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="1" />
          </text>
          <circle cx={168} cy={41} r={12} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={168} y={44} fontSize={8} fill={Q_INK} textAnchor="middle">
            m<Sub c="2" />
          </text>
          <QArrow x1={180} y1={41} x2={196} y2={41} color={Q_INK} width={1.3} />
          <text x={188} y={34} fontSize={8} fill={Q_INK} textAnchor="middle">
            v<Sub c="2" />
          </text>

          <text x={22} y={100} fontSize={8} fill={Q_MUTED} textAnchor="start">
            衝突後
          </text>
          <line x1={58} y1={109} x2={232} y2={109} stroke={Q_AXIS} strokeWidth={0.9} />
          <circle cx={88} cy={96} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={88} y={99} fontSize={8} fill={Q_INK} textAnchor="middle">
            m<Sub c="1" />
          </text>
          <QArrow x1={100} y1={96} x2={120} y2={96} color={Q_ACCENT} width={1.3} />
          <text x={110} y={89} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="1" />&apos;
          </text>
          <circle cx={168} cy={96} r={12} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={168} y={99} fontSize={8} fill={Q_INK} textAnchor="middle">
            m<Sub c="2" />
          </text>
          <QArrow x1={180} y1={96} x2={208} y2={96} color={Q_INK} width={1.4} />
          <text x={194} y={89} fontSize={8} fill={Q_INK} textAnchor="middle">
            v<Sub c="2" />&apos;
          </text>
        </g>
      );

    case "bounce-floor":
      return (
        <g>
          <QHatchWall x1={32} y1={114} x2={228} y2={114} count={17} dx={-4} dy={5} />
          <line x1={100} y1={28} x2={100} y2={109} stroke={Q_MUTED} strokeWidth={1.1} strokeDasharray="3,2.5" />
          <line x1={150} y1={109} x2={150} y2={84} stroke={Q_ACCENT} strokeWidth={1.2} strokeDasharray="3,2.5" />
          <circle cx={100} cy={28} r={5.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={150} cy={84} r={5.5} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={62} y1={28} x2={94.5} y2={28} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={62} y1={109} x2={100} y2={109} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <DimV x={68} y1={28} y2={109} label="h" side="left" />
          <line x1={155.5} y1={84} x2={192} y2={84} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={150} y1={109} x2={192} y2={109} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <DimV x={186} y1={84} y2={109} label="h'" side="right" />
        </g>
      );

    case "collision-inelastic":
      return (
        <g>
          <text x={22} y={45} fontSize={8} fill={Q_MUTED} textAnchor="start">
            衝突前
          </text>
          <line x1={58} y1={54} x2={232} y2={54} stroke={Q_AXIS} strokeWidth={0.9} />
          <circle cx={90} cy={41} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={90} y={44} fontSize={8} fill={Q_INK} textAnchor="middle">
            m<Sub c="1" />
          </text>
          <QArrow x1={102} y1={41} x2={134} y2={41} color={Q_ACCENT} width={1.4} />
          <text x={118} y={34} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="1" />
          </text>
          <circle cx={170} cy={41} r={12} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={170} y={44} fontSize={8} fill={Q_INK} textAnchor="middle">
            m<Sub c="2" />
          </text>
          <QArrow x1={182} y1={41} x2={198} y2={41} color={Q_INK} width={1.3} />
          <text x={190} y={34} fontSize={8} fill={Q_INK} textAnchor="middle">
            v<Sub c="2" />
          </text>

          <text x={22} y={100} fontSize={8} fill={Q_MUTED} textAnchor="start">
            一体化
          </text>
          <line x1={58} y1={109} x2={232} y2={109} stroke={Q_AXIS} strokeWidth={0.9} />
          <circle cx={126} cy={96} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={150} cy={96} r={12} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={126} y={99} fontSize={7.8} fill={Q_INK} textAnchor="middle">
            m<Sub c="1" />
          </text>
          <text x={150} y={99} fontSize={7.8} fill={Q_INK} textAnchor="middle">
            m<Sub c="2" />
          </text>
          <QArrow x1={162} y1={96} x2={186} y2={96} color={Q_ACCENT} width={1.4} />
          <text x={174} y={89} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
            V
          </text>
        </g>
      );

    case "circular-motion":
      return (
        <g>
          <circle cx={124} cy={70} r={44} fill="none" stroke={Q_AXIS} strokeWidth={1.2} strokeDasharray="3.5,2.5" />
          <circle cx={124} cy={70} r={2.2} fill={Q_INK} />
          <text x={115} y={81} fontSize={8.5} fill={Q_INK} textAnchor="end">
            O
          </text>
          <line x1={124} y1={70} x2={168} y2={70} stroke={Q_INK} strokeWidth={1.2} />
          <text x={146} y={81} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <path d="M 140.3 62.4 A 18 18 0 0 0 127.7 52.4" fill="none" stroke={Q_MUTED} strokeWidth={1} />
          <polygon points="127.7,52.4 132.0,51.5 131.3,55.0" fill={Q_MUTED} />
          <text x={143} y={53} fontSize={8.5} fill={Q_MUTED} textAnchor="start">
            ω
          </text>
          <circle cx={168} cy={70} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={179} y={73} fontSize={8.5} fill={Q_INK} textAnchor="start">
            m
          </text>
          <QArrow x1={168} y1={64} x2={168} y2={30} color={Q_ACCENT} width={1.5} />
          <text x={175} y={42} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            v
          </text>
        </g>
      );

    case "circular-accel":
      return (
        <g>
          <circle cx={124} cy={70} r={44} fill="none" stroke={Q_AXIS} strokeWidth={1.2} strokeDasharray="3.5,2.5" />
          <circle cx={124} cy={70} r={2.2} fill={Q_INK} />
          <text x={115} y={81} fontSize={8.5} fill={Q_INK} textAnchor="end">
            O
          </text>
          <line x1={124} y1={70} x2={168} y2={70} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <text x={146} y={83} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            r
          </text>
          <path d="M 122.4 52.1 A 18 18 0 0 0 107.7 62.4" fill="none" stroke={Q_MUTED} strokeWidth={1} />
          <polygon points="107.7,62.4 107.8,58.0 111.0,59.5" fill={Q_MUTED} />
          <text x={106} y={52} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            ω
          </text>
          <QArrow x1={162} y1={70} x2={132} y2={70} color={Q_INK} width={1.4} />
          <text x={146} y={63} fontSize={8} fill={Q_INK} textAnchor="middle">
            向心向き
          </text>
          <circle cx={168} cy={70} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={179} y={73} fontSize={8.5} fill={Q_INK} textAnchor="start">
            m
          </text>
          <QArrow x1={168} y1={64} x2={168} y2={30} color={Q_ACCENT} width={1.5} />
          <text x={175} y={42} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            v
          </text>
        </g>
      );

    case "centrifugal-frame":
      return (
        <g>
          <ellipse cx={130} cy={78} rx={78} ry={34} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={130} y1={24} x2={130} y2={78} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3,2" />
          <path d="M 116 32 C 116 39, 144 39, 144 32" fill="none" stroke={Q_ACCENT} strokeWidth={1.3} />
          <QArrow x1={141} y1={35} x2={145} y2={31} color={Q_ACCENT} width={1.2} head={4} />
          <text x={150} y={35} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            ω
          </text>
          <circle cx={130} cy={78} r={2.2} fill={Q_INK} />
          <line x1={130} y1={78} x2={182} y2={78} stroke={Q_INK} strokeWidth={1.1} />
          <text x={156} y={72} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <circle cx={182} cy={78} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={182} y={96} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>
          {/* Observer sitting on rotating frame — NO centrifugal arrow spoiler */}
          <circle cx={88} cy={70} r={4} fill="none" stroke={Q_MUTED} strokeWidth={1.1} />
          <line x1={88} y1={74} x2={88} y2={86} stroke={Q_MUTED} strokeWidth={1.1} />
          <text x={88} y={98} fontSize={7.5} fill={Q_MUTED} textAnchor="middle">
            回転座標系
          </text>
        </g>
      );

    case "conical-pendulum":
      return (
        <g>
          <QHatchWall x1={96} y1={22} x2={164} y2={22} count={7} dx={3} dy={-4} />
          <line x1={130} y1={22} x2={130} y2={98} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <ellipse cx={130} cy={98} rx={48} ry={14} fill="none" stroke={Q_MUTED} strokeWidth={1.1} strokeDasharray="3.5,2.5" />
          <line x1={130} y1={22} x2={176} y2={95} stroke={Q_INK} strokeWidth={1.4} />
          <path d="M 130 46 A 24 24 0 0 0 142.8 42.3" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={140} y={53} fontSize={8.5} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <text x={161} y={58} fontSize={8.5} fill={Q_INK} textAnchor="start">
            l
          </text>
          <circle cx={176} cy={95} r={6} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={188} y={98} fontSize={8.5} fill={Q_INK} textAnchor="start">
            m
          </text>
          <QArrow x1={212} y1={42} x2={212} y2={76} color={Q_INK} width={1.2} />
          <text x={220} y={62} fontSize={9} fill={Q_INK} textAnchor="start">
            g
          </text>
        </g>
      );

    case "vertical-circle":
      return (
        <g>
          <circle cx={126} cy={72} r={44} fill="none" stroke={Q_AXIS} strokeWidth={1.2} strokeDasharray="3.5,2.5" />
          <circle cx={126} cy={72} r={2.2} fill={Q_INK} />
          <text x={117} y={76} fontSize={8.5} fill={Q_INK} textAnchor="end">
            O
          </text>
          <line x1={126} y1={72} x2={126} y2={28} stroke={Q_INK} strokeWidth={1.3} />
          <text x={134} y={54} fontSize={8.5} fill={Q_INK} textAnchor="start">
            r
          </text>
          <circle cx={126} cy={28} r={5.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={108} y={24} fontSize={8} fill={Q_MUTED} textAnchor="end">
            最高点
          </text>
          <QArrow x1={132} y1={28} x2={166} y2={28} color={Q_ACCENT} width={1.5} />
          <text x={152} y={21} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <QArrow x1={206} y1={46} x2={206} y2={84} color={Q_INK} width={1.2} />
          <text x={214} y={68} fontSize={9} fill={Q_INK} textAnchor="start">
            g
          </text>
        </g>
      );

    case "shm-wave":
      return (
        <g>
          <QAxes ox={42} oy={70} xEnd={232} yEnd={16} xLabel="t" yLabel="x" />
          <line x1={42} y1={34} x2={220} y2={34} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="3,2.5" />
          <line x1={42} y1={106} x2={220} y2={106} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="3,2.5" />
          <path
            d="M 42 70 C 56 22, 70 22, 84 70 C 98 118, 112 118, 126 70 C 140 22, 154 22, 168 70 C 182 118, 196 118, 210 70"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.6}
          />
          <text x={36} y={37} fontSize={8.5} fill={Q_INK} textAnchor="end">
            +A
          </text>
          <text x={36} y={109} fontSize={8.5} fill={Q_INK} textAnchor="end">
            −A
          </text>
          <text x={36} y={73} fontSize={8} fill={Q_MUTED} textAnchor="end">
            0
          </text>
        </g>
      );

    case "shm-start":
      return (
        <g>
          <QHatchWall x1={30} y1={38} x2={30} y2={98} count={8} dx={-5} dy={4} />
          <line x1={30} y1={98} x2={228} y2={98} stroke={Q_INK} strokeWidth={1.2} />
          <QArrow x1={206} y1={98} x2={234} y2={98} color={Q_INK} width={1.2} head={4.5} />
          <text x={234} y={112} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            +x
          </text>
          <line x1={126} y1={42} x2={126} y2={66} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <line x1={126} y1={98} x2={126} y2={106} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <QSpring x1={30} y1={82} x2={112} y2={82} coils={6} amp={5.5} />
          <rect x={112} y={66} width={28} height={32} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={126} y={85} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={140} y1={82} x2={192} y2={82} color={Q_ACCENT} width={1.5} />
          <text x={166} y={74} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v &gt; 0
          </text>
          <text x={126} y={36} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            t = 0
          </text>
          <text x={126} y={118} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            x = 0
          </text>
        </g>
      );

    case "shm-restoring":
      return (
        <g>
          <QHatchWall x1={30} y1={38} x2={30} y2={98} count={8} dx={-5} dy={4} />
          <line x1={30} y1={98} x2={232} y2={98} stroke={Q_INK} strokeWidth={1.2} />
          <QSpring x1={30} y1={82} x2={152} y2={82} coils={7} amp={5.5} />
          <rect x={152} y={66} width={28} height={32} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={166} y={85} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <text x={90} y={65} fontSize={9} fill={Q_INK} textAnchor="middle">
            K
          </text>
          <line x1={126} y1={42} x2={126} y2={106} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <text x={126} y={118} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            0
          </text>
          <QArrow x1={126} y1={48} x2={166} y2={48} color={Q_ACCENT} width={1.2} />
          <text x={146} y={42} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            x
          </text>
          <QArrow x1={152} y1={82} x2={116} y2={82} color={Q_INK} width={1.4} />
          <text x={134} y={74} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            F = −Kx
          </text>
        </g>
      );

    case "shm-horizontal":
      return (
        <g>
          <QHatchWall x1={30} y1={38} x2={30} y2={98} count={8} dx={-5} dy={4} />
          <line x1={30} y1={98} x2={232} y2={98} stroke={Q_INK} strokeWidth={1.2} />
          <QSpring x1={30} y1={82} x2={152} y2={82} coils={7} amp={5.5} />
          <rect x={152} y={66} width={28} height={32} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={166} y={85} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <text x={90} y={65} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            k
          </text>
          <line x1={126} y1={42} x2={126} y2={106} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <line x1={70} y1={100} x2={70} y2={106} stroke={Q_MUTED} strokeWidth={0.9} />
          <line x1={182} y1={100} x2={182} y2={106} stroke={Q_MUTED} strokeWidth={0.9} />
          <text x={70} y={118} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            −A
          </text>
          <text x={126} y={118} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            0
          </text>
          <text x={182} y={118} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            +A
          </text>
          <QArrow x1={126} y1={48} x2={166} y2={48} color={Q_ACCENT} width={1.2} />
          <text x={146} y={42} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            x
          </text>
        </g>
      );

    case "shm-vertical":
      return (
        <g>
          <QHatchWall x1={96} y1={20} x2={156} y2={20} count={6} dx={3} dy={-4} />
          <QSpring x1={126} y1={20} x2={126} y2={78} coils={6} amp={6} />
          <text x={112} y={52} fontSize={8.5} fill={Q_INK} textAnchor="end">
            k
          </text>
          <rect x={112} y={78} width={28} height={26} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={126} y={94} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <line x1={144} y1={62} x2={182} y2={62} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <text x={186} y={65} fontSize={7.8} fill={Q_MUTED} textAnchor="start">
            自然長
          </text>
          <line x1={144} y1={91} x2={182} y2={91} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <text x={186} y={94} fontSize={7.8} fill={Q_MUTED} textAnchor="start">
            振動中心
          </text>
          <QArrow x1={62} y1={46} x2={62} y2={84} color={Q_INK} width={1.2} />
          <text x={54} y={68} fontSize={9} fill={Q_INK} textAnchor="end">
            g
          </text>
        </g>
      );

    case "simple-pendulum":
      return (
        <g>
          <QHatchWall x1={96} y1={20} x2={164} y2={20} count={7} dx={3} dy={-4} />
          <line x1={130} y1={20} x2={130} y2={106} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <path d="M 96 96 A 84 84 0 0 0 164 96" fill="none" stroke={Q_MUTED} strokeWidth={1} strokeDasharray="3,2.5" />
          <line x1={130} y1={20} x2={162} y2={98} stroke={Q_INK} strokeWidth={1.4} />
          <path d="M 130 46 A 26 26 0 0 0 140 44" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={133} y={57} fontSize={8.5} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <text x={152} y={60} fontSize={8.5} fill={Q_INK} textAnchor="start">
            l
          </text>
          <circle cx={162} cy={98} r={6.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={174} y={101} fontSize={8.5} fill={Q_INK} textAnchor="start">
            m
          </text>
          <QArrow x1={68} y1={46} x2={68} y2={84} color={Q_INK} width={1.2} />
          <text x={60} y={68} fontSize={9} fill={Q_INK} textAnchor="end">
            g
          </text>
        </g>
      );

    case "gravitation-two":
      return (
        <g>
          <line x1={76} y1={66} x2={192} y2={66} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <circle cx={76} cy={66} r={22} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <text x={76} y={70} fontSize={10} fill={Q_INK} textAnchor="middle">
            M
          </text>
          <circle cx={192} cy={66} r={9} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={192} y={69} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>
          <DimH x1={76} x2={192} y={102} label="r" labelDy={11} />
        </g>
      );

    case "earth-surface":
      return (
        <g>
          <circle cx={116} cy={74} r={42} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <circle cx={116} cy={74} r={2} fill={Q_INK} />
          <line x1={116} y1={74} x2={145.7} y2={44.3} stroke={Q_INK} strokeWidth={1.1} />
          <text x={135} y={66} fontSize={8.5} fill={Q_INK} textAnchor="start">
            R
          </text>
          <text x={108} y={92} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            地球 M
          </text>
          <circle cx={116} cy={28} r={4} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={126} y={28} fontSize={8.5} fill={Q_INK} textAnchor="start">
            m
          </text>
        </g>
      );

    case "orbit-surface":
      return (
        <g>
          <circle cx={126} cy={74} r={34} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={126} cy={74} r={40} fill="none" stroke={Q_AXIS} strokeWidth={1.1} strokeDasharray="3.5,2.5" />
          <line x1={126} y1={74} x2={160} y2={74} stroke={Q_INK} strokeWidth={1.1} />
          <text x={142} y={85} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <circle cx={126} cy={34} r={4} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <QArrow x1={130} y1={34} x2={176} y2={34} color={Q_ACCENT} width={1.5} />
          <text x={156} y={27} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="1" />
          </text>
          <text x={116} y={88} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            地球
          </text>
        </g>
      );

    case "escape-vel":
      return (
        <g>
          <circle cx={78} cy={80} r={30} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={78} y={70} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            地球
          </text>
          <line x1={78} y1={80} x2={78} y2={110} stroke={Q_INK} strokeWidth={1} />
          <text x={85} y={100} fontSize={8} fill={Q_INK} textAnchor="start">
            R
          </text>
          <path d="M 78 47 Q 130 28 212 22" fill="none" stroke={Q_MUTED} strokeWidth={1.2} strokeDasharray="3.5,2.5" />
          <circle cx={78} cy={47} r={3.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <QArrow x1={81.5} y1={45.7} x2={118} y2={32.4} color={Q_ACCENT} width={1.5} />
          <text x={102} y={29} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v<Sub c="2" />
          </text>
          <text x={222} y={25} fontSize={9.5} fill={Q_INK} textAnchor="start">
            ∞
          </text>
        </g>
      );

    case "kepler-area":
      return (
        <g>
          <ellipse cx={132} cy={70} rx={78} ry={48} fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={70.5} cy={70} r={6.5} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.3} />
          <text x={70.5} y={88} fontSize={8} fill={Q_INK} textAnchor="middle">
            太陽
          </text>
          <line x1={70.5} y1={70} x2={196.4} y2={42.9} stroke={Q_INK} strokeWidth={1.1} />
          <line x1={196.4} y1={42.9} x2={224} y2={37} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <text x={136} y={50} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <QArrow x1={196.4} y1={42.9} x2={222} y2={66} color={Q_ACCENT} width={1.5} />
          <path d="M 215 39 A 19 19 0 0 1 210.5 55.6" fill="none" stroke={Q_INK} strokeWidth={0.9} />
          <text x={221} y={51} fontSize={8.5} fill={Q_INK} textAnchor="start">
            θ
          </text>
          <text x={218} y={76} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <circle cx={196.4} cy={42.9} r={4} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
        </g>
      );

    case "kepler-semimajor":
      return (
        <g>
          <ellipse cx={132} cy={66} rx={78} ry={44} fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <line x1={54} y1={66} x2={210} y2={66} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <circle cx={132} cy={66} r={2} fill={Q_MUTED} />
          <circle cx={68} cy={66} r={6} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.3} />
          <text x={86} y={82} fontSize={7.8} fill={Q_INK} textAnchor="middle">
            中心天体
          </text>
          <circle cx={172} cy={28.2} r={4} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <QArrow x1={176} y1={29.6} x2={194} y2={35.7} color={Q_ACCENT} width={1.3} head={4.5} />
          <text x={198} y={28} fontSize={8} fill={Q_MUTED} textAnchor="start">
            周期 T
          </text>
          <line x1={132} y1={66} x2={132} y2={116} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={210} y1={66} x2={210} y2={116} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <DimH x1={132} x2={210} y={116} label="a (半長軸)" labelDy={11} />
        </g>
      );

    case "inertial-frame":
      return (
        <g>
          <line x1={22} y1={108} x2={238} y2={108} stroke={Q_AXIS} strokeWidth={1.1} />
          <rect x={68} y={32} width={120} height={68} rx={3} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <circle cx={90} cy={104} r={4} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={166} cy={104} r={4} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <rect x={128} y={76} width={22} height={22} rx={1.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={139} y={90} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>
          {/* Observer inside — NO inertial force arrow spoiler */}
          <circle cx={94} cy={68} r={4.5} fill="none" stroke={Q_MUTED} strokeWidth={1.1} />
          <line x1={94} y1={72.5} x2={94} y2={88} stroke={Q_MUTED} strokeWidth={1.1} />
          <line x1={94} y1={88} x2={89} y2={98} stroke={Q_MUTED} strokeWidth={1.1} />
          <line x1={94} y1={88} x2={99} y2={98} stroke={Q_MUTED} strokeWidth={1.1} />
          <QArrow x1={194} y1={66} x2={234} y2={66} color={Q_ACCENT} width={1.6} />
          <text x={214} y={58} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            a
          </text>
        </g>
      );

    // -----------------------------------------------------------------------
    // 熱力学 (th-*)
    // -----------------------------------------------------------------------
    case "heat-block":
      return (
        <g>
          <rect x={92} y={42} width={76} height={46} rx={3} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={130} y={62} fontSize={9} fill={Q_INK} textAnchor="middle">
            m, c
          </text>
          <text x={130} y={76} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            温度変化 ΔT
          </text>
          <QArrow x1={130} y1={122} x2={130} y2={92} color={Q_ACCENT} width={1.6} />
          <text x={140} y={114} fontSize={9} fill={Q_ACCENT} textAnchor="start">
            熱量 Q
          </text>
        </g>
      );

    case "calorimetry-mix":
      return (
        <g>
          <rect x={34} y={24} width={66} height={34} rx={2} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={67} y={39} fontSize={8} fill={Q_INK} textAnchor="middle">
            高温の水
          </text>
          <text x={67} y={51} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            T<Sub c="1" />, m<Sub c="1" />
          </text>
          <rect x={160} y={24} width={66} height={34} rx={2} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={193} y={39} fontSize={8} fill={Q_INK} textAnchor="middle">
            低温の水
          </text>
          <text x={193} y={51} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            T<Sub c="2" />, m<Sub c="2" />
          </text>
          <QArrow x1={78} y1={58} x2={106} y2={82} color={Q_MUTED} width={1.2} />
          <QArrow x1={182} y1={58} x2={154} y2={82} color={Q_MUTED} width={1.2} />
          <rect x={92} y={84} width={76} height={36} rx={3} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.6} />
          <text x={130} y={100} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            熱平衡
          </text>
          <text x={130} y={113} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            t = ?
          </text>
        </g>
      );

    case "piston-isotherm":
      return (
        <g>
          <rect x={54} y={40} width={100} height={62} fill={Q_FILL} />
          <polyline points="202,40 54,40 54,102 202,102" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <rect x={154} y={40} width={10} height={62} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={164} y1={71} x2={212} y2={71} stroke={Q_INK} strokeWidth={1.8} />
          <circle cx={76} cy={58} r={1.8} fill={Q_ACCENT} />
          <circle cx={98} cy={86} r={1.8} fill={Q_ACCENT} />
          <circle cx={128} cy={54} r={1.8} fill={Q_ACCENT} />
          <circle cx={140} cy={82} r={1.8} fill={Q_ACCENT} />
          <circle cx={88} cy={70} r={1.8} fill={Q_ACCENT} />
          <circle cx={118} cy={74} r={1.8} fill={Q_ACCENT} />
          <text x={104} y={29} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            T = 一定
          </text>
          <text x={104} y={120} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            P, V
          </text>
        </g>
      );

    case "pv-isotherm":
      return (
        <g>
          <QAxes ox={46} oy={114} xEnd={228} yEnd={18} xLabel="V" yLabel="P" />
          <path
            d="M 74 28 C 82 64, 114 88, 206 99"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.6}
          />
          <circle cx={90} cy={58} r={2.5} fill={Q_ACCENT} />
          <circle cx={166} cy={92.7} r={2.5} fill={Q_ACCENT} />
          <line x1={90} y1={58} x2={90} y2={114} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2.5,2" />
          <line x1={46} y1={58} x2={90} y2={58} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2.5,2" />
          <line x1={166} y1={92.7} x2={166} y2={114} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2.5,2" />
          <line x1={46} y1={92.7} x2={166} y2={92.7} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2.5,2" />
          <text x={41} y={61} fontSize={8} fill={Q_INK} textAnchor="end">
            P<Sub c="1" />
          </text>
          <text x={41} y={95.7} fontSize={8} fill={Q_INK} textAnchor="end">
            P<Sub c="2" />
          </text>
          <text x={90} y={125} fontSize={8} fill={Q_INK} textAnchor="middle">
            V<Sub c="1" />
          </text>
          <text x={166} y={125} fontSize={8} fill={Q_INK} textAnchor="middle">
            V<Sub c="2" />
          </text>
          <text x={156} y={54} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            T = 一定
          </text>
        </g>
      );

    case "piston-isobaric":
      return (
        <g>
          <rect x={54} y={40} width={110} height={62} fill={Q_FILL} />
          <polyline points="202,40 54,40 54,102 202,102" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <rect x={164} y={40} width={10} height={62} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={174} y1={71} x2={212} y2={71} stroke={Q_INK} strokeWidth={1.8} />
          <circle cx={78} cy={58} r={1.8} fill={Q_ACCENT} />
          <circle cx={102} cy={86} r={1.8} fill={Q_ACCENT} />
          <circle cx={136} cy={54} r={1.8} fill={Q_ACCENT} />
          <circle cx={148} cy={82} r={1.8} fill={Q_ACCENT} />
          <circle cx={92} cy={70} r={1.8} fill={Q_ACCENT} />
          <circle cx={124} cy={74} r={1.8} fill={Q_ACCENT} />
          <text x={109} y={29} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            P = 一定
          </text>
          <text x={109} y={120} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            V, T
          </text>
        </g>
      );

    case "piston-gas":
      return (
        <g>
          <rect x={54} y={40} width={110} height={62} fill={Q_FILL} />
          <polyline points="202,40 54,40 54,102 202,102" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <rect x={164} y={40} width={10} height={62} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <circle cx={78} cy={58} r={1.8} fill={Q_ACCENT} />
          <circle cx={102} cy={86} r={1.8} fill={Q_ACCENT} />
          <circle cx={136} cy={54} r={1.8} fill={Q_ACCENT} />
          <circle cx={148} cy={82} r={1.8} fill={Q_ACCENT} />
          <circle cx={92} cy={70} r={1.8} fill={Q_ACCENT} />
          <circle cx={124} cy={74} r={1.8} fill={Q_ACCENT} />
          <text x={109} y={120} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            P, V, T, n
          </text>
          <text x={198} y={74} fontSize={7.8} fill={Q_MUTED} textAnchor="start">
            ピストン
          </text>
        </g>
      );

    case "kinetic-box":
      return (
        <g>
          {/* Back edges */}
          <line x1={115} y1={22} x2={185} y2={22} stroke={Q_MUTED} strokeWidth={1} />
          <line x1={185} y1={22} x2={185} y2={92} stroke={Q_MUTED} strokeWidth={1} />
          <line x1={115} y1={22} x2={115} y2={92} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <line x1={115} y1={92} x2={185} y2={92} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          <line x1={85} y1={114} x2={115} y2={92} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3,2.5" />
          {/* Right wall tint */}
          <polygon points="155,44 185,22 185,92 155,114" fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          {/* Front face (70x70 square) */}
          <rect x={85} y={44} width={70} height={70} fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <line x1={85} y1={44} x2={115} y2={22} stroke={Q_INK} strokeWidth={1.2} />
          <line x1={155} y1={44} x2={185} y2={22} stroke={Q_INK} strokeWidth={1.2} />
          <line x1={155} y1={114} x2={185} y2={92} stroke={Q_INK} strokeWidth={1.2} />
          {/* Molecules */}
          <circle cx={108} cy={70} r={2.5} fill={Q_ACCENT} />
          <QArrow x1={110} y1={70} x2={132} y2={62} color={Q_ACCENT} width={1.1} head={3.6} />
          <circle cx={134} cy={92} r={2.5} fill={Q_ACCENT} />
          <QArrow x1={136} y1={92} x2={151} y2={84} color={Q_ACCENT} width={1.1} head={3.6} />
          <circle cx={116} cy={52} r={2.5} fill={Q_INK} />
          <QArrow x1={114} y1={52} x2={98} y2={60} color={Q_INK} width={1} head={3.4} />
          <text x={120} y={128} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            体積 V（分子 N 個）
          </text>
        </g>
      );

    case "pv-isochoric":
      return (
        <g>
          <QAxes ox={46} oy={114} xEnd={228} yEnd={18} xLabel="V" yLabel="P" />
          <QArrow x1={124} y1={92} x2={124} y2={36} color={Q_ACCENT} width={1.7} />
          <line x1={124} y1={92} x2={124} y2={114} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <circle cx={124} cy={92} r={2.6} fill={Q_INK} />
          <text x={124} y={125} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            V (一定)
          </text>
          <text x={134} y={66} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            定積変化
          </text>
        </g>
      );

    case "pv-isobaric":
      return (
        <g>
          <QAxes ox={46} oy={114} xEnd={228} yEnd={18} xLabel="V" yLabel="P" />
          <line x1={46} y1={56} x2={84} y2={56} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <QArrow x1={84} y1={56} x2={176} y2={56} color={Q_ACCENT} width={1.7} />
          <line x1={84} y1={56} x2={84} y2={114} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <line x1={176} y1={56} x2={176} y2={114} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2.5,2" />
          <circle cx={84} cy={56} r={2.6} fill={Q_INK} />
          <text x={40} y={59} fontSize={8.5} fill={Q_INK} textAnchor="end">
            P
          </text>
          <DimH x1={84} x2={176} y={98} label="ΔV" labelDy={11} />
          <text x={130} y={46} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            定圧変化
          </text>
        </g>
      );

    case "first-law-in":
      return (
        <g>
          <rect x={68} y={38} width={88} height={64} fill={Q_FILL} />
          <polyline points="204,38 68,38 68,102 204,102" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <rect x={156} y={38} width={10} height={64} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <QArrow x1={26} y1={70} x2={64} y2={70} color={Q_ACCENT} width={1.6} />
          <text x={44} y={62} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            Q
          </text>
          <QArrow x1={208} y1={70} x2={170} y2={70} color={Q_INK} width={1.6} />
          <text x={196} y={62} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            W<Sub c="され" />
          </text>
          <text x={112} y={73} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            理想気体 (ΔU)
          </text>
        </g>
      );

    case "first-law-out":
      return (
        <g>
          <rect x={68} y={38} width={88} height={64} fill={Q_FILL} />
          <polyline points="204,38 68,38 68,102 204,102" fill="none" stroke={Q_INK} strokeWidth={1.6} />
          <rect x={156} y={38} width={10} height={64} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <QArrow x1={26} y1={70} x2={64} y2={70} color={Q_ACCENT} width={1.6} />
          <text x={44} y={62} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            Q
          </text>
          <QArrow x1={170} y1={70} x2={212} y2={70} color={Q_INK} width={1.6} />
          <text x={196} y={62} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            W<Sub c="した" />
          </text>
          <text x={112} y={73} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            理想気体 (ΔU)
          </text>
        </g>
      );

    case "piston-adiabatic":
      return (
        <g>
          {/* Thick insulated double-walled open-ended cylinder */}
          <rect x={62} y={44} width={96} height={52} fill={Q_FILL} stroke="none" />
          <polygon
            points="204,36 54,36 54,104 204,104 204,96 62,96 62,44 204,44"
            fill={Q_FILL_ALT}
            stroke={Q_INK}
            strokeWidth={1.3}
            strokeLinejoin="miter"
          />
          <rect x={158} y={44} width={10} height={52} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={168} y1={70} x2={224} y2={70} stroke={Q_INK} strokeWidth={1.8} />
          <text x={110} y={73} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            理想気体
          </text>
          <text x={110} y={28} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            断熱壁 (Q = 0)
          </text>
        </g>
      );

    case "pv-adiabatic":
      return (
        <g>
          <QAxes ox={46} oy={114} xEnd={228} yEnd={18} xLabel="V" yLabel="P" />
          {/* Single curve ONLY — no isotherm steepness comparison spoiler */}
          <path
            d="M 86 36 C 102 74, 128 96, 192 105"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.7}
          />
          <circle cx={86} cy={36} r={2.4} fill={Q_ACCENT} />
          <circle cx={192} cy={105} r={2.4} fill={Q_ACCENT} />
          <text x={148} y={66} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            断熱変化 (Q = 0)
          </text>
        </g>
      );

    case "pv-cycle":
      return (
        <g>
          <QAxes ox={46} oy={114} xEnd={228} yEnd={18} xLabel="V" yLabel="P" />
          <path
            d="M 88 52 C 88 30, 178 30, 184 56 C 190 82, 166 96, 134 96 C 102 96, 88 78, 88 52 Z"
            fill={Q_ACCENT_FILL}
            stroke={Q_INK}
            strokeWidth={1.4}
          />
          {/* Clockwise direction arrowheads */}
          <QArrow x1={124} y1={36} x2={144} y2={36} color={Q_ACCENT} width={1.3} head={4.5} />
          <QArrow x1={146} y1={96} x2={126} y2={96} color={Q_ACCENT} width={1.3} head={4.5} />
          <text x={135} y={69} fontSize={10} fill={Q_INK} textAnchor="middle">
            S
          </text>
        </g>
      );

    case "heat-engine":
      return (
        <g>
          <rect x={80} y={12} width={88} height={24} rx={2} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={124} y={27} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            高温熱源
          </text>
          <QArrow x1={124} y1={36} x2={124} y2={54} color={Q_ACCENT} width={1.5} />
          <text x={134} y={48} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            Q<Sub c="吸" />
          </text>
          <circle cx={124} cy={70} r={16} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={124} y={73} fontSize={7.8} fill={Q_INK} textAnchor="middle">
            熱機関
          </text>
          <QArrow x1={140} y1={70} x2={188} y2={70} color={Q_INK} width={1.5} />
          <text x={194} y={73} fontSize={8.5} fill={Q_INK} textAnchor="start">
            W<Sub c="した" />
          </text>
          <QArrow x1={124} y1={86} x2={124} y2={106} color={Q_ACCENT} width={1.5} />
          <text x={134} y={99} fontSize={8.5} fill={Q_ACCENT} textAnchor="start">
            Q<Sub c="放" />
          </text>
          <rect x={80} y={107} width={88} height={24} rx={2} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={124} y={122} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            低温熱源
          </text>
        </g>
      );

    case "free-expansion":
      return (
        <g>
          <rect x={44} y={34} width={172} height={74} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <rect x={52} y={42} width={74} height={58} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <rect x={134} y={42} width={74} height={58} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          {/* Valve / cock */}
          <rect x={125} y={64} width={10} height={14} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={130} cy={71} r={2.5} fill={Q_ACCENT} />
          <text x={130} y={26} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            断熱容器（コック）
          </text>
          <circle cx={72} cy={58} r={1.8} fill={Q_ACCENT} />
          <circle cx={96} cy={84} r={1.8} fill={Q_ACCENT} />
          <circle cx={108} cy={56} r={1.8} fill={Q_ACCENT} />
          <circle cx={82} cy={74} r={1.8} fill={Q_ACCENT} />
          <text x={89} y={122} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            気体
          </text>
          <text x={171} y={122} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            真空
          </text>
        </g>
      );

    default:
      return null;
  }
}
