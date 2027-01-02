"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  RotateCcw,
  Trophy,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";
import { ALL_CARDS, ALL_CARD_IDS } from "@/data";
import { UNIT_LIST, type ProgressMap, type UnitId } from "@/types/formula";
import {
  computeSummary,
  loadAutoNext,
  loadBestTime,
  loadProgress,
  resetAllProgress,
  saveAutoNext,
} from "@/lib/storage";

type Mode = "set10" | "set20" | "weak";
type UnitFilter = UnitId | "all";

const MODE_OPTIONS: { id: Mode; label: string; desc: string }[] = [
  { id: "set10", label: "10問（標準）", desc: "約30秒・テンポ重視" },
  { id: "set20", label: "20問（集中）", desc: "約1分・一気に反射" },
  { id: "weak", label: "苦手・未習得", desc: "ミスと未着手を優先" },
];

export default function HomePage() {
  const router = useRouter();
  const [autoNext, setAutoNext] = useState(true);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [hydrated, setHydrated] = useState(false);

  const [mode, setMode] = useState<Mode>("set10");
  const [unit, setUnit] = useState<UnitFilter>("all");
  const [confirmReset, setConfirmReset] = useState(false);
  const [bestMs, setBestMs] = useState<number | null>(null);

  useEffect(() => {
    setAutoNext(loadAutoNext());
    setProgress(loadProgress());
    setBestMs(loadBestTime());
    setHydrated(true);
  }, []);

  const handleToggleAutoNext = () => {
    const next = !autoNext;
    setAutoNext(next);
    saveAutoNext(next);
  };

  const summary = useMemo(
    () => computeSummary(progress, ALL_CARD_IDS),
    [progress]
  );

  const matchedCount = useMemo(() => {
    const byUnit =
      unit === "all" ? ALL_CARDS : ALL_CARDS.filter((c) => c.unit === unit);
    if (mode === "weak") {
      return byUnit.filter((c) => {
        const e = progress[c.id];
        return !e || e.attempts === 0 || !e.lastCorrect;
      }).length;
    }
    return byUnit.length;
  }, [unit, mode, progress]);

  const ratio =
    summary.total > 0 ? Math.round((summary.mastered / summary.total) * 100) : 0;

  const handleStart = () => {
    if (matchedCount === 0) return;
    const params = new URLSearchParams({ mode, unit });
    router.push(`/drill?${params.toString()}`);
  };

  const handleReset = () => {
    const next = resetAllProgress();
    setProgress(next);
    setConfirmReset(false);
  };

  return (
    <>
      <Header showPortalLink />

      <main className="flex-1 space-y-4">
        {/* 導入 */}
        <section className="space-y-1">
          <p className="text-[13px] leading-relaxed text-ink-muted">
            高校物理の全5分野＋単位・次元の公式と法則を、<strong className="text-ink font-medium">1問1〜3秒</strong>で反射的に答えるフラッシュドリルです。
          </p>
          <p className="text-[11px] text-ink-muted">
            力学・熱力学・波動・電磁気・原子・単位次元（全{ALL_CARDS.length}枚・補助図付き）
          </p>
        </section>

        {/* 学習記録 */}
        <section className="bg-surface border border-line rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold tracking-wider text-ink-muted">
              学習記録
            </h2>
            <span className="text-[11px] text-ink-muted tabular-nums">
              {hydrated
                ? `正答率 ${summary.accuracy !== null ? `${summary.accuracy}%` : "—"}`
                : "読込中…"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="border border-line rounded p-2.5 bg-paper">
              <p className="text-[10px] text-ink-muted mb-0.5">習得済み</p>
              <p className="font-serif text-lg font-bold text-ink tabular-nums leading-none">
                {hydrated ? summary.mastered : "—"}
                <span className="text-[11px] font-sans font-normal text-ink-muted">
                  /{summary.total}
                </span>
              </p>
            </div>
            <div className="border border-line rounded p-2.5 bg-paper">
              <p className="text-[10px] text-ink-muted mb-0.5">平均速度</p>
              <p className="font-serif text-lg font-bold text-accent tabular-nums leading-none">
                {hydrated && summary.avgSec !== null ? summary.avgSec : "—"}
                <span className="text-[11px] font-sans font-normal text-ink-muted">
                  秒
                </span>
              </p>
            </div>
            <div className="border border-line rounded p-2.5 bg-paper">
              <p className="text-[10px] text-ink-muted mb-0.5">要復習</p>
              <p className="font-serif text-lg font-bold text-ng-text tabular-nums leading-none">
                {hydrated ? summary.weak : "—"}
                <span className="text-[11px] font-sans font-normal text-ink-muted">
                  問
                </span>
              </p>
            </div>
          </div>

          <div className="w-full h-1.5 bg-paper border border-line rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${hydrated ? ratio : 0}%` }}
            />
          </div>
        </section>

        {/* 出題設定 */}
        <section className="bg-surface border border-line rounded-lg p-4 space-y-4">
          {/* モード */}
          <div>
            <p className="text-[11px] text-ink-muted mb-2">セット数・モード</p>
            <div className="grid grid-cols-3 gap-1.5">
              {MODE_OPTIONS.map((opt) => {
                const active = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className={`rounded-md border px-2 py-2 text-center transition-colors ${
                      active
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-line bg-paper text-ink hover:border-line-strong"
                    }`}
                  >
                    <p className="text-[11.5px] font-bold leading-snug">
                      {opt.label}
                    </p>
                    <p
                      className={`text-[9.5px] mt-0.5 ${
                        active ? "text-accent/80" : "text-ink-muted"
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 単元 */}
          <div>
            <p className="text-[11px] text-ink-muted mb-2">単元</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setUnit("all")}
                className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                  unit === "all"
                    ? "border-accent bg-accent text-white font-medium"
                    : "border-line bg-paper text-ink hover:border-line-strong"
                }`}
              >
                全単元
              </button>
              {UNIT_LIST.map((u) => {
                const active = unit === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setUnit(u.id)}
                    className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                      active
                        ? "border-accent bg-accent text-white font-medium"
                        : "border-line bg-paper text-ink hover:border-line-strong"
                    }`}
                  >
                    {u.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 自動送りトグル */}
          <button
            type="button"
            onClick={handleToggleAutoNext}
            className="w-full flex items-center justify-between border border-line rounded-md px-3 py-2.5 bg-paper hover:border-line-strong transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
              <Zap
                className={`w-3.5 h-3.5 ${
                  autoNext ? "text-accent" : "text-ink-muted"
                }`}
              />
              <span>正解時に自動で次へ進む（0.5秒）</span>
            </span>
            <span
              className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                autoNext ? "bg-accent justify-end" : "bg-line-strong justify-start"
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-sm block" />
            </span>
          </button>

          {/* 開始 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>対象カード</span>
              <span className="font-bold text-ink tabular-nums">
                {matchedCount}問
              </span>
            </div>
            <button
              type="button"
              onClick={handleStart}
              disabled={matchedCount === 0}
              className="w-full rounded-md bg-accent hover:bg-accent-hover disabled:bg-line-strong disabled:text-ink-muted text-white font-bold text-sm py-3.5 px-4 flex items-center justify-center gap-2 transition-colors"
            >
              <span>即答をはじめる</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {matchedCount === 0 && (
              <p className="text-[11px] text-ok-text bg-ok-bg border border-ok-border rounded px-3 py-2">
                該当単元のカードはすべて習得済みです。
              </p>
            )}
          </div>
        </section>

        {/* 10問タイムランキング */}
        <Link
          href="/ranking"
          className="flex items-center justify-between bg-surface border border-line hover:border-line-strong rounded-lg p-3.5 transition-colors group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded border border-line bg-paper flex items-center justify-center text-accent shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink leading-snug">
                10問タイムランキング
              </p>
              <p className="text-[11px] text-ink-muted truncate tabular-nums">
                {hydrated && bestMs !== null
                  ? `今週・歴代TOP20 ／ 自己ベスト ${(bestMs / 1000).toFixed(1)}秒`
                  : "今週・歴代TOP20（全範囲ノーミス限定）"}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" />
        </Link>

        {/* 公式一覧・暗記シート */}
        <Link
          href="/list"
          className="flex items-center justify-between bg-surface border border-line hover:border-line-strong rounded-lg p-3.5 transition-colors group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded border border-line bg-paper flex items-center justify-center text-accent shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink leading-snug">
                公式一覧・暗記シート
              </p>
              <p className="text-[11px] text-ink-muted truncate">
                答えを隠してタップでめくれる復習モード
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" />
        </Link>
      </main>

      <footer className="mt-6 pt-3 border-t border-line space-y-2">
        <div className="flex items-center justify-between text-[11px] text-ink-muted">
          <span>ログイン不要・端末に自動保存</span>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 hover:text-ng-text transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>記録リセット</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="text-ng-text font-bold underline"
              >
                全記録を消去
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-ink-muted underline"
              >
                中止
              </button>
            </span>
          )}
        </div>
        <p className="text-[11px] text-ink-muted text-center">
          ゆっくり塾 — 高校物理 学習アプリ
        </p>
      </footer>
    </>
  );
}
