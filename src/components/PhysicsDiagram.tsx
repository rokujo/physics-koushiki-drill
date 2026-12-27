import type { PhysicsDiagramSpec } from "@/data/diagrams";

const INK = "#1F2328";
const MUTED = "#6B7280";
const AXIS = "#9CA3AF";
const ACCENT = "#1E3A5F";
const FILL = "rgba(30,58,95,0.13)";
const OK = "#1F6E43";
const OK_FILL = "rgba(31,110,67,0.14)";
const NG = "#A82A2A";
const NG_FILL = "rgba(168,42,42,0.14)";

function Axes({
  x0 = 42,
  y0 = 122,
  xEnd = 228,
  yEnd = 24,
  xLabel = "x",
  yLabel = "y",
}: {
  x0?: number;
  y0?: number;
  xEnd?: number;
  yEnd?: number;
  xLabel?: string;
  yLabel?: string;
}) {
  return (
    <g stroke={AXIS} strokeWidth="1.2" fill="none">
      <line x1={x0} y1={y0} x2={xEnd} y2={y0} />
      <polygon points={`${xEnd},${y0} ${xEnd - 5},${y0 - 2.6} ${xEnd - 5},${y0 + 2.6}`} fill={AXIS} stroke="none" />
      <line x1={x0} y1={y0} x2={x0} y2={yEnd} />
      <polygon points={`${x0},${yEnd} ${x0 - 2.6},${yEnd + 5} ${x0 + 2.6},${yEnd + 5}`} fill={AXIS} stroke="none" />
      <text x={xEnd - 2} y={y0 + 13} fontSize="9.5" fill={MUTED} stroke="none" textAnchor="end">{xLabel}</text>
      <text x={x0 - 5} y={yEnd + 8} fontSize="9.5" fill={MUTED} stroke="none" textAnchor="end">{yLabel}</text>
    </g>
  );
}

