import type { CardVariant, FormulaCard } from "@/types/formula";
import { MECH_THERMO_CARDS } from "./mechThermoCards";
import { WAVE_EM_CARDS } from "./waveEmCards";
import { ATOM_UNITS_CARDS } from "./atomUnitsCards";
import { EXTRA_CARD_VARIANTS } from "./cardVariants";

export const ALL_CARDS: FormulaCard[] = [
  ...MECH_THERMO_CARDS,
  ...WAVE_EM_CARDS,
  ...ATOM_UNITS_CARDS,
];

export const ALL_CARD_IDS: string[] = ALL_CARDS.map((card) => card.id);

export function getCardVariants(card: FormulaCard): CardVariant[] {
  const baseVariant: CardVariant = {
    variantId: "v1",
    question: card.question,
    choices: card.choices,
    note: card.note,
  };
  const extras = EXTRA_CARD_VARIANTS[card.id];
  if (!extras) return [baseVariant];
  return [baseVariant, ...extras];
}

export function pickNextCardVariant(
  card: FormulaCard,
  lastVariantId?: string
): { variant: CardVariant; index: number; total: number } {
  const variants = getCardVariants(card);
  const total = variants.length;
  if (total === 1) {
    return { variant: variants[0], index: 0, total };
  }
  const lastIdx = lastVariantId
    ? variants.findIndex((v) => v.variantId === lastVariantId)
    : -1;
  const nextIdx = lastIdx >= 0 ? (lastIdx + 1) % total : 0;
  return { variant: variants[nextIdx], index: nextIdx, total };
}
