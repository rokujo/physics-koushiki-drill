export type DiagramPlacement = "question" | "answer";

export type PhysicsDiagramSpec = {
  kind:
    | "mechDiagram"
    | "thermoPV"
    | "waveDiagram"
    | "opticsDiagram"
    | "emDiagram"
    | "atomDiagram";
  variant: string;
  placement: DiagramPlacement;
  caption?: string;
};

const MAP: Record<string, PhysicsDiagramSpec> = {
  // ── 力学（基礎・発展） ──
  "mb-04": { kind: "mechDiagram", variant: "vtSlope", placement: "answer", caption: "v-t グラフの傾き = 加速度 a" },
  "mb-05": { kind: "mechDiagram", variant: "vtArea", placement: "answer", caption: "v-t グラフの面積 = 変位 x" },
  "mb-10": { kind: "mechDiagram", variant: "horizProj", placement: "answer", caption: "水平は等速、鉛直は自由落下" },
  "mb-11": { kind: "mechDiagram", variant: "obliqueProj", placement: "answer", caption: "初速を (v₀cosθ, v₀sinθ) に分解" },
  "mb-12": { kind: "mechDiagram", variant: "obliqueProj", placement: "answer", caption: "最高点では v_y = 0" },
  "mb-13": { kind: "mechDiagram", variant: "obliqueProj", placement: "answer", caption: "R = (v₀² sin2θ)/g" },
  "mb-14": { kind: "mechDiagram", variant: "spring", placement: "answer", caption: "伸び x と逆向きに弾性力 kx" },
  "mb-18": { kind: "mechDiagram", variant: "incline", placement: "answer", caption: "斜面平行成分 mg sinθ" },
  "mb-19": { kind: "mechDiagram", variant: "incline", placement: "answer", caption: "垂直抗力 N = mg cosθ" },
  "mb-21": { kind: "mechDiagram", variant: "buoyancy", placement: "answer", caption: "押しのけた液体の重さ = ρVg" },
  "mb-24": { kind: "mechDiagram", variant: "workAngle", placement: "answer", caption: "変位方向の力成分 F cosθ × x" },
  "mb-28": { kind: "mechDiagram", variant: "spring", placement: "answer", caption: "弾性エネルギー U = kx²/2" },
  "ma-01": { kind: "mechDiagram", variant: "torque", placement: "answer", caption: "腕の長さ = l sinθ" },
  "ma-03": { kind: "mechDiagram", variant: "com", placement: "answer", caption: "質量の逆比に内分する点 G" },
  "ma-06": { kind: "mechDiagram", variant: "ftArea", placement: "answer", caption: "F-t グラフの面積 = 力積 I" },
  "ma-09": { kind: "mechDiagram", variant: "bounce", placement: "answer", caption: "はね返り高さ h' = e²h" },
  "ma-10": { kind: "mechDiagram", variant: "bounce", placement: "answer", caption: "v' = ev より h' = e²h" },
  "ma-16": { kind: "mechDiagram", variant: "circleMotion", placement: "answer", caption: "中心向きの加速度 a = rω²" },
  "ma-17": { kind: "mechDiagram", variant: "circleMotion", placement: "answer", caption: "中心向きの加速度 a = v²/r" },
  "ma-18": { kind: "mechDiagram", variant: "circleMotion", placement: "answer", caption: "向心力 F = mv²/r" },
  "ma-20": { kind: "mechDiagram", variant: "conicalPend", placement: "answer", caption: "半径 r = l sinθ で水平円運動" },
  "ma-21": { kind: "mechDiagram", variant: "vertCircle", placement: "answer", caption: "最高点で張力 T ≥ 0（最小 v = √gr）" },
  "ma-22": { kind: "mechDiagram", variant: "shmWave", placement: "answer", caption: "x = A sinωt（t=0 で中心→正）" },
  "ma-23": { kind: "mechDiagram", variant: "shmWave", placement: "answer", caption: "中心通過時に v_max = Aω" },
  "ma-24": { kind: "mechDiagram", variant: "shmWave", placement: "answer", caption: "両端で |a_max| = Aω²" },
  "ma-27": { kind: "mechDiagram", variant: "spring", placement: "answer", caption: "周期 T = 2π√(m/k)" },
  "ma-28": { kind: "mechDiagram", variant: "vertSpring", placement: "answer", caption: "重力は中心をずらすだけ（T 不変）" },
  "ma-29": { kind: "mechDiagram", variant: "pendulum", placement: "answer", caption: "微小振動の周期 T = 2π√(l/g)" },
  "ma-37": { kind: "mechDiagram", variant: "kepler", placement: "answer", caption: "太陽は楕円の焦点の1つ" },
  "ma-38": { kind: "mechDiagram", variant: "kepler", placement: "answer", caption: "等時間に掃く面積が一定" },
  "ma-42": { kind: "mechDiagram", variant: "bounce", placement: "answer", caption: "h' = e²h" },

  // ── 熱力学 ──
  "th-20": { kind: "thermoPV", variant: "isochoric", placement: "answer", caption: "定積変化（縦の直線・W = 0）" },
  "th-21": { kind: "thermoPV", variant: "isobaric", placement: "answer", caption: "定圧変化（面積 = PΔV）" },
  "th-22": { kind: "thermoPV", variant: "isobaric", placement: "answer", caption: "定圧：Q = (5/2)nRΔT" },
  "th-23": { kind: "thermoPV", variant: "isothermal", placement: "answer", caption: "等温変化（PV = 一定・ΔU = 0）" },
  "th-24": { kind: "thermoPV", variant: "adiabatic", placement: "answer", caption: "断熱変化（等温より傾きが急）" },
  "th-25": { kind: "thermoPV", variant: "adiabatic", placement: "answer", caption: "断熱膨張：温度が下がる" },
  "th-26": { kind: "thermoPV", variant: "adiabatic", placement: "answer", caption: "PV^γ = 一定（γ > 1）" },
  "th-27": { kind: "thermoPV", variant: "adiabatic", placement: "answer", caption: "TV^(γ−1) = 一定" },
  "th-28": { kind: "thermoPV", variant: "cycle", placement: "answer", caption: "時計回り1周の面積 = 正味仕事" },
  "th-29": { kind: "thermoPV", variant: "heatEngine", placement: "answer", caption: "e = W / Q_吸 = 1 − Q_放 / Q_吸" },

  // ── 波動・光学 ──
  "wb-03": { kind: "waveDiagram", variant: "sinePlus", placement: "answer", caption: "+x 方向へ進む正弦波" },
  "wb-04": { kind: "waveDiagram", variant: "sineMinus", placement: "answer", caption: "−x 方向へ進む正弦波" },
  "wb-05": { kind: "waveDiagram", variant: "samePhase", placement: "answer", caption: "1波長 λ 離れると同位相" },
  "wb-06": { kind: "waveDiagram", variant: "oppPhase", placement: "answer", caption: "半波長 λ/2 離れると逆位相" },
  "wb-07": { kind: "waveDiagram", variant: "slopeVel", placement: "question", caption: "+x 向きに進行中（右上がりの点）" },
  "wb-09": { kind: "waveDiagram", variant: "longDense", placement: "question", caption: "縦波の y-x グラフ（+x 変位を +y）" },
  "wb-10": { kind: "waveDiagram", variant: "longRare", placement: "question", caption: "縦波の y-x グラフ（+x 変位を +y）" },
  "wb-13": { kind: "waveDiagram", variant: "standing", placement: "answer", caption: "腹どうし・節どうしの間隔 = λ/2" },
  "wb-14": { kind: "waveDiagram", variant: "standing", placement: "answer", caption: "腹と節の間隔 = λ/4" },
  "wb-15": { kind: "waveDiagram", variant: "freeEnd", placement: "answer", caption: "自由端：同位相で反射・端は腹" },
  "wb-16": { kind: "waveDiagram", variant: "fixedEnd", placement: "answer", caption: "固定端：逆位相(π)で反射・端は節" },
  "wb-22": { kind: "waveDiagram", variant: "stringHarm", placement: "answer", caption: "両端が節（n 倍振動）" },
  "wb-24": { kind: "waveDiagram", variant: "openPipe", placement: "answer", caption: "開管：両端が腹（l = nλ/2）" },
  "wb-25": { kind: "waveDiagram", variant: "closedPipe", placement: "answer", caption: "閉管：片端が節・片端が腹" },
  "wb-26": { kind: "waveDiagram", variant: "closedCorr", placement: "answer", caption: "実効長 l + Δl = λ₁/4" },
  "wo-02": { kind: "opticsDiagram", variant: "dopplerObs", placement: "answer", caption: "観測者が近づく（分子に +v_o）" },
  "wo-04": { kind: "opticsDiagram", variant: "dopplerSrc", placement: "answer", caption: "音源が近づく（分母に −v_s）" },
  "wo-07": { kind: "opticsDiagram", variant: "dopplerWall", placement: "answer", caption: "受信→再発信の2段階適用" },
  "wo-08": { kind: "opticsDiagram", variant: "refraction", placement: "answer", caption: "屈折の法則 n₁ sin i = n₂ sin r" },
  "wo-10": { kind: "opticsDiagram", variant: "totalRefl", placement: "answer", caption: "屈折角 90° のとき臨界角 θ_c" },
  "wo-15": { kind: "opticsDiagram", variant: "young", placement: "answer", caption: "経路差 ≈ d sinθ ≈ dx/L" },
  "wo-16": { kind: "opticsDiagram", variant: "young", placement: "answer", caption: "明線間隔 Δx = Lλ/d" },
  "wo-19": { kind: "opticsDiagram", variant: "grating", placement: "answer", caption: "隣り合う光線の経路差 d sinθ" },
  "wo-21": { kind: "opticsDiagram", variant: "thinFilm", placement: "answer", caption: "光学距離差 2nd cos r" },
  "wo-22": { kind: "opticsDiagram", variant: "thinFilm", placement: "answer", caption: "表面反射のみ位相 π ずれ" },
  "wo-23": { kind: "opticsDiagram", variant: "wedge", placement: "answer", caption: "空気層下面の反射で位相 π ずれ" },
  "wo-24": { kind: "opticsDiagram", variant: "newton", placement: "answer", caption: "2d ≈ r²/R（暗環：r=√(mRλ)）" },
  "wo-25": { kind: "opticsDiagram", variant: "brewster", placement: "answer", caption: "反射光 ⊥ 屈折光（tanθ_B = n₂/n₁）" },
  "wo-26": { kind: "opticsDiagram", variant: "convexLens", placement: "answer", caption: "凸レンズの作図（1/a + 1/b = 1/f）" },
  "wo-27": { kind: "opticsDiagram", variant: "concaveLens", placement: "answer", caption: "凹レンズ：常に正立虚像・縮小" },

  // ── 電磁気 ──
  "es-06": { kind: "emDiagram", variant: "uniformE", placement: "answer", caption: "一様電場 V = Ed" },
  "es-11": { kind: "emDiagram", variant: "equipot", placement: "answer", caption: "等電位面 ⊥ 電気力線" },
  "es-15": { kind: "emDiagram", variant: "capacitor", placement: "answer", caption: "容量 C = ε₀S/d" },
  "es-21": { kind: "emDiagram", variant: "capParallel", placement: "answer", caption: "並列：電圧同じ → C = C₁+C₂" },
  "es-22": { kind: "emDiagram", variant: "capSeries", placement: "answer", caption: "直列：電気量同じ → 逆数和" },
  "es-28": { kind: "emDiagram", variant: "capMetal", placement: "answer", caption: "実質的な極板間隔が d − t" },
  "ec-02": { kind: "emDiagram", variant: "microI", placement: "answer", caption: "1秒間に通過する電子数 nSv" },
  "ec-15": { kind: "emDiagram", variant: "bridge", placement: "answer", caption: "平衡時：たすき掛けの積が等しい" },
  "ec-18": { kind: "emDiagram", variant: "shunt", placement: "answer", caption: "分流器は並列に小抵抗を接続" },
  "ec-19": { kind: "emDiagram", variant: "multiplier", placement: "answer", caption: "倍率器は直列に大抵抗を接続" },
  "ec-21": { kind: "emDiagram", variant: "loadLine", placement: "answer", caption: "特性曲線と直線 I=(E−V)/R の交点" },
  "em-02": { kind: "emDiagram", variant: "wireB", placement: "answer", caption: "右ねじの法則・H = I/(2πr)" },
  "em-05": { kind: "emDiagram", variant: "solenoid", placement: "answer", caption: "ソレノイド内部 H = nI" },
  "em-07": { kind: "emDiagram", variant: "parallelI", placement: "answer", caption: "同方向は引力、逆方向は斥力" },
  "em-10": { kind: "emDiagram", variant: "flemingL", placement: "answer", caption: "左手の親(力)・人(磁)・中(電)" },
  "em-13": { kind: "emDiagram", variant: "lorentzCircle", placement: "answer", caption: "qvB = mv²/r → r = mv/(qB)" },
  "em-18": { kind: "emDiagram", variant: "movingRod", placement: "answer", caption: "導体棒の誘導起電力 V = vBl" },
  "em-19": { kind: "emDiagram", variant: "movingRod", placement: "answer", caption: "V = vBl" },
  "em-29": { kind: "emDiagram", variant: "phaseL", placement: "answer", caption: "コイル：電流は電圧より π/2 遅れ" },
  "em-31": { kind: "emDiagram", variant: "phaseC", placement: "answer", caption: "コンデンサー：電流は π/2 進み" },
  "em-32": { kind: "emDiagram", variant: "rlcPhasor", placement: "answer", caption: "Z = √(R² + (X_L − X_C)²)" },

  // ── 原子物理 ──
  "at-05": { kind: "atomDiagram", variant: "photoelectric", placement: "answer", caption: "傾き h、y 切片 −W、x 切片 ν₀" },
  "at-06": { kind: "atomDiagram", variant: "photoelectric", placement: "answer", caption: "限界振動数 ν₀ = W/h" },
  "at-09": { kind: "atomDiagram", variant: "compton", placement: "answer", caption: "散乱角 θ で波長が伸びる" },
  "at-10": { kind: "atomDiagram", variant: "bragg", placement: "answer", caption: "経路差 = 2d sinθ" },
  "at-12": { kind: "atomDiagram", variant: "bohrOrbit", placement: "answer", caption: "円周 2πr に波が整数個収まる" },
  "at-14": { kind: "atomDiagram", variant: "energyLevels", placement: "answer", caption: "E_n = −13.6/n² eV" },
  "at-15": { kind: "atomDiagram", variant: "energyLevels", placement: "answer", caption: "n=1 へライマン、n=2 へバルマー" },
  "at-17": { kind: "atomDiagram", variant: "halfLife", placement: "answer", caption: "T ごとに残存数が半分になる" },
};

export function getDiagramForCard(cardId: string): PhysicsDiagramSpec | null {
  return MAP[cardId] ?? null;
}

export const DIAGRAM_CARD_IDS = Object.keys(MAP);