function MechSvg({ variant }: { variant: string }) {
  if (variant === "vtSlope" || variant === "vtArea") {
    return (
      <g>
        <Axes xLabel="t" yLabel="v" />
        {variant === "vtArea" && <polygon points="64,122 64,92 184,38 184,122" fill={FILL} />}
        <line x1={64} y1={92} x2={184} y2={38} stroke={ACCENT} strokeWidth="2" />
        {variant === "vtSlope" && (
          <>
            <line x1={96} y1={78} x2={152} y2={78} stroke={OK} strokeWidth="1.3" strokeDasharray="3 2" />
            <line x1={152} y1={78} x2={152} y2={52} stroke={OK} strokeWidth="1.3" strokeDasharray="3 2" />
            <text x={124} y={90} fontSize="9" fill={OK} textAnchor="middle">Δt</text>
            <text x={158} y={68} fontSize="9" fill={OK}>Δv</text>
          </>
        )}
        {variant === "vtArea" && <text x={126} y={98} fontSize="10.5" fontWeight="700" fill={ACCENT} textAnchor="middle">面積 = x</text>}
      </g>
    );
  }
  if (variant === "horizProj") {
    return (
      <g>
        <line x1={42} y1={124} x2={228} y2={124} stroke={INK} strokeWidth="1.3" />
        <rect x={36} y={40} width={22} height={84} fill={FILL} stroke={AXIS} strokeWidth="1" />
        <path d="M 58 40 Q 134 42 198 124" fill="none" stroke={ACCENT} strokeWidth="1.9" />
        <line x1={58} y1={40} x2={94} y2={40} stroke={OK} strokeWidth="2" />
        <polygon points="94,40 87,36.5 87,43.5" fill={OK} />
        <text x={78} y={32} fontSize="9.5" fill={OK}>v₀</text>
        <text x={45} y={84} fontSize="9.5" fill={MUTED} textAnchor="middle">h</text>
      </g>
    );
  }
  if (variant === "obliqueProj") {
    return (
      <g>
        <line x1={32} y1={122} x2={232} y2={122} stroke={INK} strokeWidth="1.3" />
        <path d="M 48 122 Q 130 4 212 122" fill="none" stroke={ACCENT} strokeWidth="1.9" />
        <line x1={48} y1={122} x2={82} y2={78} stroke={OK} strokeWidth="2" />
        <polygon points="82,78 75,80 79,85" fill={OK} />
        <line x1={130} y1={63} x2={130} y2={122} stroke={NG} strokeWidth="1.2" strokeDasharray="3 2" />
        <text x={135} y={96} fontSize="9.5" fill={NG}>H</text>
        <text x={130} y={136} fontSize="9.5" fill={ACCENT} textAnchor="middle">R</text>
        <text x={67} y={114} fontSize="9" fill={OK}>θ</text>
      </g>
    );
  }
  if (variant === "spring") {
    return (
      <g>
        <line x1={42} y1={48} x2={42} y2={106} stroke={INK} strokeWidth="2" />
        <polyline points="42,76 62,76 68,64 78,88 88,64 98,88 108,64 118,88 124,76 144,76" fill="none" stroke={ACCENT} strokeWidth="1.6" />
        <rect x={144} y={60} width={34} height={32} rx="2" fill={FILL} stroke={INK} strokeWidth="1.5" />
        <line x1={161} y1={98} x2={161} y2={116} stroke={AXIS} strokeWidth="1" strokeDasharray="2 2" />
        <line x1={116} y1={98} x2={116} y2={116} stroke={AXIS} strokeWidth="1" strokeDasharray="2 2" />
        <line x1={116} y1={110} x2={161} y2={110} stroke={OK} strokeWidth="1.6" />
        <text x={138} y={124} fontSize="9.5" fill={OK} textAnchor="middle">x</text>
        <line x1={144} y1={52} x2={112} y2={52} stroke={NG} strokeWidth="1.8" />
        <polygon points="112,52 119,48.5 119,55.5" fill={NG} />
        <text x={128} y={44} fontSize="9.5" fill={NG} textAnchor="middle">kx</text>
      </g>
    );
  }
  if (variant === "vertSpring") {
    return (
      <g>
        <line x1={92} y1={20} x2={168} y2={20} stroke={INK} strokeWidth="2" />
        <polyline points="130,20 130,32 120,38 140,46 120,54 140,62 120,70 130,76 130,86" fill="none" stroke={ACCENT} strokeWidth="1.6" />
        <rect x={114} y={86} width={32} height={26} rx="2" fill={FILL} stroke={INK} strokeWidth="1.5" />
        <line x1={74} y1={99} x2={186} y2={99} stroke={OK} strokeWidth="1.1" strokeDasharray="3 2" />
        <text x={130} y={103} fontSize="9.5" fill={INK} textAnchor="middle">m</text>
        <text x={192} y={102} fontSize="9" fill={OK}>つり合い</text>
      </g>
    );
  }
  if (variant === "incline") {
    // 斜面 (44,124)-(214,44): dx=170, dy=-80, 角度=-25.2deg
    // x=132 上の斜面 y = 124 - (132-44)*(80/170) = 82.6
    return (
      <g>
        <polygon points="44,124 214,124 214,44" fill={FILL} stroke={INK} strokeWidth="1.4" />
        <g transform="translate(132,82.6) rotate(-25.2)">
          <rect x={-15} y={-20} width={30} height={20} fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <line x1={0} y1={-10} x2={0} y2={-46} stroke={OK} strokeWidth="1.8" />
          <polygon points="0,-46 -3,-39 3,-39" fill={OK} />
          <text x={6} y={-36} fontSize="9.5" fill={OK}>N</text>
          <line x1={0} y1={-10} x2={-34} y2={-10} stroke={ACCENT} strokeWidth="1.6" />
          <polygon points="-34,-10 -27,-13 -27,-7" fill={ACCENT} />
          <text x={-38} y={-14} fontSize="8.5" fill={ACCENT} textAnchor="end">mg sinθ</text>
        </g>
        <line x1={128} y1={73.5} x2={128} y2={116} stroke={NG} strokeWidth="1.7" />
        <polygon points="128,116 124.5,109 131.5,109" fill={NG} />
        <text x={133} y={114} fontSize="9.5" fill={NG}>mg</text>
        <text x={72} y={118} fontSize="9.5" fill={INK}>θ</text>
      </g>
    );
  }
  if (variant === "buoyancy") {
    return (
      <g>
        <rect x={68} y={56} width={124} height={74} fill={FILL} stroke={ACCENT} strokeWidth="1.2" />
        <line x1={68} y1={56} x2={192} y2={56} stroke={ACCENT} strokeWidth="1.8" />
        <rect x={110} y={70} width={40} height={36} fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
        <line x1={130} y1={70} x2={130} y2={36} stroke={OK} strokeWidth="2" />
        <polygon points="130,36 126.5,43 133.5,43" fill={OK} />
        <text x={137} y={44} fontSize="9.5" fontWeight="600" fill={OK}>F = ρVg</text>
      </g>
    );
  }
  if (variant === "workAngle") {
    return (
      <g>
        <line x1={38} y1={112} x2={222} y2={112} stroke={INK} strokeWidth="1.3" />
        <rect x={54} y={82} width={34} height={30} fill={FILL} stroke={INK} strokeWidth="1.5" />
        <line x1={88} y1={94} x2={138} y2={56} stroke={ACCENT} strokeWidth="2" />
        <polygon points="138,56 130,57 134,63" fill={ACCENT} />
        <line x1={88} y1={94} x2={138} y2={94} stroke={OK} strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1={138} y1={56} x2={138} y2={94} stroke={AXIS} strokeWidth="1" strokeDasharray="2 2" />
        <line x1={71} y1={124} x2={196} y2={124} stroke={NG} strokeWidth="1.6" />
        <polygon points="196,124 189,121 189,127" fill={NG} />
        <text x={140} y={50} fontSize="9.5" fill={ACCENT}>F</text>
        <text x={115} y={89} fontSize="8.5" fill={OK}>θ</text>
        <text x={134} y={138} fontSize="9.5" fill={NG} textAnchor="middle">変位 x</text>
      </g>
    );
  }
  if (variant === "torque") {
    // 回転軸 O(64,104), 棒 O→P(174,104) (l=110), 力 F の向き (3, -4) の単位ベクトル (0.6, -0.8)
    // 作用線 P(174,104) + t*(3,-4). Oから作用線への垂線の足:
    // v = O-P = (-110, 0), proj = v·u = -66, H = P - 66*(0.6,-0.8) = (134.4, 156.8) -> そこで棒を傾ける！
    // O(64, 96), P(174, 96), F 方向 (0.6, 0.8) 下向き -> H = (174 - 66*0.6, 96 - 66*0.8) = (134.4, 43.2)!!
    // 検算: (H-O)=(70.4, -52.8), F=(0.6, 0.8) => 70.4*0.6 - 52.8*0.8 = 42.24 - 42.24 = 0!
    return (
      <g>
        <line x1={64} y1={96} x2={174} y2={96} stroke={INK} strokeWidth="3" />
        <circle cx={64} cy={96} r="4" fill={NG} />
        {/* 作用線の延長（破線） */}
        <line x1={122} y1={27} x2={204} y2={136} stroke={AXIS} strokeWidth="1.2" strokeDasharray="3 2" />
        {/* 力ベクトル F */}
        <line x1={174} y1={96} x2={204} y2={136} stroke={ACCENT} strokeWidth="2.1" />
        <polygon points="204,136 202.5,128 197,132" fill={ACCENT} />
        {/* 真の垂線 OH (腕の長さ l sinθ) */}
        <line x1={64} y1={96} x2={134.4} y2={43.2} stroke={OK} strokeWidth="1.8" />
        <path d="M 128 48 L 132.8 54.4 L 139.2 49.6" fill="none" stroke={OK} strokeWidth="1.2" />
        <text x={52} y={110} fontSize="9.5" fill={NG}>O</text>
        <text x={118} y={111} fontSize="9.5" fill={INK}>l</text>
        <text x={198} y={114} fontSize="9.5" fontWeight="600" fill={ACCENT}>F</text>
        <text x={88} y={62} fontSize="9.5" fontWeight="600" fill={OK}>l sinθ</text>
      </g>
    );
  }
  if (variant === "com") {
    return (
      <g>
        <line x1={52} y1={84} x2={208} y2={84} stroke={INK} strokeWidth="2" />
        <circle cx={68} cy={84} r="8" fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
        <circle cx={192} cy={84} r="14" fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
        <circle cx={161} cy={84} r="3.8" fill={NG} />
        <text x={68} y={108} fontSize="9.5" fill={INK} textAnchor="middle">m₁</text>
        <text x={192} y={114} fontSize="9.5" fill={INK} textAnchor="middle">m₂</text>
        <text x={161} y={66} fontSize="10" fontWeight="700" fill={NG} textAnchor="middle">G</text>
      </g>
    );
  }
  if (variant === "ftArea") {
    return (
      <g>
        <Axes xLabel="t" yLabel="F" />
        <polygon points="68,122 128,44 188,122" fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
        <text x={128} y={100} fontSize="10" fontWeight="700" fill={ACCENT} textAnchor="middle">面積 = I</text>
      </g>
    );
  }
  if (variant === "bounce") {
    // 物理的に正しい下に開く放物線（頂点高さ h → e²h → e⁴h）
    return (
      <g>
        <line x1={38} y1={122} x2={222} y2={122} stroke={INK} strokeWidth="1.6" />
        <line x1={74} y1={32} x2={74} y2={122} stroke={OK} strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx={74} cy={32} r="4.5" fill={OK} />
        <path d="M 74 122 Q 114 26 154 122" fill="none" stroke={ACCENT} strokeWidth="1.8" />
        <path d="M 154 122 Q 178 76 202 122" fill="none" stroke={ACCENT} strokeWidth="1.8" />
        <text x={58} y={78} fontSize="9.5" fill={OK} textAnchor="end">h</text>
        <text x={114} y={66} fontSize="9.5" fontWeight="600" fill={NG} textAnchor="middle">e²h</text>
        <text x={178} y={92} fontSize="8.5" fill={MUTED} textAnchor="middle">e⁴h</text>
      </g>
    );
  }
  if (variant === "circleMotion") {
    const cx = 130, cy = 78, r = 46;
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={AXIS} strokeWidth="1.4" strokeDasharray="4 2" />
        <circle cx={cx} cy={cy} r="2.8" fill={INK} />
        <circle cx={cx + r} cy={cy} r="4.5" fill={ACCENT} />
        <line x1={cx + r} y1={cy} x2={cx + 12} y2={cy} stroke={NG} strokeWidth="2" />
        <polygon points={`${cx + 12},${cy} ${cx + 19},${cy - 3.2} ${cx + 19},${cy + 3.2}`} fill={NG} />
        <line x1={cx + r} y1={cy} x2={cx + r} y2={cy - 34} stroke={OK} strokeWidth="2" />
        <polygon points={`${cx + r},${cy - 34} ${cx + r - 3.2},${cy - 27} ${cx + r + 3.2},${cy - 27}`} fill={OK} />
        <text x={cx + 22} y={cy + 13} fontSize="9.5" fill={NG}>a, F</text>
        <text x={cx + r + 7} y={cy - 24} fontSize="9.5" fill={OK}>v</text>
      </g>
    );
  }
  if (variant === "conicalPend" || variant === "pendulum") {
    return (
      <g>
        <line x1={96} y1={22} x2={164} y2={22} stroke={INK} strokeWidth="2" />
        <line x1={130} y1={22} x2={130} y2={116} stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1={130} y1={22} x2={172} y2={108} stroke={ACCENT} strokeWidth="1.8" />
        {variant === "conicalPend" && <ellipse cx={130} cy={108} rx={42} ry={10} fill="none" stroke={OK} strokeWidth="1.3" strokeDasharray="3 2" />}
        <circle cx={172} cy={108} r="5.5" fill={ACCENT} />
        <text x={140} y={54} fontSize="9.5" fill={INK}>θ</text>
        <text x={160} y={64} fontSize="9.5" fill={ACCENT}>l</text>
      </g>
    );
  }
  if (variant === "vertCircle") {
    const cx = 130, cy = 80, r = 46;
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={AXIS} strokeWidth="1.4" />
        <line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke={ACCENT} strokeWidth="1.5" />
        <circle cx={cx} cy={cy - r} r="5" fill={ACCENT} />
        <line x1={cx} y1={cy - r} x2={cx} y2={cy - r + 26} stroke={NG} strokeWidth="2" />
        <polygon points={`${cx},${cy - r + 26} ${cx - 3},${cy - r + 19} ${cx + 3},${cy - r + 19}`} fill={NG} />
        <text x={cx + 8} y={cy - r + 18} fontSize="9" fill={NG}>mg + T</text>
        <text x={cx + 12} y={cy - r - 6} fontSize="9.5" fill={OK}>v ≥ √gr</text>
      </g>
    );
  }
  if (variant === "shmWave") {
    return (
      <g>
        <Axes x0={36} y0={78} xEnd={228} yEnd={22} xLabel="t" yLabel="x" />
        <path d="M 36 78 C 60 12, 84 12, 108 78 C 132 144, 156 144, 180 78 C 194 40, 206 32, 216 40" fill="none" stroke={ACCENT} strokeWidth="2" />
        <text x={72} y={24} fontSize="9" fill={OK} textAnchor="middle">A</text>
        <text x={144} y={142} fontSize="9" fill={NG} textAnchor="middle">−A</text>
      </g>
    );
  }
  // kepler: 楕円 cx=130, cy=78, rx=78, ry=46 => c = sqrt(78^2 - 46^2) = 63.0 => 焦点 x = 67
  const fx = 67;
  const p1 = [130 + 78 * Math.cos(-0.65), 78 + 46 * Math.sin(-0.65)];
  const p2 = [130 + 78 * Math.cos(-0.25), 78 + 46 * Math.sin(-0.25)];
  return (
    <g>
      <ellipse cx={130} cy={78} rx={78} ry={46} fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <polygon points={`${fx},78 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`} fill="rgba(31,110,67,0.22)" stroke={OK} strokeWidth="1.2" />
      <circle cx={fx} cy={78} r="6.5" fill={NG} />
      <circle cx={p1[0]} cy={p1[1]} r="3.6" fill={OK} />
      <text x={fx} y={98} fontSize="9" fill={NG} textAnchor="middle">太陽</text>
      <text x={130} y={139} fontSize="9" fill={ACCENT} textAnchor="middle">2a</text>
    </g>
  );
}

