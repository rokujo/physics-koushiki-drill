"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  RotateCcw,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";
import { PhysicsDiagram } from "@/components/PhysicsDiagram";
import { PhysicsQuestionDiagram } from "@/components/PhysicsQuestionDiagram";
import { MathText } from "@/components/MathText";
import { ALL_CARDS, pickNextCardVariant } from "@/data";
import { getDiagramForCard } from "@/data/diagrams";
import { getQuestionDiagram } from "@/data/questionDiagrams";
import type { SubmitScoreResponse } from "@/lib/ranking";
import {
  UNIT_MAP,
  type CardVariant,
  type FormulaCard,
  type ProgressMap,
  type UnitId,
} from "@/types/formula";
import {
  addMyRankingId,
  loadAutoNext,
  loadNickname,
  loadProgress,
  recordCardResult,
  saveAutoNext,
  saveNickname,
  updateBestTime,
} from "@/lib/storage";

interface ShuffledOption {
  text: string;
  isCorrect: boolean;
}

interface SessionRecord {
  card: FormulaCard;
  variant: CardVariant;
  isCorrect: boolean;
  elapsedMs: number;
}

interface ActiveVariant {
  variant: CardVariant;
  index: number;
  total: number;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildOptions(variant: CardVariant): ShuffledOption[] {
  return shuffle(
    variant.choices.map((text, idx) => ({
      text,
      isCorrect: idx === 0,
    }))
  );
}

function DrillContent() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode") ?? "set10";
  const unitParam = searchParams.get("unit") ?? "all";

  const [initialized, setInitialized] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const [cards, setCards] = useState<FormulaCard[]>([]);
  const [index, setIndex] = useState(0);
  const [activeVariant, setActiveVariant] = useState<ActiveVariant | null>(null);
  const [options, setOptions] = useState<ShuffledOption[]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [records, setRecords] = useState<SessionRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const [isRetrySession, setIsRetrySession] = useState(false);
  const [nickname, setNickname] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "done">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmitScoreResponse | null>(null);
  const [isNewBest, setIsNewBest] = useState(false);
  const bestCheckedRef = useRef(false);
  const progressRef = useRef<ProgressMap>({});

  const questionStartRef = useRef<number>(Date.now());
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (autoTimerRef.current !== null) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const loadAt = useCallback((list: FormulaCard[], targetIdx: number) => {
    const card = list[targetIdx];
    const picked = pickNextCardVariant(card, progressRef.current[card.id]?.lastVariantId);
    setIndex(targetIdx);
    setActiveVariant(picked);
    setOptions(buildOptions(picked.variant));
    setSelectedIdx(null);
    questionStartRef.current = Date.now();
  }, []);

  const startSession = useCallback(
    (customCards?: FormulaCard[]) => {
      clearTimer();
      const prog = loadProgress();
      progressRef.current = prog;
      let list: FormulaCard[];
      if (customCards) {
        list = shuffle(customCards);
      } else {
        const pool = ALL_CARDS.filter((c) =>
          unitParam === "all" ? true : c.unit === (unitParam as UnitId)
        );
        if (modeParam === "weak") {
          const wrong = shuffle(
            pool.filter((c) => {
              const e = prog[c.id];
              return e && e.attempts > 0 && !e.lastCorrect;
            })
          );
          const unseen = shuffle(
            pool.filter((c) => {
              const e = prog[c.id];
              return !e || e.attempts === 0;
            })
          );
          list = [...wrong, ...unseen].slice(0, 20);
        } else {
          const limit = modeParam === "set20" ? 20 : 10;
          list = shuffle(pool).slice(0, limit);
        }
      }

      setCards(list);
      setRecords([]);
      setFinished(false);
      setIsRetrySession(Boolean(customCards));
      setSubmitState("idle");
      setSubmitError(null);
      setSubmitResult(null);
      setIsNewBest(false);
      bestCheckedRef.current = false;
      if (list.length > 0) {
        loadAt(list, 0);
      } else {
        setActiveVariant(null);
        setOptions([]);
        setSelectedIdx(null);
      }
      setInitialized(true);
    },
    [modeParam, unitParam, clearTimer, loadAt]
  );

  useEffect(() => {
    setAutoNext(loadAutoNext());
    setNickname(loadNickname());
    startSession();
    return () => clearTimer();
  }, [startSession, clearTimer]);

  const finishTotalMs = records.reduce((s, r) => s + r.elapsedMs, 0);
  const finishCorrectCount = records.filter((r) => r.isCorrect).length;
  const isRankingEligible =
    finished &&
    modeParam === "set10" &&
    unitParam === "all" &&
    !isRetrySession &&
    records.length === 10 &&
    finishCorrectCount === 10 &&
    finishTotalMs >= 3000;

