"use client";

import Link from "next/link";
import { isNodeUnlocked, isBattleId, STORY_NODES } from "@/src/game/flow";
import { getSanctumById } from "@/src/data/sanctums";
import { getBattleById } from "@/src/data/battles";
import { CityMap } from "@/src/components/game/CityMap";
import { useGameSave } from "@/src/hooks/useGameSave";
import { motion } from "framer-motion";

function labelForNode(id: string): string {
  if (id.startsWith("sanctum-")) {
    const s = getSanctumById(id);
    return s?.locationName ?? id;
  }
  const b = getBattleById(id);
  return b?.name ?? id;
}

function hrefForNode(id: string): string {
  if (id.startsWith("sanctum-")) return `/sanctum/${id}`;
  return `/battle/${id}`;
}

export default function MapPage() {
  const { save, hydrated, resetAllProgress } = useGameSave();
  const name = save.playerName || "Visionary";

  const onResetProgress = () => {
    if (
      !window.confirm(
        "Reset all progress? Story, journal, map, and lab/dojo progress will be cleared. This cannot be undone.",
      )
    ) {
      return;
    }
    resetAllProgress();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[var(--vt-bg)] text-[var(--vt-text)]">
      <header className="border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-bg-deep)] px-6 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap items-end justify-between gap-4">
          <div className="rpg-panel px-4 py-3 text-left">
            <p className="rpg-label">Vuetopia</p>
            <p
              className="mt-1 font-serif text-base italic text-[var(--vt-muted)]"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              {name}&apos;s journey: the map grows warmer as you return, and the
              crowd blurs a little when you stop mistaking other faces for hers.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {hydrated ? (
              <button
                type="button"
                onClick={onResetProgress}
                className="rounded border border-[var(--vt-danger)] bg-transparent px-3 py-1.5 font-mono text-xs text-[var(--vt-danger)] hover:bg-[var(--vt-danger-soft)]"
              >
                Reset progress
              </button>
            ) : null}
            <Link href="/journal" className="rpg-btn-secondary text-xs">
              Journal
            </Link>
            {save.completedBattles.includes("boss-01") ? (
              <Link href="/epilogue" className="rpg-btn-primary text-xs">
                Epilogue
              </Link>
            ) : null}
            <Link
              href="/"
              className="font-mono text-xs text-[var(--vt-muted)] hover:text-[var(--vt-text)]"
            >
              ← Title
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-4xl gap-8 px-4 py-8 lg:grid-cols-[auto_1fr]">
        <div>
          <CityMap districts={save.cityDistricts} />
        </div>

        <div>
          <p className="rpg-label mb-3">Quest log</p>
          <ol className="space-y-2">
            {STORY_NODES.map((id) => {
              const unlocked = isNodeUnlocked(
                id,
                save.completedSanctums,
                save.completedBattles,
              );
              const done =
                (id.startsWith("sanctum-") &&
                  save.completedSanctums.includes(id)) ||
                (isBattleId(id) && save.completedBattles.includes(id));
              const isBattle = isBattleId(id);

              return (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={[
                    "flex items-center justify-between rounded border-l-4 px-4 py-2.5 text-sm",
                    done
                      ? "border-l-[var(--vt-vue)] bg-[var(--vt-success-soft)] text-[var(--vt-muted)]"
                      : unlocked
                        ? isBattle
                          ? "border-l-[var(--vt-miniboss)] bg-[var(--vt-surface)] text-[var(--vt-text)] shadow-sm"
                          : "border-l-[var(--vt-brown)] bg-[var(--vt-surface)] text-[var(--vt-text)] shadow-sm"
                        : "border-l-[var(--vt-border)] bg-[var(--vt-locked-row-bg)] text-[var(--vt-faint)]",
                  ].join(" ")}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[var(--vt-subtle)]">
                      {done ? "done" : isBattle ? "trial" : unlocked ? "open" : "-"}
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] text-[var(--vt-subtle)]">
                        {id}
                      </span>
                      <span className="font-serif">{labelForNode(id)}</span>
                    </span>
                  </span>

                  {unlocked && !done ? (
                    <Link
                      href={hrefForNode(id)}
                      className="rpg-btn-primary shrink-0 text-xs"
                    >
                      Enter
                    </Link>
                  ) : null}
                  {done ? (
                    <span className="font-mono text-xs text-[var(--vt-vue)]">
                      done
                    </span>
                  ) : null}
                  {!unlocked ? (
                    <span className="font-mono text-xs text-[var(--vt-faint)]">
                      Locked
                    </span>
                  ) : null}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>

      <footer className="border-t border-[var(--vt-border)] py-4 text-center font-mono text-[10px] leading-relaxed text-[var(--vt-faint)]">
        No images, only type, color, and the story you unlock.
      </footer>
    </div>
  );
}
