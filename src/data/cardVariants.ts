import type { CardVariant } from "@/types/formula";

const r = String.raw;

/**
 * 数値パターンを差し替えられる30カード分の追加バリエーション（各2問：v2, v3）。
 * 各選択肢配列の先頭 choices[0] が必ず正解。出題時にシャッフルされる。
 */
export const EXTRA_CARD_VARIANTS: Record<string, [CardVariant, CardVariant]> = {
  // =========================================================================
  // mechThermoCards.ts (12 cards)
  // =========================================================================
  "mb-15": [
    {
      variantId: "v2",
      question: r`あらい水平面（静止摩擦係数 $\mu=0.40$）上の質量 $5.0\,\mathrm{kg}$ の物体を水平に $12\,\mathrm{N}$ で引いたが動かなかった（$g=9.8\,\mathrm{m/s^2}$）。静止摩擦力の大きさは？`,
      choices: [
        r`$12\,\mathrm{N}$`,
        r`$19.6\,\mathrm{N}$`,
        r`$4.8\,\mathrm{N}$`,
        r`$49\,\mathrm{N}$`,
      ],
      note: r`最大摩擦力 $0.40 \times 5.0 \times 9.8 = 19.6\,\mathrm{N}$ より小さく動いていないので、静止摩擦力は外力とつり合う $12\,\mathrm{N}$。`,
    },
    {
      variantId: "v3",
      question: r`あらい水平面（静止摩擦係数 $\mu=0.50$）上の質量 $4.0\,\mathrm{kg}$ の物体を水平に $15\,\mathrm{N}$ で引いたが動かなかった（$g=9.8\,\mathrm{m/s^2}$）。静止摩擦力の大きさは？`,
      choices: [
        r`$15\,\mathrm{N}$`,
        r`$19.6\,\mathrm{N}$`,
        r`$7.5\,\mathrm{N}$`,
        r`$39.2\,\mathrm{N}$`,
      ],
      note: r`最大摩擦力 $0.50 \times 4.0 \times 9.8 = 19.6\,\mathrm{N}$ より小さく動いていないので、静止摩擦力は外力とつり合う $15\,\mathrm{N}$。`,
    },
  ],
  "mb-25": [
    {
      variantId: "v2",
      question: r`水平面上を右向きに $6.0\,\mathrm{m}$ 滑る物体に、左向きの一定の動摩擦力 $3.0\,\mathrm{N}$ が働くとき、動摩擦力がする仕事は？`,
      choices: [
        r`$-18\,\mathrm{J}$`,
        r`$+18\,\mathrm{J}$`,
        r`$0\,\mathrm{J}$`,
        r`$-2.0\,\mathrm{J}$`,
      ],
      note: r`力と変位が逆向き（$\cos 180^\circ = -1$）なので $-3.0 \times 6.0 = -18\,\mathrm{J}$。`,
    },
    {
      variantId: "v3",
      question: r`水平面上を右向きに $5.0\,\mathrm{m}$ 滑る物体に、左向きの一定の動摩擦力 $8.0\,\mathrm{N}$ が働くとき、動摩擦力がする仕事は？`,
      choices: [
        r`$-40\,\mathrm{J}$`,
        r`$+40\,\mathrm{J}$`,
        r`$0\,\mathrm{J}$`,
        r`$-1.6\,\mathrm{J}$`,
      ],
      note: r`力と変位が逆向き（$\cos 180^\circ = -1$）なので $-8.0 \times 5.0 = -40\,\mathrm{J}$。`,
    },
  ],
  "mb-33": [
    {
      variantId: "v2",
      question: r`なめらかな水平面上で質量 $4.0\,\mathrm{kg}$ の物体に $2.5\,\mathrm{m/s^2}$ の加速度が生じているとき、物体に働く水平方向の合力の大きさは？`,
      choices: [
        r`$10\,\mathrm{N}$`,
        r`$1.6\,\mathrm{N}$`,
        r`$6.5\,\mathrm{N}$`,
        r`$20\,\mathrm{N}$`,
      ],
      note: r`$F = ma = 4.0 \times 2.5 = 10\,\mathrm{N}$。`,
    },
    {
      variantId: "v3",
      question: r`なめらかな水平面上で質量 $3.0\,\mathrm{kg}$ の物体に $4.0\,\mathrm{m/s^2}$ の加速度が生じているとき、物体に働く水平方向の合力の大きさは？`,
      choices: [
        r`$12\,\mathrm{N}$`,
        r`$7.0\,\mathrm{N}$`,
        r`$0.75\,\mathrm{N}$`,
        r`$24\,\mathrm{N}$`,
      ],
      note: r`$F = ma = 3.0 \times 4.0 = 12\,\mathrm{N}$。`,
    },
  ],
  "mb-34": [
    {
      variantId: "v2",
      question: r`初速度 $2.0\,\mathrm{m/s}$、一定の加速度 $4.0\,\mathrm{m/s^2}$ で直線運動する物体が $2.0\,\mathrm{s}$ 間に進む変位は？`,
      choices: [
        r`$12\,\mathrm{m}$`,
        r`$4.0\,\mathrm{m}$`,
        r`$8.0\,\mathrm{m}$`,
        r`$20\,\mathrm{m}$`,
      ],
      note: r`$x = 2.0 \times 2.0 + \frac{1}{2} \times 4.0 \times 2.0^2 = 4.0 + 8.0 = 12\,\mathrm{m}$。`,
    },
    {
      variantId: "v3",
      question: r`初速度 $3.0\,\mathrm{m/s}$、一定の加速度 $2.0\,\mathrm{m/s^2}$ で直線運動する物体が $4.0\,\mathrm{s}$ 間に進む変位は？`,
      choices: [
        r`$28\,\mathrm{m}$`,
        r`$12\,\mathrm{m}$`,
        r`$16\,\mathrm{m}$`,
        r`$44\,\mathrm{m}$`,
      ],
      note: r`$x = 3.0 \times 4.0 + \frac{1}{2} \times 2.0 \times 4.0^2 = 12 + 16 = 28\,\mathrm{m}$。`,
    },
  ],
  "mb-35": [
    {
      variantId: "v2",
      question: r`空気抵抗を無視し、初速度 $0$ で自由落下させた物体（$g = 9.8\,\mathrm{m/s^2}$）の $3.0\,\mathrm{s}$ 後の速さは？（有効数字2桁）`,
      choices: [
        r`$29\,\mathrm{m/s}$`,
        r`$20\,\mathrm{m/s}$`,
        r`$44\,\mathrm{m/s}$`,
        r`$15\,\mathrm{m/s}$`,
      ],
      note: r`$v = gt = 9.8 \times 3.0 = 29.4 \approx 29\,\mathrm{m/s}$。`,
    },
    {
      variantId: "v3",
      question: r`空気抵抗を無視し、初速度 $0$ で自由落下させた物体（$g = 9.8\,\mathrm{m/s^2}$）の $0.50\,\mathrm{s}$ 後の速さは？`,
      choices: [
        r`$4.9\,\mathrm{m/s}$`,
        r`$9.8\,\mathrm{m/s}$`,
        r`$2.5\,\mathrm{m/s}$`,
        r`$19.6\,\mathrm{m/s}$`,
      ],
      note: r`$v = gt = 9.8 \times 0.50 = 4.9\,\mathrm{m/s}$。`,
    },
  ],
  "mb-36": [
    {
      variantId: "v2",
      question: r`質量 $2.0\,\mathrm{kg}$、速さ $5.0\,\mathrm{m/s}$ で運動している物体の運動エネルギーは？`,
      choices: [
        r`$25\,\mathrm{J}$`,
        r`$50\,\mathrm{J}$`,
        r`$10\,\mathrm{J}$`,
        r`$5.0\,\mathrm{J}$`,
      ],
      note: r`$K = \frac{1}{2} \times 2.0 \times 5.0^2 = 25\,\mathrm{J}$。`,
    },
    {
      variantId: "v3",
      question: r`質量 $6.0\,\mathrm{kg}$、速さ $2.0\,\mathrm{m/s}$ で運動している物体の運動エネルギーは？`,
      choices: [
        r`$12\,\mathrm{J}$`,
        r`$24\,\mathrm{J}$`,
        r`$6.0\,\mathrm{J}$`,
        r`$18\,\mathrm{J}$`,
      ],
      note: r`$K = \frac{1}{2} \times 6.0 \times 2.0^2 = 12\,\mathrm{J}$。`,
    },
  ],
  "ma-03": [
    {
      variantId: "v2",
      question: r`$x$ 軸上の $x=0\,\mathrm{m}$ に質量 $3.0\,\mathrm{kg}$、$x=6.0\,\mathrm{m}$ に質量 $1.0\,\mathrm{kg}$ の質点がある。この2質点の重心座標 $x_G$ は？`,
      choices: [
        r`$1.5\,\mathrm{m}$`,
        r`$4.5\,\mathrm{m}$`,
        r`$3.0\,\mathrm{m}$`,
        r`$2.0\,\mathrm{m}$`,
      ],
      note: r`重い側へ寄る。$x_G = \frac{3.0 \cdot 0 + 1.0 \cdot 6.0}{3.0 + 1.0} = 1.5\,\mathrm{m}$。`,
    },
    {
      variantId: "v3",
      question: r`$x$ 軸上の $x=0\,\mathrm{m}$ に質量 $2.0\,\mathrm{kg}$、$x=10\,\mathrm{m}$ に質量 $3.0\,\mathrm{kg}$ の質点がある。この2質点の重心座標 $x_G$ は？`,
      choices: [
        r`$6.0\,\mathrm{m}$`,
        r`$4.0\,\mathrm{m}$`,
        r`$5.0\,\mathrm{m}$`,
        r`$7.5\,\mathrm{m}$`,
      ],
      note: r`重い側へ寄る。$x_G = \frac{2.0 \cdot 0 + 3.0 \cdot 10}{2.0 + 3.0} = 6.0\,\mathrm{m}$。`,
    },
  ],
  "ma-06": [
    {
      variantId: "v2",
      question: r`一直線上の運動で $F$-$t$ グラフが底辺 $0.60\,\mathrm{s}$、高さ $10\,\mathrm{N}$ の三角形になるとき、物体が受けた力積の大きさは？`,
      choices: [
        r`$3.0\,\mathrm{N\cdot s}$`,
        r`$6.0\,\mathrm{N\cdot s}$`,
        r`$1.5\,\mathrm{N\cdot s}$`,
        r`$17\,\mathrm{N\cdot s}$`,
      ],
      note: r`$F$-$t$グラフの面積が力積。$\frac{1}{2} \times 10 \times 0.60 = 3.0\,\mathrm{N\cdot s}$。`,
    },
    {
      variantId: "v3",
      question: r`一直線上の運動で $F$-$t$ グラフが底辺 $0.50\,\mathrm{s}$、高さ $40\,\mathrm{N}$ の三角形になるとき、物体が受けた力積の大きさは？`,
      choices: [
        r`$10\,\mathrm{N\cdot s}$`,
        r`$20\,\mathrm{N\cdot s}$`,
        r`$5.0\,\mathrm{N\cdot s}$`,
        r`$80\,\mathrm{N\cdot s}$`,
      ],
      note: r`$F$-$t$グラフの面積が力積。$\frac{1}{2} \times 40 \times 0.50 = 10\,\mathrm{N\cdot s}$。`,
    },
  ],
  "ma-18": [
    {
      variantId: "v2",
      question: r`質量 $3.0\,\mathrm{kg}$ の物体が半径 $4.0\,\mathrm{m}$ の円周上を一定の速さ $4.0\,\mathrm{m/s}$ で等速円運動しているときの向心力の大きさは？`,
      choices: [
        r`$12\,\mathrm{N}$`,
        r`$3.0\,\mathrm{N}$`,
        r`$48\,\mathrm{N}$`,
        r`$6.0\,\mathrm{N}$`,
      ],
      note: r`$F = m\frac{v^2}{r} = 3.0 \times \frac{4.0^2}{4.0} = 12\,\mathrm{N}$。`,
    },
    {
      variantId: "v3",
      question: r`質量 $1.0\,\mathrm{kg}$ の物体が半径 $2.0\,\mathrm{m}$ の円周上を一定の速さ $6.0\,\mathrm{m/s}$ で等速円運動しているときの向心力の大きさは？`,
      choices: [
        r`$18\,\mathrm{N}$`,
        r`$3.0\,\mathrm{N}$`,
        r`$36\,\mathrm{N}$`,
        r`$9.0\,\mathrm{N}$`,
      ],
      note: r`$F = m\frac{v^2}{r} = 1.0 \times \frac{6.0^2}{2.0} = 18\,\mathrm{N}$。`,
    },
  ],
  "ma-42": [
    {
      variantId: "v2",
      question: r`空気抵抗を無視し、反発係数 $e = 0.50$ の水平な床に高さ $8.0\,\mathrm{m}$ から静かに落とした小球が、1回目のはね返り後に達する高さは？`,
      choices: [
        r`$2.0\,\mathrm{m}$`,
        r`$4.0\,\mathrm{m}$`,
        r`$1.0\,\mathrm{m}$`,
        r`$6.0\,\mathrm{m}$`,
      ],
      note: r`$h' = e^2 h = 0.50^2 \times 8.0 = 2.0\,\mathrm{m}$。`,
    },
    {
      variantId: "v3",
      question: r`空気抵抗を無視し、反発係数 $e = 0.60$ の水平な床に高さ $5.0\,\mathrm{m}$ から静かに落とした小球が、1回目のはね返り後に達する高さは？`,
      choices: [
        r`$1.8\,\mathrm{m}$`,
        r`$3.0\,\mathrm{m}$`,
        r`$0.90\,\mathrm{m}$`,
        r`$2.5\,\mathrm{m}$`,
      ],
      note: r`$h' = e^2 h = 0.60^2 \times 5.0 = 1.8\,\mathrm{m}$。`,
    },
  ],
  "th-01": [
    {
      variantId: "v2",
      question: r`セルシウス温度 $t = 127^\circ\mathrm{C}$ を絶対温度 $T$（$T = t + 273$）で表すと？`,
      choices: [
        r`$400\,\mathrm{K}$`,
        r`$146\,\mathrm{K}$`,
        r`$300\,\mathrm{K}$`,
        r`$373\,\mathrm{K}$`,
      ],
      note: r`$T = 127 + 273 = 400\,\mathrm{K}$。気体の状態方程式や内部エネルギーでは必ず絶対温度 $\mathrm{K}$ を使う。`,
    },
    {
      variantId: "v3",
      question: r`セルシウス温度 $t = -73^\circ\mathrm{C}$ を絶対温度 $T$（$T = t + 273$）で表すと？`,
      choices: [
        r`$200\,\mathrm{K}$`,
        r`$346\,\mathrm{K}$`,
        r`$273\,\mathrm{K}$`,
        r`$100\,\mathrm{K}$`,
      ],
      note: r`$T = -73 + 273 = 200\,\mathrm{K}$。符号を間違えないよう注意。`,
    },
  ],
  "th-04": [
    {
      variantId: "v2",
      question: r`外部への熱の出入りがなく容器の熱容量を無視できる容器内で、$60^\circ\mathrm{C}$ の水 $200\,\mathrm{g}$ と $10^\circ\mathrm{C}$ の水 $300\,\mathrm{g}$ を混ぜた。熱平衡に達したときの温度は？`,
      choices: [
        r`$30^\circ\mathrm{C}$`,
        r`$35^\circ\mathrm{C}$`,
        r`$40^\circ\mathrm{C}$`,
        r`$25^\circ\mathrm{C}$`,
      ],
      note: r`$200(60-t)=300(t-10)$ より $5t=150$ なので $t=30^\circ\mathrm{C}$。`,
    },
    {
      variantId: "v3",
      question: r`外部への熱の出入りがなく容器の熱容量を無視できる容器内で、$90^\circ\mathrm{C}$ の水 $200\,\mathrm{g}$ と $30^\circ\mathrm{C}$ の水 $100\,\mathrm{g}$ を混ぜた。熱平衡に達したときの温度は？`,
      choices: [
        r`$70^\circ\mathrm{C}$`,
        r`$60^\circ\mathrm{C}$`,
        r`$50^\circ\mathrm{C}$`,
        r`$75^\circ\mathrm{C}$`,
      ],
      note: r`$200(90-t)=100(t-30)$ より $3t=210$ なので $t=70^\circ\mathrm{C}$。`,
    },
  ],

  // =========================================================================
  // waveEmCards.ts (12 cards)
  // =========================================================================
  "wb-18": [
    {
      variantId: "v2",
      question: r`乾燥空気中（1気圧）で $V = 331.5 + 0.6t$（$V\,[\text{m/s}],\ t\,[{}^\circ\text{C}]$）が成り立つとき、気温 $t = 20^\circ\text{C}$ での音速はいくらか。`,
      choices: [
        r`$343.5\,\text{m/s}$`,
        r`$351.5\,\text{m/s}$`,
        r`$319.5\,\text{m/s}$`,
        r`$340.5\,\text{m/s}$`,
      ],
      note: r`$331.5 + 0.6 \times 20 = 331.5 + 12.0 = 343.5\,\text{m/s}$。`,
    },
    {
      variantId: "v3",
      question: r`乾燥空気中（1気圧）で $V = 331.5 + 0.6t$（$V\,[\text{m/s}],\ t\,[{}^\circ\text{C}]$）が成り立つとき、気温 $t = 25^\circ\text{C}$ での音速はいくらか。`,
      choices: [
        r`$346.5\,\text{m/s}$`,
        r`$356.5\,\text{m/s}$`,
        r`$316.5\,\text{m/s}$`,
        r`$341.5\,\text{m/s}$`,
      ],
      note: r`$331.5 + 0.6 \times 25 = 331.5 + 15.0 = 346.5\,\text{m/s}$。`,
    },
  ],
  "wb-20": [
    {
      variantId: "v2",
      question: r`振動数 $440\,\text{Hz}$ と $442\,\text{Hz}$ の2つの音叉を同時に鳴らしたとき、うなりの周期はいくらか。`,
      choices: [
        r`$0.50\,\text{s}$`,
        r`$0.25\,\text{s}$`,
        r`$2.0\,\text{s}$`,
        r`$1.0\,\text{s}$`,
      ],
      note: r`うなりの振動数は $|442 - 440| = 2\,\text{Hz}$ なので周期は $1/2 = 0.50\,\text{s}$。`,
    },
    {
      variantId: "v3",
      question: r`振動数 $330\,\text{Hz}$ と $335\,\text{Hz}$ の2つの音叉を同時に鳴らしたとき、うなりの周期はいくらか。`,
      choices: [
        r`$0.20\,\text{s}$`,
        r`$5.0\,\text{s}$`,
        r`$0.50\,\text{s}$`,
        r`$0.25\,\text{s}$`,
      ],
      note: r`うなりの振動数は $|335 - 330| = 5\,\text{Hz}$ なので周期は $1/5 = 0.20\,\text{s}$。`,
    },
  ],
  "wo-04": [
    {
      variantId: "v2",
      question: r`無風で音速 $V = 340\,\text{m/s}$。振動数 $480\,\text{Hz}$ の音源が速さ $20\,\text{m/s}$ で静止している観測者に向かって一直線に近づくとき、観測される振動数はいくらか。`,
      choices: [
        r`$510\,\text{Hz}$`,
        r`$450\,\text{Hz}$`,
        r`$508\,\text{Hz}$`,
        r`$453\,\text{Hz}$`,
      ],
      note: r`$f' = \frac{340}{340 - 20} \times 480 = \frac{340}{320} \times 480 = 510\,\text{Hz}$。`,
    },
    {
      variantId: "v3",
      question: r`無風で音速 $V = 340\,\text{m/s}$。振動数 $300\,\text{Hz}$ の音源が速さ $40\,\text{m/s}$ で静止している観測者に向かって一直線に近づくとき、観測される振動数はいくらか。`,
      choices: [
        r`$340\,\text{Hz}$`,
        r`$260\,\text{Hz}$`,
        r`$335\,\text{Hz}$`,
        r`$268\,\text{Hz}$`,
      ],
      note: r`$f' = \frac{340}{340 - 40} \times 300 = \frac{340}{300} \times 300 = 340\,\text{Hz}$。`,
    },
  ],
  "wo-17": [
    {
      variantId: "v2",
      question: r`空気中のヤングの実験で、スリット間隔 $d = 0.40\,\text{mm}$、スクリーン距離 $L = 1.2\,\text{m}$、光の波長 $\lambda = 6.0 \times 10^{-7}\,\text{m}$ のとき、明線の間隔 $\Delta x$ はいくらか。`,
      choices: [
        r`$1.8\,\text{mm}$`,
        r`$0.90\,\text{mm}$`,
        r`$3.6\,\text{mm}$`,
        r`$0.20\,\text{mm}$`,
      ],
      note: r`$\Delta x = \frac{1.2 \times 6.0\times 10^{-7}}{4.0\times 10^{-4}} = 1.8\times 10^{-3}\,\text{m} = 1.8\,\text{mm}$。`,
    },
    {
      variantId: "v3",
      question: r`空気中のヤングの実験で、スリット間隔 $d = 0.20\,\text{mm}$、スクリーン距離 $L = 1.5\,\text{m}$、光の波長 $\lambda = 4.0 \times 10^{-7}\,\text{m}$ のとき、明線の間隔 $\Delta x$ はいくらか。`,
      choices: [
        r`$3.0\,\text{mm}$`,
        r`$1.5\,\text{mm}$`,
        r`$6.0\,\text{mm}$`,
        r`$0.30\,\text{mm}$`,
      ],
      note: r`$\Delta x = \frac{1.5 \times 4.0\times 10^{-7}}{2.0\times 10^{-4}} = 3.0\times 10^{-3}\,\text{m} = 3.0\,\text{mm}$。`,
    },
  ],
  "es-19": [
    {
      variantId: "v2",
      question: r`電気容量 $C = 2.0\,\mu\text{F}$ のコンデンサーを電圧 $V = 100\,\text{V}$ で充電したとき、蓄えられる静電エネルギー $U$ はいくらか。`,
      choices: [
        r`$1.0 \times 10^{-2}\,\text{J}$`,
        r`$2.0 \times 10^{-2}\,\text{J}$`,
        r`$1.0 \times 10^{-4}\,\text{J}$`,
        r`$2.0 \times 10^{-4}\,\text{J}$`,
      ],
      note: r`$U = \frac{1}{2} \times 2.0\times 10^{-6} \times 100^2 = 1.0\times 10^{-2}\,\text{J}$。`,
    },
    {
      variantId: "v3",
      question: r`電気容量 $C = 6.0\,\mu\text{F}$ のコンデンサーを電圧 $V = 20\,\text{V}$ で充電したとき、蓄えられる静電エネルギー $U$ はいくらか。`,
      choices: [
        r`$1.2 \times 10^{-3}\,\text{J}$`,
        r`$2.4 \times 10^{-3}\,\text{J}$`,
        r`$6.0 \times 10^{-5}\,\text{J}$`,
        r`$1.2 \times 10^{-4}\,\text{J}$`,
      ],
      note: r`$U = \frac{1}{2} \times 6.0\times 10^{-6} \times 20^2 = 1.2\times 10^{-3}\,\text{J}$。`,
    },
  ],
  "es-23": [
    {
      variantId: "v2",
      question: r`帯電していない $C_1 = 12\,\mu\text{F}$ と $C_2 = 4.0\,\mu\text{F}$ のコンデンサーを直列に接続したときの合成容量 $C$ はいくらか。`,
      choices: [
        r`$3.0\,\mu\text{F}$`,
        r`$16\,\mu\text{F}$`,
        r`$8.0\,\mu\text{F}$`,
        r`$6.0\,\mu\text{F}$`,
      ],
      note: r`$C = \frac{12 \times 4.0}{12 + 4.0} = \frac{48}{16} = 3.0\,\mu\text{F}$。`,
    },
    {
      variantId: "v3",
      question: r`帯電していない $C_1 = 10\,\mu\text{F}$ と $C_2 = 15\,\mu\text{F}$ のコンデンサーを直列に接続したときの合成容量 $C$ はいくらか。`,
      choices: [
        r`$6.0\,\mu\text{F}$`,
        r`$25\,\mu\text{F}$`,
        r`$12.5\,\mu\text{F}$`,
        r`$5.0\,\mu\text{F}$`,
      ],
      note: r`$C = \frac{10 \times 15}{10 + 15} = \frac{150}{25} = 6.0\,\mu\text{F}$。`,
    },
  ],
  "ec-08": [
    {
      variantId: "v2",
      question: r`$12\,\Omega$ と $4.0\,\Omega$ の抵抗を並列に接続したときの合成抵抗はいくらか。`,
      choices: [
        r`$3.0\,\Omega$`,
        r`$16\,\Omega$`,
        r`$8.0\,\Omega$`,
        r`$6.0\,\Omega$`,
      ],
      note: r`$R = \frac{12 \times 4.0}{12 + 4.0} = 3.0\,\Omega$。`,
    },
    {
      variantId: "v3",
      question: r`$20\,\Omega$ と $5.0\,\Omega$ の抵抗を並列に接続したときの合成抵抗はいくらか。`,
      choices: [
        r`$4.0\,\Omega$`,
        r`$25\,\Omega$`,
        r`$12.5\,\Omega$`,
        r`$10\,\Omega$`,
      ],
      note: r`$R = \frac{20 \times 5.0}{20 + 5.0} = 4.0\,\Omega$。`,
    },
  ],
  "ec-11": [
    {
      variantId: "v2",
      question: r`$5.0\,\Omega$ の抵抗に $3.0\,\text{A}$ の電流を $4.0\,\text{s}$ 流したとき、発生するジュール熱はいくらか。`,
      choices: [
        r`$180\,\text{J}$`,
        r`$60\,\text{J}$`,
        r`$360\,\text{J}$`,
        r`$45\,\text{J}$`,
      ],
      note: r`$Q = I^2 R t = 3.0^2 \times 5.0 \times 4.0 = 180\,\text{J}$。`,
    },
    {
      variantId: "v3",
      question: r`$4.0\,\Omega$ の抵抗に $5.0\,\text{A}$ の電流を $3.0\,\text{s}$ 流したとき、発生するジュール熱はいくらか。`,
      choices: [
        r`$300\,\text{J}$`,
        r`$60\,\text{J}$`,
        r`$100\,\text{J}$`,
        r`$600\,\text{J}$`,
      ],
      note: r`$Q = I^2 R t = 5.0^2 \times 4.0 \times 3.0 = 300\,\text{J}$。`,
    },
  ],
  "ec-20": [
    {
      variantId: "v2",
      question: r`内部抵抗 $120\,\Omega$ の電流計の測定範囲を $5$ 倍に広げたい。並列につなぐ分流器の抵抗値はいくらか。`,
      choices: [
        r`$30\,\Omega$`,
        r`$480\,\Omega$`,
        r`$24\,\Omega$`,
        r`$150\,\Omega$`,
      ],
      note: r`$R = \frac{r}{n - 1} = \frac{120}{5 - 1} = 30\,\Omega$。`,
    },
    {
      variantId: "v3",
      question: r`内部抵抗 $180\,\Omega$ の電流計の測定範囲を $10$ 倍に広げたい。並列につなぐ分流器の抵抗値はいくらか。`,
      choices: [
        r`$20\,\Omega$`,
        r`$1620\,\Omega$`,
        r`$18\,\Omega$`,
        r`$200\,\Omega$`,
      ],
      note: r`$R = \frac{r}{n - 1} = \frac{180}{10 - 1} = 20\,\Omega$。`,
    },
  ],
  "em-19": [
    {
      variantId: "v2",
      question: r`磁束密度 $B = 0.20\,\text{T}$ の一様磁場に垂直な長さ $l = 0.50\,\text{m}$ の導体棒が、磁場と棒の両方に垂直に速さ $v = 6.0\,\text{m/s}$ で動くとき、生じる誘導起電力の大きさはいくらか。`,
      choices: [
        r`$0.60\,\text{V}$`,
        r`$1.2\,\text{V}$`,
        r`$0.30\,\text{V}$`,
        r`$2.4\,\text{V}$`,
      ],
      note: r`$V = vBl = 6.0 \times 0.20 \times 0.50 = 0.60\,\text{V}$。`,
    },
    {
      variantId: "v3",
      question: r`磁束密度 $B = 0.40\,\text{T}$ の一様磁場に垂直な長さ $l = 0.50\,\text{m}$ の導体棒が、磁場と棒の両方に垂直に速さ $v = 10\,\text{m/s}$ で動くとき、生じる誘導起電力の大きさはいくらか。`,
      choices: [
        r`$2.0\,\text{V}$`,
        r`$1.0\,\text{V}$`,
        r`$4.0\,\text{V}$`,
        r`$20\,\text{V}$`,
      ],
      note: r`$V = vBl = 10 \times 0.40 \times 0.50 = 2.0\,\text{V}$。`,
    },
  ],
  "em-24": [
    {
      variantId: "v2",
      question: r`自己インダクタンス $L = 0.50\,\text{H}$ のコイルに電流 $I = 2.0\,\text{A}$ が流れているとき、蓄えられている磁気エネルギーはいくらか。`,
      choices: [
        r`$1.0\,\text{J}$`,
        r`$2.0\,\text{J}$`,
        r`$0.50\,\text{J}$`,
        r`$4.0\,\text{J}$`,
      ],
      note: r`$U = \frac{1}{2} \times 0.50 \times 2.0^2 = 1.0\,\text{J}$。`,
    },
    {
      variantId: "v3",
      question: r`自己インダクタンス $L = 0.20\,\text{H}$ のコイルに電流 $I = 5.0\,\text{A}$ が流れているとき、蓄えられている磁気エネルギーはいくらか。`,
      choices: [
        r`$2.5\,\text{J}$`,
        r`$5.0\,\text{J}$`,
        r`$0.50\,\text{J}$`,
        r`$1.0\,\text{J}$`,
      ],
      note: r`$U = \frac{1}{2} \times 0.20 \times 5.0^2 = 2.5\,\text{J}$。`,
    },
  ],
  "em-26": [
    {
      variantId: "v2",
      question: r`最大値が $V_0 = 200\sqrt{2}\,\text{V}$ の正弦波交流電圧の実効値 $V_e$ はいくらか。`,
      choices: [
        r`$200\,\text{V}$`,
        r`$400\,\text{V}$`,
        r`$100\sqrt{2}\,\text{V}$`,
        r`$200\sqrt{2}\,\text{V}$`,
      ],
      note: r`$V_e = \frac{200\sqrt{2}}{\sqrt{2}} = 200\,\text{V}$。`,
    },
    {
      variantId: "v3",
      question: r`最大値が $V_0 = 50\sqrt{2}\,\text{V}$ の正弦波交流電圧の実効値 $V_e$ はいくらか。`,
      choices: [
        r`$50\,\text{V}$`,
        r`$100\,\text{V}$`,
        r`$25\sqrt{2}\,\text{V}$`,
        r`$50\sqrt{2}\,\text{V}$`,
      ],
      note: r`$V_e = \frac{50\sqrt{2}}{\sqrt{2}} = 50\,\text{V}$。`,
    },
  ],

  // =========================================================================
  // atomUnitsCards.ts (6 cards)
  // =========================================================================
  "at-05": [
    {
      variantId: "v2",
      question: r`仕事関数 $W = 2.1\,\mathrm{eV}$ の金属に光子エネルギー $h\nu = 4.5\,\mathrm{eV}$ の光を照射して光電子が飛び出した。最大運動エネルギー $K_{\max}$ は？`,
      choices: [
        r`$2.4\,\mathrm{eV}$`,
        r`$6.6\,\mathrm{eV}$`,
        r`$2.1\,\mathrm{eV}$`,
        r`$4.5\,\mathrm{eV}$`,
      ],
      note: r`$K_{\max} = h\nu - W = 4.5 - 2.1 = 2.4\,\mathrm{eV}$。`,
    },
    {
      variantId: "v3",
      question: r`仕事関数 $W = 3.2\,\mathrm{eV}$ の金属に光子エネルギー $h\nu = 5.2\,\mathrm{eV}$ の光を照射して光電子が飛び出した。阻止電圧 $V_0$（電気素量 $e$）は？`,
      choices: [
        r`$2.0\,\mathrm{V}$`,
        r`$8.4\,\mathrm{V}$`,
        r`$3.2\,\mathrm{V}$`,
        r`$5.2\,\mathrm{V}$`,
      ],
      note: r`$eV_0 = K_{\max} = h\nu - W = 5.2 - 3.2 = 2.0\,\mathrm{eV}$ より $V_0 = 2.0\,\mathrm{V}$。`,
    },
  ],
  "at-08": [
    {
      variantId: "v2",
      question: r`初速度を無視し、加速電圧 $V = 1.24\times 10^{4}\,\mathrm{V}$ で加速した電子を金属標的に衝突させてX線を発生させた。連続X線の最短波長 $\lambda_{\min}$ は？（$hc/e = 1.24\times 10^{-6}\,\mathrm{V\cdot m}$）`,
      choices: [
        r`$1.0\times 10^{-10}\,\mathrm{m}$`,
        r`$2.0\times 10^{-10}\,\mathrm{m}$`,
        r`$5.0\times 10^{-11}\,\mathrm{m}$`,
        r`$1.0\times 10^{-9}\,\mathrm{m}$`,
      ],
      note: r`$\lambda_{\min} = \dfrac{hc}{eV} = \dfrac{1.24\times 10^{-6}}{1.24\times 10^{4}} = 1.0\times 10^{-10}\,\mathrm{m}$。`,
    },
    {
      variantId: "v3",
      question: r`初速度を無視し、加速電圧 $V = 2.48\times 10^{4}\,\mathrm{V}$ で加速した電子を金属標的に衝突させてX線を発生させた。連続X線の最短波長 $\lambda_{\min}$ は？（$hc/e = 1.24\times 10^{-6}\,\mathrm{V\cdot m}$）`,
      choices: [
        r`$5.0\times 10^{-11}\,\mathrm{m}$`,
        r`$1.0\times 10^{-10}\,\mathrm{m}$`,
        r`$2.5\times 10^{-11}\,\mathrm{m}$`,
        r`$2.0\times 10^{-10}\,\mathrm{m}$`,
      ],
      note: r`$\lambda_{\min} = \dfrac{hc}{eV} = \dfrac{1.24\times 10^{-6}}{2.48\times 10^{4}} = 5.0\times 10^{-11}\,\mathrm{m}$。`,
    },
  ],
  "at-14": [
    {
      variantId: "v2",
      question: r`水素原子の主量子数 $n = 2$ におけるエネルギー準位 $E_2$ は？（$E_n = -\dfrac{13.6}{n^2}\,\mathrm{eV}$）`,
      choices: [
        r`$-3.4\,\mathrm{eV}$`,
        r`$-6.8\,\mathrm{eV}$`,
        r`$+3.4\,\mathrm{eV}$`,
        r`$-54.4\,\mathrm{eV}$`,
      ],
      note: r`$E_2 = -\dfrac{13.6}{2^2} = -\dfrac{13.6}{4} = -3.4\,\mathrm{eV}$。`,
    },
    {
      variantId: "v3",
      question: r`水素原子の主量子数 $n = 4$ におけるエネルギー準位 $E_4$ は？（$E_n = -\dfrac{13.6}{n^2}\,\mathrm{eV}$）`,
      choices: [
        r`$-0.85\,\mathrm{eV}$`,
        r`$-3.4\,\mathrm{eV}$`,
        r`$+0.85\,\mathrm{eV}$`,
        r`$-1.7\,\mathrm{eV}$`,
      ],
      note: r`$E_4 = -\dfrac{13.6}{4^2} = -\dfrac{13.6}{16} = -0.85\,\mathrm{eV}$。`,
    },
  ],
  "at-17": [
    {
      variantId: "v2",
      question: r`時刻 $t=0$ での原子核数が $N_0 = 800$ 個、半減期が $T = 10$ 分のとき、時刻 $t = 30$ 分に崩壊せず残る原子核数 $N$ はおよそ何個か？`,
      choices: [
        r`$100$ 個`,
        r`$200$ 個`,
        r`$50$ 個`,
        r`$400$ 個`,
      ],
      note: r`$t/T = 30/10 = 3$ なので $N = 800 \times \left(\dfrac{1}{2}\right)^3 = 100$ 個。`,
    },
    {
      variantId: "v3",
      question: r`時刻 $t=0$ での原子核数が $N_0 = 640$ 個、半減期が $T = 5.0$ 年のとき、時刻 $t = 20$ 年に崩壊せず残る原子核数 $N$ はおよそ何個か？`,
      choices: [
        r`$40$ 個`,
        r`$80$ 個`,
        r`$160$ 個`,
        r`$20$ 個`,
      ],
      note: r`$t/T = 20/5.0 = 4$ なので $N = 640 \times \left(\dfrac{1}{2}\right)^4 = 40$ 個。`,
    },
  ],
  "at-18": [
    {
      variantId: "v2",
      question: r`核半径を $R = R_0 A^{1/3}$ とするとき、質量数 $A = 8$ の原子核の半径 $R$ は $R_0$ の何倍か？`,
      choices: [
        r`$2$ 倍`,
        r`$4$ 倍`,
        r`$8$ 倍`,
        r`$64$ 倍`,
      ],
      note: r`$R = R_0 \cdot 8^{1/3} = 2R_0$。`,
    },
    {
      variantId: "v3",
      question: r`核半径を $R = R_0 A^{1/3}$ とするとき、質量数 $A = 27$ の原子核の半径 $R$ は $R_0$ の何倍か？`,
      choices: [
        r`$3$ 倍`,
        r`$9$ 倍`,
        r`$27$ 倍`,
        r`$6$ 倍`,
      ],
      note: r`$R = R_0 \cdot 27^{1/3} = 3R_0$。`,
    },
  ],
  "un-15": [
    {
      variantId: "v2",
      question: r`原子物理で用いるエネルギー $5.0\,\mathrm{eV}$ をジュール $\mathrm{J}$ で表した値はおよそ何 $\mathrm{J}$ か？（$1\,\mathrm{eV} = 1.6\times 10^{-19}\,\mathrm{J}$）`,
      choices: [
        r`$8.0\times 10^{-19}\,\mathrm{J}$`,
        r`$8.0\times 10^{19}\,\mathrm{J}$`,
        r`$3.2\times 10^{-20}\,\mathrm{J}$`,
        r`$1.6\times 10^{-19}\,\mathrm{J}$`,
      ],
      note: r`$5.0 \times 1.6\times 10^{-19} = 8.0\times 10^{-19}\,\mathrm{J}$。`,
    },
    {
      variantId: "v3",
      question: r`原子物理で用いるエネルギー $3.2\times 10^{-19}\,\mathrm{J}$ を電子ボルト $\mathrm{eV}$ で表した値はおよそ何 $\mathrm{eV}$ か？（$1\,\mathrm{eV} = 1.6\times 10^{-19}\,\mathrm{J}$）`,
      choices: [
        r`$2.0\,\mathrm{eV}$`,
        r`$0.50\,\mathrm{eV}$`,
        r`$5.1\times 10^{-38}\,\mathrm{eV}$`,
        r`$2.0\times 10^{-19}\,\mathrm{eV}$`,
      ],
      note: r`$\dfrac{3.2\times 10^{-19}}{1.6\times 10^{-19}} = 2.0\,\mathrm{eV}$。`,
    },
  ],
};
