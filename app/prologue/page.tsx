"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getDialogueNode, getDialogueText } from "@/src/data/dialogue";
import { TypewriterText } from "@/src/components/game/TypewriterText";
import { useGameSave } from "@/src/hooks/useGameSave";
import type { StoryPerspective } from "@/src/game/types";

export default function ProloguePage() {
  const router = useRouter();
  const { save, hydrated, setPlayerName, setStoryPerspective, beginJourney } =
    useGameSave();
  const [nodeId, setNodeId] = useState("prologue-01");
  const [phase, setPhase] = useState<"text" | "name">("text");
  const [name, setName] = useState("");
  const [lineReady, setLineReady] = useState(false);

  const node = getDialogueNode(nodeId);
  const perspective = save.storyPerspective;
  const lineText =
    perspective && node ? getDialogueText(nodeId, perspective) : "";

  const advance = () => {
    if (!node?.next) {
      setPhase("name");
      return;
    }
    setLineReady(false);
    setNodeId(node.next);
  };

  const pickPerspective = (p: StoryPerspective) => {
    setStoryPerspective(p);
  };

  const start = () => {
    if (!save.storyPerspective) return;
    const n = name.trim() || "Visionary";
    setPlayerName(n);
    beginJourney();
    router.push("/map");
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--vt-bg)] font-mono text-xs text-[var(--vt-muted)]">
        Loading…
      </div>
    );
  }

  if (!perspective) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--vt-bg)]">
        <header className="border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-bg-deep)] px-6 py-10 text-center">
          <p className="rpg-label mb-2">Prologue</p>
          <p
            className="mx-auto max-w-md font-serif text-sm italic text-[var(--vt-muted)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Choose how you walk before the story speaks.
          </p>
        </header>
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
          <div className="rpg-parchment mx-auto w-full max-w-xl px-8 py-8">
            <div className="mb-4 flex items-center justify-between">
              <Link
                href="/"
                className="font-mono text-xs text-[var(--vt-subtle)] hover:text-[var(--vt-muted)]"
              >
                ← Title
              </Link>
              <span className="rpg-label">Who walks</span>
            </div>
            <p className="rpg-label mb-3">Who walks into this story?</p>
            <p
              className="mb-5 font-serif text-base leading-relaxed text-[var(--vt-text)]"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              You are searching for her face in every crowd. Choose how the city
              will remember you.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => pickPerspective("him")}
                className="rpg-btn-primary"
              >
                As him
              </button>
              <button
                type="button"
                onClick={() => pickPerspective("her")}
                className="rpg-btn-secondary"
              >
                As her
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--vt-bg)]">
      <header className="border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-bg-deep)] px-6 py-10 text-center">
        <p className="rpg-label mb-2">Prologue</p>
        <p
          className="mx-auto max-w-md font-serif text-sm italic text-[var(--vt-muted)]"
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          Long distance, long memory. The first frame is always gray.
        </p>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="rpg-parchment mx-auto w-full max-w-xl px-8 py-8">
          <div className="mb-4 flex items-center justify-between">
            <Link
              href="/"
              className="font-mono text-xs text-[var(--vt-subtle)] hover:text-[var(--vt-muted)]"
            >
              ← Title
            </Link>
            <span className="rpg-label">Whispers</span>
          </div>

          {phase === "text" && node ? (
            <div className="space-y-5">
              {node.speaker ? (
                <p className="rpg-label" style={{ color: "var(--vt-brown)" }}>
                  {node.speaker}
                </p>
              ) : (
                <p className="rpg-label">Narration</p>
              )}

              <div className="rpg-inset min-h-[80px] px-4 py-4">
                <TypewriterText
                  key={`${nodeId}-${perspective}`}
                  text={lineText}
                  speedMs={22}
                  onComplete={() => setLineReady(true)}
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!lineReady}
                  onClick={advance}
                  className="rpg-btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          ) : null}

          {phase === "name" ? (
            <div className="space-y-4">
              <p className="rpg-label" style={{ color: "var(--vt-brown)" }}>
                Your name
              </p>
              <div className="rpg-inset px-4 py-4">
                <p
                  className="mb-3 font-serif text-base text-[var(--vt-text)]"
                  style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
                >
                  Speak it softly. The city will carry it the rest of the way.
                </p>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && start()}
                  placeholder="e.g. Sofia"
                  className="w-full rounded border border-[var(--vt-input-border)] bg-[var(--vt-input-bg)] px-3 py-2 font-mono text-sm text-[var(--vt-text)] placeholder:text-[var(--vt-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--vt-vue)]"
                />
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={start} className="rpg-btn-primary">
                  Step into the fog
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
