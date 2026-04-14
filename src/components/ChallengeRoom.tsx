"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Challenge } from "@/src/data/challenges";
import { challenges, getChallengeById } from "@/src/data/challenges";
import { useVuePreview } from "@/src/hooks/useVuePreview";
import { useAiTutor } from "@/src/hooks/useAiTutor";
import { useLessonProgress } from "@/src/hooks/useLessonProgress";
import { VuePreview } from "@/src/components/VuePreview";
import { AiTutor } from "@/src/components/AiTutor";
import { StudyPanel } from "@/src/components/study/StudyPanel";
import { getChallengeStudy } from "@/src/data/studyData";
import { createDefaultProgress } from "@/src/utils/progressStorage";
import {
  AcceptanceCriteriaPanel,
  type VerifyStatus,
} from "@/src/components/AcceptanceCriteriaPanel";

const CodeEditor = dynamic(
  () => import("@/src/components/CodeEditor").then((m) => m.CodeEditor),
  { ssr: false },
);

const isDev = process.env.NODE_ENV === "development";

function initialCode(challenge: Challenge) {
  if (challenge.type === "spot-the-bug" && challenge.brokenCode) {
    return challenge.brokenCode;
  }
  return (
    challenge.starterCode ??
    `<script>\nconst App = {};\n</script>\n<template><p>starter</p></template>`
  );
}

