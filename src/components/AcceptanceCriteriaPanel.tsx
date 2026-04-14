"use client";

export type VerifyStatus = "idle" | "pass" | "fail";

type Props = {
  acceptanceCriteria: string[];
  onVerify: () => void;
  onReset: () => void;
  verifyStatus: VerifyStatus;
  /** Extra classes for the outer card (e.g. sanctum parchment). */
  className?: string;
};

export function AcceptanceCriteriaPanel({
  acceptanceCriteria,
  onVerify,
  onReset,
  verifyStatus,
  className = "",
}: Props) {
  return (
    <div
      className={`rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-muted)] ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        Acceptance criteria
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--text-primary)]">
        {acceptanceCriteria.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onVerify}
          className="rounded-md bg-[var(--accent-vue)] px-4 py-2 text-sm font-semibold text-[var(--vt-on-accent)]"
        >
          Verify
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-md border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-primary)] hover:border-[var(--accent-vue)]"
        >
          Reset
        </button>
      </div>
      {verifyStatus === "pass" ? (
        <p className="mt-2 text-sm font-medium text-[var(--accent-vue)]">
          All checks pass.
        </p>
      ) : null}
      {verifyStatus === "fail" ? (
        <p className="mt-2 text-sm text-[var(--accent-warning)]">
          Not yet — adjust your code and verify again.
        </p>
      ) : null}
    </div>
  );
}
