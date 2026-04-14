"use client";

import { useCallback, useState } from "react";

export type StudyReference = { label: string; href: string };

type Props = {
  /** e.g. "Lab" | "Sanctum" | "Dojo" */
  sectionLabel: string;
  studyOverview: string;
  references: StudyReference[];
  hints: [string, string, string];
  hintCosts: [number, number, number];
  contentKey: string;
  studyPoints: number;
  tiersUnlocked: number;
  onUnlockNext: () => boolean;
};

export function StudyPanel({
  sectionLabel,
  studyOverview,
  references,
  hints,
  hintCosts,
  contentKey,
  studyPoints,
  tiersUnlocked,
  onUnlockNext,
}: Props) {
  const [err, setErr] = useState<string | null>(null);
  const canUnlockMore = tiersUnlocked < 3;
  const nextCost = canUnlockMore ? hintCosts[tiersUnlocked] : 0;

  const tryUnlock = useCallback(() => {
    setErr(null);
    const ok = onUnlockNext();
    if (!ok) setErr("Not enough insight points for this hint.");
  }, [onUnlockNext]);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-muted)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          {sectionLabel} · Study
        </p>
        <span className="rounded-md bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-vue)]">
          Insight {studyPoints} pts
        </span>
      </div>
      <p className="mt-3 leading-relaxed text-[var(--text-primary)]">{studyOverview}</p>
      <div className="mt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          References
        </p>
        <ul className="mt-1.5 list-none space-y-1">
          {references.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--accent-vue)] underline-offset-2 hover:underline"
              >
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          Hints (unlock with points)
        </p>
        <ol className="mt-2 list-decimal space-y-2 pl-4 text-[var(--text-primary)]">
          {[0, 1, 2].map((i) => (
            <li key={i} className="pl-1">
              {tiersUnlocked > i ? (
                <span>{hints[i]}</span>
              ) : (
                <span className="text-[var(--text-muted)]">
                  Locked · costs {hintCosts[i]} pts
                </span>
              )}
            </li>
          ))}
        </ol>
        {canUnlockMore ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={tryUnlock}
              disabled={studyPoints < nextCost}
              className="rounded-md border border-[var(--accent-vue)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--accent-vue)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Unlock hint {tiersUnlocked + 1} ({nextCost} pts)
            </button>
            {err ? <span className="text-xs text-[var(--accent-warning)]">{err}</span> : null}
          </div>
        ) : (
          <p className="mt-2 text-xs text-[var(--vt-vue)]">All hints unlocked.</p>
        )}
      </div>
    </div>
  );
}
