import React from "react";
import {
  Q_ACCENT,
  Q_ACCENT_FILL,
  Q_AXIS,
  Q_FILL,
  Q_INK,
  Q_MUTED,
  QArrow,
  QAxes,
  QHatchWall,
} from "@/components/question-diagrams/shared";

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <tspan baselineShift="sub" fontSize="70%">
      {children}
    </tspan>
  );
}

function sinePath(
  x0: number,
  y0: number,
  len: number,
  amp: number,
  cycles: number,
  phaseRad = 0,
  steps = 80
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + u * len;
    const y = y0 - amp * Math.sin(u * cycles * Math.PI * 2 + phaseRad);
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function beatsPath(
  x0: number,
  y0: number,
  len: number,
  amp: number,
  envCycles: number,
  carrierCycles: number,
  steps = 260
): { wave: string; envTop: string; envBot: string } {
  const w: string[] = [];
  const et: string[] = [];
  const eb: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + u * len;
    const env = Math.cos(u * envCycles * Math.PI);
    const envAbs = Math.abs(env);
    const y = y0 - amp * env * Math.sin(u * carrierCycles * Math.PI * 2);
    const cmd = i === 0 ? "M" : "L";
    w.push(`${cmd} ${x.toFixed(1)} ${y.toFixed(1)}`);
    et.push(`${cmd} ${x.toFixed(1)} ${(y0 - amp * envAbs).toFixed(1)}`);
    eb.push(`${cmd} ${x.toFixed(1)} ${(y0 + amp * envAbs).toFixed(1)}`);
  }
  return { wave: w.join(" "), envTop: et.join(" "), envBot: eb.join(" ") };
}

