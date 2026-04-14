"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ChatMessage } from "@/src/hooks/useAiTutor";

export type AiTutorProps = {
  title?: string;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  onSend: (text: string) => void;
  onClear: () => void;
};

export function AiTutor({
  title = "AI Tutor",
  messages,
  loading,
  error,
  onSend,
  onClear,
}: AiTutorProps) {
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState("");

  return (
    <aside
      className={`relative flex shrink-0 flex-col border-l border-[var(--border)] bg-[var(--bg-surface)] transition-[width] duration-300 ${
        open ? "w-[min(100vw,320px)]" : "w-12"
      }`}
      aria-label="AI Tutor"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] p-2">
        {open ? (
          <>
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {title}
            </span>
            <button
              type="button"
              onClick={onClear}
              className="rounded-md px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
            >
              Clear chat
            </button>
          </>
        ) : null}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="ml-auto rounded-md p-2 text-[var(--text-muted)] hover:bg-[var(--bg-primary)] hover:text-[var(--accent-vue)]"
          aria-expanded={open}
          title={open ? "Collapse tutor" : "Expand tutor"}
        >
          <span className="text-lg" aria-hidden>
            ◎
          </span>
        </button>
      </div>

      {open ? (
        <>
          <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
            <AnimatePresence initial={false}>
              {messages.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)]">
                  Ask anything about this lesson. I&apos;ll use design analogies first.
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
                    className={`max-w-[95%] rounded-xl px-3 py-2 text-sm ${
                      m.role === "user"
                        ? "bg-[var(--accent-figma)]/25 text-[var(--text-primary)]"
                        : "bg-[var(--bg-primary)] text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="mb-1 block text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
                      {m.role === "user" ? "You" : "Tutor"}
                    </span>
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {loading ? (
              <p className="text-xs text-[var(--text-muted)]">Thinking…</p>
            ) : null}
            {error ? (
              <p className="text-sm text-[var(--accent-warning)]" role="alert">
                Tutor is unavailable right now. Try again in a moment.
              </p>
            ) : null}
          </div>
          <form
            className="border-t border-[var(--border)] p-2"
            onSubmit={(e) => {
              e.preventDefault();
              onSend(draft);
              setDraft("");
            }}
          >
            <div className="flex gap-2">
              <input
                className="min-w-0 flex-1 rounded-md border border-[var(--border)] bg-[var(--bg-primary)] px-2 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                placeholder="Ask the tutor…"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                disabled={loading}
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[var(--accent-vue)] px-3 py-2 text-sm font-semibold text-[var(--vt-on-accent)] disabled:opacity-50"
                disabled={loading || !draft.trim()}
              >
                Send
              </button>
            </div>
          </form>
        </>
      ) : null}
    </aside>
  );
}