function ThermoPVSvg({ variant }: { variant: string }) {
  if (variant === "heatEngine") {
    return (
      <g>
        <rect x={88} y={18} width={84} height={24} rx="4" fill={NG_FILL} stroke={NG} strokeWidth="1.3" />
        <text x={130} y={34} fontSize="9.5" fill={NG} textAnchor="middle">高温熱源</text>
        <circle cx={130} cy={78} r="20" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
        <text x={130} y={82} fontSize="9.5" fontWeight="700" fill={ACCENT} textAnchor="middle">機関</text>
        <rect x={88} y={114} width={84} height={24} rx="4" fill={OK_FILL} stroke={OK} strokeWidth="1.3" />
        <text x={130} y={130} fontSize="9.5" fill={OK} textAnchor="middle">低温熱源</text>
        <line x1={130} y1={42} x2={130} y2={58} stroke={NG} strokeWidth="2" />
        <polygon points="130,58 126.5,51 133.5,51" fill={NG} />
        <line x1={130} y1={98} x2={130} y2={114} stroke={OK} strokeWidth="2" />
        <polygon points="130,114 126.5,107 133.5,107" fill={OK} />
        <line x1={150} y1={78} x2={208} y2={78} stroke={ACCENT} strokeWidth="2" />
        <polygon points="208,78 201,74.5 201,81.5" fill={ACCENT} />
        <text x={142} y={53} fontSize="9" fill={NG}>Q_吸</text>
        <text x={142} y={108} fontSize="9" fill={OK}>Q_放</text>
        <text x={178} y={71} fontSize="9.5" fontWeight="600" fill={ACCENT} textAnchor="middle">W</text>
      </g>
    );
  }
  return (
    <g>
      <Axes xLabel="V" yLabel="P" />
      {variant === "isochoric" && (
        <line x1={126} y1={104} x2={126} y2={42} stroke={ACCENT} strokeWidth="2.4" />
      )}
      {variant === "isobaric" && (
        <>
          <rect x={82} y={62} width={104} height={60} fill={FILL} />
          <line x1={82} y1={62} x2={186} y2={62} stroke={ACCENT} strokeWidth="2.4" />
          <text x={134} y={96} fontSize="9.5" fontWeight="600" fill={ACCENT} textAnchor="middle">PΔV</text>
        </>
      )}
      {variant === "isothermal" && (
        <path d="M 68 38 Q 108 98 202 108" fill="none" stroke={ACCENT} strokeWidth="2.2" />
      )}
      {variant === "adiabatic" && (
        <>
          <path d="M 68 42 Q 112 96 202 106" fill="none" stroke={AXIS} strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M 68 42 Q 98 106 186 116" fill="none" stroke={NG} strokeWidth="2.2" />
          <text x={198} y={99} fontSize="8.5" fill={MUTED} textAnchor="end">等温</text>
          <text x={176} y={113} fontSize="8.5" fontWeight="600" fill={NG} textAnchor="end">断熱</text>
        </>
      )}
      {variant === "cycle" && (
        <>
          <path d="M 80 54 L 176 54 L 176 102 L 80 102 Z" fill={FILL} stroke={ACCENT} strokeWidth="2" />
          <polygon points="134,54 127,50 127,58" fill={OK} />
          <polygon points="126,102 133,98 133,106" fill={OK} />
          <text x={128} y={82} fontSize="10" fontWeight="700" fill={ACCENT} textAnchor="middle">W_正味</text>
        </>
      )}
    </g>
  );
}

