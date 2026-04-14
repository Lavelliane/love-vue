"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { getLessonById } from "@/src/data/lessons";
import { getSanctumById, SANCTUMS } from "@/src/data/sanctums";
import { getLessonStudy } from "@/src/data/studyData";
import { createDefaultProgress } from "@/src/utils/progressStorage";
import { useVuePreview } from "@/src/hooks/useVuePreview";
import { useLessonProgress } from "@/src/hooks/useLessonProgress";
import { fetchExplainChange } from "@/src/hooks/useAiTutor";
import { useElder } from "@/src/hooks/useElder";
import { useGameSave } from "@/src/hooks/useGameSave";
import { VuePreview } from "@/src/components/VuePreview";
import { ProgressBar } from "@/src/components/ProgressBar";
import { ElderPanel } from "@/src/components/game/ElderPanel";
import { StudyPanel } from "@/src/components/study/StudyPanel";
import {
  AcceptanceCriteriaPanel,
  type VerifyStatus,
} from "@/src/components/AcceptanceCriteriaPanel";

const isDev = process.env.NODE_ENV === "development";

const CodeEditor = dynamic(
  () => import("@/src/components/CodeEditor").then((m) => m.CodeEditor),
  { ssr: false },
);

export function SanctumRoom({ sanctumId }: { sanctumId: string }) {
  const router = useRouter();
  const meta = useMemo(() => getSanctumById(sanctumId), [sanctumId]);
  const lesson = useMemo(
    () => (meta ? getLessonById(meta.lessonId) : undefined),
    [meta],
  );
  const lessonId = meta?.lessonId ?? "";

  const [code, setCode] = useState(
    () => getLessonById(lessonId)?.starterCode ?? "",
  );
  const { html, errorMessage } = useVuePreview(code, 400);
  const { save, completeSanctum, bumpElderCalls } = useGameSave();
  const { progress, progressHydrated, addStudyPoints, unlockHintTier } =
    useLessonProgress();
  const safeProgress = progressHydrated ? progress : createDefaultProgress();
  const { messages, loading, error, send, clear } = useElder(
    save.playerName || "Visionary",
    meta?.locationName ?? "",
    lesson?.concept ?? "",
    "sanctum",
    save.storyPerspective,
  );

  const index = useMemo(
    () => SANCTUMS.findIndex((s) => s.id === sanctumId),
    [sanctumId],
  );
  const sanctumIds = useMemo(() => SANCTUMS.map((s) => s.id), []);

  const [explain, setExplain] = useState("");
  const [explainLoading, setExplainLoading] = useState(false);
  const prevSnap = useRef(getLessonById(lessonId)?.starterCode ?? "");
  const explainTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const markedComplete = useRef(false);
  const hasEdited = useRef(false);
  const [verifyStatus, setVerifyStatus] = useState<VerifyStatus>("idle");

  const runVictorySequence = useCallback(() => {
    if (!meta || markedComplete.current) return;
    markedComplete.current = true;
    const wasNewSanctum = !save.completedSanctums.includes(meta.id);
    flushSync(() => {
      completeSanctum(meta.id);
    });
    if (wasNewSanctum) addStudyPoints(5);
    router.replace(`/victory/sanctum/${meta.id}`);
  }, [meta, completeSanctum, router, save.completedSanctums, addStudyPoints]);

  useEffect(() => {
    if (!lesson) return;
    setCode(lesson.starterCode);
    prevSnap.current = lesson.starterCode;
    setExplain("");
    markedComplete.current = false;
    hasEdited.current = false;
    setVerifyStatus("idle");
  }, [lesson]);

  useEffect(() => {
    if (!lesson) return;
    if (explainTimer.current) clearTimeout(explainTimer.current);
    explainTimer.current = setTimeout(async () => {
      if (code === prevSnap.current) return;
      const before = prevSnap.current;
      setExplainLoading(true);
      try {
        const text = await fetchExplainChange({
          previousCode: before,
          currentCode: code,
          lessonTitle: lesson.title,
          concept: lesson.concept,
        });
        setExplain(text);
        prevSnap.current = code;
      } catch {
        setExplain("The inscriptions waver. Try another edit.");
      } finally {
        setExplainLoading(false);
      }
    }, 600);
    return () => {
      if (explainTimer.current) clearTimeout(explainTimer.current);
    };
  }, [code, lesson]);

  const passed = useMemo(
    () => (lesson ? lesson.successCondition(code) : false),
    [lesson, code],
  );

  const study = useMemo(() => getLessonStudy(lessonId), [lessonId]);
  const tiersUnlocked = safeProgress.hintTiersUnlocked[lessonId] ?? 0;
  const handleUnlockHint = useCallback(() => {
    return unlockHintTier(lessonId, study.hintCosts);
  }, [lessonId, study.hintCosts, unlockHintTier]);

  const verify = useCallback(() => {
    setVerifyStatus(passed ? "pass" : "fail");
  }, [passed]);

  const resetWorkspace = useCallback(() => {
    if (!lesson) return;
    setCode(lesson.starterCode);
    prevSnap.current = lesson.starterCode;
    setExplain("");
    hasEdited.current = false;
    markedComplete.current = false;
    setVerifyStatus("idle");
  }, [lesson]);

  useEffect(() => {
    if (!lesson || !meta) return;
    if (passed && hasEdited.current && !markedComplete.current) {
      runVictorySequence();
    }
  }, [passed, lesson, meta, runVictorySequence]);

  const devAutoComplete = () => {
    if (!isDev || !lesson || !meta) return;
    const candidate = [lesson.solutionCode, lesson.starterCode].find(
      (c) => c && lesson.successCondition(c),
    );
    if (!candidate) return;
    hasEdited.current = true;
    setCode(candidate);
    runVictorySequence();
  };

  const onElderSend = (text: string) => {
    bumpElderCalls();
    send(text);
  };

  if (!lesson || !meta) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--vt-bg)] px-6 text-center">
        <div className="rpg-parchment px-8 py-8">
          <p className="font-serif text-[var(--vt-subtle)]">Sanctum not found.</p>
          <Link className="rpg-btn-secondary mt-4 inline-block" href="/map">
            ← Return to Map
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--vt-bg)] text-[var(--vt-text)]">
      {/* ── Header ───────────────────────────────────────── */}
      <header className="border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-surface)] px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="rpg-label">
              Sanctum · {lesson.concept}
            </p>
            <h1
              className="mt-1 font-serif text-xl font-bold text-[var(--vt-ink-title)]"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              {meta.locationName}
            </h1>
            <p className="mt-0.5 max-w-xl font-serif text-sm text-[var(--vt-muted)]">
              {meta.narrativeFraming}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <ProgressBar
              total={SANCTUMS.length}
              currentIndex={index}
              completed={save.completedSanctums}
              ids={sanctumIds}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[var(--vt-surface-muted)] px-2 py-1 font-mono text-[11px] text-[var(--vt-vue)]">
              Insight {safeProgress.studyPoints} pts
            </span>
            {isDev ? (
              <button
                type="button"
                onClick={devAutoComplete}
                className="rounded border border-dashed border-[var(--accent-warning)] bg-[var(--vt-surface-muted)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[var(--accent-warning)] hover:opacity-90"
                title="Development only: apply passing code and finish this sanctum"
              >
                Dev: complete
              </button>
            ) : null}
            <Link href="/map" className="rpg-btn-secondary text-xs">
              ← Map
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main ─────────────────────────────────────────── */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <main className="flex min-w-0 flex-1 flex-col gap-3 p-4 lg:flex-row">
          {/* Left: preview + goal */}
          <div className="flex flex-1 flex-col gap-3 lg:max-w-[42%]">
            <p className="rpg-label">Mirror</p>
            <div className="rpg-inset overflow-hidden">
              <VuePreview html={html} errorMessage={errorMessage} />
            </div>
            <StudyPanel
              sectionLabel="Sanctum"
              studyOverview={study.studyOverview}
              references={study.references}
              hints={study.hints}
              hintCosts={study.hintCosts}
              contentKey={lessonId}
              studyPoints={safeProgress.studyPoints}
              tiersUnlocked={tiersUnlocked}
              onUnlockNext={handleUnlockHint}
            />
            <div className="rpg-parchment p-3">
              <p className="font-semibold text-[var(--vt-text)]">Goal</p>
              <p className="mt-1 font-serif text-sm text-[var(--vt-muted)]">
                {lesson.goalDescription}
              </p>
              <p
                className={`mt-2 font-mono text-xs font-semibold ${
                  passed ? "text-[var(--vt-vue)]" : "text-[var(--vt-brown)]"
                }`}
              >
                {passed
                  ? "The pattern holds. The city stirs."
                  : "Work the stone until the pattern holds."}
              </p>
            </div>
            <AcceptanceCriteriaPanel
              acceptanceCriteria={lesson.acceptanceCriteria}
              onVerify={verify}
              onReset={resetWorkspace}
              verifyStatus={verifyStatus}
              className="border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)]"
            />
          </div>

          {/* Right: editor */}
          <div className="flex min-h-[420px] min-w-0 flex-[1.2] flex-col overflow-hidden rounded border-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface)]">
            <div className="border-b-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)] px-3 py-2">
              <span className="rpg-label">Inscriptions</span>
              <span className="ml-2 font-mono text-[10px] text-[var(--vt-subtle)]">
                dimmed lines are guided
              </span>
            </div>
            <div className="min-h-0 flex-1">
              <CodeEditor
                value={code}
                onChange={(v) => {
                  hasEdited.current = true;
                  setCode(v);
                  setVerifyStatus("idle");
                }}
                editableLineRanges={lesson.editableLineRanges}
                height="520px"
              />
            </div>
          </div>
        </main>

        <ElderPanel
          messages={messages}
          loading={loading}
          error={error}
          onSend={onElderSend}
          onClear={clear}
        />
      </div>

      {/* ── Inscription feedback footer ───────────────────── */}
      <footer className="border-t-4 border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)] px-4 py-3">
        <p className="rpg-label">The inscriptions say…</p>
        {explainLoading ? (
          <p className="mt-1.5 font-serif text-sm italic text-[var(--vt-subtle)]">
            Reading the change…
          </p>
        ) : (
          <p className="mt-1.5 font-serif text-sm text-[var(--vt-text)]">
            {explain || "Edit your working to read the city's response."}
          </p>
        )}
        <p className="mt-1.5 font-serif text-xs text-[var(--vt-subtle)]">
          {lesson.realWorldContext}
        </p>
      </footer>
    </div>
  );
}
