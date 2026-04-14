"use client";

import Link from "next/link";
import { useGameSave } from "@/src/hooks/useGameSave";
export default function TitlePage() {
  const { save, hydrated, setStoryPerspective } = useGameSave();
  const p = save.storyPerspective;
  const canBegin = hydrated && p != null;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--vt-bg)]">
      <header className="border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-bg-deep)] px-6 py-16 text-center">
        <p className="rpg-label mb-3 tracking-[0.35em]">Long distance. Longing.</p>
        <h1
          className="font-serif text-4xl font-semibold text-[var(--vt-ink-title)] sm:text-5xl"
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          Vuetopia
        </h1>
        <p
          className="mx-auto mt-4 max-w-md font-serif text-base italic leading-relaxed text-[var(--vt-muted)]"
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          You keep searching for her face in the crowd. The city is a letter you
          write in code, one line closer to the day the distance ends.
        </p>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <div className="rpg-parchment mx-auto max-w-lg px-8 py-8">
          <p className="rpg-label mb-3">Who walks this story?</p>
          <p
            className="font-serif text-sm leading-relaxed text-[var(--vt-muted)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            The beloved stays her, across the wire and the miles. Choose how you
            walk: as him, or as her.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setStoryPerspective("him")}
              className={
                p === "him"
                  ? "rpg-btn-primary"
                  : "rpg-btn-secondary"
              }
            >
              As him
            </button>
            <button
              type="button"
              onClick={() => setStoryPerspective("her")}
              className={
                p === "her"
                  ? "rpg-btn-primary"
                  : "rpg-btn-secondary"
              }
            >
              As her
            </button>
          </div>
          {hydrated && p ? (
            <p className="mt-3 font-mono text-[10px] text-[var(--vt-subtle)]">
              Walking {p === "him" ? "as him" : "as her"} · change anytime before
              you name yourself in the prologue
            </p>
          ) : null}

          <hr className="rpg-divider my-6" />

          <p
            className="font-serif text-lg leading-relaxed text-[var(--vt-muted)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            The city begins in gray, like an old reel of film.{" "}
            <span className="font-semibold text-[var(--vt-text)]">
              Each Vue idea you finish
            </span>{" "}
            is a small promise kept, and the world remembers how to blush.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {canBegin ? (
              <Link href="/prologue" className="rpg-btn-primary inline-block">
                Begin where the longing starts
              </Link>
            ) : (
              <span
                className="rpg-btn-primary inline-block cursor-not-allowed opacity-50"
                aria-disabled
              >
                Begin where the longing starts
              </span>
            )}
            <Link href="/map" className="rpg-btn-secondary inline-block">
              Go to the map
            </Link>
          </div>
          {!canBegin && hydrated ? (
            <p className="mt-3 font-mono text-[10px] text-[var(--vt-faint)]">
              Choose as him or as her to open the prologue.
            </p>
          ) : null}
        </div>

        <footer className="mt-10 max-w-sm font-mono text-[10px] leading-relaxed text-[var(--vt-faint)]">
          Vue 3 Options API · Text only: no art pack, no sprites, just words and
          color that grows with you · Save stays on this device
        </footer>
      </div>
    </div>
  );
}
