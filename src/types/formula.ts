export type FieldId = "mech" | "thermo" | "wave" | "em" | "atom" | "units";

export type UnitId =
  | "mech_basic"
  | "mech_adv"
  | "thermo"
  | "wave_basic"
  | "wave_opt"
  | "em_static"
  | "em_circuit"
  | "em_mag"
  | "atom"
  | "units_dim";

export interface CardVariant {
  variantId: string;
  question: string;
  /** 先頭 choices[0] が必ず正解。出題時にシャッフルされる */
  choices: [string, string, string, string];
  note: string;
}

export interface FormulaCard {
  id: string;
  unit: UnitId;
  prompt: string;
  question: string;
  /** 先頭 choices[0] が必ず正解。出題時にシャッフルされる */
  choices: [string, string, string, string];
  note: string;
  /** true のとき1列表示、未指定/false のとき2×2グリッド */
  denseChoices?: boolean;
}

export interface UnitMeta {
  id: UnitId;
  field: FieldId;
  label: string;
  shortLabel: string;
}

export interface ProgressEntry {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  totalMs: number;
  lastVariantId?: string;
  updatedAt: number;
}

export type ProgressMap = Record<string, ProgressEntry>;

export const UNIT_LIST: UnitMeta[] = [
  { id: "mech_basic", field: "mech", label: "力学：運動とエネルギー", shortLabel: "運動・エネ" },
  { id: "mech_adv", field: "mech", label: "力学：剛体・運動量・振動・万有引力", shortLabel: "剛体・振動・引力" },
  { id: "thermo", field: "thermo", label: "熱力学", shortLabel: "熱力学" },
  { id: "wave_basic", field: "wave", label: "波動：基本・定常波・音波", shortLabel: "波・音波" },
  { id: "wave_opt", field: "wave", label: "波動：ドップラー・干渉・光", shortLabel: "ドップラー・光" },
  { id: "em_static", field: "em", label: "電磁気：電場・コンデンサー", shortLabel: "電場・コンデンサ" },
  { id: "em_circuit", field: "em", label: "電磁気：直流回路", shortLabel: "直流回路" },
  { id: "em_mag", field: "em", label: "電磁気：磁場・電磁誘導・交流", shortLabel: "磁場・誘導・交流" },
  { id: "atom", field: "atom", label: "原子物理", shortLabel: "原子物理" },
  { id: "units_dim", field: "units", label: "単位・次元・物理定数", shortLabel: "単位・次元" },
];

export const UNIT_MAP: Record<UnitId, UnitMeta> = UNIT_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<UnitId, UnitMeta>
);
