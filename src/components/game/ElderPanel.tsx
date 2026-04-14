"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ChatMessage } from "@/src/hooks/useAiTutor";

type Props = {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  onSend: (text: string) => void;
  onClear: () => void;
  battleMode?: boolean;
};

export function ElderPanel({
  messages,
  loading,
  error,
  onSend,
  onClear,
  battleMode,
}: Props) {
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState("");

  return (
    <aside
      className={`relative flex shrink-0 flex-col border-l-4 border-[var(--vt-border-wood)] bg-[var(--vt-surface)] transition-[width] duration-300 ${
        open ? "w-[min(100vw,300px)]" : "w-10"
      }`}
      aria-label="The Elder"
    >
      {/* ── Header ─────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)] px-3 py-2">
        {open ? (
          <>
            <span className="rpg-label">The Elder</span>
            <button
              type="button"
              onClick={onClear}
              className="rpg-btn-secondary px-2 py-0.5 text-[10px]"
            >
              Clear
            </button>
          </>
        ) : null}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="ml-auto rounded p-1 text-sm text-[var(--vt-subtle)] hover:text-[var(--vt-text)]"
          aria-expanded={open}
          title={open ? "Collapse" : "Call the Elder"}
        >
          {open ? "◀" : "◎"}
        </button>
      </div>

      {open ? (
        <>
          {/* ── Messages ─────────────────────────────────── */}
          <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
            <AnimatePresence initial={false}>
              {messages.length === 0 ? (
                <p className="font-serif text-sm italic text-[var(--vt-subtle)]">
                  {battleMode
                    ? "Choose your words carefully: each hint costs time."
                    : "The Elder listens. Ask when the inscriptions are unclear."}
                </p>
              ) : null}
              {messages.map((m, i) => (
                <motion.div
                  key={`${i}-${m.role}-${m.content.slice(0, 24)}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex w-full ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[95%] rounded-lg px-3 py-2 text-sm ${
                      m.role === "user"
                        ? "bg-[var(--vt-bubble-user)] text-[var(--vt-text)]"
                        : "bg-[var(--vt-bubble-elder)] text-[var(--vt-text)]"
                    }`}
                    style={{
                      border: "1.5px solid var(--vt-border)",
                    }}
                  >
                    <span className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-[var(--vt-subtle)]">
                      {m.role === "user" ? "You" : "Elder"}
                    </span>
                    <p className="whitespace-pre-wrap font-serif leading-snug">
                      {m.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {loading ? (
              <p className="font-serif text-xs italic text-[var(--vt-subtle)]">
                The Elder contemplates…
              </p>
            ) : null}
            {error ? (
              <div
                className="rounded-md border border-[var(--vt-border)] bg-[var(--vt-surface-muted)] p-2"
                role="alert"
              >
                <p
                  className="font-serif text-sm"
                  style={{ color: "var(--vt-miniboss)" }}
                >
                  Silence from the threshold. Try again.
                </p>
                <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-[var(--vt-subtle)]">
                  {error}
                </p>
              </div>
            ) : null}
          </div>

          {/* ── Input ───────────────────────────────────── */}
          <form
            className="border-t-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)] p-2"
            onSubmit={(e) => {
              e.preventDefault();
              onSend(draft);
              setDraft("");
            }}
          >
            <div className="flex gap-2">
              <input
                className="min-w-0 flex-1 rounded border border-[var(--vt-input-border)] bg-[var(--vt-input-bg)] px-2 py-1.5 font-mono text-xs text-[var(--vt-text)] placeholder:text-[var(--vt-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--vt-vue)]"
                placeholder="Speak to the Elder…"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                disabled={loading}
              />
              <button
                type="submit"
                className="rpg-btn-primary shrink-0 px-2 py-1 text-xs disabled:opacity-50"
                disabled={loading || !draft.trim()}
              >
                ▶
              </button>
            </div>
          </form>
        </>
      ) : null}
    </aside>
  );
}