function WaveSvg({ variant }: { variant: string }) {
  if (variant === "freeEnd") {
    // 自由端（右端 x=214 が腹！）
    return (
      <g>
        <line x1={38} y1={78} x2={214} y2={78} stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1={214} y1={24} x2={214} y2={132} stroke={OK} strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 38 78 Q 68 24 98 78 T 158 78 T 214 34" fill="none" stroke={ACCENT} strokeWidth="2" />
        <path d="M 38 78 Q 68 132 98 78 T 158 78 T 214 122" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="4 2" />
        <circle cx={214} cy={34} r="3.4" fill={OK} />
        <text x={222} y={38} fontSize="9.5" fontWeight="700" fill={OK}>腹</text>
      </g>
    );
  }
  if (variant === "fixedEnd") {
    // 固定端（右端 x=214 が節！）
    return (
      <g>
        <line x1={38} y1={78} x2={214} y2={78} stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1={214} y1={28} x2={214} y2={128} stroke={INK} strokeWidth="2.4" />
        <path d="M 38 78 Q 82 14 126 78 Q 170 142 214 78" fill="none" stroke={ACCENT} strokeWidth="2" />
        <path d="M 38 78 Q 82 142 126 78 Q 170 14 214 78" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="4 2" />
        <circle cx={214} cy={78} r="3.8" fill={NG} />
        <text x={222} y={72} fontSize="9.5" fontWeight="700" fill={NG}>節</text>
      </g>
    );
  }
  if (variant === "standing" || variant === "stringHarm") {
    return (
      <g>
        <line x1={38} y1={78} x2={222} y2={78} stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 2" />
        <path d="M 38 78 Q 84 14 130 78 Q 176 142 222 78" fill="none" stroke={ACCENT} strokeWidth="2" />
        <path d="M 38 78 Q 84 142 130 78 Q 176 14 222 78" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="4 2" />
        <line x1={38} y1={134} x2={130} y2={134} stroke={OK} strokeWidth="1.5" />
        <text x={84} y={146} fontSize="9.5" fill={OK} textAnchor="middle">λ/2</text>
      </g>
    );
  }
  if (variant === "openPipe" || variant === "closedPipe" || variant === "closedCorr") {
    return (
      <g>
        <line x1={48} y1={46} x2={204} y2={46} stroke={INK} strokeWidth="2" />
        <line x1={48} y1={110} x2={204} y2={110} stroke={INK} strokeWidth="2" />
        {variant !== "openPipe" && <line x1={48} y1={46} x2={48} y2={110} stroke={INK} strokeWidth="2.5" />}
        {variant === "openPipe" ? (
          <>
            <path d="M 48 52 Q 126 106 204 52" fill="none" stroke={ACCENT} strokeWidth="1.8" />
            <path d="M 48 104 Q 126 50 204 104" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
          </>
        ) : variant === "closedPipe" ? (
          <>
            <path d="M 48 78 Q 126 74 204 50" fill="none" stroke={ACCENT} strokeWidth="1.8" />
            <path d="M 48 78 Q 126 82 204 106" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
          </>
        ) : (
          <>
            <path d="M 48 78 Q 132 74 218 50" fill="none" stroke={ACCENT} strokeWidth="1.8" />
            <path d="M 48 78 Q 132 82 218 106" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
            <line x1={204} y1={34} x2={218} y2={34} stroke={NG} strokeWidth="1.5" />
            <text x={211} y={28} fontSize="9" fill={NG} textAnchor="middle">Δl</text>
          </>
        )}
      </g>
    );
  }
  // sinePlus / sineMinus / samePhase / oppPhase / slopeVel / longDense / longRare
  return (
    <g>
      <Axes x0={32} y0={78} xEnd={232} yEnd={22} xLabel="x" yLabel="y" />
      <path
        d="M 32 78 C 52 14, 72 14, 92 78 C 112 142, 132 142, 152 78 C 172 14, 192 14, 212 78"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2"
      />
      {(variant === "sinePlus" || variant === "slopeVel") && (
        <>
          <line x1={154} y1={22} x2={194} y2={22} stroke={OK} strokeWidth="1.8" />
          <polygon points="194,22 187,18.5 187,25.5" fill={OK} />
          <text x={174} y={16} fontSize="8.5" fill={OK} textAnchor="middle">進行</text>
        </>
      )}
      {variant === "sineMinus" && (
        <>
          <line x1={194} y1={22} x2={154} y2={22} stroke={OK} strokeWidth="1.8" />
          <polygon points="154,22 161,18.5 161,25.5" fill={OK} />
        </>
      )}
      {variant === "slopeVel" && (
        <circle cx={162} cy={52} r="4" fill={NG} />
      )}
      {variant === "samePhase" && (
        <>
          <circle cx={62} cy={30} r="3.6" fill={OK} />
          <circle cx={182} cy={30} r="3.6" fill={OK} />
        </>
      )}
      {variant === "oppPhase" && (
        <>
          <circle cx={62} cy={30} r="3.6" fill={OK} />
          <circle cx={122} cy={126} r="3.6" fill={NG} />
        </>
      )}
      {(variant === "longDense" || variant === "longRare") && (
        <>
          <line x1={46} y1={134} x2={68} y2={134} stroke={OK} strokeWidth="1.4" />
          <polygon points="68,134 62,131 62,137" fill={OK} />
          <line x1={118} y1={134} x2={96} y2={134} stroke={OK} strokeWidth="1.4" />
          <polygon points="96,134 102,131 102,137" fill={OK} />
          <text x={130} y={148} fontSize="8.5" fill={MUTED} textAnchor="middle">媒質は x 軸に沿って振動</text>
        </>
      )}
    </g>
  );
}

