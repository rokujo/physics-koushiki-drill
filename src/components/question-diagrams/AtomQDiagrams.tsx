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
  QBCross,
} from "./shared";

/** Build a smooth wavy line path from (x1, y1) to (x2, y2). */
function wavePath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  waves: number,
  amp: number,
  samples = 48
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const w = Math.sin(t * Math.PI * 2 * waves) * amp;
    const x = x1 + dx * t + nx * w;
    const y = y1 + dy * t + ny * w;
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

/** Smooth flat-top tapered photon wave packet (peaks at exact constant amplitude). */
function photonPacketPath(
  xStart: number,
  xEnd: number,
  y0: number,
  wavelength: number,
  amp: number,
  samples = 96
): string {
  const span = xEnd - xStart;
  const xCenter = (xStart + xEnd) / 2;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = xStart + span * t;
    // Flat envelope in middle 56% so adjacent peaks sit at identical height
    let env = 1;
    if (t < 0.22) {
      env = 0.5 * (1 - Math.cos((Math.PI * t) / 0.22));
    } else if (t > 0.78) {
      env = 0.5 * (1 - Math.cos((Math.PI * (1 - t)) / 0.22));
    }
    const y = y0 - amp * env * Math.cos((2 * Math.PI * (x - xCenter)) / wavelength);
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

/** Exponential decay curve polyline points for half-life diagram. */
function decayPoints(
  ox: number,
  yTop: number,
  height: number,
  halfLifePx: number,
  tMaxPeriods: number,
  samples = 36
): string {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = (i / samples) * tMaxPeriods;
    const x = ox + u * halfLifePx;
    const y = yTop + height * (1 - Math.pow(0.5, u));
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function AtomQDiagrams({ variant }: { variant: string }) {
  switch (variant) {
    case "thomson": {
      const crossPts: Array<[number, number]> = [
        [88, 46],
        [108, 46],
        [88, 70],
        [108, 70],
        [152, 42],
        [186, 42],
        [220, 42],
        [192, 72],
        [220, 72],
        [220, 102],
      ];
      return (
        <g>
          {/* Uniform B field background divider */}
          <line
            x1={128}
            y1={24}
            x2={128}
            y2={124}
            stroke={Q_AXIS}
            strokeWidth={0.9}
            strokeDasharray="3 3"
          />
          <text x={86} y={19} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            E, B
          </text>
          <text x={182} y={19} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            E を切った後（B のみ）
          </text>

          {/* Magnetic field crosses (into page) */}
          {crossPts.map(([cx, cy], i) => (
            <QBCross key={i} x={cx} y={cy} r={3.4} />
          ))}

          {/* Velocity selector parallel plates */}
          <rect x={48} y={32} width={76} height={4} fill={Q_INK} />
          <text x={56} y={29} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            ＋
          </text>
          <rect x={48} y={80} width={76} height={4} fill={Q_INK} />
          <text x={56} y={94} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            −
          </text>

          {/* Downward electric field arrow inside selector */}
          <QArrow x1={64} y1={39} x2={64} y2={77} color={Q_MUTED} width={1.2} head={4.5} />
          <text x={70} y={50} fontSize={8.5} fill={Q_MUTED}>
            E
          </text>

          {/* Entering electron and velocity v */}
          <circle cx={24} cy={58} r={3.8} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <text x={24} y={48} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            e
            <tspan baselineShift="super" fontSize="70%">
              −
            </tspan>
          </text>
          <QArrow x1={29} y1={58} x2={46} y2={58} color={Q_ACCENT} width={1.3} head={4.6} />
          <text x={37} y={70} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>

          {/* Straight path inside selector */}
          <line
            x1={48}
            y1={58}
            x2={128}
            y2={58}
            stroke={Q_ACCENT}
            strokeWidth={1.3}
            strokeDasharray="3 2"
          />

          {/* Circular deflection arc in B-only region: center O=(128,110), r=52 */}
          <path
            d="M 128 58 A 52 52 0 0 1 180 110"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.5}
          />
          <QArrow x1={172} y1={82} x2={176.2} y2={91.5} color={Q_ACCENT} width={1.2} head={4.6} />

          {/* Center O and radius r */}
          <circle cx={128} cy={110} r={2} fill={Q_INK} />
          <text x={118} y={114} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            O
          </text>
          <line
            x1={128}
            y1={110}
            x2={164.8}
            y2={73.2}
            stroke={Q_MUTED}
            strokeWidth={1}
            strokeDasharray="3 2"
          />
          <text x={144} y={88} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            r
          </text>
        </g>
      );
    }

    case "millikan": {
      return (
        <g>
          {/* Upper plate (+) and lead */}
          <line x1={130} y1={14} x2={130} y2={28} stroke={Q_INK} strokeWidth={1.2} />
          <rect x={54} y={28} width={152} height={5} fill={Q_INK} />
          <text x={66} y={23} fontSize={9} fill={Q_INK} textAnchor="middle">
            ＋
          </text>
          <text x={194} y={23} fontSize={9} fill={Q_INK} textAnchor="middle">
            ＋
          </text>

          {/* Lower plate (-) and lead */}
          <rect x={54} y={107} width={152} height={5} fill={Q_INK} />
          <line x1={130} y1={112} x2={130} y2={126} stroke={Q_INK} strokeWidth={1.2} />
          <text x={66} y={124} fontSize={9} fill={Q_INK} textAnchor="middle">
            −
          </text>
          <text x={194} y={124} fontSize={9} fill={Q_INK} textAnchor="middle">
            −
          </text>

          {/* Uniform downward electric field E */}
          <QArrow x1={78} y1={39} x2={78} y2={100} color={Q_AXIS} width={1.2} head={4.8} />
          <QArrow x1={182} y1={39} x2={182} y2={100} color={Q_AXIS} width={1.2} head={4.8} />
          <text x={192} y={73} fontSize={9.5} fill={Q_MUTED}>
            E
          </text>

          {/* Oil drop (no force vectors) */}
          <circle cx={130} cy={70} r={6.5} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={130} y={56} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m, q (&lt; 0)
          </text>
          <text x={130} y={88} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            静止
          </text>
        </g>
      );
    }

    case "photon_wave": {
      return (
        <g>
          {/* Baseline */}
          <line
            x1={26}
            y1={70}
            x2={204}
            y2={70}
            stroke={Q_AXIS}
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />
          {/* Flat-top photon wave packet with wavelength = 40 (peaks at 80, 120, 160) */}
          <path
            d={photonPacketPath(36, 204, 70, 40, 18, 100)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.6}
          />
          {/* Direction arrow c */}
          <QArrow x1={208} y1={70} x2={238} y2={70} color={Q_ACCENT} width={1.4} head={5} />
          <text x={223} y={62} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            c
          </text>

          {/* Wavelength bracket between exact peaks x=80 and x=120 */}
          <line x1={80} y1={48} x2={80} y2={35} stroke={Q_MUTED} strokeWidth={0.9} strokeDasharray="2 2" />
          <line x1={120} y1={48} x2={120} y2={35} stroke={Q_MUTED} strokeWidth={0.9} strokeDasharray="2 2" />
          <QArrow x1={100} y1={39} x2={80.5} y2={39} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={100} y1={39} x2={119.5} y2={39} color={Q_MUTED} width={1} head={4} />
          <text x={100} y={32} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            λ
          </text>

          {/* Frequency label */}
          <text x={120} y={108} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            振動数 ν
          </text>
        </g>
      );
    }

    case "photoelectric": {
      return (
        <g>
          {/* Glass phototube outline */}
          <rect
            x={70}
            y={30}
            width={142}
            height={80}
            rx={36}
            fill={Q_FILL_ALT}
            stroke={Q_AXIS}
            strokeWidth={1.1}
          />

          {/* Metal emitter plate (W) */}
          <rect
            x={96}
            y={46}
            width={8}
            height={48}
            rx={1}
            fill={Q_ACCENT_FILL}
            stroke={Q_INK}
            strokeWidth={1.4}
          />
          <text x={100} y={124} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            金属 (W)
          </text>

          {/* Collector anode plate */}
          <rect
            x={182}
            y={50}
            width={6}
            height={40}
            rx={1}
            fill="#FFFFFF"
            stroke={Q_INK}
            strokeWidth={1.3}
          />

          {/* Incident light ray */}
          <path
            d={wavePath(170, 16, 112, 52, 4, 3.2)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.35}
          />
          <QArrow x1={116} y1={49.5} x2={105} y2={56.3} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={194} y={20} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            光 (ν)
          </text>

          {/* Emitted photoelectron */}
          <circle cx={128} cy={70} r={3.6} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <QArrow x1={133} y1={70} x2={160} y2={70} color={Q_INK} width={1.2} head={4.6} />
          <text x={144} y={61} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            e
            <tspan baselineShift="super" fontSize="70%">
              −
            </tspan>
          </text>
        </g>
      );
    }

    case "xray_tube": {
      return (
        <g>
          {/* Vacuum glass tube */}
          <rect
            x={46}
            y={18}
            width={162}
            height={66}
            rx={30}
            fill={Q_FILL_ALT}
            stroke={Q_AXIS}
            strokeWidth={1.1}
          />

          {/* External circuit wires */}
          <polyline
            points="70,51 28,51 28,114 118,114"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.2}
          />
          <polyline
            points="174,51 224,51 224,114 124,114"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.2}
          />

          {/* Accelerating voltage battery: - on left (K), + on right (A) */}
          <QBatteryH x={121} y={114} plusLeft={false} />
          <text x={121} y={102} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            V
          </text>

          {/* Cathode filament K */}
          <path
            d="M 70 43 Q 78 46 70 51 Q 78 56 70 59"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.6}
          />
          <text x={72} y={36} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            K
          </text>

          {/* Angled metal target A (\ orientation so front faces down-left) */}
          <polygon
            points="156,38 178,64 186,58 164,32"
            fill={Q_ACCENT_FILL}
            stroke={Q_INK}
            strokeWidth={1.3}
          />
          <text x={186} y={35} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            A
          </text>

          {/* Accelerated electron beam */}
          <QArrow
            x1={78}
            y1={51}
            x2={161}
            y2={51}
            color={Q_INK}
            width={1.2}
            dash="3 2"
            head={4.6}
          />
          <text x={118} y={44} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            e
            <tspan baselineShift="super" fontSize="70%">
              −
            </tspan>
          </text>

          {/* Emitted X-ray heading down-left */}
          <path
            d={wavePath(165, 53, 140, 92, 4, 2.8)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.35}
          />
          <QArrow x1={144} y1={86} x2={137} y2={97} color={Q_ACCENT} width={1.3} head={4.6} />
          <text x={156} y={97} fontSize={8.5} fill={Q_ACCENT}>
            X線
          </text>
        </g>
      );
    }

    case "compton": {
      return (
        <g>
          {/* Horizontal reference line */}
          <line
            x1={108}
            y1={76}
            x2={228}
            y2={76}
            stroke={Q_AXIS}
            strokeWidth={1}
            strokeDasharray="3 3"
          />

          {/* Incident X-ray photon */}
          <path
            d={wavePath(22, 76, 94, 76, 4.5, 3.6)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.4}
          />
          <QArrow x1={92} y1={76} x2={102} y2={76} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={58} y={63} fontSize={8.5} fill={Q_ACCENT} textAnchor="middle">
            X線 (λ)
          </text>

          {/* Scattered X-ray photon at angle theta = 35 deg */}
          <path
            d={wavePath(114, 72, 188, 22, 5, 3.2)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.4}
          />
          <QArrow x1={184} y1={25} x2={194} y2={18} color={Q_ACCENT} width={1.3} head={4.8} />
          <text x={200} y={24} fontSize={9.5} fill={Q_ACCENT}>
            λ′
          </text>

          {/* Scattering angle arc */}
          <path
            d="M 142 76 A 34 34 0 0 0 136.2 56.8"
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.1}
          />
          <text x={150} y={67} fontSize={9} fill={Q_INK}>
            θ
          </text>

          {/* Stationary electron (m) */}
          <circle cx={108} cy={76} r={4.5} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={96} y={93} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            m
          </text>

          {/* Recoil electron */}
          <QArrow x1={109.7} y1={80.7} x2={124} y2={120} color={Q_INK} width={1.25} head={4.8} />
          <text x={132} y={121} fontSize={8.5} fill={Q_INK}>
            e
            <tspan baselineShift="super" fontSize="70%">
              −
            </tspan>
          </text>
        </g>
      );
    }

    case "bragg": {
      const planesY = [58, 84, 110];
      const atomsX = [34, 64, 94, 124, 154, 184, 214];
      return (
        <g>
          {/* Crystal lattice planes and atoms */}
          {planesY.map((py) => (
            <g key={py}>
              <line x1={26} y1={py} x2={220} y2={py} stroke={Q_AXIS} strokeWidth={0.9} />
              {atomsX.map((ax) => (
                <circle
                  key={`${py}-${ax}`}
                  cx={ax}
                  cy={py}
                  r={2.5}
                  fill={Q_FILL}
                  stroke={Q_MUTED}
                  strokeWidth={0.9}
                />
              ))}
            </g>
          ))}

          {/* Upper incident & reflected ray (theta = 30 deg, hitting (124, 58)) */}
          <line x1={64} y1={23.4} x2={124} y2={58} stroke={Q_ACCENT} strokeWidth={1.4} />
          <QArrow x1={82} y1={33.8} x2={98} y2={43} color={Q_ACCENT} width={1.4} head={4.6} />
          <line x1={124} y1={58} x2={184} y2={23.4} stroke={Q_ACCENT} strokeWidth={1.4} />
          <QArrow x1={150} y1={43} x2={166} y2={33.8} color={Q_ACCENT} width={1.4} head={4.6} />

          {/* Lower parallel incident & reflected ray (hitting (124, 84)) */}
          <line x1={34} y1={32} x2={124} y2={84} stroke={Q_ACCENT} strokeWidth={1.2} />
          <QArrow x1={66} y1={50.5} x2={82} y2={59.7} color={Q_ACCENT} width={1.2} head={4.4} />
          <line x1={124} y1={84} x2={214} y2={32} stroke={Q_ACCENT} strokeWidth={1.2} />
          <QArrow x1={166} y1={59.7} x2={182} y2={50.5} color={Q_ACCENT} width={1.2} head={4.4} />

          {/* Wavelength label */}
          <text x={94} y={24} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            λ
          </text>

          {/* Grazing angle theta arc between lattice plane and upper incident ray */}
          <path
            d="M 98 58 A 26 26 0 0 1 101.5 45"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.1}
          />
          <text x={87} y={53} fontSize={9} fill={Q_INK} textAnchor="middle">
            θ
          </text>

          {/* Plane spacing d bracket (no path-difference spoiler) */}
          <line x1={226} y1={84} x2={232} y2={84} stroke={Q_MUTED} strokeWidth={0.9} />
          <line x1={226} y1={110} x2={232} y2={110} stroke={Q_MUTED} strokeWidth={0.9} />
          <QArrow x1={229} y1={97} x2={229} y2={84.5} color={Q_MUTED} width={0.9} head={3.8} />
          <QArrow x1={229} y1={97} x2={229} y2={109.5} color={Q_MUTED} width={0.9} head={3.8} />
          <text x={238} y={100} fontSize={9} fill={Q_INK}>
            d
          </text>
        </g>
      );
    }

    case "de_broglie": {
      const wavePts: string[] = [];
      for (let i = 0; i <= 80; i++) {
        const x = 94 + (i / 80) * 126;
        const y = 72 + 15 * Math.cos((2 * Math.PI * (x - 108)) / 40);
        wavePts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return (
        <g>
          {/* Reference axis */}
          <line
            x1={32}
            y1={72}
            x2={228}
            y2={72}
            stroke={Q_AXIS}
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />

          {/* Moving particle m */}
          <circle cx={48} cy={72} r={9} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <text x={48} y={75} fontSize={9} fill={Q_INK} textAnchor="middle">
            m
          </text>

          {/* Velocity arrow v */}
          <QArrow x1={59} y1={72} x2={87} y2={72} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x={73} y={63} fontSize={9} fill={Q_ACCENT} textAnchor="middle">
            v
          </text>

          {/* Matter wave (peaks at y=57 for x=128, 168, 208) */}
          <path d={wavePts.join(" ")} fill="none" stroke={Q_ACCENT} strokeWidth={1.5} />

          {/* Wavelength bracket λ */}
          <line x1={128} y1={54} x2={128} y2={38} stroke={Q_MUTED} strokeWidth={0.9} strokeDasharray="2 2" />
          <line x1={168} y1={54} x2={168} y2={38} stroke={Q_MUTED} strokeWidth={0.9} strokeDasharray="2 2" />
          <QArrow x1={148} y1={42} x2={128.5} y2={42} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={148} y1={42} x2={167.5} y2={42} color={Q_MUTED} width={1} head={4} />
          <text x={148} y={35} fontSize={9.5} fill={Q_INK} textAnchor="middle">
            λ
          </text>
        </g>
      );
    }

    case "bohr_orbit": {
      return (
        <g>
          {/* Circular orbit (no standing wave spoiler) */}
          <circle
            cx={130}
            cy={72}
            r={44}
            fill="none"
            stroke={Q_MUTED}
            strokeWidth={1.2}
            strokeDasharray="4 3"
          />

          {/* Nucleus */}
          <circle cx={130} cy={72} r={6.5} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={130} y={75} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            ＋
          </text>

          {/* Radius line r */}
          <line x1={130} y1={72} x2={90.1} y2={90.6} stroke={Q_MUTED} strokeWidth={1.1} />
          <text x={106} y={77} fontSize={9} fill={Q_INK} textAnchor="middle">
            r
          </text>

          {/* Electron e- (m) at -35 deg */}
          <circle cx={166} cy={46.8} r={4} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <text x={176} y={48} fontSize={8.5} fill={Q_INK}>
            e
            <tspan baselineShift="super" fontSize="70%">
              −
            </tspan>
            {" (m)"}
          </text>

          {/* Tangential velocity vector v */}
          <QArrow x1={163.5} y1={43.2} x2={148.5} y2={22} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x={162} y={26} fontSize={9} fill={Q_ACCENT}>
            v
          </text>
        </g>
      );
    }

    case "bohr_transition": {
      return (
        <g>
          {/* Energy axis */}
          <QArrow x1={34} y1={118} x2={34} y2={20} color={Q_AXIS} width={1.1} head={4.6} />
          <text x={25} y={26} fontSize={9} fill={Q_MUTED} textAnchor="end">
            E
          </text>

          {/* Upper level E_n */}
          <line x1={70} y1={42} x2={174} y2={42} stroke={Q_INK} strokeWidth={1.6} />
          <text x={63} y={45} fontSize={9.5} fill={Q_INK} textAnchor="end">
            E
            <tspan baselineShift="sub" fontSize="70%">
              n
            </tspan>
          </text>
          <text x={182} y={45} fontSize={8} fill={Q_MUTED}>
            (n &gt; m)
          </text>

          {/* Lower level E_m */}
          <line x1={70} y1={102} x2={174} y2={102} stroke={Q_INK} strokeWidth={1.6} />
          <text x={63} y={105} fontSize={9.5} fill={Q_INK} textAnchor="end">
            E
            <tspan baselineShift="sub" fontSize="70%">
              m
            </tspan>
          </text>

          {/* Transition arrow */}
          <circle cx={116} cy={42} r={4} fill={Q_ACCENT} />
          <QArrow x1={116} y1={47} x2={116} y2={96} color={Q_ACCENT} width={1.4} head={5} />
          <circle
            cx={116}
            cy={102}
            r={4}
            fill="#FFFFFF"
            stroke={Q_ACCENT}
            strokeWidth={1.2}
            strokeDasharray="2 1.5"
          />

          {/* Emitted photon wave */}
          <path
            d={wavePath(124, 72, 186, 72, 3.5, 3.4)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.35}
          />
          <QArrow x1={184} y1={72} x2={195} y2={72} color={Q_ACCENT} width={1.3} head={4.6} />
          <text x={200} y={75} fontSize={8.5} fill={Q_ACCENT}>
            光子 (ν)
          </text>
        </g>
      );
    }

    case "h_levels": {
      // Exact -1/n^2 spacing between yInf=20 and y1=124 (H=104)
      return (
        <g>
          {/* Energy axis */}
          <QArrow x1={28} y1={128} x2={28} y2={16} color={Q_AXIS} width={1.1} head={4.6} />
          <text x={21} y={24} fontSize={9} fill={Q_MUTED} textAnchor="end">
            E
          </text>

          {/* n = infinity (y = 20) */}
          <line
            x1={76}
            y1={20}
            x2={188}
            y2={20}
            stroke={Q_MUTED}
            strokeWidth={1}
            strokeDasharray="4 3"
          />
          <text x={70} y={23} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            n = ∞
          </text>
          <text x={196} y={23} fontSize={8.5} fill={Q_MUTED}>
            0
          </text>

          {/* n = 4 (y = 26.5) */}
          <line x1={76} y1={26.5} x2={188} y2={26.5} stroke={Q_INK} strokeWidth={1.2} />
          <line x1={188} y1={26.5} x2={194} y2={31} stroke={Q_AXIS} strokeWidth={0.8} />
          <text x={196} y={34.5} fontSize={8.5} fill={Q_INK}>
            n = 4
          </text>

          {/* n = 3 (y = 31.6) */}
          <line x1={76} y1={31.6} x2={188} y2={31.6} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={76} y1={31.6} x2={72} y2={33} stroke={Q_AXIS} strokeWidth={0.8} />
          <text x={70} y={35.5} fontSize={8.5} fill={Q_INK} textAnchor="end">
            n = 3
          </text>

          {/* n = 2 (y = 46) */}
          <line x1={76} y1={46} x2={188} y2={46} stroke={Q_INK} strokeWidth={1.4} />
          <text x={70} y={49} fontSize={8.5} fill={Q_INK} textAnchor="end">
            n = 2
          </text>

          {/* n = 1 (y = 124) */}
          <line x1={76} y1={124} x2={188} y2={124} stroke={Q_INK} strokeWidth={1.8} />
          <text x={70} y={127} fontSize={8.5} fill={Q_INK} textAnchor="end">
            n = 1
          </text>
        </g>
      );
    }

    case "rad_plates": {
      return (
        <g>
          {/* Shielded source block with horizontal slit */}
          <path
            d="M 24 46 L 56 46 L 56 65 L 38 65 L 38 75 L 56 75 L 56 94 L 24 94 Z"
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth={1.3}
          />
          <text x={40} y={108} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            線源
          </text>

          {/* Collimated entering beam (no deflection direction shown) */}
          <QArrow x1={52} y1={70} x2={98} y2={70} color={Q_ACCENT} width={1.6} head={5} />
          <text x={76} y={59} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            α, β
            <tspan baselineShift="super" fontSize="70%">
              −
            </tspan>
            , γ
          </text>

          {/* Parallel electric field plates */}
          <rect x={106} y={28} width={112} height={5} fill={Q_INK} />
          <text x={162} y={22} fontSize={9} fill={Q_INK} textAnchor="middle">
            ＋
          </text>
          <rect x={106} y={107} width={112} height={5} fill={Q_INK} />
          <text x={162} y={124} fontSize={9} fill={Q_INK} textAnchor="middle">
            −
          </text>

          {/* Downward electric field arrows */}
          <QArrow x1={124} y1={39} x2={124} y2={100} color={Q_AXIS} width={1.1} head={4.5} />
          <QArrow x1={200} y1={39} x2={200} y2={100} color={Q_AXIS} width={1.1} head={4.5} />
          <text x={228} y={73} fontSize={9} fill={Q_MUTED}>
            E
          </text>

          {/* Neutral placeholder inside field */}
          <text x={162} y={76} fontSize={16} fill={Q_AXIS} textAnchor="middle">
            ?
          </text>
        </g>
      );
    }

    case "half_life": {
      const ox = 46;
      const oy = 114;
      const yTop = 28;
      const h = oy - yTop; // 86
      const tPx = 54;
      return (
        <g>
          <QAxes ox={ox} oy={oy} xEnd={234} yEnd={16} xLabel="t" yLabel="N" />

          {/* Guide line for T */}
          <polyline
            points={`${ox},${yTop + h / 2} ${ox + tPx},${yTop + h / 2} ${ox + tPx},${oy}`}
            fill="none"
            stroke={Q_AXIS}
            strokeWidth={0.9}
            strokeDasharray="3 2"
          />

          {/* Exponential decay curve */}
          <polyline
            points={decayPoints(ox, yTop, h, tPx, 3.25)}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth={1.6}
          />

          {/* Key points */}
          <circle cx={ox} cy={yTop} r={2.5} fill={Q_ACCENT} />
          <circle cx={ox + tPx} cy={yTop + h / 2} r={2.5} fill={Q_ACCENT} />

          {/* Y labels */}
          <text x={ox - 5} y={yTop + 3} fontSize={8.5} fill={Q_INK} textAnchor="end">
            N
            <tspan baselineShift="sub" fontSize="70%">
              0
            </tspan>
          </text>
          <text x={ox - 5} y={yTop + h / 2 + 3} fontSize={8} fill={Q_MUTED} textAnchor="end">
            N
            <tspan baselineShift="sub" fontSize="70%">
              0
            </tspan>
            /2
          </text>

          {/* X labels */}
          <text x={ox} y={oy + 12} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            0
          </text>
          <text x={ox + tPx} y={oy + 12} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            T
          </text>
        </g>
      );
    }

    case "nucleus_radius": {
      const nucleons: Array<[number, number, boolean]> = [
        [130, 70, true],
        [116, 62, false],
        [144, 62, false],
        [116, 78, false],
        [144, 78, true],
        [130, 54, true],
        [130, 86, false],
        [105, 70, true],
        [155, 70, false],
        [121, 44, false],
        [139, 44, true],
        [121, 95, true],
        [139, 95, false],
      ];
      return (
        <g>
          {/* Outer nucleus sphere */}
          <circle cx={130} cy={70} r={40} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.4} />

          {/* Packed nucleons */}
          {nucleons.map(([nx, ny, filled], i) => (
            <circle
              key={i}
              cx={nx}
              cy={ny}
              r={6}
              fill={filled ? Q_ACCENT_FILL : "#FFFFFF"}
              stroke={Q_AXIS}
              strokeWidth={0.9}
            />
          ))}

          {/* Radius arrow R */}
          <circle cx={130} cy={70} r={1.8} fill={Q_INK} />
          <QArrow x1={130} y1={70} x2={166} y2={53} color={Q_ACCENT} width={1.5} head={5} />
          <rect x={144} y={45} width={11} height={11} rx={2} fill={Q_FILL} opacity={0.85} />
          <text x={149.5} y={54} fontSize={9.5} fill={Q_ACCENT} textAnchor="middle">
            R
          </text>

          {/* Mass number label */}
          <text x={130} y={125} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            質量数 A
          </text>
        </g>
      );
    }

    case "mass_defect": {
      return (
        <g>
          {/* Separated nucleons (left) */}
          <circle cx={56} cy={52} r={6} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={84} cy={52} r={6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={56} cy={80} r={6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={84} cy={80} r={6} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <text x={70} y={108} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            ばらばらの核子
          </text>

          {/* Mass difference indicator (no E = Δmc^2 spoiler) */}
          <text x={131} y={55} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            質量差 Δm
          </text>
          <text x={131} y={73} fontSize={14} fill={Q_MUTED} textAnchor="middle">
            &gt;
          </text>

          {/* Bound nucleus (right) */}
          <circle cx={192} cy={66} r={19} fill={Q_FILL} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <circle cx={186} cy={60} r={6} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={198} cy={60} r={6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={186} cy={72} r={6} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.1} />
          <circle cx={198} cy={72} r={6} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.1} />
          <text x={192} y={108} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            原子核
          </text>
        </g>
      );
    }

    case "fission_fusion": {
      return (
        <g>
          {/* Top row: Fission */}
          <text x={36} y={43} fontSize={9} fill={Q_INK} textAnchor="middle">
            核分裂
          </text>
          <circle cx={96} cy={40} r={15} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={122} y1={40} x2={156} y2={40} color={Q_MUTED} width={1.4} head={5} />
          <circle cx={184} cy={27} r={12.5} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={194} cy={54} r={11} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />

          {/* Subtle horizontal divider */}
          <line
            x1={18}
            y1={70}
            x2={242}
            y2={70}
            stroke={Q_AXIS}
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />

          {/* Bottom row: Fusion */}
          <text x={36} y={105} fontSize={9} fill={Q_INK} textAnchor="middle">
            核融合
          </text>
          <circle cx={88} cy={94} r={7} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <circle cx={104} cy={110} r={7} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <QArrow x1={122} y1={102} x2={156} y2={102} color={Q_MUTED} width={1.4} head={5} />
          <circle cx={188} cy={102} r={8.8} fill={Q_ACCENT_FILL} stroke={Q_INK} strokeWidth={1.3} />
        </g>
      );
    }

    default:
      return null;
  }
}
