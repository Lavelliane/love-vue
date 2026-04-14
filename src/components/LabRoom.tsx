"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { getLessonById, lessons } from "@/src/data/lessons";
import { getLessonStudy } from "@/src/data/studyData";
import { createDefaultProgress } from "@/src/utils/progressStorage";
import { useVuePreview } from "@/src/hooks/useVuePreview";
import { useAiTutor, fetchExplainChange } from "@/src/hooks/useAiTutor";
import { useLessonProgress } from "@/src/hooks/useLessonProgress";
import { VuePreview } from "@/src/components/VuePreview";
import { ProgressBar } from "@/src/components/ProgressBar";
import { AiTutor } from "@/src/components/AiTutor";
import { StudyPanel } from "@/src/components/study/StudyPanel";
import {
  AcceptanceCriteriaPanel,
  type VerifyStatus,
} from "@/src/components/AcceptanceCriteriaPanel";

const CodeEditor = dynamic(
  () => import("@/src/components/CodeEditor").then((m) => m.CodeEditor),
  { ssr: false },
);

function buildDiffLine(prev: string, next: string) {
  if (prev === next) return "(no textual change)";
  return `--- previous (${prev.length} chars)\n${prev.slice(0, 1200)}\n\n--- current (${next.length} chars)\n${next.slice(0, 1200)}`;
}

