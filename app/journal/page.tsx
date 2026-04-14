"use client";

import Link from "next/link";
import { useGameSave } from "@/src/hooks/useGameSave";

export default function JournalPage() {
  const { save } = useGameSave();

  return (
    <div className="min-h-screen bg-[var(--vt-bg)] px-4 py-10">
      {/* header */}
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/map"
            className="rpg-btn-secondary text-xs"
          >
            ← Map
          </Link>
          <span className="rpg-label">Chronicle</span>
        </div>

        <div className="rpg-parchment px-8 py-8">
          <h1
            className="font-serif text-3xl font-bold text-[var(--vt-ink-title)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Journal
          </h1>
          <p
            className="mt-1 font-serif text-sm text-[var(--vt-muted)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Fragments the Elder preserved: your story on stone.
          </p>

          <hr className="rpg-divider my-6" />

          <ul className="space-y-6">
            {save.journal.length === 0 ? (
              <li className="font-serif italic text-[var(--vt-subtle)]">
                Nothing written yet. Complete a Sanctum or Battle to begin your chronicle.
              </li>
            ) : (
              save.journal.map((e, i) => (
                <li
                  key={`${e.timestamp}-${i}`}
                  className="border-l-4 border-[color-mix(in_srgb,var(--vt-vue)_40%,var(--vt-border))] pl-4"
                >
                  <p className="font-mono text-[10px] text-[var(--vt-subtle)]">
                    {new Date(e.timestamp).toLocaleString()} · {e.location}
                  </p>
                  <p
                    className="mt-1.5 font-serif leading-relaxed text-[var(--vt-text)]"
                    style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
                  >
                    {e.entryText}
                  </p>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
