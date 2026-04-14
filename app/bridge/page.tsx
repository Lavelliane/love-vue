"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { analogies } from "@/src/data/analogies";
import { ConceptCard } from "@/src/components/ConceptCard";
import { AnalogySwitcher } from "@/src/components/AnalogySwitcher";
import { AiTutor } from "@/src/components/AiTutor";
import { useAiTutor } from "@/src/hooks/useAiTutor";

export default function BridgePage() {
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const { messages, loading, error, send, clear } = useAiTutor(
    "The Bridge",
    "Figma ↔ Vue mapping",
    "bridge",
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
    <div className="min-h-screen flex-1 overflow-auto px-6 py-10">
      <header className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-wide text-[var(--accent-figma)]">
          Layer 1
        </p>
        <h1 className="mt-2 text-3xl font-bold">The Bridge</h1>
        <p className="mt-2 max-w-2xl text-[var(--text-muted)]">
          You already think in components, variants, and interactions. This map shows the Vue names
          for the same ideas. Hover a row, then click to peek at a micro-example.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/lab"
            className="inline-flex items-center rounded-lg bg-[var(--accent-vue)] px-4 py-2 text-sm font-semibold text-[var(--vt-on-accent)]"
          >
            Start learning →
          </Link>
          <Link href="/" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]">
            ← Home
          </Link>
        </div>
      </header>

      <div className="mx-auto mt-12 flex max-w-4xl flex-col gap-4">
        {analogies.map((row, idx) => {
          const isActive = active === idx;
          const isOpen = expanded[idx];
          return (
            <motion.div
              key={row.figmaConcept}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.02 }}
              className="flex flex-col gap-2"
            >
              <ConceptCard
                figmaLabel={row.figmaConcept}
                vueLabel={row.vueEquivalent}
                active={isActive}
                expanded={!!isOpen}
                onHover={(on) => setActive(on ? idx : null)}
                onToggle={() =>
                  setExpanded((p) => ({ ...p, [idx]: !p[idx] }))
                }
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase text-[var(--accent-figma)]">Design mental model</p>
                    <p className="mt-1 text-sm text-[var(--text-primary)]">{row.oneLine}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[var(--accent-vue)]">In Vue</p>
                    <p className="mt-1 font-mono text-sm text-[var(--text-primary)]">{row.vueEquivalent}</p>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">
                      Same idea, different label on the canvas.
                    </p>
                  </div>
                </div>
              </ConceptCard>
              <div className="flex justify-center py-1">
                <AnalogySwitcher active={isActive} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
    <AiTutor
      title="Bridge tutor"
      messages={messages}
      loading={loading}
      error={error}
      onSend={send}
      onClear={clear}
    />
    </div>
  );
}
