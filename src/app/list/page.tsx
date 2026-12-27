"use client";

import { Suspense, useMemo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Header } from "@/components/Header";
import { PhysicsDiagram } from "@/components/PhysicsDiagram";
import { MathText } from "@/components/MathText";
import { ALL_CARDS } from "@/data";
import { getDiagramForCard } from "@/data/diagrams";
import { UNIT_LIST, UNIT_MAP, type UnitId } from "@/types/formula";

type UnitTab = UnitId | "all";

function ListContent() {
  const [tab, setTab] = useState<UnitTab>("all");
  const [hideAnswers, setHideAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const cards = useMemo(
    () => (tab === "all" ? ALL_CARDS : ALL_CARDS.filter((c) => c.unit === tab)),
    [tab]
  );

  const toggleReveal = (id: string) => {
    if (!hideAnswers) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleHide = () => {
    setHideAnswers((v) => !v);
    setRevealedIds({});
  };

  return (
    <>
      <Header
        title="公式一覧・暗記シート"
        backHref="/"
        backLabel="ホーム"
        rightSlot={
          <button
            type="button"
            onClick={handleToggleHide}
            className={`inline-flex items-center gap-1 text-[11px] border rounded px-2 py-1 transition-colors ${
              hideAnswers
                ? "border-accent bg-accent text-white font-medium"
                : "border-line bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            {hideAnswers ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            <span>{hideAnswers ? "隠すON" : "答えを隠す"}</span>
          </button>
        }
      />

      <main className="flex-1 space-y-4">
        <section className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTab("all")}
              className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                tab === "all"
                  ? "border-accent bg-accent text-white font-medium"
                  : "border-line bg-surface text-ink hover:border-line-strong"
              }`}
            >
              全単元
            </button>
            {UNIT_LIST.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setTab(u.id)}
                className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                  tab === u.id
                    ? "border-accent bg-accent text-white font-medium"
                    : "border-line bg-surface text-ink hover:border-line-strong"
                }`}
              >
                {u.shortLabel}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-ink-muted tabular-nums">
            表示：{cards.length}枚
            {hideAnswers ? "（カードをタップして答えを確認）" : ""}
          </p>
        </section>

        <section className="bg-surface border border-line rounded-lg divide-y divide-line">
          {cards.map((c) => {
            const hidden = hideAnswers && !revealedIds[c.id];
            const diagram = getDiagramForCard(c.id);
            return (
              <div
                key={c.id}
                onClick={() => toggleReveal(c.id)}
                className={`p-3.5 space-y-1.5 ${
                  hideAnswers ? "cursor-pointer active:bg-paper" : ""
                }`}
              >
                <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                  <span className="text-accent font-medium">
                    {UNIT_MAP[c.unit].shortLabel}
                  </span>
                  <span>・</span>
                  <span>{c.prompt}</span>
                </div>
                <div className="text-[14px] text-ink leading-relaxed">
                  <MathText text={c.question} />
                </div>
                {diagram?.placement === "question" && (
                  <div className="pt-1">
                    <PhysicsDiagram spec={diagram} />
                  </div>
                )}
                <div
                  className={`rounded border px-2.5 py-1.5 text-[13.5px] transition-colors ${
                    hidden
                      ? "bg-paper border-dashed border-line-strong text-ink-muted text-center text-xs"
                      : "bg-ok-bg border-ok-border text-ok-text font-medium"
                  }`}
                >
                  {hidden ? "タップして表示" : <MathText text={c.choices[0]} />}
                </div>
                {!hidden && (
                  <>
                    <p className="text-[11px] text-ink-muted leading-relaxed">
                      <MathText text={c.note} />
                    </p>
                    {diagram?.placement === "answer" && (
                      <div className="pt-1">
                        <PhysicsDiagram spec={diagram} />
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </section>
      </main>
    </>
  );
}

export default function ListPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header title="公式一覧" backHref="/" backLabel="ホーム" />
          <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
            読み込み中…
          </div>
        </>
      }
    >
      <ListContent />
    </Suspense>
  );
}