function OpticsSvg({ variant }: { variant: string }) {
  if (variant === "refraction" || variant === "totalRefl" || variant === "brewster") {
    return (
      <g>
        <rect x={28} y={78} width={204} height={58} fill={FILL} />
        <line x1={28} y1={78} x2={232} y2={78} stroke={INK} strokeWidth="1.5" />
        <line x1={130} y1={20} x2={130} y2={136} stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1={68} y1={26} x2={130} y2={78} stroke={ACCENT} strokeWidth="2" />
        {variant === "totalRefl" ? (
          <line x1={130} y1={78} x2={208} y2={78} stroke={NG} strokeWidth="2" />
        ) : variant === "brewster" ? (
          <>
            {/* 反射光 (62, -52) に対して垂直な屈折光 (44, 52.5): dot=62*44 - 52*52.5 = 2728 - 2730 ≈ 0 */}
            <line x1={130} y1={78} x2={192} y2={26} stroke={NG} strokeWidth="1.7" strokeDasharray="4 2" />
            <line x1={130} y1={78} x2={174} y2={130.5} stroke={OK} strokeWidth="2" />
            <path d="M 140 70 L 148 79 L 138 87" fill="none" stroke={NG} strokeWidth="1.1" />
          </>
        ) : (
          <line x1={130} y1={78} x2={166} y2={132} stroke={OK} strokeWidth="2" />
        )}
        <text x={44} y={66} fontSize="9.5" fill={MUTED}>n₁</text>
        <text x={44} y={96} fontSize="9.5" fill={MUTED}>n₂</text>
      </g>
    );
  }
  if (variant === "young") {
    return (
      <g>
        <line x1={66} y1={22} x2={66} y2={134} stroke={INK} strokeWidth="3" />
        <rect x={63} y={54} width={6} height={8} fill="#FFFFFF" />
        <rect x={63} y={94} width={6} height={8} fill="#FFFFFF" />
        <line x1={206} y1={22} x2={206} y2={134} stroke={INK} strokeWidth="2" />
        <line x1={66} y1={58} x2={206} y2={48} stroke={ACCENT} strokeWidth="1.4" />
        <line x1={66} y1={98} x2={206} y2={48} stroke={OK} strokeWidth="1.4" />
        <text x={50} y={82} fontSize="9.5" fill={INK}>d</text>
        <text x={136} y={134} fontSize="9.5" fill={MUTED} textAnchor="middle">L</text>
        <text x={216} y={52} fontSize="9.5" fill={NG}>P</text>
      </g>
    );
  }
  if (variant === "grating") {
    // 多スリットからの平行光線（回折角 θ）
    return (
      <g>
        <line x1={74} y1={20} x2={74} y2={136} stroke={INK} strokeWidth="3" />
        {[40, 65, 90, 115].map((y) => (
          <g key={y}>
            <rect x={71} y={y - 3} width={6} height={6} fill="#FFFFFF" />
            <line x1={74} y1={y} x2={198} y2={y - 26} stroke={ACCENT} strokeWidth="1.4" />
          </g>
        ))}
        <text x={56} y={56} fontSize="9.5" fill={INK}>d</text>
        <text x={152} y={108} fontSize="9.5" fill={OK}>d sinθ = mλ</text>
      </g>
    );
  }
  if (variant === "thinFilm") {
    return (
      <g>
        <rect x={44} y={66} width={172} height={36} fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
        <line x1={74} y1={26} x2={112} y2={66} stroke={ACCENT} strokeWidth="1.8" />
        <line x1={112} y1={66} x2={150} y2={26} stroke={ACCENT} strokeWidth="1.5" />
        <line x1={112} y1={66} x2={128} y2={102} stroke={OK} strokeWidth="1.6" />
        <line x1={128} y1={102} x2={144} y2={66} stroke={OK} strokeWidth="1.6" />
        <line x1={144} y1={66} x2={182} y2={26} stroke={OK} strokeWidth="1.6" />
        <text x={198} y={88} fontSize="9.5" fill={ACCENT}>d, n</text>
      </g>
    );
  }
  if (variant === "wedge") {
    return (
      <g>
        <line x1={46} y1={112} x2={216} y2={112} stroke={INK} strokeWidth="2.4" />
        <line x1={46} y1={112} x2={216} y2={62} stroke={ACCENT} strokeWidth="2.4" />
        <polygon points="46,112 216,112 216,62" fill={FILL} stroke="none" />
        <line x1={154} y1={26} x2={154} y2={112} stroke={OK} strokeWidth="1.5" />
        <polygon points="154,26 150.5,33 157.5,33" fill={OK} />
        <text x={162} y={98} fontSize="9.5" fontWeight="600" fill={NG}>d</text>
        <text x={110} y={128} fontSize="9" fill={MUTED}>空気層 (n = 1)</text>
      </g>
    );
  }
  if (variant === "newton") {
    return (
      <g>
        <line x1={38} y1={106} x2={222} y2={106} stroke={INK} strokeWidth="2.4" />
        <path d="M 52 54 Q 130 156 208 54 Z" fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
        <line x1={174} y1={22} x2={174} y2={106} stroke={OK} strokeWidth="1.5" />
        <polygon points="174,22 170.5,29 177.5,29" fill={OK} />
        <line x1={130} y1={118} x2={174} y2={118} stroke={NG} strokeWidth="1.4" />
        <text x={152} y={131} fontSize="9.5" fill={NG} textAnchor="middle">r</text>
        <text x={180} y={97} fontSize="9.5" fontWeight="600" fill={OK}>d</text>
      </g>
    );
  }
  if (variant === "convexLens") {
    return (
      <g>
        <line x1={22} y1={78} x2={238} y2={78} stroke={AXIS} strokeWidth="1.1" />
        <path d="M 130 22 Q 144 78 130 134 Q 116 78 130 22 Z" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
        <line x1={58} y1={78} x2={58} y2={48} stroke={INK} strokeWidth="2.2" />
        <polygon points="58,48 55,54 61,54" fill={INK} />
        <line x1={58} y1={48} x2={130} y2={48} stroke={OK} strokeWidth="1.2" />
        <line x1={130} y1={48} x2={206} y2={108} stroke={OK} strokeWidth="1.2" />
        <line x1={58} y1={48} x2={206} y2={110} stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1={202} y1={78} x2={202} y2={108} stroke={NG} strokeWidth="2" />
        <circle cx={166} cy={78} r="2.5" fill={NG} />
        <text x={166} y={91} fontSize="8.5" fill={NG} textAnchor="middle">F</text>
        <text x={202} y={71} fontSize="8.5" fill={NG} textAnchor="middle">実像</text>
      </g>
    );
  }
  if (variant === "concaveLens") {
    return (
      <g>
        <line x1={22} y1={78} x2={238} y2={78} stroke={AXIS} strokeWidth="1.1" />
        <path d="M 120 22 L 140 22 Q 130 78 140 134 L 120 134 Q 130 78 120 22 Z" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
        <line x1={62} y1={78} x2={62} y2={42} stroke={INK} strokeWidth="2.2" />
        <polygon points="62,42 59,48 65,48" fill={INK} />
        <line x1={62} y1={42} x2={130} y2={42} stroke={OK} strokeWidth="1.2" />
        <line x1={130} y1={42} x2={198} y2={20} stroke={OK} strokeWidth="1.2" />
        <line x1={130} y1={42} x2={82} y2={78} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
        <line x1={62} y1={42} x2={130} y2={78} stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1={99} y1={78} x2={99} y2={62} stroke={NG} strokeWidth="2" />
        <circle cx={82} cy={78} r="2.5" fill={NG} />
        <text x={82} y={91} fontSize="8.5" fill={NG} textAnchor="middle">F</text>
        <text x={100} y={56} fontSize="8.5" fill={NG} textAnchor="middle">虚像</text>
      </g>
    );
  }
  if (variant === "dopplerObs") {
    // 静止音源（同心円波面）＋近づく観測者
    return (
      <g>
        <circle cx={78} cy={78} r="10" fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
        <circle cx={78} cy={78} r="26" fill="none" stroke={AXIS} strokeWidth="1.1" />
        <circle cx={78} cy={78} r="42" fill="none" stroke={AXIS} strokeWidth="1.1" />
        <circle cx={194} cy={78} r="6" fill={OK} />
        <line x1={186} y1={78} x2={150} y2={78} stroke={NG} strokeWidth="2" />
        <polygon points="150,78 157,74.5 157,81.5" fill={NG} />
        <text x={78} y={108} fontSize="9" fill={ACCENT} textAnchor="middle">音源(静止)</text>
        <text x={194} y={98} fontSize="9" fill={OK} textAnchor="middle">観測</text>
        <text x={168} y={70} fontSize="9" fill={NG} textAnchor="middle">v₀</text>
      </g>
    );
  }
  if (variant === "dopplerWall") {
    // 静止音源・観測者 ＋ 近づく反射板
    return (
      <g>
        <circle cx={68} cy={78} r="7" fill={ACCENT} />
        <circle cx={68} cy={78} r="18" fill="none" stroke={AXIS} strokeWidth="1.1" />
        <line x1={194} y1={34} x2={194} y2={122} stroke={INK} strokeWidth="3.5" />
        <line x1={190} y1={78} x2={156} y2={78} stroke={NG} strokeWidth="2" />
        <polygon points="156,78 163,74.5 163,81.5" fill={NG} />
        <path d="M 194 46 A 32 32 0 0 0 194 110" fill="none" stroke={OK} strokeWidth="1.3" strokeDasharray="3 2" />
        <text x={68} y={106} fontSize="9" fill={ACCENT} textAnchor="middle">音源/観測</text>
        <text x={174} y={70} fontSize="9" fill={NG} textAnchor="middle">u</text>
        <text x={200} y={134} fontSize="9" fill={INK} textAnchor="middle">反射板</text>
      </g>
    );
  }
  // dopplerSrc
  return (
    <g>
      <circle cx={86} cy={78} r="10" fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      <circle cx={86} cy={78} r="22" fill="none" stroke={AXIS} strokeWidth="1.1" />
      <circle cx={78} cy={78} r="36" fill="none" stroke={AXIS} strokeWidth="1.1" />
      <circle cx={196} cy={78} r="6" fill={OK} />
      <line x1={96} y1={78} x2={126} y2={78} stroke={NG} strokeWidth="1.8" />
      <polygon points="126,78 119,74.5 119,81.5" fill={NG} />
      <text x={86} y={108} fontSize="9" fill={ACCENT} textAnchor="middle">音源</text>
      <text x={196} y={98} fontSize="9" fill={OK} textAnchor="middle">観測</text>
      <text x={112} y={70} fontSize="9" fill={NG} textAnchor="middle">v_s</text>
    </g>
  );
}

