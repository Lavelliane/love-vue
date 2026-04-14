"use client";

import Link from "next/link";
import { TypewriterText } from "@/src/components/game/TypewriterText";
import { CityMap } from "@/src/components/game/CityMap";
import { useGameSave } from "@/src/hooks/useGameSave";
import { useMemo } from "react";

const FINAL = `Every street you named in passing,
every trial you stayed for,
was a way of saying you would not leave yourself behind,
or her, or the habit of looking for her face in crowds that are never quite the right sea of strangers.

You came here aching for a city you could not yet hold.
You leave carrying it in your hands, warm, imperfect, and true.

That was always the point.`;

export default function EpiloguePage() {
  const { save } = useGameSave();
  const allBuilt = useMemo(() => {
    const d = { ...save.cityDistricts };
    Object.keys(d).forEach((k) => {
      d[k] = "built";
    });
    return d;
  }, [save.cityDistricts]);

  if (!save.completedBattles.includes("boss-01")) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--vt-bg)] px-6">
        <div className="rpg-parchment px-8 py-8 text-center">
          <p
            className="font-serif text-[var(--vt-muted)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            The Architect&apos;s trial still waits. Go gently, but go.
          </p>
          <Link href="/map" className="rpg-btn-primary mt-4 inline-block">
            ← Return to map
          </Link>
        </div>
      </div>
    );
  }

  const name = save.playerName || "Visionary";

  return (
    <div className="min-h-screen bg-[var(--vt-bg)]">
      <header className="border-b-4 border-[var(--vt-border-wood)] bg-[var(--vt-bg-deep)] px-6 py-16 text-center">
        <p className="rpg-label mb-3">Epilogue</p>
        <h1
          className="font-serif text-4xl font-semibold text-[var(--vt-ink-title)]"
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          The last light
        </h1>
        <p
          className="mx-auto mt-4 max-w-md font-serif text-sm italic text-[var(--vt-muted)]"
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          The gray is gone now. What remains is yours.
        </p>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rpg-parchment mb-8 p-4">
          <p className="rpg-label mb-3 text-center">Vuetopia, whole</p>
          <CityMap districts={allBuilt} />
        </div>

        <div className="rpg-parchment px-8 py-8">
          <p className="rpg-label mb-4" style={{ color: "var(--vt-brown)" }}>
            The Elder
          </p>
          <TypewriterText
            text={FINAL}
            speedMs={20}
            className="whitespace-pre-line"
          />
        </div>

        <div className="mt-8 text-center">
          <p
            className="font-serif text-2xl font-bold text-[var(--vt-vue)]"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            VUETOPIA
          </p>
          <p className="mt-1 font-serif text-base text-[var(--vt-muted)]">
            Held in memory by {name}
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/journal" className="rpg-btn-secondary text-sm">
              Chronicle
            </Link>
            <Link href="/map" className="rpg-btn-primary text-sm">
              City map
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
