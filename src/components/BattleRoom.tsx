"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { getBattleById } from "@/src/data/battles";
import { useVuePreview } from "@/src/hooks/useVuePreview";
import { useElder } from "@/src/hooks/useElder";
import { useGameSave } from "@/src/hooks/useGameSave";
import { VuePreview } from "@/src/components/VuePreview";
import { ElderPanel } from "@/src/components/game/ElderPanel";
import { GameTimer } from "@/src/components/game/GameTimer";
import { HPBar } from "@/src/components/game/HPBar";
import { TaskChecklist } from "@/src/components/game/TaskChecklist";

const CodeEditor = dynamic(
  () => import("@/src/components/CodeEditor").then((m) => m.CodeEditor),
  { ssr: false },
);

const isDev = process.env.NODE_ENV === "development";

export function BattleRoom({ battleId }: { battleId: string }) {
  const router = useRouter();
  const battle = useMemo(() => getBattleById(battleId), [battleId]);
  const [code, setCode] = useState(() => battle?.starterCode ?? "");
  const { html, errorMessage } = useVuePreview(code, 400);
  const { save, completeBattle, bumpElderCalls } = useGameSave();
  const elderMode = battle?.type === "boss" ? "boss" : "miniboss";
  const { messages, loading, error, send, clear } = useElder(
    save.playerName || "Visionary",
    battle?.name ?? "The trial",
    "Vue trial",
    elderMode,
    save.storyPerspective,
  );

  const [timeLeft, setTimeLeft] = useState(battle?.timeLimit ?? 300);
  const [running, setRunning] = useState(true);
  const [elderCalls, setElderCalls] = useState(0);
  const [result, setResult] = useState<"idle" | "win" | "lose">("idle");
  const winRecorded = useRef(false);

  useEffect(() => {
    if (!battle) return;
    setCode(battle.starterCode);
    setTimeLeft(battle.timeLimit);
    setRunning(true);
    setResult("idle");
    setElderCalls(0);
    winRecorded.current = false;
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset battle only
  }, [battle?.id]);

  useEffect(() => {
    if (!running || result !== "idle" || !battle) return;
    if (timeLeft <= 0) {
      setResult("lose");
      setRunning(false);
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [running, result, timeLeft, battle]);

  const tasksDone = useMemo(() => {
    if (!battle) return [];
    return battle.tasks.map((t) => ({
      label: t.label,
      done: t.test(code),
    }));
  }, [battle, code]);

  const hpPercent = useMemo(() => {
    if (!battle?.tasks.length) return 0;
    const done = tasksDone.filter((t) => t.done).length;
    return ((battle.tasks.length - done) / battle.tasks.length) * 100;
  }, [battle, tasksDone]);

  const passed = battle ? battle.successCondition(code) : false;

  useEffect(() => {
    if (!battle || !passed || result !== "idle") return;
    if (winRecorded.current) return;
    winRecorded.current = true;
    setRunning(false);
    flushSync(() => {
      completeBattle(battle.id);
    });
    router.replace(`/victory/battle/${battle.id}`);
  }, [passed, battle, result, completeBattle, router]);

  const setCodeTracked = (v: string) => {
    setCode(v);
    if (result === "lose") setResult("idle");
  };

  const onElderSend = (text: string) => {
    if (!battle) return;
    if (elderCalls >= battle.maxElderCalls) return;
    if (timeLeft <= battle.elderHintCost) return;
    setTimeLeft((s) => s - battle.elderHintCost);
    setElderCalls((c) => c + 1);
    bumpElderCalls();
    send(text);
  };

  const retry = () => {
    if (!battle) return;
    setCode(battle.starterCode);
    setTimeLeft(battle.timeLimit);
    setRunning(true);
    setResult("idle");
    winRecorded.current = false;
    clear();
    setElderCalls(0);
  };

  const devAutoComplete = () => {
    if (!battle || result !== "idle") return;
    setCodeTracked(battle.solutionCode);
  };

  if (!battle) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--vt-bg)]">
        <div className="rpg-parchment px-8 py-8 text-center">
          <p className="font-serif text-[var(--vt-subtle)]">Battle not found.</p>
          <Link href="/map" className="rpg-btn-secondary mt-4 inline-block">
            ← Map
          </Link>
        </div>
      </div>
    );
  }

  const isBoss = battle.type === "boss";

  return (
    <div className="flex min-h-screen flex-col bg-[var(--vt-bg)] text-[var(--vt-text)]">
      {/* ── Battle header ───────────────────────────────────── */}
      <div className="relative border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-bg-deep)] px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="rpg-panel px-4 py-2">
            <p
              className="rpg-label"
              style={{ color: isBoss ? "var(--vt-danger)" : "var(--vt-miniboss)" }}
            >
              {isBoss ? "Boss trial" : "Trial"}
            </p>
            <p
              className="font-serif text-lg font-bold text-[var(--vt-ink-title)]"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              {battle.name}
            </p>
          </div>
          {/* right: dev (local only) + timer + HP */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            {isDev ? (
              <button
                type="button"
                onClick={devAutoComplete}
                className="rounded border border-dashed border-[var(--accent-warning)] bg-[var(--vt-surface-muted)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[var(--accent-warning)] hover:opacity-90"
                title="Development only: apply passing solution and trigger victory"
              >
                Dev: complete
              </button>
            ) : null}
            <div className="rpg-panel flex flex-col items-center gap-2 px-4 py-2">
              <GameTimer secondsRemaining={Math.max(0, timeLeft)} />
              <HPBar label="Enemy HP" hpPercent={hpPercent} />
            </div>
          </div>
        </div>
      </div>

      {/* Narrative */}
      <div className="border-b border-[var(--vt-border)] bg-[var(--vt-surface-muted)] px-4 py-2">
        <p className="font-serif text-sm italic text-[var(--vt-muted)]">
          {battle.narrative}
        </p>
      </div>

      {/* ── Lose banner ─────────────────────────────── */}
      {result === "lose" ? (
        <div className="border-b-2 border-[var(--vt-danger)] bg-[var(--vt-danger-soft)] px-4 py-5 text-center">
          <p
            className="font-serif text-base font-semibold text-[var(--vt-text)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            <span className="rpg-label mr-2 text-[var(--vt-danger)]">Fallen</span>
            {battle.retreatNarrative}
          </p>
          <div className="mt-3 flex justify-center gap-3">
            <button type="button" onClick={retry} className="rpg-btn-primary">
              Try again
            </button>
            <Link href="/map" className="rpg-btn-secondary">
              Withdraw to Map
            </Link>
          </div>
        </div>
      ) : null}

      {/* ── Main area ─────────────────────────────────────── */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <main className="flex flex-1 flex-col gap-3 p-4 lg:flex-row">
          {/* Preview + tasks */}
          <section className="flex flex-1 flex-col gap-3 lg:max-w-[44%]">
            <div className="rpg-inset overflow-hidden">
              <VuePreview html={html} errorMessage={errorMessage} />
            </div>
            <div className="rpg-parchment p-3">
              <p className="rpg-label mb-2">Remaining challenges</p>
              <TaskChecklist tasks={tasksDone} />
            </div>
          </section>

          {/* Editor */}
          <section className="flex min-h-[400px] flex-[1.2] flex-col overflow-hidden rounded border-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)] px-3 py-2">
              <span className="rpg-label">Battle code</span>
              <span
                className="font-mono text-[10px]"
                style={{ color: "var(--vt-miniboss)" }}
              >
                Elder costs {battle.elderHintCost}s · {battle.maxElderCalls - elderCalls} calls left
              </span>
            </div>
            <div className="min-h-0 flex-1">
              <CodeEditor
                value={code}
                onChange={setCodeTracked}
                editableLineRanges={battle.editableLineRanges}
                height="480px"
              />
            </div>
          </section>
        </main>

        <ElderPanel
          messages={messages}
          loading={loading}
          error={error}
          onSend={onElderSend}
          onClear={clear}
          battleMode
        />
      </div>
    </div>
  );
}