function EmSvg({ variant }: { variant: string }) {
  if (variant === "capacitor" || variant === "capMetal") {
    return (
      <g>
        <line x1={50} y1={78} x2={98} y2={78} stroke={INK} strokeWidth="1.6" />
        <line x1={98} y1={34} x2={98} y2={122} stroke={ACCENT} strokeWidth="3.2" />
        <line x1={162} y1={34} x2={162} y2={122} stroke={ACCENT} strokeWidth="3.2" />
        <line x1={162} y1={78} x2={210} y2={78} stroke={INK} strokeWidth="1.6" />
        {variant === "capMetal" && <rect x={120} y={40} width={20} height={76} fill={FILL} stroke={OK} strokeWidth="1.5" />}
        <text x={130} y={134} fontSize="9.5" fill={MUTED} textAnchor="middle">{variant === "capMetal" ? "有効間隔 d − t" : "d"}</text>
      </g>
    );
  }
  if (variant === "capParallel" || variant === "capSeries") {
    return (
      <g>
        {variant === "capParallel" ? (
          <>
            <line x1={62} y1={48} x2={198} y2={48} stroke={INK} strokeWidth="1.5" />
            <line x1={62} y1={108} x2={198} y2={108} stroke={INK} strokeWidth="1.5" />
            <line x1={62} y1={48} x2={62} y2={108} stroke={INK} strokeWidth="1.5" />
            <line x1={198} y1={48} x2={198} y2={108} stroke={INK} strokeWidth="1.5" />
            <rect x={122} y={36} width={16} height={24} fill="#FFFFFF" />
            <line x1={124} y1={34} x2={124} y2={62} stroke={ACCENT} strokeWidth="2.5" />
            <line x1={136} y1={34} x2={136} y2={62} stroke={ACCENT} strokeWidth="2.5" />
            <rect x={122} y={96} width={16} height={24} fill="#FFFFFF" />
            <line x1={124} y1={94} x2={124} y2={122} stroke={OK} strokeWidth="2.5" />
            <line x1={136} y1={94} x2={136} y2={122} stroke={OK} strokeWidth="2.5" />
          </>
        ) : (
          <>
            <line x1={42} y1={78} x2={218} y2={78} stroke={INK} strokeWidth="1.5" />
            <rect x={92} y={62} width={16} height={32} fill="#FFFFFF" />
            <line x1={94} y1={60} x2={94} y2={96} stroke={ACCENT} strokeWidth="2.5" />
            <line x1={106} y1={60} x2={106} y2={96} stroke={ACCENT} strokeWidth="2.5" />
            <rect x={152} y={62} width={16} height={32} fill="#FFFFFF" />
            <line x1={154} y1={60} x2={154} y2={96} stroke={OK} strokeWidth="2.5" />
            <line x1={166} y1={60} x2={166} y2={96} stroke={OK} strokeWidth="2.5" />
          </>
        )}
      </g>
    );
  }
  if (variant === "bridge") {
    return (
      <g>
        <polygon points="48,78 130,30 212,78 130,126" fill="none" stroke={INK} strokeWidth="1.6" />
        <line x1={130} y1={30} x2={130} y2={126} stroke={OK} strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx={130} cy={78} r="13" fill="#FFFFFF" stroke={OK} strokeWidth="1.6" />
        <text x={130} y={82} fontSize="10" fontWeight="700" fill={OK} textAnchor="middle">G</text>
        <text x={78} y={48} fontSize="9.5" fill={ACCENT}>R₁</text>
        <text x={174} y={48} fontSize="9.5" fill={ACCENT}>R₂</text>
        <text x={78} y={116} fontSize="9.5" fill={ACCENT}>R₃</text>
        <text x={174} y={116} fontSize="9.5" fill={ACCENT}>R₄</text>
      </g>
    );
  }
  if (variant === "lorentzCircle") {
    return (
      <g>
        <circle cx={130} cy={78} r={46} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
        <circle cx={176} cy={78} r="4.5" fill={NG} />
        <line x1={176} y1={78} x2={140} y2={78} stroke={NG} strokeWidth="2" />
        <polygon points="140,78 147,74.5 147,81.5" fill={NG} />
        <text x={130} y={76} fontSize="9.5" fill={MUTED} textAnchor="middle">B (⊗)</text>
        <text x={156} y={93} fontSize="9.5" fill={NG}>qvB</text>
      </g>
    );
  }
  if (variant === "movingRod") {
    return (
      <g>
        <line x1={48} y1={42} x2={212} y2={42} stroke={INK} strokeWidth="2" />
        <line x1={48} y1={114} x2={212} y2={114} stroke={INK} strokeWidth="2" />
        <line x1={48} y1={42} x2={48} y2={114} stroke={INK} strokeWidth="2" />
        {[78, 108, 184].map((x) =>
          [60, 96].map((y) => (
            <text key={`${x}-${y}`} x={x} y={y} fontSize="11" fill={AXIS} textAnchor="middle">⊗</text>
          ))
        )}
        <line x1={142} y1={34} x2={142} y2={122} stroke={ACCENT} strokeWidth="5" />
        <line x1={148} y1={78} x2={186} y2={78} stroke={OK} strokeWidth="2" />
        <polygon points="186,78 179,74.5 179,81.5" fill={OK} />
        <text x={168} y={70} fontSize="9.5" fill={OK} textAnchor="middle">v</text>
        <text x={132} y={82} fontSize="9.5" fill={ACCENT} textAnchor="end">l</text>
        <text x={130} y={136} fontSize="9" fill={MUTED} textAnchor="middle">磁束密度 B (⊗ 紙面奥向き)</text>
      </g>
    );
  }
  if (variant === "rlcPhasor" || variant === "phaseL" || variant === "phaseC") {
    // 比例整合: R=84 (68->152), X_L=58 (84->26), X_C=28 (84->112) => X_L - X_C = 30 (84->54)
    return (
      <g>
        <line x1={68} y1={84} x2={152} y2={84} stroke={INK} strokeWidth="1.8" />
        <polygon points="152,84 145,80.5 145,87.5" fill={INK} />
        {variant !== "phaseC" && (
          <>
            <line x1={68} y1={84} x2={68} y2={26} stroke={ACCENT} strokeWidth="2" />
            <text x={74} y={32} fontSize="9.5" fill={ACCENT}>X_L</text>
          </>
        )}
        {variant !== "phaseL" && (
          <>
            <line x1={68} y1={84} x2={68} y2={112} stroke={NG} strokeWidth="2" />
            <text x={74} y={114} fontSize="9.5" fill={NG}>X_C</text>
          </>
        )}
        {variant === "rlcPhasor" && (
          <>
            <line x1={68} y1={54} x2={152} y2={54} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
            <line x1={152} y1={84} x2={152} y2={54} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
            <line x1={68} y1={84} x2={152} y2={54} stroke={OK} strokeWidth="2.2" />
            <text x={108} y={64} fontSize="9.5" fontWeight="700" fill={OK}>Z</text>
          </>
        )}
        <text x={156} y={96} fontSize="9.5" fill={INK}>R (I)</text>
      </g>
    );
  }
  if (variant === "wireB") {
    return (
      <g>
        <circle cx={130} cy={78} r={44} fill="none" stroke={ACCENT} strokeWidth="1.6" strokeDasharray="4 2" />
        <circle cx={130} cy={78} r="9" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
        <circle cx={130} cy={78} r="2.6" fill={INK} />
        <polygon points="130,34 137,30 137,38" fill={ACCENT} />
        <line x1={130} y1={78} x2={166} y2={52} stroke={OK} strokeWidth="1.4" strokeDasharray="3 2" />
        <text x={154} y={71} fontSize="9.5" fill={OK}>r</text>
        <text x={130} y={138} fontSize="9.5" fill={ACCENT} textAnchor="middle">H = I/(2πr)（紙面手前向き電流）</text>
      </g>
    );
  }
  if (variant === "solenoid") {
    return (
      <g>
        <rect x={64} y={48} width={132} height={60} rx="6" fill={FILL} stroke={AXIS} strokeWidth="1.2" />
        {[82, 102, 122, 142, 162, 182].map((x) => (
          <path key={x} d={`M ${x} 48 C ${x + 8} 48, ${x + 8} 108, ${x} 108`} fill="none" stroke={INK} strokeWidth="1.6" />
        ))}
        <line x1={48} y1={78} x2={212} y2={78} stroke={OK} strokeWidth="2" />
        <polygon points="212,78 205,74.5 205,81.5" fill={OK} />
        <text x={130} y={128} fontSize="9.5" fill={OK} textAnchor="middle">内部一様磁場 H = nI</text>
      </g>
    );
  }
  if (variant === "parallelI") {
    return (
      <g>
        <line x1={88} y1={24} x2={88} y2={132} stroke={ACCENT} strokeWidth="2.4" />
        <line x1={172} y1={24} x2={172} y2={132} stroke={ACCENT} strokeWidth="2.4" />
        <polygon points="88,28 84,36 92,36" fill={ACCENT} />
        <polygon points="172,28 168,36 176,36" fill={ACCENT} />
        <line x1={94} y1={78} x2={122} y2={78} stroke={OK} strokeWidth="2" />
        <polygon points="122,78 115,74.5 115,81.5" fill={OK} />
        <line x1={166} y1={78} x2={138} y2={78} stroke={OK} strokeWidth="2" />
        <polygon points="138,78 145,74.5 145,81.5" fill={OK} />
        <text x={74} y={82} fontSize="9.5" fill={ACCENT} textAnchor="end">I₁</text>
        <text x={186} y={82} fontSize="9.5" fill={ACCENT}>I₂</text>
        <text x={130} y={124} fontSize="9" fill={OK} textAnchor="middle">同方向 = 引力</text>
      </g>
    );
  }
  if (variant === "shunt") {
    return (
      <g>
        <line x1={48} y1={78} x2={78} y2={78} stroke={INK} strokeWidth="1.6" />
        <line x1={182} y1={78} x2={212} y2={78} stroke={INK} strokeWidth="1.6" />
        <path d="M 78 78 L 78 46 L 182 46 L 182 78 L 182 110 L 78 110 Z" fill="none" stroke={INK} strokeWidth="1.6" />
        <circle cx={130} cy={46} r="14" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.8" />
        <text x={130} y={50} fontSize="10" fontWeight="700" fill={ACCENT} textAnchor="middle">A</text>
        <rect x={110} y={102} width={40} height={16} fill={OK_FILL} stroke={OK} strokeWidth="1.6" />
        <text x={130} y={113} fontSize="9" fontWeight="600" fill={OK} textAnchor="middle">R_s</text>
      </g>
    );
  }
  if (variant === "multiplier") {
    return (
      <g>
        <line x1={44} y1={78} x2={216} y2={78} stroke={INK} strokeWidth="1.6" />
        <circle cx={96} cy={78} r="15" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.8" />
        <text x={96} y={82} fontSize="10" fontWeight="700" fill={ACCENT} textAnchor="middle">V</text>
        <rect x={144} y={69} width={46} height={18} fill={NG_FILL} stroke={NG} strokeWidth="1.6" />
        <text x={167} y={81} fontSize="9" fontWeight="600" fill={NG} textAnchor="middle">R_m</text>
      </g>
    );
  }
  if (variant === "microI") {
    return (
      <g>
        <rect x={54} y={52} width={152} height={52} rx="4" fill={FILL} stroke={INK} strokeWidth="1.5" />
        <ellipse cx={166} cy={78} rx={10} ry={26} fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.5" />
        <rect x={126} y={52} width={40} height={52} fill={OK_FILL} stroke={OK} strokeWidth="1" strokeDasharray="3 2" />
        <text x={146} y={82} fontSize="9.5" fill={OK} textAnchor="middle">vt</text>
        <text x={88} y={82} fontSize="9.5" fill={ACCENT} textAnchor="middle">S</text>
      </g>
    );
  }
  if (variant === "loadLine") {
    // 豆電球（フィラメント抵抗増加）は上に凸の曲線！
    return (
      <g>
        <Axes xLabel="V" yLabel="I" />
        <path d="M 42 122 Q 86 50 184 36" fill="none" stroke={ACCENT} strokeWidth="2" />
        <line x1={42} y1={40} x2={204} y2={122} stroke={NG} strokeWidth="1.8" />
        <circle cx={102} cy={70} r="4" fill={OK} />
        <text x={110} y={66} fontSize="9.5" fontWeight="600" fill={OK}>動作点</text>
      </g>
    );
  }
  if (variant === "flemingL") {
    // 右手系で正しいフレミング左手：F = +y (上), B = +x (右), I = +z (紙面手前 = 左下斜め)
    // 検算: I × B = (+z) × (+x) = +y (F)
    return (
      <g>
        <line x1={108} y1={96} x2={108} y2={30} stroke={NG} strokeWidth="2.2" />
        <polygon points="108,30 104.5,37 111.5,37" fill={NG} />
        <line x1={108} y1={96} x2={188} y2={96} stroke={ACCENT} strokeWidth="2.2" />
        <polygon points="188,96 181,92.5 181,99.5" fill={ACCENT} />
        <line x1={108} y1={96} x2={68} y2={126} stroke={OK} strokeWidth="2.2" />
        <polygon points="68,126 75.5,124.5 71.5,119" fill={OK} />
        <text x={108} y={22} fontSize="9.5" fontWeight="700" fill={NG} textAnchor="middle">F (親指)</text>
        <text x={193} y={100} fontSize="9.5" fontWeight="700" fill={ACCENT}>B (人差)</text>
        <text x={60} y={139} fontSize="9.5" fontWeight="700" fill={OK} textAnchor="middle">I (中指・手前)</text>
      </g>
    );
  }
  return (
    <g>
      <line x1={52} y1={48} x2={208} y2={48} stroke={ACCENT} strokeWidth="1.6" />
      <polygon points="208,48 201,44.5 201,51.5" fill={ACCENT} />
      <line x1={52} y1={78} x2={208} y2={78} stroke={ACCENT} strokeWidth="1.6" />
      <polygon points="208,78 201,74.5 201,81.5" fill={ACCENT} />
      <line x1={52} y1={108} x2={208} y2={108} stroke={ACCENT} strokeWidth="1.6" />
      <polygon points="208,108 201,104.5 201,111.5" fill={ACCENT} />
      <line x1={96} y1={28} x2={96} y2={128} stroke={OK} strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1={164} y1={28} x2={164} y2={128} stroke={OK} strokeWidth="1.4" strokeDasharray="3 2" />
      <text x={130} y={139} fontSize="9.5" fill={MUTED} textAnchor="middle">等電位面 ⊥ 電気力線 E</text>
    </g>
  );
}

