"use client";

import { DISTRICT_SHAPES } from "@/src/data/cityMapData";
import type { DistrictState } from "@/src/game/types";

function statusWord(s: DistrictState): string {
  if (s === "fog") return "distant";
  if (s === "active") return "stirring";
  return "here";
}

function statusGlyph(s: DistrictState): string {
  if (s === "fog") return "·";
  if (s === "active") return "○";
  return "●";
}

type Props = {
  districts: Record<string, DistrictState>;
  compact?: boolean;
  activeId?: string | null;
};

/** Text-only city registry (no images) */
export function CityMap({ districts, compact, activeId }: Props) {
  const textClass = compact ? "text-[9px] leading-tight" : "text-xs";
  const quoteClass = compact
    ? "mt-0.5 block max-w-[min(100%,14rem)] font-serif text-[8px] italic leading-snug text-[var(--vt-faint)]"
    : "mt-1 block max-w-[min(100%,20rem)] font-serif text-[10px] italic leading-snug text-[var(--vt-faint)]";

  return (
    <div className={compact ? "rpg-parchment p-2" : "rpg-parchment p-4"}>
      <p className="rpg-label mb-1.5">
        {compact ? "Vuetopia" : "City of Vuetopia"}
      </p>
      <p className="mb-3 font-serif text-sm italic text-[var(--vt-muted)]">
        {compact
          ? "Districts"
          : "Each line is a place you have not yet said aloud. Underneath, the days you kept."}
      </p>
      <ul
        className={`space-y-0 border border-[var(--vt-border)] ${textClass} font-mono`}
        aria-label="Districts"
      >
        {DISTRICT_SHAPES.map((d) => {
          const st = districts[d.id] ?? "fog";
          const active = activeId === d.id;
          return (
            <li
              key={d.id}
              className={[
                "flex items-start justify-between gap-3 border-b border-[var(--vt-border)] px-2 py-2 last:border-b-0",
                active ? "bg-[var(--vt-map-active-fill)]" : "",
              ].join(" ")}
            >
              <div className="min-w-0 flex-1">
                <span className="block font-mono text-[var(--vt-text)]">
                  {d.label}
                </span>
                <span className={quoteClass}>{d.memoryQuote}</span>
              </div>
              <span
                className={
                  active
                    ? "shrink-0 pt-0.5 font-semibold text-[var(--vt-ink-title)]"
                    : "shrink-0 pt-0.5 text-[var(--vt-muted)]"
                }
              >
                <span aria-hidden>{statusGlyph(st)}</span> {statusWord(st)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
