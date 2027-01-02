"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, RefreshCw, Trophy } from "lucide-react";
import { Header } from "@/components/Header";
import type { LeaderboardResponse, RankingPeriod } from "@/lib/ranking";
import { loadBestTime, loadMyRankingIds } from "@/lib/storage";

function formatTotalSec(ms: number): string {
  return (ms / 1000).toFixed(1);
}

function formatAvgSec(ms: number): string {
  return (ms / 10 / 1000).toFixed(2);
}

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  return `${jst.getUTCFullYear()}/${jst.getUTCMonth() + 1}/${jst.getUTCDate()}`;
}

function rankBadgeClass(rank: number): string {
  if (rank === 1) return "bg-[#FDF3D1] text-[#7A5200] border border-[#E5C97B]";
  if (rank === 2) return "bg-[#EEF1F5] text-[#475569] border border-[#CBD5E1]";
  if (rank === 3) return "bg-[#F6E8DE] text-[#7C3F1C] border border-[#DCBDA6]";
  return "text-ink-muted";
}

function RankingContent() {
  const searchParams = useSearchParams();
  const initialPeriodParam = searchParams.get("period");
  const highlightId = searchParams.get("highlight") ?? "";

  const [period, setPeriod] = useState<RankingPeriod>(
    initialPeriodParam === "all" ? "all" : "week"
  );
  const [board, setBoard] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [myIds, setMyIds] = useState<string[]>([]);
  const [bestMs, setBestMs] = useState<number | null>(null);

  useEffect(() => {
    setMyIds(loadMyRankingIds());
    setBestMs(loadBestTime());
  }, []);

  const fetchBoard = useCallback(async (p: RankingPeriod) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/ranking?period=${p}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "読み込みに失敗しました。");
      }
      setBoard(data as LeaderboardResponse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ランキングを読み込めませんでした。"
      );
      setBoard(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBoard(period);
  }, [period, fetchBoard]);

  return (
    <>
      <Header
        title="タイムランキング"
        backHref="/"
        backLabel="ホーム"
        rightSlot={
          <button
            type="button"
            onClick={() => fetchBoard(period)}
            aria-label="更新"
            className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-ink border border-line bg-surface rounded px-2 py-1 transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
            <span>更新</span>
          </button>
        }
      />

      <main className="flex-1 space-y-3.5">
        {/* 期間タブ + 自己ベスト */}
        <section className="flex items-center justify-between gap-2">
          <div className="inline-flex border border-line rounded-md bg-surface p-0.5">
            {(
              [
                { id: "week", label: "今週" },
                { id: "all", label: "歴代" },
              ] as { id: RankingPeriod; label: string }[]
            ).map((tab) => {
              const active = period === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPeriod(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded transition-colors ${
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="text-right">
            {bestMs !== null ? (
              <p className="text-[11px] text-ink-muted tabular-nums">
                自己ベスト{" "}
                <strong className="text-accent font-bold">
                  {formatTotalSec(bestMs)}秒
                </strong>
              </p>
            ) : (
              <p className="text-[11px] text-ink-muted">自己ベスト 未記録</p>
            )}
          </div>
        </section>

        {/* ルール・集計期間 */}
        <div className="flex items-center justify-between text-[11px] text-ink-muted px-0.5">
          <span>全範囲10問・ノーミス限定（TOP20）</span>
          {board && (
            <span className="tabular-nums">
              {period === "week"
                ? `${board.weekLabel}`
                : `累計 ${board.totalPlayers}件`}
            </span>
          )}
        </div>

        {/* ランキング表 */}
        <section className="bg-surface border border-line rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-xs text-ink-muted">
              読み込み中…
            </div>
          ) : error ? (
            <div className="p-6 text-center space-y-2">
              <p className="text-xs text-ng-text">{error}</p>
              <button
                type="button"
                onClick={() => fetchBoard(period)}
                className="text-xs font-bold text-accent underline"
              >
                再読み込み
              </button>
            </div>
          ) : !board || board.entries.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <Trophy className="w-6 h-6 text-line-strong mx-auto" />
              <p className="text-sm font-medium text-ink">まだ記録がありません</p>
              <p className="text-[11px] text-ink-muted leading-relaxed">
                全範囲10問をノーミスで解き切ると登録できます。
                <br />
                最初の1位を狙おう！
              </p>
            </div>
          ) : (
            <div className="divide-y divide-line">
              <div className="grid grid-cols-[38px_1fr_64px_68px] items-center px-3 py-2 bg-paper text-[10.5px] font-bold text-ink-muted">
                <span className="text-center">順位</span>
                <span>ニックネーム</span>
                <span className="text-right">合計</span>
                <span className="text-right">日付</span>
              </div>
              {board.entries.map((entry) => {
                const isMine =
                  entry.id === highlightId || myIds.includes(entry.id);
                return (
                  <div
                    key={entry.id}
                    className={`grid grid-cols-[38px_1fr_64px_68px] items-center px-3 py-2.5 text-[13px] ${
                      isMine ? "bg-accent-soft/70" : ""
                    }`}
                  >
                    <div className="flex justify-center">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded text-[11px] font-bold tabular-nums ${rankBadgeClass(
                          entry.rank
                        )}`}
                      >
                        {entry.rank}
                      </span>
                    </div>
                    <div className="min-w-0 pr-2">
                      <p className="truncate font-medium text-ink">
                        {entry.name}
                        {isMine && (
                          <span className="ml-1 text-[9.5px] font-bold text-accent">
                            あなた
                          </span>
                        )}
                      </p>
                      <p className="text-[10px] text-ink-muted tabular-nums">
                        平均 {formatAvgSec(entry.totalMs)}秒/問
                      </p>
                    </div>
                    <div className="text-right font-bold text-ink tabular-nums">
                      {formatTotalSec(entry.totalMs)}
                      <span className="text-[10.5px] font-normal text-ink-muted ml-0.5">
                        秒
                      </span>
                    </div>
                    <div className="text-right text-[10.5px] text-ink-muted tabular-nums whitespace-nowrap">
                      {formatShortDate(entry.createdAt)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 挑戦ボタン */}
        <Link
          href="/drill?mode=set10&unit=all"
          className="w-full rounded-md bg-accent hover:bg-accent-hover text-white font-bold text-sm py-3.5 flex items-center justify-center gap-2 transition-colors"
        >
          <span>10問タイムアタックに挑戦</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </main>
    </>
  );
}

export default function RankingPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header title="タイムランキング" backHref="/" backLabel="ホーム" />
          <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
            読み込み中…
          </div>
        </>
      }
    >
      <RankingContent />
    </Suspense>
  );
}
