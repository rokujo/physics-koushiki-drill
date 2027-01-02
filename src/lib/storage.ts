import type { ProgressEntry, ProgressMap } from "@/types/formula";

const PROGRESS_KEY = "yukkuri_physics_koushiki_v1";
const AUTO_NEXT_KEY = "yukkuri_physics_koushiki_autonext_v1";
const NICKNAME_KEY = "yukkuri_physics_koushiki_nickname_v1";
const BEST_TIME_KEY = "yukkuri_physics_koushiki_best_ms_v1";
const RANKING_IDS_KEY = "yukkuri_physics_koushiki_ranking_ids_v1";

function safeGet(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore quota errors
  }
}

export function loadAutoNext(): boolean {
  const val = safeGet(AUTO_NEXT_KEY);
  return val === null ? true : val === "1";
}

export function saveAutoNext(enabled: boolean): void {
  safeSet(AUTO_NEXT_KEY, enabled ? "1" : "0");
}

export function loadProgress(): ProgressMap {
  const raw = safeGet(PROGRESS_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as ProgressMap) : {};
  } catch {
    return {};
  }
}

function saveProgress(map: ProgressMap): void {
  safeSet(PROGRESS_KEY, JSON.stringify(map));
}

export function recordCardResult(
  cardId: string,
  isCorrect: boolean,
  elapsedMs: number,
  variantId: string
): ProgressMap {
  const map = loadProgress();
  const prev: ProgressEntry = map[cardId] ?? {
    attempts: 0,
    correct: 0,
    lastCorrect: false,
    totalMs: 0,
    updatedAt: 0,
  };
  const next: ProgressMap = {
    ...map,
    [cardId]: {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      totalMs: prev.totalMs + Math.max(0, Math.min(elapsedMs, 60000)),
      lastVariantId: variantId,
      updatedAt: Date.now(),
    },
  };
  saveProgress(next);
  return next;
}

export function resetAllProgress(): ProgressMap {
  saveProgress({});
  return {};
}

export function computeSummary(map: ProgressMap, ids: string[]) {
  let mastered = 0;
  let weak = 0;
  let totalAttempts = 0;
  let totalCorrect = 0;
  let totalMs = 0;

  for (const id of ids) {
    const e = map[id];
    if (!e || e.attempts === 0) continue;
    totalAttempts += e.attempts;
    totalCorrect += e.correct;
    totalMs += e.totalMs;
    if (e.lastCorrect) mastered += 1;
    else weak += 1;
  }

  return {
    total: ids.length,
    mastered,
    weak,
    accuracy:
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null,
    avgSec:
      totalAttempts > 0 ? (totalMs / totalAttempts / 1000).toFixed(1) : null,
  };
}

export function loadNickname(): string {
  return safeGet(NICKNAME_KEY) ?? "";
}

export function saveNickname(name: string): void {
  safeSet(NICKNAME_KEY, name.trim().slice(0, 10));
}

export function loadBestTime(): number | null {
  const raw = safeGet(BEST_TIME_KEY);
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function updateBestTime(totalMs: number): boolean {
  if (!Number.isFinite(totalMs) || totalMs <= 0) return false;
  const prev = loadBestTime();
  if (prev !== null && prev <= totalMs) return false;
  safeSet(BEST_TIME_KEY, String(Math.round(totalMs)));
  return true;
}

export function loadMyRankingIds(): string[] {
  const raw = safeGet(RANKING_IDS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function addMyRankingId(id: string): void {
  if (!id) return;
  const prev = loadMyRankingIds().filter((x) => x !== id);
  safeSet(RANKING_IDS_KEY, JSON.stringify([id, ...prev].slice(0, 20)));
}