function pulsePath(
  x0: number,
  y0: number,
  cx: number,
  halfW: number,
  amp: number,
  steps = 40
): string {
  const x1 = cx - halfW;
  const x2 = cx + halfW;
  const pts: string[] = [`M ${x0.toFixed(1)} ${y0.toFixed(1)}`, `L ${x1.toFixed(1)} ${y0.toFixed(1)}`];
  for (let i = 1; i < steps; i++) {
    const u = i / steps;
    const x = x1 + u * (x2 - x1);
    const y = y0 - amp * Math.sin(u * Math.PI) ** 2;
    pts.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  pts.push(`L ${x2.toFixed(1)} ${y0.toFixed(1)}`);
  return pts.join(" ");
}

/** Double-headed horizontal dimension line with end ticks */
function DimH({
  x1,
  x2,
  y,
  label,
  labelY,
  color = Q_MUTED,
}: {
  x1: number;
  x2: number;
  y: number;
  label: React.ReactNode;
  labelY?: number;
  color?: string;
}) {
  const ly = labelY ?? y + 11;
  return (
    <g>
      <line x1={x1} y1={y - 3} x2={x1} y2={y + 3} stroke={color} strokeWidth={0.9} />
      <line x1={x2} y1={y - 3} x2={x2} y2={y + 3} stroke={color} strokeWidth={0.9} />
      <QArrow x1={x1 + 1} y1={y} x2={x2 - 1} y2={y} color={color} width={0.95} head={4.2} />
      <QArrow x1={x2 - 1} y1={y} x2={x1 + 1} y2={y} color={color} width={0.95} head={4.2} />
      <text x={(x1 + x2) / 2} y={ly} fontSize={8.5} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/** Double-headed vertical dimension line with end ticks */
function DimV({
  x,
  y1,
  y2,
  label,
  labelX,
  anchor = "start",
  color = Q_MUTED,
}: {
  x: number;
  y1: number;
  y2: number;
  label: React.ReactNode;
  labelX?: number;
  anchor?: "start" | "end" | "middle";
  color?: string;
}) {
  const lx = labelX ?? x + 6;
  return (
    <g>
      <line x1={x - 3} y1={y1} x2={x + 3} y2={y1} stroke={color} strokeWidth={0.9} />
      <line x1={x - 3} y1={y2} x2={x + 3} y2={y2} stroke={color} strokeWidth={0.9} />
      <QArrow x1={x} y1={y1 + 1} x2={x} y2={y2 - 1} color={color} width={0.95} head={4.2} />
      <QArrow x1={x} y1={y2 - 1} x2={x} y2={y1 + 1} color={color} width={0.95} head={4.2} />
      <text x={lx} y={(y1 + y2) / 2 + 3} fontSize={8.5} fill={Q_INK} textAnchor={anchor}>
        {label}
      </text>
    </g>
  );
}

function ObserverIcon({ x, y, label = "観測者 O" }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y - 7} r={4.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
      <line x1={x} y1={y - 2.5} x2={x} y2={y + 8} stroke={Q_INK} strokeWidth={1.3} />
      <line x1={x - 5} y1={y + 1} x2={x + 5} y2={y + 1} stroke={Q_INK} strokeWidth={1.2} />
      <line x1={x} y1={y + 8} x2={x - 4} y2={y + 15} stroke={Q_INK} strokeWidth={1.3} />
      <line x1={x} y1={y + 8} x2={x + 4} y2={y + 15} stroke={Q_INK} strokeWidth={1.3} />
      <text x={x} y={y + 27} fontSize={8} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function SourceIcon({ x, y, label }: { x: number; y: number; label: React.ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r={8.5} fill={Q_FILL} stroke={Q_ACCENT} strokeWidth={1.5} />
      <text x={x} y={y + 3} fontSize={8.5} fontWeight={600} fill={Q_ACCENT} textAnchor="middle">
        S
      </text>
      <text x={x} y={y + 22} fontSize={8} fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function StandingWaveBase({ mode }: { mode: "aa" | "an" }) {
  const x0 = 32;
  const y0 = 70;
  const len = 195;
  const amp = 31;
  const nodes = [32, 97, 162, 227];
  const antinodes = [64.5, 129.5, 194.5];
  return (
    <g>
      <line x1={22} y1={y0} x2={238} y2={y0} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
      <path d={sinePath(x0, y0, len, amp, 1.5)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
      <path
        d={sinePath(x0, y0, len, -amp, 1.5)}
        fill="none"
        stroke={Q_ACCENT}
        strokeWidth={1.2}
        strokeDasharray="4 2.5"
      />
      {nodes.map((nx) => (
        <g key={`n-${nx}`}>
          <circle cx={nx} cy={y0} r={2.3} fill={Q_INK} />
          <text x={nx} y={29} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            節
          </text>
        </g>
      ))}
      {antinodes.map((ax) => (
        <text key={`a-${ax}`} x={ax} y={29} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
          腹
        </text>
      ))}
      {mode === "aa" ? (
        <g>
          <line x1={64.5} y1={y0 + amp + 2} x2={64.5} y2={121} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <line x1={129.5} y1={y0 + amp + 2} x2={129.5} y2={121} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <DimH x1={64.5} x2={129.5} y={117} label="?" labelY={129} color={Q_ACCENT} />
        </g>
      ) : (
        <g>
          <line x1={129.5} y1={y0 + amp + 2} x2={129.5} y2={121} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <line x1={162} y1={y0 + 3} x2={162} y2={121} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <DimH x1={129.5} x2={162} y={117} label="?" labelY={129} color={Q_ACCENT} />
        </g>
      )}
    </g>
  );
}

export function WaveOptQDiagrams({ variant }: { variant: string }) {
  switch (variant) {
    // ── wave_basic (wb-*) ────────────────────────────────────────────────
    case "waveBasic":
      return (
        <g>
          <QAxes ox={36} oy={74} xEnd={236} yEnd={22} xLabel="x" yLabel="y" />
          <path d={sinePath(36, 74, 188, 28, 1.5)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
          <line x1={67.3} y1={46} x2={67.3} y2={30} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <line x1={192.7} y1={46} x2={192.7} y2={30} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <DimH x1={67.3} x2={192.7} y={33} label="λ" labelY={27} />
          <QArrow x1={162} y1={116} x2={212} y2={116} color={Q_ACCENT} width={1.4} />
          <text x={187} y={128} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            速さ v
          </text>
          <text x={30} y={49} fontSize={8} fill={Q_MUTED} textAnchor="end">
            A
          </text>
          <text x={30} y={105} fontSize={8} fill={Q_MUTED} textAnchor="end">
            −A
          </text>
        </g>
      );

    case "sineWavePlus":
      return (
        <g>
          <text x={74} y={21} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            x = 0 の振動
          </text>
          <QAxes ox={30} oy={72} xEnd={124} yEnd={30} xLabel="t" yLabel="y" />
          <path d={sinePath(30, 72, 82, 26, 1.25)} fill="none" stroke={Q_ACCENT} strokeWidth={1.7} />
          <line x1={95.6} y1={72} x2={95.6} y2={108} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2 2" />
          <DimH x1={30} x2={95.6} y={105} label="T" labelY={116} />
          <text x={25} y={49} fontSize={8} fill={Q_MUTED} textAnchor="end">
            A
          </text>
          <text x={25} y={101} fontSize={8} fill={Q_MUTED} textAnchor="end">
            −A
          </text>
          {/* Direction panel on right (no t=0 y-x curve to avoid leaking sign) */}
          <line x1={144} y1={72} x2={236} y2={72} stroke={Q_AXIS} strokeWidth={1.1} />
          <circle cx={152} cy={72} r={3} fill={Q_ACCENT} />
          <text x={152} y={85} fontSize={8} fill={Q_INK} textAnchor="middle">
            0
          </text>
          <circle cx={216} cy={72} r={3} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
          <text x={216} y={85} fontSize={8} fill={Q_INK} textAnchor="middle">
            x
          </text>
          <QArrow x1={158} y1={52} x2={212} y2={52} color={Q_ACCENT} width={1.5} />
          <text x={185} y={44} fontSize={8} fill={Q_INK} textAnchor="middle">
            +x 方向へ進行
          </text>
          <text x={185} y={105} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            波長 λ・周期 T
          </text>
        </g>
      );

    case "sineWaveMinus":
      return (
        <g>
          <text x={74} y={21} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            x = 0 の振動
          </text>
          <QAxes ox={30} oy={72} xEnd={124} yEnd={30} xLabel="t" yLabel="y" />
          <path d={sinePath(30, 72, 82, 26, 1.25)} fill="none" stroke={Q_ACCENT} strokeWidth={1.7} />
          <line x1={95.6} y1={72} x2={95.6} y2={108} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2 2" />
          <DimH x1={30} x2={95.6} y={105} label="T" labelY={116} />
          <text x={25} y={49} fontSize={8} fill={Q_MUTED} textAnchor="end">
            A
          </text>
          <text x={25} y={101} fontSize={8} fill={Q_MUTED} textAnchor="end">
            −A
          </text>
          {/* Direction panel on right (no t=0 y-x curve to avoid leaking sign) */}
          <line x1={144} y1={72} x2={236} y2={72} stroke={Q_AXIS} strokeWidth={1.1} />
          <circle cx={152} cy={72} r={3} fill={Q_ACCENT} />
          <text x={152} y={85} fontSize={8} fill={Q_INK} textAnchor="middle">
            0
          </text>
          <circle cx={216} cy={72} r={3} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.3} />
          <text x={216} y={85} fontSize={8} fill={Q_INK} textAnchor="middle">
            x
          </text>
          <QArrow x1={212} y1={52} x2={158} y2={52} color={Q_ACCENT} width={1.5} />
          <text x={185} y={44} fontSize={8} fill={Q_INK} textAnchor="middle">
            −x 方向へ進行
          </text>
          <text x={185} y={105} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            波長 λ・周期 T
          </text>
        </g>
      );

    case "waveProfile":
      return (
        <g>
          <QAxes ox={32} oy={74} xEnd={236} yEnd={22} xLabel="x" yLabel="y" />
          <path d={sinePath(32, 74, 192, 28, 2)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
          <line x1={56} y1={46} x2={56} y2={28} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <line x1={152} y1={46} x2={152} y2={28} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <DimH x1={56} x2={152} y={31} label="λ" labelY={25} />
          <text x={130} y={124} fontSize={8.2} fill={Q_MUTED} textAnchor="middle">
            波長 λ の正弦波上の 2 点間の距離 d
          </text>
        </g>
      );

    case "slopeVelQ":
      return (
        <g>
          <QAxes ox={36} oy={74} xEnd={236} yEnd={22} xLabel="x" yLabel="y" />
          <path d={sinePath(36, 74, 192, 32, 1.6)} fill="none" stroke={Q_ACCENT} strokeWidth={1.9} />
          <QArrow x1={154} y1={24} x2={208} y2={24} color={Q_ACCENT} width={1.4} />
          <text x={181} y={18} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            進行方向 (+x)
          </text>
          {/* Point P on positive-slope segment: x=166, u=(166-36)/192, angle=2pi*1.6*u=2pi*1.0833 */}
          <circle cx={166} cy={58} r={4} fill={Q_ACCENT} stroke="#FFFFFF" strokeWidth={1.2} />
          <text x={156} y={53} fontSize={9} fontWeight={600} fill={Q_INK} textAnchor="end">
            P
          </text>
          <text x={134} y={125} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            位置 P の媒質はどちら向きに動く？
          </text>
        </g>
      );

    case "transverseAmp":
      return (
        <g>
          <QAxes ox={38} oy={72} xEnd={234} yEnd={22} xLabel="x" yLabel="y" />
          <line x1={38} y1={42} x2={224} y2={42} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="3 2" />
          <line x1={38} y1={102} x2={224} y2={102} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="3 2" />
          <path d={sinePath(38, 72, 184, 30, 1.5)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
          <text x={32} y={45} fontSize={8} fill={Q_INK} textAnchor="end">
            +A
          </text>
          <text x={32} y={75} fontSize={8} fill={Q_INK} textAnchor="end">
            0
          </text>
          <text x={32} y={105} fontSize={8} fill={Q_INK} textAnchor="end">
            −A
          </text>
          <text x={134} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            各媒質は y 軸方向に単振動
          </text>
        </g>
      );

    case "longitudinalWaveQ":
      return (
        <g>
          <QAxes ox={36} oy={68} xEnd={236} yEnd={20} xLabel="x" yLabel="y" />
          <path d={sinePath(36, 68, 192, 28, 1.5)} fill="none" stroke={Q_ACCENT} strokeWidth={1.85} />
          <text x={134} y={114} fontSize={8} fill={Q_INK} textAnchor="middle">
            +x 方向の変位を +y として表示
          </text>
          <QArrow x1={116} y1={121} x2={148} y2={121} color={Q_AXIS} width={0.95} head={4.2} />
          <QArrow x1={148} y1={121} x2={116} y2={121} color={Q_AXIS} width={0.95} head={4.2} />
          <text x={132} y={131} fontSize={8} fill={Q_INK} textAnchor="middle">
            媒質の振動方向
          </text>
        </g>
      );

    case "superposition":
      return (
        <g>
          <line x1={26} y1={96} x2={234} y2={96} stroke={Q_AXIS} strokeWidth={1.1} />
          <path
            d={`${pulsePath(26, 96, 130, 48, 34)} L 234 96`}
            fill={Q_ACCENT_FILL}
            stroke={Q_ACCENT}
            strokeWidth={1.6}
          />
          <path
            d={`${pulsePath(26, 96, 130, 26, 20)} L 234 96`}
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.4}
            strokeDasharray="4 2"
          />
          <line x1={130} y1={28} x2={130} y2={106} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="2 2" />
          <text x={130} y={118} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            重なる点 x
          </text>
          <text x={88} y={58} fontSize={8.5} fill={Q_ACCENT} textAnchor="end">
            波 1 (y<Sub>1</Sub>)
          </text>
          <line x1={170} y1={76} x2={145} y2={85} stroke={Q_MUTED} strokeWidth={0.8} />
          <text x={172} y={76} fontSize={8.5} fill={Q_INK} textAnchor="start">
            波 2 (y<Sub>2</Sub>)
          </text>
        </g>
      );

    case "wavePass":
      return (
        <g>
          <line x1={24} y1={88} x2={236} y2={88} stroke={Q_AXIS} strokeWidth={1.1} />
          <path
            d={`${pulsePath(24, 88, 72, 24, 34)} L 122 88`}
            fill={Q_ACCENT_FILL}
            stroke={Q_ACCENT}
            strokeWidth={1.6}
          />
          <path
            d={`${pulsePath(138, 88, 188, 22, 22)} L 236 88`}
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth={1.5}
          />
          <QArrow x1={54} y1={38} x2={92} y2={38} color={Q_ACCENT} width={1.3} />
          <text x={72} y={32} fontSize={8} fill={Q_INK} textAnchor="middle">
            波 1
          </text>
          <QArrow x1={206} y1={48} x2={168} y2={48} color={Q_INK} width={1.3} />
          <text x={188} y={42} fontSize={8} fill={Q_INK} textAnchor="middle">
            波 2
          </text>
          <text x={130} y={114} fontSize={8.2} fill={Q_MUTED} textAnchor="middle">
            重なり合って通過した後は？
          </text>
        </g>
      );

    case "standingWaveAA":
      return <StandingWaveBase mode="aa" />;

    case "standingWaveAN":
      return <StandingWaveBase mode="an" />;

    case "freeEndQ":
      return (
        <g>
          <line x1={26} y1={82} x2={208} y2={82} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          {/* Smooth vertical pole and sliding free-end ring */}
          <line x1={208} y1={24} x2={208} y2={118} stroke={Q_INK} strokeWidth={1.8} />
          <path d={`${pulsePath(26, 82, 108, 32, 34)} L 204 82`} fill="none" stroke={Q_ACCENT} strokeWidth={1.9} />
          <circle cx={208} cy={82} r={4.2} fill="#FFFFFF" stroke={Q_INK} strokeWidth={1.6} />
          <QArrow x1={88} y1={34} x2={132} y2={34} color={Q_ACCENT} width={1.4} />
          <text x={108} y={27} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            入射波
          </text>
          <text x={208} y={130} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            自由端
          </text>
        </g>
      );

    case "fixedEndQ":
      return (
        <g>
          <line x1={26} y1={82} x2={206} y2={82} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <QHatchWall x1={206} y1={24} x2={206} y2={116} count={10} dx={5} dy={4} />
          <path d={`${pulsePath(26, 82, 108, 32, 34)} L 206 82`} fill="none" stroke={Q_ACCENT} strokeWidth={1.9} />
          <circle cx={206} cy={82} r={3} fill={Q_INK} />
          <QArrow x1={88} y1={34} x2={132} y2={34} color={Q_ACCENT} width={1.4} />
          <text x={108} y={27} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            入射波
          </text>
          <text x={206} y={130} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            固定端
          </text>
        </g>
      );

    case "beatsWave": {
      const b = beatsPath(26, 72, 208, 30, 2.5, 19);
      return (
        <g>
          <line x1={22} y1={72} x2={238} y2={72} stroke={Q_AXIS} strokeWidth={0.9} />
          <path d={b.envTop} fill="none" stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          <path d={b.envBot} fill="none" stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          <path d={b.wave} fill="none" stroke={Q_ACCENT} strokeWidth={1.25} />
          <text x={130} y={24} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            2 音の重ね合わせ（うなり）
          </text>
          <QArrow x1={202} y1={116} x2={234} y2={116} color={Q_AXIS} width={1} head={4.2} />
          <text x={234} y={128} fontSize={8.5} fill={Q_MUTED} textAnchor="end">
            t
          </text>
        </g>
      );
    }

    case "stringTension":
      return (
        <g>
          <QHatchWall x1={38} y1={38} x2={38} y2={92} count={7} dx={-5} dy={4} />
          <line x1={38} y1={65} x2={182} y2={65} stroke={Q_INK} strokeWidth={1.8} />
          <QArrow x1={182} y1={65} x2={224} y2={65} color={Q_ACCENT} width={1.5} />
          <text x={204} y={55} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            張力 S
          </text>
          <text x={110} y={54} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            一様な弦（線密度 ρ）
          </text>
          <text x={130} y={108} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            横波が伝わる速さ v は？
          </text>
        </g>
      );

    case "stringFixedLen":
      return (
        <g>
          <QHatchWall x1={42} y1={36} x2={42} y2={90} count={7} dx={-5} dy={4} />
          <QHatchWall x1={218} y1={36} x2={218} y2={90} count={7} dx={5} dy={4} />
          <line x1={42} y1={63} x2={218} y2={63} stroke={Q_INK} strokeWidth={1.9} />
          <DimH x1={42} x2={218} y={102} label="弦の長さ l" labelY={114} />
          <text x={130} y={44} fontSize={8.2} fill={Q_MUTED} textAnchor="middle">
            両端固定・n 倍振動
          </text>
        </g>
      );

    case "stringFixedSetup":
      return (
        <g>
          <QHatchWall x1={42} y1={38} x2={42} y2={90} count={7} dx={-5} dy={4} />
          <QHatchWall x1={218} y1={38} x2={218} y2={90} count={7} dx={5} dy={4} />
          <line x1={42} y1={64} x2={218} y2={64} stroke={Q_INK} strokeWidth={1.9} />
          <text x={130} y={52} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            線密度 ρ・張力 S
          </text>
          <DimH x1={42} x2={218} y={102} label="l" labelY={114} />
          <text x={130} y={26} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            両端固定の弦（基本振動数 f<Sub>1</Sub>）
          </text>
        </g>
      );

    case "openPipeQ":
      return (
        <g>
          <rect x={46} y={46} width={168} height={42} fill={Q_FILL} stroke="none" />
          <line x1={46} y1={46} x2={214} y2={46} stroke={Q_INK} strokeWidth={2} />
          <line x1={46} y1={88} x2={214} y2={88} stroke={Q_INK} strokeWidth={2} />
          <text x={130} y={71} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            空気（音速 V）
          </text>
          <text x={46} y={37} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            開端
          </text>
          <text x={214} y={37} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            開端
          </text>
          <DimH x1={46} x2={214} y={106} label="l" labelY={118} />
        </g>
      );

    case "closedPipeQ":
      return (
        <g>
          <rect x={46} y={46} width={168} height={42} fill={Q_FILL} stroke="none" />
          <line x1={46} y1={46} x2={214} y2={46} stroke={Q_INK} strokeWidth={2} />
          <line x1={46} y1={88} x2={214} y2={88} stroke={Q_INK} strokeWidth={2} />
          <QHatchWall x1={46} y1={44} x2={46} y2={90} count={6} dx={-5} dy={4} />
          <text x={132} y={71} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            空気（音速 V）
          </text>
          <text x={46} y={37} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            閉端
          </text>
          <text x={214} y={37} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            開端
          </text>
          <DimH x1={46} x2={214} y={106} label="l" labelY={118} />
        </g>
      );

    case "closedPipeCorrQ":
      return (
        <g>
          <rect x={40} y={48} width={154} height={42} fill={Q_FILL} stroke="none" />
          <line x1={40} y1={48} x2={194} y2={48} stroke={Q_INK} strokeWidth={2} />
          <line x1={40} y1={90} x2={194} y2={90} stroke={Q_INK} strokeWidth={2} />
          <QHatchWall x1={40} y1={46} x2={40} y2={92} count={6} dx={-5} dy={4} />
          <line x1={216} y1={34} x2={216} y2={104} stroke={Q_ACCENT} strokeWidth={1.1} strokeDasharray="3 2" />
          <text x={216} y={24} fontSize={8} fill={Q_ACCENT} textAnchor="middle">
            腹
          </text>
          <line x1={194} y1={36} x2={194} y2={48} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <DimH x1={194} x2={216} y={40} label="Δl" labelY={33} color={Q_ACCENT} />
          <DimH x1={40} x2={194} y={108} label="l" labelY={120} />
          <text x={118} y={73} fontSize={8} fill={Q_INK} textAnchor="middle">
            閉管
          </text>
        </g>
      );

    // ── wave_opt (wo-*) ──────────────────────────────────────────────────
    case "dopplerGeneral":
      return (
        <g>
          <line x1={24} y1={82} x2={236} y2={82} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <QArrow x1={100} y1={24} x2={166} y2={24} color={Q_MUTED} width={1.1} />
          <text x={133} y={18} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            正の向き (S → O)
          </text>
          <SourceIcon x={62} y={74} label={<>音源 (f)</>} />
          <QArrow x1={74} y1={74} x2={108} y2={74} color={Q_ACCENT} width={1.5} />
          <text x={91} y={66} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>s</Sub>
          </text>
          <ObserverIcon x={182} y={72} label="観測者 O" />
          <QArrow x1={192} y1={74} x2={224} y2={74} color={Q_ACCENT} width={1.5} />
          <text x={208} y={66} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>o</Sub>
          </text>
          <text x={130} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            無風・音速 V
          </text>
        </g>
      );

    case "dopplerObsApproach":
      return (
        <g>
          <circle cx={68} cy={70} r={34} fill="none" stroke={Q_AXIS} strokeWidth={0.9} />
          <circle cx={68} cy={70} r={46} fill="none" stroke={Q_AXIS} strokeWidth={0.9} />
          <SourceIcon x={68} y={70} label="音源 (静止)" />
          <ObserverIcon x={196} y={68} label="観測者 O" />
          <QArrow x1={186} y1={70} x2={148} y2={70} color={Q_ACCENT} width={1.5} />
          <text x={167} y={62} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>o</Sub>
          </text>
          <text x={130} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            無風・音速 V・振動数 f
          </text>
        </g>
      );

    case "dopplerObsRecede":
      return (
        <g>
          <circle cx={68} cy={70} r={34} fill="none" stroke={Q_AXIS} strokeWidth={0.9} />
          <circle cx={68} cy={70} r={46} fill="none" stroke={Q_AXIS} strokeWidth={0.9} />
          <SourceIcon x={68} y={70} label="音源 (静止)" />
          <ObserverIcon x={176} y={68} label="観測者 O" />
          <QArrow x1={186} y1={70} x2={224} y2={70} color={Q_ACCENT} width={1.5} />
          <text x={205} y={62} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>o</Sub>
          </text>
          <text x={130} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            無風・音速 V・振動数 f
          </text>
        </g>
      );

    case "dopplerSrcApproach":
      return (
        <g>
          <line x1={26} y1={80} x2={234} y2={80} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <SourceIcon x={68} y={72} label="音源 S" />
          <QArrow x1={80} y1={72} x2={122} y2={72} color={Q_ACCENT} width={1.5} />
          <text x={101} y={63} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>s</Sub>
          </text>
          <ObserverIcon x={198} y={70} label="観測者 (静止)" />
          <text x={130} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            無風・音速 V・振動数 f（音源が近づく）
          </text>
        </g>
      );

    case "dopplerSrcRecede":
      return (
        <g>
          <line x1={26} y1={80} x2={234} y2={80} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <SourceIcon x={82} y={72} label="音源 S" />
          <QArrow x1={70} y1={72} x2={30} y2={72} color={Q_ACCENT} width={1.5} />
          <text x={50} y={63} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>s</Sub>
          </text>
          <ObserverIcon x={196} y={70} label="観測者 (静止)" />
          <text x={130} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            無風・音速 V・振動数 f（遠ざかる）
          </text>
        </g>
      );

    case "dopplerWind":
      return (
        <g>
          <line x1={24} y1={84} x2={236} y2={84} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <QArrow x1={96} y1={23} x2={164} y2={23} color={Q_MUTED} width={1.1} />
          <text x={130} y={18} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            正の向き (S → O)
          </text>
          <QArrow x1={98} y1={42} x2={160} y2={42} color={Q_ACCENT} width={1.2} dash="4 2" />
          <text x={129} y={36} fontSize={8.2} fill={Q_ACCENT} textAnchor="middle">
            風速 w
          </text>
          <SourceIcon x={60} y={76} label="音源 (f)" />
          <QArrow x1={72} y1={76} x2={106} y2={76} color={Q_ACCENT} width={1.5} />
          <text x={89} y={68} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>s</Sub>
          </text>
          <ObserverIcon x={182} y={74} label="観測者 O" />
          <QArrow x1={192} y1={76} x2={224} y2={76} color={Q_ACCENT} width={1.5} />
          <text x={208} y={68} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            v<Sub>o</Sub>
          </text>
          <text x={130} y={125} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            静止空気中の音速 V
          </text>
        </g>
      );

    case "dopplerWallQ":
      return (
        <g>
          <line x1={24} y1={74} x2={236} y2={74} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          <SourceIcon x={54} y={70} label="S (f)" />
          <ObserverIcon x={96} y={68} label="O (静止)" />
          <line x1={202} y1={32} x2={202} y2={112} stroke={Q_INK} strokeWidth={3.2} />
          <QArrow x1={197} y1={70} x2={156} y2={70} color={Q_ACCENT} width={1.6} />
          <text x={176} y={61} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            速さ u
          </text>
          <text x={202} y={124} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            反射板
          </text>
          <text x={118} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            音速 V（S・O は静止）
          </text>
        </g>
      );

    case "refractionQ":
      return (
        <g>
          <rect x={24} y={70} width={212} height={54} fill={Q_FILL} stroke="none" />
          <line x1={24} y1={70} x2={236} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={18} x2={130} y2={124} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          {/* Incident ray */}
          <QArrow x1={78} y1={22} x2={130} y2={70} color={Q_ACCENT} width={1.7} />
          {/* Refracted ray */}
          <QArrow x1={130} y1={70} x2={160} y2={124} color={Q_ACCENT} width={1.7} />
          {/* Angle arcs */}
          <path d="M 130 48 A 22 22 0 0 0 113.8 55.1" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={118} y={44} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            i
          </text>
          <path d="M 130 94 A 24 24 0 0 0 141.7 91" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={139} y={106} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            r
          </text>
          <text x={28} y={44} fontSize={8} fill={Q_INK}>
            媒質 1
          </text>
          <text x={28} y={56} fontSize={8} fill={Q_MUTED}>
            n<Sub>1</Sub>, v<Sub>1</Sub>, λ<Sub>1</Sub>
          </text>
          <text x={28} y={90} fontSize={8} fill={Q_INK}>
            媒質 2
          </text>
          <text x={28} y={102} fontSize={8} fill={Q_MUTED}>
            n<Sub>2</Sub>, v<Sub>2</Sub>, λ<Sub>2</Sub>
          </text>
        </g>
      );

    case "refractionMedia":
      return (
        <g>
          <rect x={116} y={28} width={108} height={84} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={38} y1={70} x2={114} y2={70} color={Q_ACCENT} width={1.7} />
          <QArrow x1={118} y1={70} x2={204} y2={70} color={Q_ACCENT} width={1.7} />
          <text x={72} y={48} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            真空
          </text>
          <text x={72} y={60} fontSize={8.2} fill={Q_MUTED} textAnchor="middle">
            f, λ
          </text>
          <text x={170} y={48} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            媒質（屈折率 n）
          </text>
          <text x={170} y={92} fontSize={8.2} fill={Q_MUTED} textAnchor="middle">
            f&apos; = ?, λ&apos; = ?
          </text>
        </g>
      );

    case "totalReflQ":
      return (
        <g>
          <line x1={24} y1={70} x2={236} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={20} x2={130} y2={120} stroke={Q_AXIS} strokeWidth={1} strokeDasharray="3 2" />
          <QArrow x1={76} y1={26} x2={130} y2={70} color={Q_ACCENT} width={1.7} />
          <path d="M 130 48 A 22 22 0 0 0 112.9 56.1" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={115} y={42} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            θ<Sub>c</Sub>
          </text>
          <text x={32} y={56} fontSize={8.5} fill={Q_INK}>
            媒質 1 (n<Sub>1</Sub>)
          </text>
          <text x={32} y={90} fontSize={8.5} fill={Q_INK}>
            媒質 2 (n<Sub>2</Sub>)
          </text>
          <text x={178} y={96} fontSize={8.5} fill={Q_MUTED} textAnchor="middle">
            全反射の条件は？
          </text>
        </g>
      );

    case "twoSourceQ":
      return (
        <g>
          <circle cx={58} cy={42} r={4.5} fill={Q_FILL} stroke={Q_ACCENT} strokeWidth={1.5} />
          <text x={44} y={45} fontSize={8.5} fill={Q_INK} textAnchor="end">
            S<Sub>1</Sub>
          </text>
          <circle cx={58} cy={102} r={4.5} fill={Q_FILL} stroke={Q_ACCENT} strokeWidth={1.5} />
          <text x={44} y={105} fontSize={8.5} fill={Q_INK} textAnchor="end">
            S<Sub>2</Sub>
          </text>
          <line x1={62} y1={43} x2={202} y2={62} stroke={Q_ACCENT} strokeWidth={1.4} />
          <line x1={62} y1={100} x2={202} y2={62} stroke={Q_ACCENT} strokeWidth={1.4} />
          <circle cx={204} cy={62} r={3.5} fill={Q_INK} />
          <text x={214} y={65} fontSize={9} fontWeight={600} fill={Q_INK}>
            P
          </text>
          <text x={136} y={44} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            l<Sub>1</Sub>
          </text>
          <text x={138} y={92} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            l<Sub>2</Sub>
          </text>
          <text x={130} y={124} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            波長 λ の 2 波源からの距離 l<Sub>1</Sub>, l<Sub>2</Sub>
          </text>
        </g>
      );

    case "opticalPathQ":
      return (
        <g>
          <rect x={98} y={32} width={64} height={68} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          <QArrow x1={40} y1={66} x2={96} y2={66} color={Q_ACCENT} width={1.6} />
          <QArrow x1={100} y1={66} x2={160} y2={66} color={Q_ACCENT} width={1.6} />
          <QArrow x1={164} y1={66} x2={220} y2={66} color={Q_ACCENT} width={1.6} />
          <text x={130} y={52} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            屈折率 n
          </text>
          <DimH x1={98} x2={162} y={114} label="d" labelY={126} />
          <text x={68} y={56} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            真空
          </text>
          <text x={192} y={56} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            真空
          </text>
        </g>
      );

    case "youngQ":
      return (
        <g>
          {/* Double-slit barrier */}
          <line x1={62} y1={22} x2={62} y2={48} stroke={Q_INK} strokeWidth={2.6} />
          <line x1={62} y1={56} x2={62} y2={84} stroke={Q_INK} strokeWidth={2.6} />
          <line x1={62} y1={92} x2={62} y2={114} stroke={Q_INK} strokeWidth={2.6} />
          <text x={50} y={55} fontSize={8} fill={Q_INK} textAnchor="end">
            S<Sub>1</Sub>
          </text>
          <text x={50} y={91} fontSize={8} fill={Q_INK} textAnchor="end">
            S<Sub>2</Sub>
          </text>
          <DimV x={32} y1={52} y2={88} label="d" labelX={25} anchor="end" />
          {/* Screen */}
          <line x1={206} y1={22} x2={206} y2={114} stroke={Q_INK} strokeWidth={2} />
          <line x1={62} y1={70} x2={206} y2={70} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          {/* Rays to P */}
          <line x1={62} y1={52} x2={206} y2={36} stroke={Q_ACCENT} strokeWidth={1.3} />
          <line x1={62} y1={88} x2={206} y2={36} stroke={Q_ACCENT} strokeWidth={1.3} />
          <circle cx={206} cy={36} r={2.5} fill={Q_ACCENT} />
          <text x={213} y={39} fontSize={8.5} fill={Q_INK}>
            P
          </text>
          <text x={213} y={73} fontSize={8.5} fill={Q_INK}>
            O
          </text>
          <DimV x={226} y1={36} y2={70} label="x" labelX={233} />
          <DimH x1={62} x2={206} y={122} label="L" labelY={132} />
          <text x={206} y={17} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            スクリーン
          </text>
        </g>
      );

    case "youngFilmQ":
      return (
        <g>
          <line x1={62} y1={22} x2={62} y2={48} stroke={Q_INK} strokeWidth={2.6} />
          <line x1={62} y1={56} x2={62} y2={84} stroke={Q_INK} strokeWidth={2.6} />
          <line x1={62} y1={92} x2={62} y2={114} stroke={Q_INK} strokeWidth={2.6} />
          {/* Thin film in front of upper slit S1 */}
          <rect x={44} y={44} width={10} height={18} fill={Q_ACCENT_FILL} stroke={Q_ACCENT} strokeWidth={1.2} />
          <text x={38} y={38} fontSize={7.8} fill={Q_ACCENT} textAnchor="middle">
            薄膜 (n, t)
          </text>
          <DimV x={32} y1={52} y2={88} label="d" labelX={25} anchor="end" />
          {/* Screen */}
          <line x1={206} y1={22} x2={206} y2={114} stroke={Q_INK} strokeWidth={2} />
          <line x1={62} y1={70} x2={206} y2={70} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          <text x={213} y={73} fontSize={8.5} fill={Q_INK}>
            O
          </text>
          <text x={206} y={17} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            スクリーン
          </text>
          <DimH x1={62} x2={206} y={122} label="L" labelY={132} />
        </g>
      );

    case "gratingQ":
      return (
        <g>
          {/* Grating with 4 slits at y=48,68,88,108 */}
          <line x1={76} y1={34} x2={76} y2={45} stroke={Q_INK} strokeWidth={2.8} />
          <line x1={76} y1={51} x2={76} y2={65} stroke={Q_INK} strokeWidth={2.8} />
          <line x1={76} y1={71} x2={76} y2={85} stroke={Q_INK} strokeWidth={2.8} />
          <line x1={76} y1={91} x2={76} y2={105} stroke={Q_INK} strokeWidth={2.8} />
          <line x1={76} y1={111} x2={76} y2={122} stroke={Q_INK} strokeWidth={2.8} />
          {/* Incoming horizontal rays */}
          {[48, 68, 88, 108].map((y) => (
            <g key={y}>
              <QArrow x1={24} y1={y} x2={72} y2={y} color={Q_AXIS} width={1.2} head={4.4} />
              <QArrow x1={78} y1={y} x2={170} y2={y - 30} color={Q_ACCENT} width={1.4} head={4.6} />
            </g>
          ))}
          <DimV x={20} y1={68} y2={88} label="d" labelX={16} anchor="end" />
          {/* Angle theta reference from bottom-second slit y=88 */}
          <line x1={76} y1={88} x2={156} y2={88} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          <path d="M 118 88 A 42 42 0 0 0 116 74.9" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={125} y={84} fontSize={8.5} fill={Q_INK}>
            θ
          </text>
          <text x={44} y={32} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            入射光 (λ)
          </text>
          <text x={208} y={56} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            回折光
          </text>
        </g>
      );

    case "reflPhaseQ":
      return (
        <g>
          <line x1={24} y1={70} x2={236} y2={70} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={20} x2={130} y2={114} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          <QArrow x1={118} y1={22} x2={129} y2={69} color={Q_ACCENT} width={1.6} />
          <QArrow x1={131} y1={69} x2={142} y2={22} color={Q_INK} width={1.6} />
          <text x={42} y={54} fontSize={8.5} fill={Q_INK}>
            媒質 1 (n<Sub>1</Sub>)
          </text>
          <text x={42} y={96} fontSize={8.5} fill={Q_INK}>
            媒質 2 (n<Sub>2</Sub>)
          </text>
          <text x={190} y={48} fontSize={7.8} fill={Q_MUTED} textAnchor="middle">
            ほぼ垂直に入射
          </text>
        </g>
      );

    case "thinFilmQ":
      return (
        <g>
          <rect x={28} y={60} width={204} height={38} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.2} />
          <line x1={104} y1={24} x2={104} y2={112} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          {/* Incident, reflected 1, refracted, bottom reflected, reflected 2 */}
          <QArrow x1={62} y1={18} x2={104} y2={60} color={Q_ACCENT} width={1.5} head={4.5} />
          <QArrow x1={104} y1={60} x2={146} y2={18} color={Q_INK} width={1.4} head={4.5} />
          <line x1={104} y1={60} x2={124} y2={98} stroke={Q_ACCENT} strokeWidth={1.4} />
          <line x1={124} y1={98} x2={144} y2={60} stroke={Q_ACCENT} strokeWidth={1.4} />
          <QArrow x1={144} y1={60} x2={186} y2={18} color={Q_ACCENT} width={1.5} head={4.5} />
          {/* Angle r inside film */}
          <path d="M 104 80 A 20 20 0 0 0 113.3 77.7" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={111} y={88} fontSize={8.2} fill={Q_INK}>
            r
          </text>
          <text x={42} y={82} fontSize={8.2} fill={Q_INK}>
            屈折率 n
          </text>
          <DimV x={204} y1={60} y2={98} label="d" labelX={212} />
          <text x={42} y={48} fontSize={7.8} fill={Q_MUTED}>
            空気 (1)
          </text>
          <text x={42} y={114} fontSize={7.8} fill={Q_MUTED}>
            空気 (1)
          </text>
        </g>
      );

    case "wedgeQ":
      return (
        <g>
          {/* Upper glass plate */}
          <polygon points="36,102 220,56 220,46 36,92" fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          {/* Lower glass plate */}
          <rect x={36} y={102} width={184} height={14} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          {/* Incident vertical light */}
          <QArrow x1={156} y1={18} x2={156} y2={58} color={Q_ACCENT} width={1.5} head={4.5} />
          <text x={164} y={32} fontSize={8.2} fill={Q_INK}>
            光 (λ)
          </text>
          {/* Thickness d of air wedge at x=156 */}
          <DimV x={156} y1={72} y2={102} label="d" labelX={164} color={Q_ACCENT} />
          <text x={122} y={128} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            ガラス板（n &gt; 1）にはさまれた空気層
          </text>
        </g>
      );

    case "newtonQ":
      return (
        <g>
          {/* Flat glass plate */}
          <rect x={34} y={100} width={192} height={12} fill={Q_FILL} stroke={Q_INK} strokeWidth={1.3} />
          {/* Plano-convex lens centered at (130, -35), R=135 */}
          <path
            d="M 62 62 L 198 62 L 198 81.6 A 135 135 0 0 1 62 81.6 Z"
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth={1.3}
          />
          <line x1={130} y1={66} x2={130} y2={122} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <line x1={178} y1={91.2} x2={178} y2={122} stroke={Q_AXIS} strokeWidth={0.85} strokeDasharray="2 2" />
          <QArrow x1={178} y1={18} x2={178} y2={60} color={Q_ACCENT} width={1.5} head={4.5} />
          <text x={185} y={34} fontSize={8.2} fill={Q_INK}>
            光 (λ)
          </text>
          <text x={118} y={52} fontSize={8} fill={Q_INK} textAnchor="middle">
            平凸レンズ（曲率半径 R）
          </text>
          <line x1={178} y1={91.2} x2={178} y2={100} stroke={Q_ACCENT} strokeWidth={1.5} />
          <text x={184} y={98} fontSize={8.2} fill={Q_ACCENT}>
            d
          </text>
          <DimH x1={130} x2={178} y={120} label="r" labelY={131} />
        </g>
      );

    case "brewsterQ":
      return (
        <g>
          <rect x={24} y={74} width={212} height={52} fill={Q_FILL} stroke="none" />
          <line x1={24} y1={74} x2={236} y2={74} stroke={Q_INK} strokeWidth={1.4} />
          <line x1={130} y1={18} x2={130} y2={128} stroke={Q_AXIS} strokeWidth={0.9} strokeDasharray="3 2" />
          {/* Incident (48, 32), Reflected (48, -32), Refracted (32, 48) => strictly orthogonal */}
          <QArrow x1={82} y1={42} x2={130} y2={74} color={Q_ACCENT} width={1.6} />
          <QArrow x1={130} y1={74} x2={178} y2={42} color={Q_INK} width={1.5} />
          <QArrow x1={130} y1={74} x2={162} y2={122} color={Q_ACCENT} width={1.6} />
          {/* Right angle between reflected and refracted */}
          <polyline
            points="137.5,69 142.5,76.5 135,81.5"
            fill="none"
            stroke={Q_INK}
            strokeWidth={1.05}
          />
          {/* Brewster angle arc from normal to incident */}
          <path d="M 130 50 A 24 24 0 0 0 110 60.7" fill="none" stroke={Q_INK} strokeWidth={1} />
          <text x={115} y={45} fontSize={8.5} fill={Q_INK} textAnchor="middle">
            θ<Sub>B</Sub>
          </text>
          <text x={182} y={39} fontSize={8} fill={Q_INK}>
            反射光
          </text>
          <text x={168} y={120} fontSize={8} fill={Q_INK}>
            屈折光
          </text>
          <text x={32} y={64} fontSize={8.5} fill={Q_INK}>
            n<Sub>1</Sub>
          </text>
          <text x={32} y={92} fontSize={8.5} fill={Q_INK}>
            n<Sub>2</Sub>
          </text>
        </g>
      );

    case "convexLensQ":
      return (
        <g>
          <line x1={20} y1={74} x2={240} y2={74} stroke={Q_AXIS} strokeWidth={1} />
          <path
            d="M 130 24 Q 144 74 130 124 Q 116 74 130 24 Z"
            fill={Q_FILL}
            stroke={Q_ACCENT}
            strokeWidth={1.5}
          />
          <circle cx={92} cy={74} r={2.3} fill={Q_INK} />
          <circle cx={168} cy={74} r={2.3} fill={Q_INK} />
          <text x={92} y={87} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            F
          </text>
          <text x={168} y={87} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            F
          </text>
          <QArrow x1={58} y1={74} x2={58} y2={42} color={Q_INK} width={2} head={5.5} />
          <text x={58} y={35} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            物体
          </text>
          <line x1={58} y1={78} x2={58} y2={116} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2 2" />
          <DimH x1={58} x2={130} y={112} label="a" labelY={124} />
          <DimH x1={130} x2={168} y={98} label="f" labelY={110} />
          <text x={130} y={18} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            凸レンズ
          </text>
        </g>
      );

    case "concaveLensQ":
      return (
        <g>
          <line x1={20} y1={74} x2={240} y2={74} stroke={Q_AXIS} strokeWidth={1} />
          <path
            d="M 118 24 L 142 24 Q 130 74 142 124 L 118 124 Q 130 74 118 24 Z"
            fill={Q_FILL}
            stroke={Q_ACCENT}
            strokeWidth={1.5}
          />
          <circle cx={92} cy={74} r={2.3} fill={Q_INK} />
          <circle cx={168} cy={74} r={2.3} fill={Q_INK} />
          <text x={92} y={87} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            F
          </text>
          <text x={168} y={87} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            F
          </text>
          <QArrow x1={58} y1={74} x2={58} y2={42} color={Q_INK} width={2} head={5.5} />
          <text x={58} y={35} fontSize={8.2} fill={Q_INK} textAnchor="middle">
            物体
          </text>
          <line x1={58} y1={78} x2={58} y2={116} stroke={Q_AXIS} strokeWidth={0.8} strokeDasharray="2 2" />
          <DimH x1={58} x2={130} y={112} label="a" labelY={124} />
          <DimH x1={130} x2={168} y={98} label="|f|" labelY={110} />
          <text x={130} y={18} fontSize={8} fill={Q_MUTED} textAnchor="middle">
            凹レンズ (f &lt; 0)
          </text>
        </g>
      );

    default:
      return null;
  }
}