export function LabRoom({ lessonId }: { lessonId: string }) {
  const lesson = useMemo(() => getLessonById(lessonId), [lessonId]);
  const [code, setCode] = useState(
    () => getLessonById(lessonId)?.starterCode ?? "",
  );
  const { html, errorMessage } = useVuePreview(code, 400);
  const { messages, loading, error, send, clear } = useAiTutor(
    lesson?.title ?? "",
    lesson?.concept ?? "",
    "lab",
  );
  const { progress, progressHydrated, markLessonComplete, setCurrentLesson, unlockHintTier } =
    useLessonProgress();
  const safeProgress = progressHydrated ? progress : createDefaultProgress();

  const index = useMemo(
    () => lessons.findIndex((l) => l.id === lessonId),
    [lessonId],
  );

  const ids = useMemo(() => lessons.map((l) => l.id), []);

  const [explain, setExplain] = useState<string>("");
  const [explainLoading, setExplainLoading] = useState(false);
  const prevSnap = useRef<string>(
    getLessonById(lessonId)?.starterCode ?? "",
  );
  const explainTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const markedComplete = useRef(false);
  const [verifyStatus, setVerifyStatus] = useState<VerifyStatus>("idle");

  useEffect(() => {
    if (!lesson) return;
    setCode(lesson.starterCode);
    prevSnap.current = lesson.starterCode;
    setExplain("");
    markedComplete.current = false;
    setVerifyStatus("idle");
  }, [lesson]);

  useEffect(() => {
    if (!lesson) return;
    if (explainTimer.current) clearTimeout(explainTimer.current);
    explainTimer.current = setTimeout(async () => {
      if (code === prevSnap.current) return;
      setExplainLoading(true);
      try {
        const diff = buildDiffLine(prevSnap.current, code);
        prevSnap.current = code;
        const text = await fetchExplainChange({
          diff,
          lessonTitle: lesson.title,
          concept: lesson.concept,
        });
        setExplain(text);
      } catch {
        setExplain("Couldn’t analyze that change just now.");
      } finally {
        setExplainLoading(false);
      }
    }, 600);
    return () => {
      if (explainTimer.current) clearTimeout(explainTimer.current);
    };
  }, [code, lesson]);

  useEffect(() => {
    if (!lesson) return;
    setCurrentLesson(lesson.id);
  }, [lesson, setCurrentLesson]);

  const passed = useMemo(
    () => (lesson ? lesson.successCondition(code) : false),
    [lesson, code],
  );

  const study = useMemo(() => getLessonStudy(lessonId), [lessonId]);
  const tiersUnlocked = safeProgress.hintTiersUnlocked[lessonId] ?? 0;
  const handleUnlockHint = useCallback(() => {
    return unlockHintTier(lessonId, study.hintCosts);
  }, [lessonId, study.hintCosts, unlockHintTier]);

  const setCodeTracked = useCallback((v: string) => {
    setCode(v);
    setVerifyStatus("idle");
  }, []);

  const verify = useCallback(() => {
    setVerifyStatus(passed ? "pass" : "fail");
  }, [passed]);

  const resetWorkspace = useCallback(() => {
    if (!lesson) return;
    setCode(lesson.starterCode);
    prevSnap.current = lesson.starterCode;
    setExplain("");
    markedComplete.current = false;
    setVerifyStatus("idle");
  }, [lesson]);

  useEffect(() => {
    if (!lesson) return;
    if (passed && !markedComplete.current) {
      markedComplete.current = true;
      markLessonComplete(lesson.id);
    }
  }, [passed, markLessonComplete, lesson]);

  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;

  if (!lesson) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6 text-center text-[var(--text-primary)]">
        <p className="text-[var(--text-muted)]">Lesson not found.</p>
        <Link
          className="mt-4 text-[var(--accent-vue)] hover:underline"
          href="/lab"
        >
          Back to Lab
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
            The Lab · {lesson.concept}
          </p>
          <h1 className="text-lg font-semibold">{lesson.title}</h1>
        </div>
        <ProgressBar
          total={lessons.length}
          currentIndex={index}
          completed={safeProgress.completedLessons}
          ids={ids}
        />
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--accent-vue)]">
            Insight {safeProgress.studyPoints} pts
          </span>
          {prev ? (
            <Link
              className="rounded-md border border-[var(--border)] px-3 py-1.5 text-sm hover:border-[var(--accent-vue)]"
              href={`/lab/${prev.id}`}
            >
              Previous
            </Link>
          ) : null}
          {next ? (
            <Link
              className="rounded-md border border-[var(--border)] px-3 py-1.5 text-sm hover:border-[var(--accent-vue)]"
              href={`/lab/${next.id}`}
            >
              Next
            </Link>
          ) : null}
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <main className="flex min-w-0 flex-1 flex-col gap-3 p-4 lg:flex-row">
          <motion.section
            layout
            className="flex min-h-[320px] flex-1 flex-col gap-3 lg:max-w-[44%]"
          >
            <VuePreview html={html} errorMessage={errorMessage} />
            <StudyPanel
              sectionLabel="Lab"
              studyOverview={study.studyOverview}
              references={study.references}
              hints={study.hints}
              hintCosts={study.hintCosts}
              contentKey={lessonId}
              studyPoints={safeProgress.studyPoints}
              tiersUnlocked={tiersUnlocked}
              onUnlockNext={handleUnlockHint}
            />
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-muted)]">
              <p className="font-semibold text-[var(--text-primary)]">Goal</p>
              <p className="mt-1">{lesson.goalDescription}</p>
              <p className="mt-3 text-xs text-[var(--accent-vue)]">
                {passed ? "Nice. Success checks pass for this lesson." : "Keep iterating until the checks pass."}
              </p>
            </div>
            <AcceptanceCriteriaPanel
              acceptanceCriteria={lesson.acceptanceCriteria}
              onVerify={verify}
              onReset={resetWorkspace}
              verifyStatus={verifyStatus}
            />
          </motion.section>

          <section className="flex min-h-[420px] min-w-0 flex-[1.2] flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-editor)]">
            <div className="border-b border-[var(--border)] px-3 py-2 text-xs text-[var(--text-muted)]">
              Editor · dimmed lines are guided (try to focus on the lesson areas)
            </div>
            <div className="min-h-0 flex-1">
              <CodeEditor
                value={code}
                onChange={setCodeTracked}
                editableLineRanges={lesson.editableLineRanges}
                height="520px"
              />
            </div>
          </section>
        </main>

        <AiTutor
          title="Tutor"
          messages={messages}
          loading={loading}
          error={error}
          onSend={send}
          onClear={clear}
        />
      </div>

      <footer className="border-t border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          What changed (and why)
        </p>
        {explainLoading ? (
          <p className="mt-2 text-sm text-[var(--text-muted)]">Analyzing your last edits…</p>
        ) : (
          <p className="mt-2 text-sm text-[var(--text-primary)]">{explain || "Make an edit to see a plain-English recap tied to this lesson."}</p>
        )}
        <p className="mt-2 text-xs text-[var(--text-muted)]">{lesson.realWorldContext}</p>
      </footer>
    </div>
  );
}
