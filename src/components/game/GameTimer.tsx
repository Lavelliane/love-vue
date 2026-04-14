"use client";

type TimerState = "normal" | "warning" | "danger";

function stateForSeconds(left: number): TimerState {
  if (left <= 60) return "danger";
  if (left <= 120) return "warning";
  return "normal";
}

const STYLES: Record<TimerState, { colorVar: string; label: string }> = {
  normal: { colorVar: "var(--vt-timer-ok)", label: "Time remaining" },
  warning: { colorVar: "var(--vt-timer-warn)", label: "Running low…" },
  danger: { colorVar: "var(--vt-timer-danger)", label: "Act now!" },
};

type Props = { secondsRemaining: number };

export function GameTimer({ secondsRemaining }: Props) {
  const st = stateForSeconds(secondsRemaining);
  const cfg = STYLES[st];
  const m = Math.floor(secondsRemaining / 60);
  const s = secondsRemaining % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="text-center">
      <p className="rpg-label">{cfg.label}</p>
      <p
        className="font-mono text-3xl font-bold tabular-nums"
        style={{ color: cfg.colorVar }}
      >
        {pad(m)}:{pad(s)}
      </p>
    </div>
  );
}
