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
  QBatteryH,
  QBatteryV,
  QBCross,
  QCapH,
  QCapV,
  QInductorH,
  QResistorH,
  QResistorV,
  QSwitch,
} from "./shared";

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <tspan baselineShift="sub" fontSize="70%">
      {children}
    </tspan>
  );
}

function QAcSource({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  const s = r * 0.52;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.35} />
      <path
        d={`M ${x - s} ${y} C ${x - s * 0.5} ${y - s * 0.9}, ${x} ${y - s * 0.9}, ${x} ${y} C ${x} ${y + s * 0.9}, ${x + s * 0.5} ${y + s * 0.9}, ${x + s} ${y}`}
        fill="none"
        stroke={Q_INK}
        strokeWidth={1.2}
      />
    </g>
  );
}

function QMeter({ x, y, label, r = 10 }: { x: number; y: number; label: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
      <text x={x} y={y + 3.5} fontSize={9.5} fontWeight={600} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function QDimH({
  x1,
  x2,
  y,
  label,
  labelDy = 12,
}: {
  x1: number;
  x2: number;
  y: number;
  label: React.ReactNode;
  labelDy?: number;
}) {
  return (
    <g>
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} stroke={Q_MUTED} strokeWidth={0.9} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} stroke={Q_MUTED} strokeWidth={0.9} />
      <QArrow x1={(x1 + x2) / 2} y1={y} x2={x1} y2={y} color={Q_MUTED} width={0.9} head={4} />
      <QArrow x1={(x1 + x2) / 2} y1={y} x2={x2} y2={y} color={Q_MUTED} width={0.9} head={4} />
      <text x={(x1 + x2) / 2} y={y + labelDy} fontSize={9.5} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function QDimV({
  x,
  y1,
  y2,
  label,
  labelDx = -10,
}: {
  x: number;
  y1: number;
  y2: number;
  label: React.ReactNode;
  labelDx?: number;
}) {
  return (
    <g>
      <line x1={x - 4} y1={y1} x2={x + 4} y2={y1} stroke={Q_MUTED} strokeWidth={0.9} />
      <line x1={x - 4} y1={y2} x2={x + 4} y2={y2} stroke={Q_MUTED} strokeWidth={0.9} />
      <QArrow x1={x} y1={(y1 + y2) / 2} x2={x} y2={y1} color={Q_MUTED} width={0.9} head={4} />
      <QArrow x1={x} y1={(y1 + y2) / 2} x2={x} y2={y2} color={Q_MUTED} width={0.9} head={4} />
      <text x={x + labelDx} y={(y1 + y2) / 2 + 3.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function buildSinePath(x0: number, x1: number, y0: number, amp: number, cycles: number) {
  const steps = 64;
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const y = y0 - amp * Math.sin(t * cycles * Math.PI * 2);
    parts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return parts.join(" ");
}

export function EmQDiagrams({ variant }: { variant: string }) {
  switch (variant) {
    // -----------------------------------------------------------------------
    // Electrostatics & Capacitors (es-*)
    // -----------------------------------------------------------------------
    case "es-coulomb":
      return (
        <g>
          <line x1={79} y1={66} x2={181} y2={66} stroke={Q_AXIS} strokeWidth={1.1} strokeDasharray="3,3" />
          <circle cx={68} cy={66} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={68} y={70} fontSize={10} fill={Q_INK} textAnchor="middle">
            q<Sub>1</Sub>
          </text>
          <circle cx={192} cy={66} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={192} y={70} fontSize={10} fill={Q_INK} textAnchor="middle">
            q<Sub>2</Sub>
          </text>
          <line x1={68} y1={82} x2={68} y2={98} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={192} y1={82} x2={192} y2={98} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={68} x2={192} y={98} label="r" labelDy={13} />
        </g>
      );

    case "es-point-charge-r":
      return (
        <g>
          <line x1={82} y1={66} x2={187} y2={66} stroke={Q_AXIS} strokeWidth={1.1} strokeDasharray="3,3" />
          <circle cx={70} cy={66} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={70} y={70} fontSize={10.5} fill={Q_INK} textAnchor="middle">
            Q
          </text>
          <circle cx={190} cy={66} r={3.2} fill={Q_INK} />
          <text x={190} y={53} fontSize={10} fill={Q_INK} textAnchor="middle">
            P
          </text>
          <line x1={70} y1={82} x2={70} y2={98} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={190} y1={72} x2={190} y2={98} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={70} x2={190} y={98} label="r" labelDy={13} />
        </g>
      );

    case "es-flux-area":
      return (
        <g>
          {[40, 54, 68, 82, 96].map((y) => (
            <line key={`b-${y}`} x1={40} y1={y} x2={114} y2={y} stroke={Q_ACCENT} strokeWidth={1.2} />
          ))}
          <polygon
            points="114,34 146,24 146,100 114,110"
            fill={Q_ACCENT_FILL}
            stroke={Q_ACCENT}
            strokeWidth={1.5}
          />
          {[40, 54, 68, 82, 96].map((y) => (
            <QArrow key={`f-${y}`} x1={146} y1={y} x2={216} y2={y} color={Q_ACCENT} width={1.2} head={4.8} />
          ))}
          <text x={226} y={72} fontSize={10.5} fill={Q_INK} textAnchor="start">
            E
          </text>
          <text x={130} y={124} fontSize={10} fill={Q_INK} textAnchor="middle">
            面積 S
          </text>
        </g>
      );

    case "es-uniform-e-d":
      return (
        <g>
          <line x1={46} y1={24} x2={46} y2={106} stroke={Q_INK} strokeWidth={2.2} />
          <line x1={214} y1={24} x2={214} y2={106} stroke={Q_INK} strokeWidth={2.2} />
          <QArrow x1={56} y1={42} x2={204} y2={42} color={Q_ACCENT} width={1.1} head={4.8} />
          <QArrow x1={56} y1={66} x2={204} y2={66} color={Q_ACCENT} width={1.1} head={4.8} />
          <QArrow x1={56} y1={90} x2={204} y2={90} color={Q_ACCENT} width={1.1} head={4.8} />
          <text x={130} y={34} fontSize={10} fill={Q_ACCENT} textAnchor="middle">
            一様電場 E
          </text>
          <circle cx={90} cy={66} r={3} fill={Q_INK} />
          <text x={90} y={57} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <circle cx={170} cy={66} r={3} fill={Q_INK} />
          <text x={170} y={57} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            B
          </text>
          <line x1={90} y1={71} x2={90} y2={102} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={170} y1={71} x2={170} y2={102} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={90} x2={170} y={102} label="d" labelDy={12} />
          <text x={130} y={128} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            電位差 V = ?
          </text>
        </g>
      );

    case "es-move-charge":
      return (
        <g>
          <path
            d="M 62 90 C 98 62, 152 60, 194 46"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.3}
            strokeDasharray="4,3"
          />
          <QArrow x1={184} y1={49} x2={196} y2={45} color={Q_ACCENT} width={1.3} head={5} />
          <circle cx={58} cy={92} r={3.2} fill={Q_INK} />
          <text x={58} y={110} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            A (V<Sub>A</Sub>)
          </text>
          <circle cx={200} cy={44} r={3.2} fill={Q_INK} />
          <text x={200} y={32} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            B (V<Sub>B</Sub>)
          </text>
          <circle cx={126} cy={66} r={9.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={126} y={70} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            q
          </text>
        </g>
      );

    case "es-two-charges-p":
      return (
        <g>
          <line x1={74} y1={85} x2={128} y2={37} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3,3" />
          <line x1={186} y1={85} x2={132} y2={37} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3,3" />
          <circle cx={66} cy={94} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={66} y={98} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            Q<Sub>1</Sub>
          </text>
          <circle cx={194} cy={94} r={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={194} y={98} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            Q<Sub>2</Sub>
          </text>
          <circle cx={130} cy={35} r={3.2} fill={Q_INK} />
          <text x={130} y={24} fontSize={10} fill={Q_INK} textAnchor="middle">
            P
          </text>
          <text x={87} y={58} fontSize={9.5} fill={Q_MUTED} textAnchor="end">
            V<Sub>1</Sub>
          </text>
          <text x={173} y={58} fontSize={9.5} fill={Q_MUTED} textAnchor="start">
            V<Sub>2</Sub>
          </text>
        </g>
      );

    case "es-induction":
      return (
        <g>
          <rect x={24} y={56} width={72} height={24} rx={10} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={60} y={71.5} fontSize={10.5} fontWeight={600} fill={Q_INK} textAnchor="middle">
            +　+　+
          </text>
          <text x={60} y={44} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            正の帯電棒
          </text>
          <QArrow x1={104} y1={68} x2={132} y2={68} color={Q_ACCENT} width={1.3} dash="3,2" head={5} />
          <rect x={142} y={48} width={88} height={40} rx={14} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <text x={186} y={71.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            中性の導体
          </text>
        </g>
      );

    case "es-dielectric-pol":
      return (
        <g>
          {[42, 68, 94].map((y) => (
            <g key={y}>
              <QArrow x1={26} y1={y} x2={76} y2={y} color={Q_ACCENT} width={1.2} head={4.8} />
              <QArrow x1={184} y1={y} x2={234} y2={y} color={Q_ACCENT} width={1.2} head={4.8} />
            </g>
          ))}
          <text x={49} y={30} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            外部電場 E
          </text>
          <rect x={82} y={32} width={96} height={72} rx={3} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          {[0, 1, 2, 3, 4].map((i) => {
            const x1 = 84 + i * 20;
            const x2 = Math.min(178, x1 + 20);
            const y2 = 104 - (x2 - x1) * 3.6;
            return (
              <line
                key={i}
                x1={x1}
                y1={104}
                x2={x2}
                y2={y2}
                stroke={Q_AXIS}
                strokeWidth={0.6}
                opacity={0.45}
              />
            );
          })}
          <rect x={105} y={58} width={50} height={20} rx={4} fill="#FFFFFF" stroke={Q_AXIS} strokeWidth={0.8} />
          <text x={130} y={71.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            誘電体
          </text>
        </g>
      );

    case "es-cap-plates":
      return (
        <g>
          <line x1={48} y1={68} x2={88} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <polygon points="88,36 112,24 112,92 88,104" fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <polygon points="148,36 172,24 172,92 148,104" fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={172} y1={58} x2={212} y2={58} stroke={Q_INK} strokeWidth={1.4} />
          <text x={130} y={66} fontSize={9.5} fill={Q_MUTED} textAnchor="middle">
            ε<Sub>0</Sub>
          </text>
          <line x1={88} y1={107} x2={88} y2={116} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={148} y1={107} x2={148} y2={116} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={88} x2={148} y={116} label="d" labelDy={12} />
          <text x={60} y={38} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            面積 S
          </text>
          <line x1={74} y1={41} x2={93} y2={48} stroke={Q_MUTED} strokeWidth={0.8} />
          <text x={200} y={30} fontSize={9} fill={Q_MUTED} textAnchor="middle">
            真空
          </text>
        </g>
      );

    case "es-cap-charge-cv":
      return (
        <g>
          <polyline points="72,65 72,34 188,34 188,64.5" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="72,71 72,102 188,102 188,71.5" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryV x={72} y={68} plusTop={true} />
          <QCapV x={188} y={68} w={13} />
          <text x={50} y={71.5} fontSize={10.5} fill={Q_INK} textAnchor="end">
            V
          </text>
          <text x={210} y={71.5} fontSize={10.5} fill={Q_INK} textAnchor="start">
            C
          </text>
          <text x={58} y={59} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            +
          </text>
          <text x={58} y={81} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            −
          </text>
        </g>
      );

    case "es-cap-field":
      return (
        <g>
          <line x1={72} y1={38} x2={188} y2={38} stroke={Q_INK} strokeWidth={2.5} />
          <line x1={72} y1={96} x2={188} y2={96} stroke={Q_INK} strokeWidth={2.5} />
          <text x={130} y={26} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            面積 S
          </text>
          <text x={198} y={42} fontSize={9.5} fill={Q_INK} textAnchor="start">
            +Q
          </text>
          <text x={198} y={100} fontSize={9.5} fill={Q_INK} textAnchor="start">
            −Q
          </text>
          <QDimV x={52} y1={38} y2={96} label="d" labelDx={-11} />
          <QDimV x={228} y1={38} y2={96} label="V" labelDx={12} />
          <text x={130} y={71} fontSize={10} fill={Q_MUTED} textAnchor="middle">
            E = ?
          </text>
        </g>
      );

    case "es-cap-dielectric-full":
      return (
        <g>
          <line x1={130} y1={20} x2={130} y2={42} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={98} x2={130} y2={120} stroke={Q_INK} strokeWidth={1.4} />
          <rect x={76} y={44} width={108} height={52} fill={Q_ACCENT_FILL} stroke={Q_AXIS} strokeWidth={0.9} />
          {[0, 1, 2, 3, 4].map((i) => {
            const x1 = 78 + i * 22;
            const x2 = Math.min(184, x1 + 20);
            const y2 = 96 - (x2 - x1) * 2.6;
            return (
              <line
                key={i}
                x1={x1}
                y1={96}
                x2={x2}
                y2={y2}
                stroke={Q_AXIS}
                strokeWidth={0.6}
                opacity={0.45}
              />
            );
          })}
          <line x1={74} y1={42} x2={186} y2={42} stroke={Q_INK} strokeWidth={2.5} />
          <line x1={74} y1={98} x2={186} y2={98} stroke={Q_INK} strokeWidth={2.5} />
          <rect x={98} y={60} width={64} height={20} rx={4} fill="#FFFFFF" stroke={Q_AXIS} strokeWidth={0.8} />
          <text x={130} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            誘電体 ε<Sub>r</Sub>
          </text>
        </g>
      );

    case "es-cap-parallel":
      return (
        <g>
          <line x1={38} y1={68} x2={78} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="78,68 78,36 126.5,36" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="133.5,36 182,36 182,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="78,68 78,100 126.5,100" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="133.5,100 182,100 182,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={182} y1={68} x2={222} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <QCapH x={130} y={36} h={10} />
          <QCapH x={130} y={100} h={10} />
          <circle cx={78} cy={68} r={2.2} fill={Q_INK} />
          <circle cx={182} cy={68} r={2.2} fill={Q_INK} />
          <circle cx={38} cy={68} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={222} cy={68} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <text x={24} y={71.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <text x={236} y={71.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            B
          </text>
          <text x={130} y={20} fontSize={10} fill={Q_INK} textAnchor="middle">
            C<Sub>1</Sub>
          </text>
          <text x={130} y={122} fontSize={10} fill={Q_INK} textAnchor="middle">
            C<Sub>2</Sub>
          </text>
        </g>
      );

    case "es-cap-series":
      return (
        <g>
          <line x1={38} y1={70} x2={92.5} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={99.5} y1={70} x2={160.5} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={167.5} y1={70} x2={222} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <QCapH x={96} y={70} h={13} />
          <QCapH x={164} y={70} h={13} />
          <circle cx={38} cy={70} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={222} cy={70} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <text x={24} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <text x={236} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            B
          </text>
          <text x={96} y={48} fontSize={10} fill={Q_INK} textAnchor="middle">
            C<Sub>1</Sub>
          </text>
          <text x={164} y={48} fontSize={10} fill={Q_INK} textAnchor="middle">
            C<Sub>2</Sub>
          </text>
        </g>
      );

    case "es-cap-d-conn":
      return (
        <g>
          {/* Before */}
          <polyline points="28,67 28,36 86,36 86,64" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="28,73 28,104 86,104 86,76" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QBatteryV x={28} y={70} plusTop={true} />
          <line x1={74} y1={64} x2={98} y2={64} stroke={Q_INK} strokeWidth={2} />
          <line x1={74} y1={76} x2={98} y2={76} stroke={Q_INK} strokeWidth={2} />
          <text x={14} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            V
          </text>
          <text x={105} y={73.5} fontSize={9} fill={Q_MUTED} textAnchor="start">
            d
          </text>

          {/* Transition */}
          <text x={130} y={56} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            電池接続
          </text>
          <QArrow x1={114} y1={70} x2={139} y2={70} color={Q_ACCENT} width={1.4} head={5} />

          {/* After */}
          <polyline points="160,67 160,36 218,36 218,58" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="160,73 160,104 218,104 218,82" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QBatteryV x={160} y={70} plusTop={true} />
          <line x1={206} y1={58} x2={230} y2={58} stroke={Q_INK} strokeWidth={2} />
          <line x1={206} y1={82} x2={230} y2={82} stroke={Q_INK} strokeWidth={2} />
          <text x={147} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            V
          </text>
          <text x={235} y={73.5} fontSize={9} fill={Q_MUTED} textAnchor="start">
            2d
          </text>
        </g>
      );

    case "es-cap-d-disc":
      return (
        <g>
          {/* Before (isolated) */}
          <polyline points="34,36 74,36 74,64" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="34,104 74,104 74,76" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={34} cy={36} r={2.2} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={34} cy={104} r={2.2} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <line x1={60} y1={64} x2={88} y2={64} stroke={Q_INK} strokeWidth={2} />
          <line x1={60} y1={76} x2={88} y2={76} stroke={Q_INK} strokeWidth={2} />
          <text x={95} y={73.5} fontSize={9} fill={Q_MUTED} textAnchor="start">
            d
          </text>

          {/* Transition */}
          <text x={130} y={56} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            間隔を広げる
          </text>
          <QArrow x1={114} y1={70} x2={146} y2={70} color={Q_ACCENT} width={1.4} head={5} />

          {/* After (isolated) */}
          <polyline points="172,36 212,36 212,58" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="172,104 212,104 212,82" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <circle cx={172} cy={36} r={2.2} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={172} cy={104} r={2.2} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <line x1={198} y1={58} x2={226} y2={58} stroke={Q_INK} strokeWidth={2} />
          <line x1={198} y1={82} x2={226} y2={82} stroke={Q_INK} strokeWidth={2} />
          <text x={233} y={73.5} fontSize={9} fill={Q_MUTED} textAnchor="start">
            2d
          </text>
          <text x={130} y={122} fontSize={9} fill={Q_MUTED} textAnchor="middle">
            Q 一定
          </text>
        </g>
      );

    case "es-cap-eps-conn":
      return (
        <g>
          <polyline points="50,67 50,34 134,34 134,54" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="50,73 50,106 134,106 134,86" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryV x={50} y={70} plusTop={true} />
          <text x={34} y={73.5} fontSize={10} fill={Q_INK} textAnchor="end">
            V
          </text>
          <line x1={98} y1={54} x2={170} y2={54} stroke={Q_INK} strokeWidth={2.2} />
          <line x1={98} y1={86} x2={170} y2={86} stroke={Q_INK} strokeWidth={2.2} />
          <rect x={176} y={55} width={72} height={30} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={212} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            ε<Sub>r</Sub>
          </text>
          <QArrow x1={212} y1={43} x2={178} y2={43} color={Q_ACCENT} width={1.3} head={5} />
        </g>
      );

    case "es-cap-eps-disc":
      return (
        <g>
          <polyline points="54,34 134,34 134,54" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="54,106 134,106 134,86" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <circle cx={54} cy={34} r={2.4} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={54} cy={106} r={2.4} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <text x={54} y={68} fontSize={9} fill={Q_MUTED} textAnchor="middle">
            電池切断
          </text>
          <text x={54} y={81} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            (Q 一定)
          </text>
          <line x1={98} y1={54} x2={170} y2={54} stroke={Q_INK} strokeWidth={2.2} />
          <line x1={98} y1={86} x2={170} y2={86} stroke={Q_INK} strokeWidth={2.2} />
          <rect x={176} y={55} width={72} height={30} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={212} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            ε<Sub>r</Sub>
          </text>
          <QArrow x1={212} y1={43} x2={178} y2={43} color={Q_ACCENT} width={1.3} head={5} />
        </g>
      );

    case "es-cap-metal":
      return (
        <g>
          <line x1={76} y1={32} x2={184} y2={32} stroke={Q_INK} strokeWidth={2.4} />
          <line x1={76} y1={106} x2={184} y2={106} stroke={Q_INK} strokeWidth={2.4} />
          <rect x={76} y={58} width={108} height={22} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <text x={130} y={72.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            導体板
          </text>
          <text x={130} y={22} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            面積 S
          </text>
          <text x={130} y={49} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            真空 (ε<Sub>0</Sub>)
          </text>
          <QDimV x={54} y1={32} y2={106} label="d" labelDx={-11} />
          <QDimV x={204} y1={58} y2={80} label="t" labelDx={11} />
        </g>
      );

    case "es-cap-rc-charge":
      return (
        <g>
          <polyline points="54,68 54,36 78,36" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={102} y1={36} x2={136} y2={36} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="162,36 206,36 206,67.5" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="54,74 54,106 206,106 206,74.5" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryV x={54} y={71} plusTop={true} />
          <QSwitch x1={78} y={36} x2={102} closed={false} />
          <QResistorH x={149} y={36} w={26} h={10} />
          <QCapV x={206} y={71} w={12} />
          <text x={36} y={74.5} fontSize={10} fill={Q_INK} textAnchor="end">
            V
          </text>
          <text x={90} y={22} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            S
          </text>
          <text x={149} y={22} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <text x={225} y={74.5} fontSize={10} fill={Q_INK} textAnchor="start">
            C
          </text>
        </g>
      );

    case "es-cap-force":
      return (
        <g>
          <line x1={72} y1={38} x2={188} y2={38} stroke={Q_INK} strokeWidth={2.5} />
          <line x1={72} y1={98} x2={188} y2={98} stroke={Q_INK} strokeWidth={2.5} />
          {[96, 130, 164].map((x) => (
            <QArrow key={x} x1={x} y1={46} x2={x} y2={90} color={Q_ACCENT} width={1} dash="3,2" head={4.5} />
          ))}
          <rect x={121} y={59} width={18} height={17} rx={3} fill="#FFFFFF" opacity={0.9} />
          <text x={130} y={71.5} fontSize={10} fill={Q_ACCENT} textAnchor="middle">
            E
          </text>
          <text x={130} y={26} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            面積 S
          </text>
          <text x={198} y={42} fontSize={9.5} fill={Q_INK} textAnchor="start">
            +Q
          </text>
          <text x={198} y={102} fontSize={9.5} fill={Q_INK} textAnchor="start">
            −Q
          </text>
        </g>
      );

    // -----------------------------------------------------------------------
    // DC Circuits (ec-*)
    // -----------------------------------------------------------------------
    case "ec-current-def":
      return (
        <g>
          <ellipse cx={58} cy={68} rx={9} ry={22} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={58} y1={46} x2={202} y2={46} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={58} y1={90} x2={202} y2={90} stroke={Q_INK} strokeWidth={1.3} />
          <ellipse cx={202} cy={68} rx={9} ry={22} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
          <ellipse cx={130} cy={68} rx={9} ry={22} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.4} />
          <QArrow x1={82} y1={68} x2={178} y2={68} color={Q_ACCENT} width={1.5} head={5.5} />
          <text x={130} y={32} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            断面を通過する電流 I = ?
          </text>
          <text x={130} y={114} fontSize={9.5} fill={Q_MUTED} textAnchor="middle">
            時間 t に電気量 Q が通過
          </text>
        </g>
      );

    case "ec-drift":
      return (
        <g>
          <ellipse cx={48} cy={66} rx={9} ry={24} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={48} y1={42} x2={208} y2={42} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={48} y1={90} x2={208} y2={90} stroke={Q_INK} strokeWidth={1.3} />
          <ellipse cx={208} cy={66} rx={9} ry={24} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.4} />
          <text x={226} y={70} fontSize={10} fill={Q_INK} textAnchor="start">
            S
          </text>
          {[
            [92, 54],
            [126, 74],
            [156, 56],
            [180, 76],
          ].map(([x, y], i) => (
            <g key={i}>
              <QArrow x1={x} y1={y} x2={x - 18} y2={y} color={Q_ACCENT} width={1.1} head={4} />
              <circle cx={x} cy={y} r={3.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
            </g>
          ))}
          <text x={82} y={50} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <text x={126} y={85} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            −e
          </text>
          <text x={130} y={114} fontSize={9.5} fill={Q_MUTED} textAnchor="middle">
            自由電子密度 n（単位体積あたり）
          </text>
        </g>
      );

    case "ec-wire-res":
      return (
        <g>
          <ellipse cx={54} cy={66} rx={9} ry={20} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={54} y1={46} x2={206} y2={46} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={54} y1={86} x2={206} y2={86} stroke={Q_INK} strokeWidth={1.3} />
          <ellipse cx={206} cy={66} rx={9} ry={20} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.4} />
          <text x={130} y={32} fontSize={10} fill={Q_INK} textAnchor="middle">
            抵抗率 ρ
          </text>
          <text x={225} y={70} fontSize={10} fill={Q_INK} textAnchor="start">
            S
          </text>
          <line x1={54} y1={91} x2={54} y2={106} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={206} y1={91} x2={206} y2={106} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={54} x2={206} y={106} label="l" labelDy={13} />
        </g>
      );

    case "ec-ohm":
      return (
        <g>
          <line x1={48} y1={66} x2={106} y2={66} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={154} y1={66} x2={212} y2={66} stroke={Q_INK} strokeWidth={1.4} />
          <QResistorH x={130} y={66} w={48} h={16} />
          <text x={130} y={70} fontSize={10.5} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <QArrow x1={62} y1={52} x2={92} y2={52} color={Q_ACCENT} width={1.3} head={5} />
          <text x={77} y={45} fontSize={10} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
          <line x1={106} y1={78} x2={106} y2={98} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={154} y1={78} x2={154} y2={98} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={106} x2={154} y={98} label="V" labelDy={13} />
        </g>
      );

    case "ec-res-series":
      return (
        <g>
          <line x1={38} y1={70} x2={76} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={116} y1={70} x2={144} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={184} y1={70} x2={222} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <QResistorH x={96} y={70} w={40} h={15} />
          <QResistorH x={164} y={70} w={40} h={15} />
          <text x={96} y={74} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>1</Sub>
          </text>
          <text x={164} y={74} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>2</Sub>
          </text>
          <circle cx={38} cy={70} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={222} cy={70} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <text x={24} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <text x={236} y={73.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            B
          </text>
        </g>
      );

    case "ec-res-parallel":
      return (
        <g>
          <line x1={38} y1={68} x2={78} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="78,68 78,38 109,38" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="151,38 182,38 182,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="78,68 78,98 109,98" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="151,98 182,98 182,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={182} y1={68} x2={222} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <QResistorH x={130} y={38} w={42} h={15} />
          <QResistorH x={130} y={98} w={42} h={15} />
          <text x={130} y={42} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>1</Sub>
          </text>
          <text x={130} y={102} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>2</Sub>
          </text>
          <circle cx={78} cy={68} r={2.2} fill={Q_INK} />
          <circle cx={182} cy={68} r={2.2} fill={Q_INK} />
          <circle cx={38} cy={68} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={222} cy={68} r={2.6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <text x={24} y={71.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            A
          </text>
          <text x={236} y={71.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            B
          </text>
        </g>
      );

    case "ec-joule":
      return (
        <g>
          <line x1={48} y1={78} x2={104} y2={78} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={156} y1={78} x2={212} y2={78} stroke={Q_INK} strokeWidth={1.4} />
          <QResistorH x={130} y={78} w={52} h={16} />
          <text x={130} y={82} fontSize={10.5} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <QArrow x1={58} y1={65} x2={90} y2={65} color={Q_ACCENT} width={1.3} head={5} />
          <text x={74} y={58} fontSize={10} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
          {[116, 130, 144].map((x) => (
            <path
              key={x}
              d={`M ${x} 64 C ${x - 4} 56, ${x + 4} 49, ${x} 41`}
              fill="none"
              stroke={Q_MUTED}
              strokeWidth={1.1}
            />
          ))}
          <text x={130} y={29} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            ジュール熱 Q = ?
          </text>
          <text x={130} y={110} fontSize={9.5} fill={Q_MUTED} textAnchor="middle">
            時間 t
          </text>
        </g>
      );

    case "ec-internal-r":
      return (
        <g>
          <rect
            x={64}
            y={34}
            width={132}
            height={58}
            rx={6}
            fill={Q_FILL_ALT}
            stroke={Q_AXIS}
            strokeWidth={1}
            strokeDasharray="4,3"
          />
          <text x={130} y={24} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            電池内部
          </text>
          <line x1={40} y1={64} x2={103} y2={64} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={109} y1={64} x2={136} y2={64} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={168} y1={64} x2={220} y2={64} stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryH x={106} y={64} plusLeft={false} />
          <QResistorH x={152} y={64} w={32} h={13} />
          <text x={106} y={48} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            E
          </text>
          <text x={152} y={48} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <QArrow x1={202} y1={52} x2={228} y2={52} color={Q_ACCENT} width={1.3} head={5} />
          <text x={215} y={44} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
          <circle cx={40} cy={64} r={2.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={220} cy={64} r={2.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <line x1={40} y1={72} x2={40} y2={108} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <line x1={220} y1={72} x2={220} y2={108} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2,2" />
          <QDimH x1={40} x2={220} y={108} label="端子電圧 V" labelDy={14} />
        </g>
      );

    case "ec-kirchhoff-node":
      return (
        <g>
          <line x1={62} y1={28} x2={130} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={62} y1={108} x2={130} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={68} x2={198} y2={28} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={68} x2={198} y2={108} stroke={Q_INK} strokeWidth={1.4} />
          <QArrow x1={74} y1={35} x2={102} y2={51.5} color={Q_ACCENT} width={1.4} head={5} />
          <QArrow x1={74} y1={101} x2={102} y2={84.5} color={Q_ACCENT} width={1.4} head={5} />
          <QArrow x1={154} y1={54} x2={184} y2={36} color={Q_ACCENT} width={1.4} head={5} />
          <QArrow x1={154} y1={82} x2={184} y2={100} color={Q_ACCENT} width={1.4} head={5} />
          <circle cx={130} cy={68} r={3.6} fill={Q_INK} />
          <text x={130} y={54} fontSize={9} fill={Q_MUTED} textAnchor="middle">
            分岐点
          </text>
          <text x={80} y={30} fontSize={10} fill={Q_INK} textAnchor="start">
            I<Sub>1</Sub>
          </text>
          <text x={80} y={114} fontSize={10} fill={Q_INK} textAnchor="start">
            I<Sub>2</Sub>
          </text>
          <text x={180} y={30} fontSize={10} fill={Q_INK} textAnchor="end">
            I<Sub>3</Sub>
          </text>
          <text x={180} y={114} fontSize={10} fill={Q_INK} textAnchor="end">
            I<Sub>4</Sub>
          </text>
        </g>
      );

    case "ec-kirchhoff-loop":
      return (
        <g>
          <polyline points="56,66 56,34 111,34" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="149,34 204,34 204,66" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="204,72 204,104 149,104" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="111,104 56,104 56,72" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryV x={56} y={69} plusTop={true} />
          <QBatteryV x={204} y={69} plusTop={false} />
          <QResistorH x={130} y={34} w={38} h={13} />
          <QResistorH x={130} y={104} w={38} h={13} />
          <text x={38} y={72.5} fontSize={10} fill={Q_INK} textAnchor="end">
            E<Sub>1</Sub>
          </text>
          <text x={222} y={72.5} fontSize={10} fill={Q_INK} textAnchor="start">
            E<Sub>2</Sub>
          </text>
          <text x={130} y={20} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>1</Sub>
          </text>
          <text x={130} y={123} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>2</Sub>
          </text>
          <path
            d="M 116 58 A 17 17 0 1 1 116 80"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.1}
            strokeDasharray="3,2"
          />
          <QArrow x1={118} y1={82} x2={114} y2={78} color={Q_ACCENT} width={1.1} head={4.5} />
        </g>
      );

    case "ec-wheatstone":
      return (
        <g>
          {/* Outer power return */}
          <polyline points="60,60 60,122 127,122" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="133,122 200,122 200,60" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QBatteryH x={130} y={122} plusLeft={true} />

          {/* Diamond edges */}
          <line x1={60} y1={60} x2={130} y2={26} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={130} y1={26} x2={200} y2={60} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={60} y1={60} x2={130} y2={94} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={130} y1={94} x2={200} y2={60} stroke={Q_INK} strokeWidth={1.3} />

          {/* Rotated bridge resistors */}
          <g transform="rotate(-25.9 95 43)">
            <QResistorH x={95} y={43} w={28} h={10} />
          </g>
          <g transform="rotate(25.9 165 43)">
            <QResistorH x={165} y={43} w={28} h={10} />
          </g>
          <g transform="rotate(25.9 95 77)">
            <QResistorH x={95} y={77} w={28} h={10} />
          </g>
          <g transform="rotate(-25.9 165 77)">
            <QResistorH x={165} y={77} w={28} h={10} />
          </g>

          {/* Vertical galvanometer branch C-D */}
          <line x1={130} y1={26} x2={130} y2={50} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={130} y1={70} x2={130} y2={94} stroke={Q_INK} strokeWidth={1.3} />
          <QMeter x={130} y={60} label="G" r={10} />

          {/* Vertices */}
          <circle cx={60} cy={60} r={2.2} fill={Q_INK} />
          <circle cx={200} cy={60} r={2.2} fill={Q_INK} />
          <circle cx={130} cy={26} r={2.2} fill={Q_INK} />
          <circle cx={130} cy={94} r={2.2} fill={Q_INK} />

          {/* Labels */}
          <text x={48} y={63.5} fontSize={9.5} fill={Q_INK} textAnchor="end">
            A
          </text>
          <text x={212} y={63.5} fontSize={9.5} fill={Q_INK} textAnchor="start">
            B
          </text>
          <text x={130} y={17} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            C
          </text>
          <text x={130} y={107} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            D
          </text>
          <text x={82} y={32} fontSize={9.5} fill={Q_INK} textAnchor="end">
            R<Sub>1</Sub>
          </text>
          <text x={178} y={32} fontSize={9.5} fill={Q_INK} textAnchor="start">
            R<Sub>2</Sub>
          </text>
          <text x={82} y={92} fontSize={9.5} fill={Q_INK} textAnchor="end">
            R<Sub>3</Sub>
          </text>
          <text x={178} y={92} fontSize={9.5} fill={Q_INK} textAnchor="start">
            R<Sub>4</Sub>
          </text>
        </g>
      );

    case "ec-meter-bridge":
      return (
        <g>
          {/* Driver battery */}
          <polyline points="50,74 50,118 127,118" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="133,118 210,118 210,74" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QBatteryH x={130} y={118} plusLeft={true} />

          {/* Top bridge arms */}
          <polyline points="50,74 50,30 68,30" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <line x1={104} y1={30} x2={144} y2={30} stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="180,30 210,30 210,74" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QResistorH x={86} y={30} w={36} h={13} />
          <QResistorH x={162} y={30} w={36} h={13} />
          <text x={86} y={33.5} fontSize={9} fill={Q_INK} textAnchor="middle">
            R<Sub>x</Sub>
          </text>
          <text x={162} y={33.5} fontSize={9} fill={Q_INK} textAnchor="middle">
            R
          </text>

          {/* Center galvanometer to sliding contact */}
          <line x1={120} y1={30} x2={120} y2={42} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={120} y1={60} x2={120} y2={67} stroke={Q_INK} strokeWidth={1.3} />
          <QMeter x={120} y={51} label="G" r={9} />
          <polygon points="116,66 124,66 120,71" fill={Q_ACCENT} />
          <circle cx={120} cy={30} r={2} fill={Q_INK} />

          {/* Uniform resistance wire */}
          <rect x={50} y={71} width={160} height={6} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.2} />
          <QDimH x1={50} x2={120} y={91} label={<>l<Sub>1</Sub></>} labelDy={12} />
          <QDimH x1={120} x2={210} y={91} label={<>l<Sub>2</Sub></>} labelDy={12} />
        </g>
      );

    case "ec-potentiometer":
      return (
        <g>
          {/* Top driver loop */}
          <polyline points="48,66 48,28 127,28" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="133,28 212,28 212,66" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QBatteryH x={130} y={28} plusLeft={true} />
          <text x={130} y={16} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            補助電池
          </text>

          {/* Uniform wire */}
          <rect x={48} y={63} width={164} height={6} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.2} />
          <text x={38} y={69.5} fontSize={9.5} fill={Q_INK} textAnchor="end">
            A
          </text>
          <text x={222} y={69.5} fontSize={9.5} fill={Q_INK} textAnchor="start">
            B
          </text>

          {/* Test cell loop */}
          <polyline points="48,66 48,108 92,108" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <line x1={98} y1={108} x2={135} y2={108} stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="153,108 168,108 168,74" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QBatteryH x={95} y={108} plusLeft={true} />
          <QMeter x={144} y={108} label="G" r={9} />
          <polygon points="164,74 172,74 168,69" fill={Q_ACCENT} />

          <text x={95} y={128} fontSize={9} fill={Q_INK} textAnchor="middle">
            E<Sub>0</Sub> / E<Sub>x</Sub>
          </text>
          <QDimH x1={48} x2={168} y={84} label={<>l<Sub>0</Sub> / l<Sub>x</Sub></>} labelDy={-5} />
        </g>
      );

    case "ec-ammeter-shunt":
      return (
        <g>
          <line x1={34} y1={68} x2={76} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="76,68 76,38 120,38" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="140,38 184,38 184,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="76,68 76,98 110,98" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="150,98 184,98 184,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={184} y1={68} x2={226} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <QMeter x={130} y={38} label="A" r={10} />
          <QResistorH x={130} y={98} w={40} h={14} />
          <text x={130} y={102} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <text x={130} y={20} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            内部抵抗 r
          </text>
          <text x={130} y={120} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            分流器（並列）
          </text>
          <circle cx={76} cy={68} r={2.2} fill={Q_INK} />
          <circle cx={184} cy={68} r={2.2} fill={Q_INK} />
          <QArrow x1={42} y1={56} x2={68} y2={56} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={55} y={49} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
        </g>
      );

    case "ec-nonlinear":
      return (
        <g>
          <polyline points="54,68 54,36 112,36" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="148,36 196,36 196,60" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="196,82 196,106 54,106 54,74" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryV x={54} y={71} plusTop={true} />
          <QResistorH x={130} y={36} w={36} h={13} />
          <text x={130} y={40} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <text x={36} y={74.5} fontSize={10} fill={Q_INK} textAnchor="end">
            E
          </text>

          {/* Incandescent bulb symbol */}
          <circle cx={196} cy={71} r={11} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
          <path d="M 190 71 C 192 64, 200 64, 202 71" fill="none" stroke={Q_INK} strokeWidth={1.1} />
          <text x={228} y={69} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            豆電球
          </text>
          <text x={228} y={81} fontSize={9} fill={Q_MUTED} textAnchor="middle">
            電圧 V
          </text>

          <QArrow x1={146} y1={119} x2={114} y2={119} color={Q_ACCENT} width={1.3} head={5} />
          <text x={130} y={131} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
        </g>
      );

    case "ec-max-power":
      return (
        <g>
          <rect
            x={36}
            y={38}
            width={44}
            height={66}
            rx={5}
            fill={Q_FILL_ALT}
            stroke={Q_AXIS}
            strokeWidth={1}
            strokeDasharray="4,3"
          />
          <polyline points="58,57 58,34 202,34 202,54" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={58} y1={63} x2={58} y2={76} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="58,94 58,108 202,108 202,88" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QBatteryV x={58} y={60} plusTop={true} />
          <QResistorV x={58} y={85} w={9} h={18} />
          <text x={45} y={63} fontSize={9.5} fill={Q_INK} textAnchor="end">
            E
          </text>
          <text x={45} y={88} fontSize={9.5} fill={Q_INK} textAnchor="end">
            r
          </text>

          {/* Variable resistor */}
          <QResistorV x={202} y={71} w={13} h={34} />
          <QArrow x1={188} y1={85} x2={216} y2={57} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={224} y={69} fontSize={10} fill={Q_INK} textAnchor="start">
            R
          </text>
          <text x={224} y={82} fontSize={8} fill={Q_MUTED} textAnchor="start">
            可変
          </text>
        </g>
      );

    case "ec-current-divider":
      return (
        <g>
          <line x1={32} y1={68} x2={76} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="76,68 76,38 118,38" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="160,38 188,38 188,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="76,68 76,98 118,98" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="160,98 188,98 188,68" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={188} y1={68} x2={228} y2={68} stroke={Q_INK} strokeWidth={1.4} />
          <QResistorH x={139} y={38} w={42} h={15} />
          <QResistorH x={139} y={98} w={42} h={15} />
          <text x={139} y={42} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>1</Sub>
          </text>
          <text x={139} y={102} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            R<Sub>2</Sub>
          </text>
          <QArrow x1={40} y1={56} x2={68} y2={56} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={54} y={49} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
          <QArrow x1={86} y1={26} x2={112} y2={26} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x={99} y={20} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            I<Sub>1</Sub>
          </text>
          <QArrow x1={86} y1={111} x2={112} y2={111} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x={99} y={124} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            I<Sub>2</Sub>
          </text>
          <circle cx={76} cy={68} r={2.2} fill={Q_INK} />
          <circle cx={188} cy={68} r={2.2} fill={Q_INK} />
        </g>
      );

    // -----------------------------------------------------------------------
    // Magnetism, Induction & AC (em-*)
    // -----------------------------------------------------------------------
    case "em-straight-wire":
      return (
        <g>
          <path
            d="M 66 74 A 64 20 0 0 1 194 74"
            fill="none"
            stroke={Q_AXIS}
            strokeWidth={1.1}
            strokeDasharray="4,3"
          />
          <line x1={130} y1={20} x2={130} y2={122} stroke={Q_INK} strokeWidth={2.2} />
          <path
            d="M 194 74 A 64 20 0 0 1 66 74"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.2}
            strokeDasharray="4,3"
          />
          <QArrow x1={142} y1={46} x2={142} y2={22} color={Q_ACCENT} width={1.3} head={5} />
          <text x={152} y={35} fontSize={10} fill={Q_INK} textAnchor="start">
            I
          </text>
          <line x1={130} y1={74} x2={194} y2={74} stroke={Q_MUTED} strokeWidth={1} strokeDasharray="3,2" />
          <text x={162} y={68} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <circle cx={194} cy={74} r={3} fill={Q_INK} />
          <text x={206} y={77.5} fontSize={10} fill={Q_INK} textAnchor="start">
            P
          </text>
        </g>
      );

    case "em-circular-loop":
      return (
        <g>
          <circle cx={130} cy={72} r={42} fill="none" stroke={Q_INK} strokeWidth={1.8} />
          <QArrow x1={118} y1={30} x2={144} y2={30} color={Q_ACCENT} width={1.3} head={5} />
          <text x={130} y={20} fontSize={10} fill={Q_INK} textAnchor="middle">
            I
          </text>
          <circle cx={130} cy={72} r={2.8} fill={Q_INK} />
          <text x={121} y={76} fontSize={9.5} fill={Q_INK} textAnchor="end">
            O
          </text>
          <line x1={130} y1={72} x2={172} y2={72} stroke={Q_MUTED} strokeWidth={1} strokeDasharray="3,2" />
          <text x={151} y={65} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
        </g>
      );

    case "em-solenoid":
      return (
        <g>
          {/* Back coil arcs */}
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 66 + i * 22;
            return (
              <path
                key={`b-${i}`}
                d={`M ${x} 48 C ${x + 6} 48, ${x + 12} 60, ${x + 14} 88`}
                fill="none"
                stroke={Q_AXIS}
                strokeWidth={1.1}
                strokeDasharray="3,2"
              />
            );
          })}
          {/* Front coil arcs */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 66 + i * 22;
            return (
              <path
                key={`f-${i}`}
                d={`M ${x - 8} 88 C ${x - 6} 60, ${x - 3} 48, ${x} 48`}
                fill="none"
                stroke={Q_INK}
                strokeWidth={1.6}
              />
            );
          })}
          <line x1={30} y1={88} x2={58} y2={88} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={176} y1={48} x2={224} y2={48} stroke={Q_INK} strokeWidth={1.4} />
          <QArrow x1={34} y1={78} x2={58} y2={78} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={46} y={71} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
          <text x={130} y={114} fontSize={9.5} fill={Q_MUTED} textAnchor="middle">
            単位長さあたりの巻数 n
          </text>
        </g>
      );

    case "em-ampere-loop":
      return (
        <g>
          <path
            d="M 54 74 A 76 26 0 0 1 206 74"
            fill="none"
            stroke={Q_AXIS}
            strokeWidth={1.2}
            strokeDasharray="4,3"
          />
          <line x1={106} y1={20} x2={106} y2={116} stroke={Q_INK} strokeWidth={2} />
          <line x1={154} y1={20} x2={154} y2={116} stroke={Q_INK} strokeWidth={2} />
          <path
            d="M 206 74 A 76 26 0 0 1 54 74"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.4}
            strokeDasharray="4,3"
          />
          <QArrow x1={94} y1={46} x2={94} y2={24} color={Q_ACCENT} width={1.2} head={4.8} />
          <text x={85} y={36} fontSize={9.5} fill={Q_INK} textAnchor="end">
            I<Sub>1</Sub>
          </text>
          <QArrow x1={166} y1={24} x2={166} y2={46} color={Q_ACCENT} width={1.2} head={4.8} />
          <text x={175} y={36} fontSize={9.5} fill={Q_INK} textAnchor="start">
            I<Sub>2</Sub>
          </text>
          <text x={208} y={108} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            閉曲線 C
          </text>
        </g>
      );

    case "em-parallel-wires":
      return (
        <g>
          <line x1={92} y1={22} x2={92} y2={112} stroke={Q_INK} strokeWidth={2.2} />
          <line x1={168} y1={22} x2={168} y2={112} stroke={Q_INK} strokeWidth={2.2} />
          <QArrow x1={80} y1={46} x2={80} y2={22} color={Q_ACCENT} width={1.3} head={5} />
          <text x={71} y={36} fontSize={10} fill={Q_INK} textAnchor="end">
            I<Sub>1</Sub>
          </text>
          <QArrow x1={180} y1={46} x2={180} y2={22} color={Q_ACCENT} width={1.3} head={5} />
          <text x={189} y={36} fontSize={10} fill={Q_INK} textAnchor="start">
            I<Sub>2</Sub>
          </text>
          <QDimH x1={92} x2={168} y={114} label="r" labelDy={12} />
          <QDimV x={196} y1={52} y2={92} label="l" labelDx={11} />
        </g>
      );

    case "em-wire-in-b":
      return (
        <g>
          {[36, 54, 72, 90, 108].map((y) => (
            <QArrow key={y} x1={38} y1={y} x2={220} y2={y} color={Q_AXIS} width={1} head={4.5} />
          ))}
          <text x={230} y={75.5} fontSize={10} fill={Q_MUTED} textAnchor="start">
            B
          </text>
          <line x1={86} y1={108} x2={174} y2={36} stroke={Q_INK} strokeWidth={2.8} />
          <QArrow x1={158} y1={49} x2={176} y2={34} color={Q_ACCENT} width={1.5} head={5.5} />
          <text x={184} y={33} fontSize={10} fill={Q_INK} textAnchor="start">
            I
          </text>
          <text x={112} y={66} fontSize={10} fill={Q_INK} textAnchor="end">
            l
          </text>
          <path d="M 154 72 A 24 24 0 0 0 148 57" fill="none" stroke={Q_ACCENT} strokeWidth={1.1} />
          <text x={162} y={66} fontSize={9.5} fill={Q_ACCENT} textAnchor="start">
            θ
          </text>
        </g>
      );

    case "em-lorentz-angle":
      return (
        <g>
          {[36, 60, 84, 108].map((y) => (
            <QArrow key={y} x1={38} y1={y} x2={220} y2={y} color={Q_AXIS} width={1} head={4.5} />
          ))}
          <text x={230} y={64} fontSize={10} fill={Q_MUTED} textAnchor="start">
            B
          </text>
          <QArrow x1={106} y1={84} x2={166} y2={38} color={Q_ACCENT} width={1.6} head={5.5} />
          <text x={170} y={30} fontSize={10.5} fill={Q_ACCENT} textAnchor="start">
            v
          </text>
          <circle cx={106} cy={84} r={7.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={106} y={87.5} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            q
          </text>
          <path d="M 134 84 A 28 28 0 0 0 128 67" fill="none" stroke={Q_ACCENT} strokeWidth={1.1} />
          <text x={141} y={76} fontSize={9.5} fill={Q_ACCENT} textAnchor="start">
            θ
          </text>
        </g>
      );

    case "em-cyclotron":
      return (
        <g>
          <rect
            x={36}
            y={18}
            width={188}
            height={104}
            rx={4}
            fill={Q_FILL_ALT}
            stroke={Q_AXIS}
            strokeWidth={0.9}
            strokeDasharray="3,3"
          />
          {[56, 92, 128, 164, 200].map((x) =>
            [36, 70, 104].map((y) => <QBCross key={`${x}-${y}`} x={x} y={y} r={3.6} />)
          )}
          <text x={212} y={29} fontSize={9.5} fill={Q_MUTED} textAnchor="middle">
            B
          </text>
          <circle cx={128} cy={70} r={34} fill="none" stroke={Q_ACCENT} strokeWidth={1.3} strokeDasharray="4,3" />
          <circle cx={128} cy={70} r={2.3} fill={Q_INK} />
          <line x1={128} y1={70} x2={162} y2={70} stroke={Q_INK} strokeWidth={1} strokeDasharray="2,2" />
          <text x={145} y={64} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <QArrow x1={122} y1={36} x2={88} y2={36} color={Q_ACCENT} width={1.5} head={5} />
          <text x={82} y={39} fontSize={10} fill={Q_ACCENT} textAnchor="end">
            v
          </text>
          <circle cx={128} cy={36} r={6.8} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={128} y={39.5} fontSize={9} fill={Q_INK} textAnchor="middle">
            q
          </text>
        </g>
      );

    case "em-mag-flux":
      return (
        <g>
          {/* Tilted surface */}
          <polygon
            points="72,92 108,62 188,72 152,102"
            fill={Q_ACCENT_FILL}
            stroke={Q_INK}
            strokeWidth={1.6}
          />
          <text x={196} y={84} fontSize={9.5} fill={Q_INK} textAnchor="start">
            面積 S
          </text>

          {/* Normal line */}
          <line x1={130} y1={82} x2={148} y2={24} stroke={Q_MUTED} strokeWidth={1.2} strokeDasharray="3,2" />
          <text x={152} y={19} fontSize={9} fill={Q_MUTED} textAnchor="start">
            法線 n
          </text>

          {/* Uniform B arrows */}
          <QArrow x1={102} y1={116} x2={102} y2={28} color={Q_ACCENT} width={1.1} head={4.5} />
          <QArrow x1={130} y1={116} x2={130} y2={22} color={Q_ACCENT} width={1.3} head={5} />
          <QArrow x1={158} y1={116} x2={158} y2={28} color={Q_ACCENT} width={1.1} head={4.5} />
          <text x={170} y={30} fontSize={10} fill={Q_ACCENT} textAnchor="start">
            B
          </text>

          {/* Angle theta */}
          <path d="M 130 40 A 42 42 0 0 1 142.4 41.9" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={137.5} y={35} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            θ
          </text>
        </g>
      );

    case "em-faraday":
      return (
        <g>
          {/* Coil */}
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 58 + i * 13;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={64}
                rx={7}
                ry={22}
                fill="none"
                stroke={Q_INK}
                strokeWidth={1.4}
              />
            );
          })}
          <text x={84} y={32} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            N 回コイル
          </text>
          {/* Leads to galvanometer */}
          <polyline points="51,64 42,64 42,114 74,114" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <polyline points="117,64 126,64 126,114 94,114" fill="none" stroke={Q_INK} strokeWidth={1.3} />
          <QMeter x={84} y={114} label="G" r={9.5} />

          {/* Bar magnet */}
          <rect x={164} y={51} width={34} height={26} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.3} />
          <rect x={198} y={51} width={32} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
          <text x={181} y={68} fontSize={10.5} fontWeight={600} fill={Q_INK} textAnchor="middle">
            N
          </text>
          <text x={214} y={68} fontSize={10.5} fontWeight={600} fill={Q_INK} textAnchor="middle">
            S
          </text>

          {/* Motion arrow only (NO induced current arrow) */}
          <QArrow x1={162} y1={40} x2={132} y2={40} color={Q_ACCENT} width={1.3} dash="3,2" head={5} />
        </g>
      );

    case "em-moving-rod":
      return (
        <g>
          {[52, 86, 120, 154, 188, 222].map((x) =>
            [28, 56, 84, 112].map((y) =>
              x === 222 && y === 28 ? null : <QBCross key={`${x}-${y}`} x={x} y={y} r={3.4} />
            )
          )}
          <text x={222} y={31.5} fontSize={10} fontWeight={600} fill={Q_MUTED} textAnchor="middle">
            B
          </text>
          {/* U-shaped rail */}
          <polyline points="204,36 58,36 58,104 204,104" fill="none" stroke={Q_INK} strokeWidth={1.8} />
          {/* Movable rod */}
          <line x1={134} y1={28} x2={134} y2={112} stroke={Q_INK} strokeWidth={4} />
          {/* Velocity arrow (NO induced current arrow, NO polarity) */}
          <QArrow x1={142} y1={70} x2={178} y2={70} color={Q_ACCENT} width={1.6} head={5.5} />
          <text x={185} y={73.5} fontSize={10.5} fill={Q_ACCENT} textAnchor="start">
            v
          </text>
          <QDimV x={116} y1={36} y2={104} label="l" labelDx={-11} />
        </g>
      );

    case "em-self-inductance":
      return (
        <g>
          <line x1={48} y1={72} x2={96} y2={72} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={164} y1={72} x2={212} y2={72} stroke={Q_INK} strokeWidth={1.4} />
          <QInductorH x={130} y={72} w={68} />
          <text x={130} y={48} fontSize={10.5} fill={Q_INK} textAnchor="middle">
            L
          </text>
          <QArrow x1={58} y1={59} x2={88} y2={59} color={Q_ACCENT} width={1.3} head={5} />
          <text x={73} y={52} fontSize={10} fill={Q_ACCENT} textAnchor="middle">
            I
          </text>
          <circle cx={48} cy={72} r={2.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={212} cy={72} r={2.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />
        </g>
      );

    case "em-solenoid-lsn":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 64 + i * 20;
            return (
              <path
                key={`b-${i}`}
                d={`M ${x} 48 C ${x + 5} 48, ${x + 11} 58, ${x + 12} 84`}
                fill="none"
                stroke={Q_AXIS}
                strokeWidth={1.1}
                strokeDasharray="3,2"
              />
            );
          })}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = 64 + i * 20;
            return (
              <path
                key={`f-${i}`}
                d={`M ${x - 8} 84 C ${x - 6} 58, ${x - 3} 48, ${x} 48`}
                fill="none"
                stroke={Q_INK}
                strokeWidth={1.5}
              />
            );
          })}
          <ellipse cx={184} cy={66} rx={7} ry={18} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.2} />
          <text x={202} y={70} fontSize={10} fill={Q_INK} textAnchor="start">
            S
          </text>
          <text x={128} y={32} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            総巻数 N
          </text>
          <QDimH x1={56} x2={184} y={102} label="l" labelDy={13} />
        </g>
      );

    case "em-mutual-inductance":
      return (
        <g>
          <line x1={30} y1={72} x2={52} y2={72} stroke={Q_INK} strokeWidth={1.3} />
          <QInductorH x={78} y={72} w={52} />
          <line x1={104} y1={72} x2={114} y2={72} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={32} y1={59} x2={52} y2={59} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={42} y={52} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            I<Sub>1</Sub>
          </text>
          <text x={78} y={96} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            1次コイル
          </text>

          {/* Coupling dashed lines */}
          <line x1={128} y1={46} x2={128} y2={86} stroke={Q_AXIS} strokeWidth={1.1} strokeDasharray="3,2" />
          <line x1={132} y1={46} x2={132} y2={86} stroke={Q_AXIS} strokeWidth={1.1} strokeDasharray="3,2" />
          <text x={130} y={36} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            相互インダクタンス M
          </text>

          <line x1={146} y1={72} x2={156} y2={72} stroke={Q_INK} strokeWidth={1.3} />
          <QInductorH x={182} y={72} w={52} />
          <line x1={208} y1={72} x2={230} y2={72} stroke={Q_INK} strokeWidth={1.3} />
          <text x={182} y={96} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            2次コイル (V<Sub>2</Sub>)
          </text>
        </g>
      );

    case "em-ac-sine":
      return (
        <g>
          <QAxes ox={46} oy={70} xEnd={234} yEnd={18} xLabel="t" yLabel="V" />
          <line x1={46} y1={36} x2={216} y2={36} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="3,3" />
          <line x1={46} y1={104} x2={216} y2={104} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="3,3" />
          <path d={buildSinePath(46, 218, 70, 34, 2)} fill="none" stroke={Q_ACCENT} strokeWidth={1.7} />
          <text x={40} y={39.5} fontSize={9} fill={Q_INK} textAnchor="end">
            +V<Sub>0</Sub>
          </text>
          <text x={40} y={107.5} fontSize={9} fill={Q_INK} textAnchor="end">
            −V<Sub>0</Sub>
          </text>
        </g>
      );

    case "em-transformer":
      return (
        <g>
          {/* Iron core */}
          <rect x={84} y={30} width={92} height={80} rx={4} fill={Q_FILL_ALT} stroke={Q_INK} strokeWidth={1.4} />
          <rect x={102} y={48} width={56} height={44} rx={2} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.2} />

          {/* Primary coil wraps (left leg) */}
          {[46, 57, 68, 79].map((y) => (
            <path
              key={`p-${y}`}
              d={`M 82 ${y} C 90 ${y + 3}, 98 ${y + 3}, 105 ${y + 6}`}
              fill="none"
              stroke={Q_INK}
              strokeWidth={1.5}
            />
          ))}
          <line x1={38} y1={46} x2={82} y2={46} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={38} y1={79} x2={82} y2={79} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={48} y1={37} x2={72} y2={37} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x={60} y={31} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            I<Sub>1</Sub>
          </text>
          <text x={32} y={66} fontSize={9.5} fill={Q_INK} textAnchor="end">
            V<Sub>1</Sub>
          </text>
          <text x={93} y={22} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            N<Sub>1</Sub>
          </text>

          {/* Secondary coil wraps (right leg) */}
          {[42, 51, 60, 69, 78, 87].map((y) => (
            <path
              key={`s-${y}`}
              d={`M 155 ${y} C 162 ${y + 2}, 170 ${y + 2}, 178 ${y + 4}`}
              fill="none"
              stroke={Q_INK}
              strokeWidth={1.5}
            />
          ))}
          <line x1={178} y1={46} x2={222} y2={46} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={178} y1={91} x2={222} y2={91} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={188} y1={37} x2={212} y2={37} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x={200} y={31} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            I<Sub>2</Sub>
          </text>
          <text x={228} y={72} fontSize={9.5} fill={Q_INK} textAnchor="start">
            V<Sub>2</Sub>
          </text>
          <text x={167} y={22} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            N<Sub>2</Sub>
          </text>
        </g>
      );

    case "em-ac-l":
      return (
        <g>
          <polyline points="68,58 68,36 106,36" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="154,36 194,36 194,104 68,104 68,82" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QAcSource x={68} y={70} r={12} />
          <QInductorH x={130} y={36} w={48} />
          <text x={46} y={73.5} fontSize={9.5} fill={Q_MUTED} textAnchor="end">
            ω, f
          </text>
          <text x={130} y={20} fontSize={10.5} fill={Q_INK} textAnchor="middle">
            L
          </text>
        </g>
      );

    case "em-ac-c":
      return (
        <g>
          <polyline points="68,58 68,36 194,36 194,66.5" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="194,73.5 194,104 68,104 68,82" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QAcSource x={68} y={70} r={12} />
          <QCapV x={194} y={70} w={13} />
          <text x={46} y={73.5} fontSize={9.5} fill={Q_MUTED} textAnchor="end">
            ω, f
          </text>
          <text x={216} y={73.5} fontSize={10.5} fill={Q_INK} textAnchor="start">
            C
          </text>
        </g>
      );

    case "em-rlc-series":
      return (
        <g>
          <polyline points="50,59 50,36 72,36" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <line x1={100} y1={36} x2={116} y2={36} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={152} y1={36} x2={170.5} y2={36} stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="177.5,36 210,36 210,104 50,104 50,81" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QAcSource x={50} y={70} r={11} />
          <QResistorH x={86} y={36} w={28} h={12} />
          <QInductorH x={134} y={36} w={36} />
          <QCapH x={174} y={36} h={10} />
          <text x={86} y={20} fontSize={10} fill={Q_INK} textAnchor="middle">
            R
          </text>
          <text x={134} y={20} fontSize={10} fill={Q_INK} textAnchor="middle">
            L
          </text>
          <text x={174} y={20} fontSize={10} fill={Q_INK} textAnchor="middle">
            C
          </text>
        </g>
      );

    case "em-lc-osc":
      return (
        <g>
          <polyline points="68,64.5 68,34 118,34" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="142,34 192,34 192,102 154,102" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <polyline points="106,102 68,102 68,71.5" fill="none" stroke={Q_INK} strokeWidth={1.4} />
          <QCapV x={68} y={68} w={13} />
          <QSwitch x1={118} y={34} x2={142} closed={false} />
          <QInductorH x={130} y={102} w={48} />
          <text x={46} y={71.5} fontSize={10.5} fill={Q_INK} textAnchor="end">
            C
          </text>
          <text x={130} y={19} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            S
          </text>
          <text x={130} y={122} fontSize={10.5} fill={Q_INK} textAnchor="middle">
            L
          </text>
        </g>
      );

    default:
      return null;
  }
}