function AtomSvg({ variant }: { variant: string }) {
  if (variant === "photoelectric") {
    // 負の K_max 外挿部分を破線に
    return (
      <g>
        <Axes x0={52} y0={94} xEnd={224} yEnd={22} xLabel="ν" yLabel="K" />
        <line x1={52} y1={126} x2={100} y2={94} stroke={ACCENT} strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1={100} y1={94} x2={198} y2={28} stroke={ACCENT} strokeWidth="2.1" />
        <circle cx={100} cy={94} r="3.4" fill={NG} />
        <text x={100} y={108} fontSize="9.5" fill={NG} textAnchor="middle">ν₀</text>
        <text x={46} y={128} fontSize="9.5" fill={OK} textAnchor="end">−W</text>
      </g>
    );
  }
  if (variant === "energyLevels") {
    return (
      <g>
        <line x1={68} y1={124} x2={192} y2={124} stroke={INK} strokeWidth="2" />
        <line x1={68} y1={72} x2={192} y2={72} stroke={ACCENT} strokeWidth="1.6" />
        <line x1={68} y1={48} x2={192} y2={48} stroke={AXIS} strokeWidth="1.4" />
        <line x1={68} y1={34} x2={192} y2={34} stroke={AXIS} strokeWidth="1.2" />
        <line x1={112} y1={72} x2={112} y2={124} stroke={NG} strokeWidth="1.8" />
        <polygon points="112,124 108.5,117 115.5,117" fill={NG} />
        <line x1={154} y1={48} x2={154} y2={72} stroke={OK} strokeWidth="1.8" />
        <polygon points="154,72 150.5,65 157.5,65" fill={OK} />
        <text x={58} y={127} fontSize="9" fill={INK} textAnchor="end">n=1</text>
        <text x={58} y={75} fontSize="9" fill={ACCENT} textAnchor="end">n=2</text>
        <text x={58} y={51} fontSize="9" fill={MUTED} textAnchor="end">n=3</text>
      </g>
    );
  }
  if (variant === "halfLife") {
    // 指数関数曲線 N(t) = N0 * 2^(-t/T) (x=42..222, T=45px => x=90 => t≈1.07)
    // 正確に計算した座標でドットを曲線上に一致させる
    const x0 = 42, y0 = 122, height = 90, Tpx = 48;
    const pts: string[] = [];
    for (let i = 0; i <= 36; i++) {
      const dx = (180 * i) / 36;
      const y = y0 - height * Math.pow(0.5, dx / Tpx);
      pts.push(`${(x0 + dx).toFixed(1)},${y.toFixed(1)}`);
    }
    return (
      <g>
        <Axes xLabel="t" yLabel="N" />
        <path d={`M ${pts.join(" L ")}`} fill="none" stroke={ACCENT} strokeWidth="2" />
        <circle cx={x0 + Tpx} cy={y0 - height * 0.5} r="3.4" fill={OK} />
        <line x1={x0 + Tpx} y1={y0 - height * 0.5} x2={x0 + Tpx} y2={y0} stroke={OK} strokeWidth="1" strokeDasharray="2 2" />
        <text x={x0 + Tpx} y={136} fontSize="9" fill={OK} textAnchor="middle">T</text>
        <text x={x0 - 5} y={y0 - height + 4} fontSize="8.5" fill={INK} textAnchor="end">N₀</text>
      </g>
    );
  }
  if (variant === "compton") {
    return (
      <g>
        <line x1={42} y1={78} x2={124} y2={78} stroke={ACCENT} strokeWidth="2" />
        <line x1={124} y1={78} x2={198} y2={38} stroke={OK} strokeWidth="1.8" />
        <line x1={124} y1={78} x2={182} y2={122} stroke={NG} strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx={124} cy={78} r="4.5" fill={INK} />
        <text x={72} y={70} fontSize="9.5" fill={ACCENT}>λ</text>
        <text x={166} y={46} fontSize="9.5" fill={OK}>λ&apos; (&gt; λ)</text>
        <text x={164} y={118} fontSize="9.5" fill={NG}>e⁻</text>
      </g>
    );
  }
  if (variant === "bragg") {
    return (
      <g>
        <line x1={38} y1={68} x2={222} y2={68} stroke={AXIS} strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1={38} y1={104} x2={222} y2={104} stroke={AXIS} strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1={68} y1={34} x2={116} y2={68} stroke={ACCENT} strokeWidth="1.6" />
        <line x1={116} y1={68} x2={164} y2={34} stroke={ACCENT} strokeWidth="1.6" />
        <line x1={48} y1={34} x2={144} y2={104} stroke={OK} strokeWidth="1.6" />
        <line x1={144} y1={104} x2={212} y2={54} stroke={OK} strokeWidth="1.6" />
        <text x={216} y={90} fontSize="9.5" fill={INK} textAnchor="end">d</text>
      </g>
    );
  }
  return (
    <g>
      <circle cx={130} cy={78} r={46} fill="none" stroke={ACCENT} strokeWidth="1.6" strokeDasharray="4 2" />
      <circle cx={130} cy={78} r="7" fill={NG} />
      <circle cx={176} cy={78} r="4.5" fill={OK} />
      <text x={130} y={140} fontSize="9.5" fill={MUTED} textAnchor="middle">2πr = nλ</text>
    </g>
  );
}

export function PhysicsDiagram({ spec }: { spec: PhysicsDiagramSpec }) {
  return (
    <figure className="w-full space-y-1">
      <svg
        viewBox="0 0 260 155"
        className="w-full max-w-[260px] mx-auto block"
        role="img"
        aria-label={spec.caption ?? "補助図"}
      >
        {spec.kind === "mechDiagram" && <MechSvg variant={spec.variant} />}
        {spec.kind === "thermoPV" && <ThermoPVSvg variant={spec.variant} />}
        {spec.kind === "waveDiagram" && <WaveSvg variant={spec.variant} />}
        {spec.kind === "opticsDiagram" && <OpticsSvg variant={spec.variant} />}
        {spec.kind === "emDiagram" && <EmSvg variant={spec.variant} />}
        {spec.kind === "atomDiagram" && <AtomSvg variant={spec.variant} />}
      </svg>
      {spec.caption && (
        <figcaption className="text-[10.5px] text-ink-muted text-center">
          {spec.caption}
        </figcaption>
      )}
    </figure>
  );
}