  useEffect(() => {
    if (isRankingEligible && !bestCheckedRef.current) {
      bestCheckedRef.current = true;
      setIsNewBest(updateBestTime(finishTotalMs));
    }
  }, [isRankingEligible, finishTotalMs]);

  const handleSubmitRanking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isRankingEligible || submitState !== "idle") return;
    const trimmed = nickname.trim();
    if (trimmed.length < 1 || trimmed.length > 10) {
      setSubmitError("ニックネームは1〜10文字で入力してください。");
      return;
    }
    setSubmitState("submitting");
    setSubmitError(null);
    saveNickname(trimmed);
    try {
      const res = await fetch("/api/ranking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmed,
          totalMs: finishTotalMs,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "登録に失敗しました。");
      }
      const typed = data as SubmitScoreResponse;
      addMyRankingId(typed.entry.id);
      setSubmitResult(typed);
      setSubmitState("done");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "登録に失敗しました。"
      );
      setSubmitState("idle");
    }
  };

  const currentCard = cards[index] ?? null;
  const isAnswered = selectedIdx !== null;
  const wasCorrect = isAnswered ? options[selectedIdx]?.isCorrect ?? false : false;

  const advance = useCallback(() => {
    clearTimer();
    if (index + 1 < cards.length) {
      loadAt(cards, index + 1);
    } else {
      setFinished(true);
    }
  }, [clearTimer, index, cards, loadAt]);

  const handleSelect = (optIdx: number) => {
    if (isAnswered || !currentCard || !activeVariant) return;
    const elapsedMs = Date.now() - questionStartRef.current;
    const opt = options[optIdx];
    setSelectedIdx(optIdx);
    progressRef.current = recordCardResult(
      currentCard.id,
      opt.isCorrect,
      elapsedMs,
      activeVariant.variant.variantId
    );
    setRecords((prev) => [
      ...prev,
      { card: currentCard, variant: activeVariant.variant, isCorrect: opt.isCorrect, elapsedMs },
    ]);

    if (opt.isCorrect && autoNext) {
      autoTimerRef.current = setTimeout(() => {
        autoTimerRef.current = null;
        if (index + 1 < cards.length) {
          loadAt(cards, index + 1);
        } else {
          setFinished(true);
        }
      }, 550);
    }
  };

  const handleToggleAuto = () => {
    const next = !autoNext;
    setAutoNext(next);
    saveAutoNext(next);
    if (!next) clearTimer();
  };

  const wrongCards = useMemo(
    () => records.filter((r) => !r.isCorrect).map((r) => r.card),
    [records]
  );

  if (!initialized) {
    return (
      <>
        <Header title="即答ドリル" backHref="/" backLabel="ホーム" />
        <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
          準備しています…
        </div>
      </>
    );
  }

  if (cards.length === 0) {
    return (
      <>
        <Header title="即答ドリル" backHref="/" backLabel="ホーム" />
        <div className="bg-surface border border-line rounded-lg p-6 text-center space-y-4">
          <p className="text-sm text-ink">該当するカードがありません。</p>
          <Link
            href="/"
            className="block w-full rounded-md bg-accent text-white font-bold text-sm py-3"
          >
            ホームへ戻る
          </Link>
        </div>
      </>
    );
  }

  if (finished) {
    const correctCount = finishCorrectCount;
    const totalMs = finishTotalMs;
    const totalSec = (totalMs / 1000).toFixed(1);
    const avgSec = (totalMs / records.length / 1000).toFixed(1);
    const rate = Math.round((correctCount / records.length) * 100);
    const isRankingSet =
      modeParam === "set10" && unitParam === "all" && !isRetrySession;

    return (
      <>
        <Header title="結果" backHref="/" backLabel="ホーム" />
        <main className="flex-1 space-y-4">
          <section className="bg-surface border border-line rounded-lg p-5 text-center space-y-2">
            <p className="text-xs tracking-wider text-ink-muted">セット完了</p>
            <p className="font-serif text-3xl font-bold text-ink tabular-nums">
              {correctCount}
              <span className="text-lg font-sans font-normal text-ink-muted">
                {" "}
                / {records.length} 問正解
              </span>
            </p>
            <p className="text-xs text-ink-muted tabular-nums">
              合計{" "}
              <strong className="text-accent font-bold">{totalSec}秒</strong> ／
              平均 {avgSec}秒/問 ／ 正答率 {rate}%
            </p>
            {isNewBest && (
              <p className="inline-block text-[11px] font-bold text-ok-text bg-ok-bg border border-ok-border rounded px-2 py-0.5">
                自己ベスト更新！
              </p>
            )}
          </section>

          {isRankingEligible && (
            <section className="bg-surface border border-accent/30 rounded-lg p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-accent">
                <Trophy className="w-4 h-4 shrink-0" />
                <h2 className="text-xs font-bold tracking-wider">
                  10問ノーミス達成 — ランキング登録
                </h2>
              </div>

              {submitState === "done" && submitResult ? (
                <div className="space-y-2.5">
                  <div className="rounded-md bg-ok-bg border border-ok-border px-3 py-2.5 text-center space-y-1">
                    <p className="text-[11px] text-ok-text font-medium">
                      「{submitResult.entry.name}」で登録しました（{totalSec}秒）
                    </p>
                    <p className="text-sm font-bold text-ink tabular-nums">
                      {submitResult.weekRank !== null
                        ? `今週 第${submitResult.weekRank}位`
                        : "今週 200位圏外"}
                      <span className="mx-2 text-line-strong">/</span>
                      {submitResult.allRank !== null
                        ? `歴代 第${submitResult.allRank}位`
                        : "歴代 200位圏外"}
                    </p>
                  </div>
                  <Link
                    href={`/ranking?highlight=${submitResult.entry.id}`}
                    className="w-full rounded-md bg-accent hover:bg-accent-hover text-white font-bold text-xs py-2.5 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>ランキングを見る</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmitRanking} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      maxLength={10}
                      placeholder="ニックネーム（1〜10文字）"
                      aria-label="ニックネーム"
                      className="flex-1 min-w-0 rounded-md border border-line-strong bg-paper px-3 py-2 text-sm text-ink focus:outline-none focus:border-accent"
                    />
                    <button
                      type="submit"
                      disabled={submitState === "submitting"}
                      className="shrink-0 rounded-md bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-bold text-xs px-4 py-2 transition-colors"
                    >
                      {submitState === "submitting" ? "登録中…" : "登録"}
                    </button>
                  </div>
                  {submitError && (
                    <p className="text-[11px] text-ng-text">{submitError}</p>
                  )}
                </form>
              )}
            </section>
          )}

          {isRankingSet && !isRankingEligible && (
            <p className="text-[11px] text-ink-muted text-center">
              全範囲10問ノーミスで
              <Link
                href="/ranking"
                className="text-accent underline mx-0.5"
              >
                タイムランキング
              </Link>
              に登録できます。
            </p>
          )}

          {wrongCards.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold tracking-wider text-ink-muted">
                間違えたカード（{wrongCards.length}問）
              </h2>
              <div className="bg-surface border border-line rounded-lg divide-y divide-line">
                {records
                  .filter((r) => !r.isCorrect)
                  .map((rec) => (
                    <div key={`${rec.card.id}-${rec.variant.variantId}`} className="p-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                        <span>{UNIT_MAP[rec.card.unit].shortLabel}</span>
                        <span>・</span>
                        <span>{rec.card.prompt}</span>
                      </div>
                      <p className="text-[13px] text-ink">
                        <MathText text={rec.variant.question} />
                      </p>
                      <p className="text-[13px] font-bold text-ok-text">
                        → <MathText text={rec.variant.choices[0]} />
                      </p>
                      <p className="text-[11px] text-ink-muted leading-relaxed">
                        <MathText text={rec.variant.note} />
                      </p>
                    </div>
                  ))}
              </div>
            </section>
          )}

          <section className="space-y-2">
            {wrongCards.length > 0 && (
              <button
                type="button"
                onClick={() => startSession(wrongCards)}
                className="w-full rounded-md bg-accent hover:bg-accent-hover text-white font-bold text-sm py-3.5 flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>間違えた {wrongCards.length}問 だけ再挑戦</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession()}
              className="w-full rounded-md border border-line-strong bg-surface hover:bg-paper text-ink font-medium text-sm py-3 flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>もう1セット</span>
            </button>
            <Link
              href="/"
              className="w-full rounded-md border border-line bg-paper hover:border-line-strong text-ink-muted font-medium text-sm py-3 flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>ホームへ戻る</span>
            </Link>
          </section>
        </main>
      </>
    );
  }

  if (!currentCard || !activeVariant) return null;
  const diagram = getDiagramForCard(currentCard.id);
  const questionDiagram = getQuestionDiagram(
    currentCard.id,
    activeVariant.variant.variantId
  );
  const gridClass = currentCard.denseChoices
    ? "grid grid-cols-1 gap-2"
    : "grid grid-cols-2 gap-2.5";

  return (
    <>
      <Header
        title={`${index + 1} / ${cards.length}`}
        backHref="/"
        backLabel="中断"
        rightSlot={
          <button
            type="button"
            onClick={handleToggleAuto}
            className={`inline-flex items-center gap-1 text-[11px] border rounded px-2 py-1 transition-colors ${
              autoNext
                ? "border-accent/40 bg-accent-soft text-accent font-medium"
                : "border-line bg-surface text-ink-muted"
            }`}
          >
            <Zap className="w-3 h-3" />
            <span>{autoNext ? "自動ON" : "手動"}</span>
          </button>
        }
      />

      <main className="flex-1 flex flex-col gap-3.5">
        {/* 進捗バー */}
        <div className="w-full h-1 bg-line rounded-full overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-200"
            style={{
              width: `${((index + (isAnswered ? 1 : 0)) / cards.length) * 100}%`,
            }}
          />
        </div>

        {/* 問題カード */}
        <section className="bg-surface border border-line rounded-lg px-4 py-6 flex flex-col items-center justify-center text-center min-h-[150px] space-y-2">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span className="text-[10.5px] font-medium text-accent bg-accent-soft rounded px-2 py-0.5">
              {UNIT_MAP[currentCard.unit].shortLabel}
            </span>
            <span className="text-[11px] text-ink-muted">
              {currentCard.prompt}
            </span>
            {activeVariant.total > 1 && (
              <span className="text-[10px] text-ink-muted border border-line bg-paper rounded px-1.5 py-0.5 tabular-nums">
                No.{activeVariant.index}/{activeVariant.total}
              </span>
            )}
          </div>
          <div className="math-question text-[16.5px] leading-relaxed text-ink py-1 max-w-full">
            <MathText text={activeVariant.variant.question} />
          </div>
          {questionDiagram ? (
            <div className="w-full pt-1">
              <PhysicsQuestionDiagram spec={questionDiagram} />
            </div>
          ) : (
            diagram?.placement === "question" && (
              <div className="w-full pt-2">
                <PhysicsDiagram spec={diagram} />
              </div>
            )
          )}
        </section>

        {/* 選択肢 */}
        <section className={gridClass}>
          {options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            let style =
              "border-line bg-surface hover:border-accent/60 active:scale-[0.98] text-ink";
            if (isAnswered) {
              if (opt.isCorrect) {
                style = "border-ok-text bg-ok-bg text-ok-text font-bold";
              } else if (isSelected && !opt.isCorrect) {
                style = "border-ng-text bg-ng-bg text-ng-text";
              } else {
                style = "border-line bg-surface text-ink-muted opacity-65";
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`border rounded-lg px-3 ${
                  currentCard.denseChoices ? "py-3.5 text-left" : "py-5 text-center min-h-[78px]"
                } flex items-center ${
                  currentCard.denseChoices ? "justify-start" : "justify-center"
                } transition-all text-[14px] leading-snug ${style}`}
              >
                <MathText text={opt.text} />
              </button>
            );
          })}
        </section>

        {/* フィードバック */}
        {isAnswered && (
          <section className="space-y-2.5 pt-0.5">
            <div
              className={`rounded-lg border px-3.5 py-2.5 flex items-start gap-2 ${
                wasCorrect
                  ? "bg-ok-bg border-ok-border text-ok-text"
                  : "bg-ng-bg border-ng-border text-ng-text"
              }`}
            >
              {wasCorrect ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-xs font-bold">
                  {wasCorrect
                    ? autoNext
                      ? "正解！"
                      : "正解"
                    : "不正解 — 確認しよう"}
                </p>
                <p className="text-[12px] text-ink leading-relaxed">
                  <MathText text={activeVariant.variant.note} />
                </p>
              </div>
            </div>

            {diagram?.placement === "answer" && (!wasCorrect || !autoNext) && (
              <div className="bg-surface border border-line rounded-lg p-3">
                <PhysicsDiagram spec={diagram} />
              </div>
            )}

            {(!wasCorrect || !autoNext) && (
              <button
                type="button"
                onClick={advance}
                className="w-full rounded-md bg-accent hover:bg-accent-hover text-white font-bold text-sm py-3.5 flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {index + 1 < cards.length ? "次の問題へ" : "結果を見る"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </section>
        )}
      </main>
    </>
  );
}

export default function DrillPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header title="即答ドリル" backHref="/" backLabel="ホーム" />
          <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
            読み込み中…
          </div>
        </>
      }
    >
      <DrillContent />
    </Suspense>
  );
}