export function ChallengeRoom({ challengeId }: { challengeId: string }) {
  const router = useRouter();
  const challenge = useMemo(() => getChallengeById(challengeId), [challengeId]);
  const [code, setCode] = useState(() => {
    const c = getChallengeById(challengeId);
    return c ? initialCode(c) : "";
  });

  const { html, errorMessage } = useVuePreview(code, 400);
  const { messages, loading, error, send, clear } = useAiTutor(
    challenge?.title ?? "",
    challenge?.type ?? "",
    "dojo",
  );
  const { progress, progressHydrated, markChallengeComplete, unlockHintTier } =
    useLessonProgress();
  const safeProgress = progressHydrated ? progress : createDefaultProgress();

  const [timerOn, setTimerOn] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState<"idle" | "fail">("idle");
  const [showSolution, setShowSolution] = useState(false);
  const [verifyStatus, setVerifyStatus] = useState<VerifyStatus>("idle");

  const setCodeTracked = (v: string) => {
    setCode(v);
    setResult("idle");
    setVerifyStatus("idle");
  };

  useEffect(() => {
    const c = getChallengeById(challengeId);
    if (!c) return;
    setCode(initialCode(c));
    setResult("idle");
    setShowSolution(false);
    setVerifyStatus("idle");
  }, [challengeId]);

  useEffect(() => {
    if (!timerOn || result !== "idle") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerOn, result]);

  const index = useMemo(
    () => challenges.findIndex((c) => c.id === challengeId),
    [challengeId],
  );

  const passed = useMemo(
    () => (challenge ? challenge.successCondition(code) : false),
    [challenge, code],
  );
  const study = useMemo(
    () => (challenge ? getChallengeStudy(challenge.id, challenge.hints) : null),
    [challenge],
  );
  const tiersUnlocked = safeProgress.hintTiersUnlocked[challengeId] ?? 0;

  const handleUnlockHint = useCallback(() => {
    if (!challenge || !study) return false;
    return unlockHintTier(challenge.id, study.hintCosts);
  }, [challenge, study, unlockHintTier]);

  const openVictory = () => {
    if (!challenge) return;
    markChallengeComplete(challenge.id);
    router.push(`/victory/challenge/${challenge.id}`);
    setResult("idle");
  };

  const verify = () => {
    if (!challenge) return;
    setVerifyStatus(passed ? "pass" : "fail");
    if (!passed) setResult("idle");
  };

  const resetWorkspace = useCallback(() => {
    if (!challenge) return;
    setCode(initialCode(challenge));
    setResult("idle");
    setShowSolution(false);
    setVerifyStatus("idle");
  }, [challenge]);

  const submit = () => {
    if (!challenge) return;
    if (passed) {
      setVerifyStatus("pass");
      openVictory();
    } else {
      setResult("fail");
    }
  };

  const devAutoComplete = () => {
    if (!challenge) return;
    if (challenge.solutionCode) {
      setCode(challenge.solutionCode);
    }
    openVictory();
  };

  const prev = index > 0 ? challenges[index - 1] : null;
  const next = index < challenges.length - 1 ? challenges[index + 1] : null;

  if (!challenge) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6 text-center text-[var(--text-primary)]">
        <p className="text-[var(--text-muted)]">Challenge not found.</p>
        <Link
          className="mt-4 text-[var(--accent-vue)] hover:underline"
          href="/dojo"
        >
          Back to Dojo
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
            Dojo · {challenge.type.replace("-", " ")}
          </p>
          <h1 className="text-lg font-semibold">{challenge.title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--accent-vue)]">
            Insight {safeProgress.studyPoints} pts
          </span>
          {isDev ? (
            <button
              type="button"
              onClick={devAutoComplete}
              className="rounded-md border border-dashed border-[var(--accent-warning)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[var(--accent-warning)] hover:opacity-90"
              title="Development only: apply solution and show victory cutscene"
            >
              Dev: complete
            </button>
          ) : null}
          <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={timerOn}
                onChange={(e) => setTimerOn(e.target.checked)}
              />
              Timer {timerOn ? `· ${seconds}s` : ""}
            </label>
          </div>
        </div>
        <div className="flex gap-2">
          {prev ? (
            <Link
              className="rounded-md border border-[var(--border)] px-3 py-1.5 text-sm"
              href={`/dojo/${prev.id}`}
            >
              Previous
            </Link>
          ) : null}
          {next ? (
            <Link
              className="rounded-md border border-[var(--border)] px-3 py-1.5 text-sm"
              href={`/dojo/${next.id}`}
            >
              Next
            </Link>
          ) : null}
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <main className="flex min-w-0 flex-1 flex-col gap-3 p-4 lg:flex-row">
          <section className="flex min-h-[300px] flex-1 flex-col gap-3 lg:max-w-[44%]">
            <VuePreview html={html} errorMessage={errorMessage} />
            {study ? (
              <StudyPanel
                sectionLabel="Dojo"
                studyOverview={study.studyOverview}
                references={study.references}
                hints={study.hints}
                hintCosts={study.hintCosts}
                contentKey={challenge.id}
                studyPoints={safeProgress.studyPoints}
                tiersUnlocked={tiersUnlocked}
                onUnlockNext={handleUnlockHint}
              />
            ) : null}
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-muted)]">
              <p className="font-semibold text-[var(--text-primary)]">{challenge.title}</p>
              <p className="mt-2">{challenge.description}</p>
              {challenge.specDescription ? (
                <pre className="mt-3 whitespace-pre-wrap rounded-md bg-[var(--bg-primary)] p-2 font-mono text-xs text-[var(--text-primary)]">
                  {challenge.specDescription}
                </pre>
              ) : null}
              {challenge.specChecklist ? (
                <ul className="mt-2 list-disc pl-4 text-xs">
                  {challenge.specChecklist.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              ) : null}
            </div>
            <AcceptanceCriteriaPanel
              acceptanceCriteria={challenge.acceptanceCriteria}
              onVerify={verify}
              onReset={resetWorkspace}
              verifyStatus={verifyStatus}
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={submit}
                className="rounded-md bg-[var(--accent-vue)] px-4 py-2 text-sm font-semibold text-[var(--vt-on-accent)]"
              >
                Submit
              </button>
              {challenge.solutionCode ? (
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="rounded-md border border-[var(--border)] px-4 py-2 text-sm"
                >
                  {showSolution ? "Hide solution" : "Show solution"}
                </button>
              ) : null}
            </div>
            {result === "fail" ? (
              <motion.div
                initial={{ rotateY: 90 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-4"
              >
                <p className="text-[var(--accent-warning)]">
                  Not quite yet. Adjust the code and try again.
                </p>
                {challenge.bugExplanation ? (
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{challenge.bugExplanation}</p>
                ) : null}
                {showSolution && challenge.solutionCode ? (
                  <pre className="mt-3 max-h-64 overflow-auto rounded-md bg-[var(--bg-primary)] p-2 font-mono text-xs text-[var(--text-primary)]">
                    {challenge.solutionCode}
                  </pre>
                ) : null}
              </motion.div>
            ) : null}
          </section>

          <section className="flex min-h-[420px] min-w-0 flex-[1.2] flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-editor)]">
            <div className="border-b border-[var(--border)] px-3 py-2 text-xs text-[var(--text-muted)]">
              Editor · <span className="text-[var(--text-primary)]">&lt;script&gt;</span>{" "}
              (JavaScript) +{" "}
              <span className="text-[var(--text-primary)]">&lt;template&gt;</span> (HTML)
            </div>
            <div className="min-h-0 flex-1">
              <CodeEditor
                value={code}
                onChange={setCodeTracked}
                editableLineRanges={challenge.editableLineRanges}
                height="520px"
                language="html"
              />
            </div>
          </section>
        </main>

        <AiTutor
          title="Dojo tutor"
          messages={messages}
          loading={loading}
          error={error}
          onSend={send}
          onClear={clear}
        />
      </div>
    </div>
  );
}
